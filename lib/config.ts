/**
 * Central application configuration and feature flags.
 * All secrets remain strictly server-side; only NEXT_PUBLIC_* values are exposed to the browser.
 */

const MAX_CACHE_TTL_SECONDS = 6 * 60 * 60; // Hard cap: 6 hours (21,600s)

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  const parsed = Number.parseInt(raw ?? '', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

export const publicConfig = {
  siteName: 'Savesify',
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.APP_URL ||
    'https://savesify.com'
  ).replace(/\/+$/, ''),
  enableAds: process.env.NEXT_PUBLIC_ENABLE_ADS === 'true',
  enableCmp: process.env.NEXT_PUBLIC_ENABLE_CMP !== 'false',
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'support@savesify.com',
  legalEmail: process.env.NEXT_PUBLIC_LEGAL_EMAIL || 'legal@savesify.com',
  lastUpdated: 'December 16, 2026',
  lastUpdatedIso: '2026-12-16',
} as const;

export const serverConfig = {
  redisUrl: process.env.REDIS_URL || '',
  enableLiveLookup: process.env.ENABLE_LIVE_LOOKUP === 'true',
  enableTurnstile: process.env.ENABLE_TURNSTILE === 'true',
  turnstileSecretKey: process.env.TURNSTILE_SECRET_KEY || '',
  rateLimitMaxRequests: parsePositiveInt(process.env.RATE_LIMIT_MAX_REQUESTS, 20),
  rateLimitWindowSec: parsePositiveInt(process.env.RATE_LIMIT_WINDOW_SEC, 60),
  // Enforce the 6-hour maximum metadata cache rule even if env specifies higher
  metadataCacheTtlSec: Math.min(
    parsePositiveInt(process.env.METADATA_CACHE_TTL_SEC, MAX_CACHE_TTL_SECONDS),
    MAX_CACHE_TTL_SECONDS
  ),
  blocklistFilePath: process.env.BLOCKLIST_FILE_PATH || './data/blocklist.json',
} as const;
