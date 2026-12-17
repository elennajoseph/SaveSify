import fs from 'node:fs/promises';
import path from 'node:path';
import { serverConfig } from '@/lib/config';
import { addBlocklistHashesToRedis, isHashBlockedInRedis } from '@/lib/redis';
import { sha256Hex } from '@/lib/url-validator';

interface BlocklistStore {
  urlHashes: string[];
  accountHashes: string[];
  updatedAt: string;
}

const DEFAULT_SEEDED_URLS = [
  'https://www.instagram.com/p/REMOVED_DEMO/',
  'https://www.instagram.com/reel/REMOVED_DEMO/',
];

const DEFAULT_SEEDED_ACCOUNTS = ['removed_demo_creator'];

function resolveSafeBlocklistPath(): string {
  const baseDir = process.cwd();
  const resolved = path.resolve(baseDir, serverConfig.blocklistFilePath);
  if (!resolved.startsWith(baseDir + path.sep)) {
    return path.resolve(baseDir, 'data', 'blocklist.json');
  }
  return resolved;
}

async function readStore(): Promise<BlocklistStore> {
  const filePath = resolveSafeBlocklistPath();
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw) as Partial<BlocklistStore>;
    return {
      urlHashes: Array.isArray(parsed.urlHashes) ? parsed.urlHashes : [],
      accountHashes: Array.isArray(parsed.accountHashes) ? parsed.accountHashes : [],
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return {
      urlHashes: DEFAULT_SEEDED_URLS.map((u) => sha256Hex(u)),
      accountHashes: DEFAULT_SEEDED_ACCOUNTS.map((a) => sha256Hex(a.toLowerCase())),
      updatedAt: new Date().toISOString(),
    };
  }
}

async function writeStore(store: BlocklistStore): Promise<void> {
  const filePath = resolveSafeBlocklistPath();
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(store, null, 2), 'utf8');
}

export async function isBlockedTarget(
  urlHash: string,
  accountHandle?: string
): Promise<boolean> {
  const accountHash = accountHandle ? sha256Hex(accountHandle.toLowerCase()) : undefined;

  if (await isHashBlockedInRedis(urlHash, accountHash)) {
    return true;
  }

  const store = await readStore();
  if (store.urlHashes.includes(urlHash)) return true;
  if (accountHash && store.accountHashes.includes(accountHash)) return true;
  return false;
}

export async function addToBlocklist({
  normalizedUrls = [],
  accountHandles = [],
}: {
  normalizedUrls?: string[];
  accountHandles?: string[];
}): Promise<{ addedUrls: number; addedAccounts: number }> {
  const store = await readStore();
  const urlSet = new Set(store.urlHashes);
  const accountSet = new Set(store.accountHashes);

  const newUrlHashes: string[] = [];
  const newAccountHashes: string[] = [];

  for (const url of normalizedUrls) {
    const h = sha256Hex(url);
    if (!urlSet.has(h)) {
      urlSet.add(h);
      newUrlHashes.push(h);
    }
  }

  for (const handle of accountHandles) {
    const clean = handle.replace(/^@/, '').trim().toLowerCase();
    if (!clean) continue;
    const h = sha256Hex(clean);
    if (!accountSet.has(h)) {
      accountSet.add(h);
      newAccountHashes.push(h);
    }
  }

  await writeStore({
    urlHashes: Array.from(urlSet),
    accountHashes: Array.from(accountSet),
    updatedAt: new Date().toISOString(),
  });

  await addBlocklistHashesToRedis(newUrlHashes, newAccountHashes);

  return {
    addedUrls: newUrlHashes.length,
    addedAccounts: newAccountHashes.length,
  };
}
