import Redis from 'ioredis';
import { serverConfig } from '@/lib/config';
import { sha256Hex } from '@/lib/url-validator';

interface MemoryEntry<T> {
  value: T;
  expiresAt: number;
}

const memoryCache = new Map<string, MemoryEntry<unknown>>();
const memoryRateLimits = new Map<string, { count: number; resetAt: number }>();
const memoryBlocklistUrls = new Set<string>();
const memoryBlocklistAccounts = new Set<string>();

let redisClient: Redis | null = null;
let redisAttempted = false;

function getRedisClient(): Redis | null {
  if (!serverConfig.redisUrl) {
    return null;
  }
  if (!redisAttempted) {
    redisAttempted = true;
    try {
      const client = new Redis(serverConfig.redisUrl, {
        maxRetriesPerRequest: 1,
        connectTimeout: 2000,
        lazyConnect: true,
        retryStrategy: () => null,
      });
      client.on('error', () => {
        // Fallback to memory store silently without crashing request lifecycle
      });
      redisClient = client;
    } catch {
      redisClient = null;
    }
  }
  return redisClient;
}

function pruneMemoryCache() {
  if (memoryCache.size > 500) {
    const now = Date.now();
    for (const [k, entry] of memoryCache.entries()) {
      if (entry.expiresAt <= now) {
        memoryCache.delete(k);
      }
    }
  }
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetInSec: number;
}

/**
 * Enforces per-IP rate limiting using one-way hashed IP keys.
 * Raw IP addresses are never written to Redis or retained beyond the window TTL.
 */
export async function checkRateLimit(clientIp: string): Promise<RateLimitResult> {
  const maxReq = serverConfig.rateLimitMaxRequests;
  const windowSec = serverConfig.rateLimitWindowSec;
  const ipHash = sha256Hex(`rl:${clientIp || 'unknown'}`).slice(0, 24);
  const key = `savesify:rl:${ipHash}`;

  const redis = getRedisClient();
  if (redis) {
    try {
      const count = await redis.incr(key);
      if (count === 1) {
        await redis.expire(key, windowSec);
      }
      const ttl = await redis.ttl(key);
      return {
        allowed: count <= maxReq,
        remaining: Math.max(0, maxReq - count),
        resetInSec: ttl > 0 ? ttl : windowSec,
      };
    } catch {
      // Fall through to in-memory limiter
    }
  }

  const now = Date.now();
  const existing = memoryRateLimits.get(key);
  if (!existing || existing.resetAt <= now) {
    memoryRateLimits.set(key, { count: 1, resetAt: now + windowSec * 1000 });
    return { allowed: true, remaining: maxReq - 1, resetInSec: windowSec };
  }
  existing.count += 1;
  const resetInSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  return {
    allowed: existing.count <= maxReq,
    remaining: Math.max(0, maxReq - existing.count),
    resetInSec,
  };
}

/**
 * Retrieves short-lived metadata from cache (max 6 hours TTL).
 */
export async function getCachedMetadata<T>(urlHash: string): Promise<T | null> {
  const key = `savesify:meta:${urlHash}`;
  const redis = getRedisClient();
  if (redis) {
    try {
      const raw = await redis.get(key);
      if (raw) {
        return JSON.parse(raw) as T;
      }
    } catch {
      // Fall back to memory
    }
  }

  const mem = memoryCache.get(key);
  if (mem && mem.expiresAt > Date.now()) {
    return mem.value as T;
  }
  if (mem) memoryCache.delete(key);
  return null;
}

/**
 * Stores metadata with a strict maximum TTL of 6 hours (21,600 seconds).
 * Never stores media binaries.
 */
export async function setCachedMetadata<T>(urlHash: string, value: T): Promise<void> {
  const ttlSec = Math.min(serverConfig.metadataCacheTtlSec, 21600);
  const key = `savesify:meta:${urlHash}`;
  const redis = getRedisClient();
  if (redis) {
    try {
      await redis.set(key, JSON.stringify(value), 'EX', ttlSec);
      return;
    } catch {
      // Fall back to memory
    }
  }

  pruneMemoryCache();
  memoryCache.set(key, {
    value,
    expiresAt: Date.now() + ttlSec * 1000,
  });
}

export async function addBlocklistHashesToRedis(
  urlHashes: string[],
  accountHashes: string[]
): Promise<void> {
  urlHashes.forEach((h) => memoryBlocklistUrls.add(h));
  accountHashes.forEach((h) => memoryBlocklistAccounts.add(h));

  const redis = getRedisClient();
  if (!redis) return;
  try {
    if (urlHashes.length > 0) {
      await redis.sadd('savesify:blocklist:urls', ...urlHashes);
    }
    if (accountHashes.length > 0) {
      await redis.sadd('savesify:blocklist:accounts', ...accountHashes);
    }
  } catch {
    // Persistent JSON blocklist handles durability when Redis is unavailable
  }
}

export async function isHashBlockedInRedis(
  urlHash: string,
  accountHash?: string
): Promise<boolean> {
  if (memoryBlocklistUrls.has(urlHash)) return true;
  if (accountHash && memoryBlocklistAccounts.has(accountHash)) return true;

  const redis = getRedisClient();
  if (!redis) return false;
  try {
    const urlHit = await redis.sismember('savesify:blocklist:urls', urlHash);
    if (urlHit === 1) return true;
    if (accountHash) {
      const accHit = await redis.sismember('savesify:blocklist:accounts', accountHash);
      if (accHit === 1) return true;
    }
  } catch {
    return false;
  }
  return false;
}

export async function pingStore(): Promise<{
  backend: 'redis' | 'memory';
  healthy: boolean;
  latencyMs: number;
}> {
  const start = Date.now();
  const redis = getRedisClient();
  if (redis) {
    try {
      const pong = await redis.ping();
      return {
        backend: 'redis',
        healthy: pong === 'PONG',
        latencyMs: Date.now() - start,
      };
    } catch {
      return {
        backend: 'memory',
        healthy: true,
        latencyMs: Date.now() - start,
      };
    }
  }
  return {
    backend: 'memory',
    healthy: true,
    latencyMs: Date.now() - start,
  };
}
