import crypto from 'node:crypto';
import dns from 'node:dns/promises';
import net from 'node:net';

export type MediaToolKind =
  | 'video'
  | 'reels'
  | 'photo'
  | 'story'
  | 'profile_picture';

export interface ValidatedInstagramUrl {
  normalizedUrl: string;
  hostname: string;
  pathname: string;
  detectedKind: MediaToolKind;
  accountHandle?: string;
  shortcode?: string;
  urlHash: string;
}

const ALLOWED_HOSTNAMES = new Set([
  'instagram.com',
  'www.instagram.com',
  'm.instagram.com',
  'instagr.am',
  'www.instagr.am',
]);

const RESERVED_TOP_SEGMENTS = new Set([
  'explore',
  'accounts',
  'direct',
  'about',
  'legal',
  'developer',
  'developers',
  'directory',
  'privacy',
  'terms',
  'api',
  'graphql',
  'oauth',
  'login',
  'signup',
  'challenge',
  'emails',
]);

const USERNAME_REGEX = /^[a-zA-Z0-9._]{1,30}$/;
const SHORTCODE_REGEX = /^[a-zA-Z0-9_-]{4,64}$/;

/**
 * Generates a one-way SHA-256 digest so cache keys and rate-limit keys
 * never persist raw URLs or raw IP addresses.
 */
export function sha256Hex(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function isPrivateOrReservedIp(ip: string): boolean {
  const cleaned = ip.replace(/^\[|\]$/g, '').split('%')[0];
  const version = net.isIP(cleaned);
  if (version === 0) return true; // Fail closed on unparseable IP

  if (version === 4) {
    const octets = cleaned.split('.').map((n) => Number.parseInt(n, 10));
    if (octets.length !== 4 || octets.some((n) => Number.isNaN(n) || n < 0 || n > 255)) {
      return true;
    }
    const [a, b] = octets;
    if (a === 0) return true; // 0.0.0.0/8
    if (a === 10) return true; // 10.0.0.0/8
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
    if (a === 127) return true; // Loopback 127.0.0.0/8
    if (a === 169 && b === 254) return true; // Link-local / cloud metadata 169.254.0.0/16
    if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
    if (a === 192 && b === 168) return true; // 192.168.0.0/16
    if (a === 192 && b === 0 && octets[2] === 0) return true;
    if (a === 198 && (b === 18 || b === 19)) return true; // Benchmarking
    if (a >= 224) return true; // Multicast & reserved
    return false;
  }

  // IPv6 private, loopback, link-local, unique-local, IPv4-mapped
  const lower = cleaned.toLowerCase();
  if (
    lower === '::' ||
    lower === '::1' ||
    lower.startsWith('fe80:') ||
    lower.startsWith('fc') ||
    lower.startsWith('fd') ||
    lower.startsWith('ff')
  ) {
    return true;
  }
  if (lower.startsWith('::ffff:')) {
    const mappedV4 = lower.slice(7);
    return isPrivateOrReservedIp(mappedV4);
  }
  return false;
}

/**
 * Verifies at runtime that a hostname does not resolve to internal/private IPs (SSRF guard).
 */
export async function assertSafePublicHost(hostname: string): Promise<boolean> {
  const lowerHost = hostname.toLowerCase();
  if (!ALLOWED_HOSTNAMES.has(lowerHost)) {
    return false;
  }
  try {
    const records = await dns.lookup(lowerHost, { all: true, verbatim: true });
    if (!records || records.length === 0) return false;
    return records.every((record) => !isPrivateOrReservedIp(record.address));
  } catch {
    return false;
  }
}

export function isAllowedRedirectTarget(candidateUrl: string): boolean {
  try {
    const parsed = new URL(candidateUrl);
    if (parsed.protocol !== 'https:') return false;
    if (parsed.username || parsed.password || parsed.port) return false;
    return ALLOWED_HOSTNAMES.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function validatePublicInstagramUrl(
  rawInput: string,
  preferredKind?: MediaToolKind
): { ok: true; value: ValidatedInstagramUrl } | { ok: false; error: string } {
  const trimmed = rawInput.trim();
  if (!trimmed || trimmed.length > 512) {
    return {
      ok: false,
      error: 'Please paste a valid public Instagram link under 512 characters.',
    };
  }

  let withScheme = trimmed;
  if (/^(www\.|m\.)?(instagram\.com|instagr\.am)\//i.test(trimmed)) {
    withScheme = `https://${trimmed}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(withScheme);
  } catch {
    return {
      ok: false,
      error: 'That does not look like a valid URL. Paste a link from instagram.com or instagr.am.',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      ok: false,
      error: 'Only standard web links (https://) are accepted.',
    };
  }

  if (parsed.username || parsed.password || parsed.port) {
    return {
      ok: false,
      error: 'Links with credentials or custom ports are not allowed.',
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  if (net.isIP(hostname) !== 0 || !ALLOWED_HOSTNAMES.has(hostname)) {
    return {
      ok: false,
      error: 'Only public instagram.com or instagr.am links are supported.',
    };
  }

  const segments = parsed.pathname
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length === 0) {
    return {
      ok: false,
      error: 'Please paste a link to a specific public post, Reel, Story, Highlight, or profile.',
    };
  }

  const canonicalHost = hostname.includes('instagr.am') ? 'instagr.am' : 'www.instagram.com';
  let detectedKind: MediaToolKind = preferredKind || 'photo';
  let accountHandle: string | undefined;
  let shortcode: string | undefined;

  const first = segments[0].toLowerCase();

  if (first === 'reel' || first === 'reels') {
    const code = segments[1];
    if (!code || !SHORTCODE_REGEX.test(code)) {
      return { ok: false, error: 'Please paste a complete public Reel link.' };
    }
    detectedKind = 'reels';
    shortcode = code;
  } else if (first === 'tv') {
    const code = segments[1];
    if (!code || !SHORTCODE_REGEX.test(code)) {
      return { ok: false, error: 'Please paste a complete public Instagram video link.' };
    }
    detectedKind = 'video';
    shortcode = code;
  } else if (first === 'p') {
    const code = segments[1];
    if (!code || !SHORTCODE_REGEX.test(code)) {
      return { ok: false, error: 'Please paste a complete public Instagram post link.' };
    }
    detectedKind = preferredKind === 'video' ? 'video' : 'photo';
    shortcode = code;
  } else if (first === 'stories') {
    if (segments[1]?.toLowerCase() === 'highlights') {
      const highlightId = segments[2];
      if (!highlightId || !/^[a-zA-Z0-9_-]{3,64}$/.test(highlightId)) {
        return { ok: false, error: 'Please paste a complete public Highlight link.' };
      }
      detectedKind = 'story';
      shortcode = `highlights/${highlightId}`;
    } else {
      const username = segments[1];
      if (!username || !USERNAME_REGEX.test(username)) {
        return { ok: false, error: 'Please paste a valid public Story link.' };
      }
      detectedKind = 'story';
      accountHandle = username.toLowerCase();
      shortcode = segments[2] && SHORTCODE_REGEX.test(segments[2]) ? segments[2] : undefined;
    }
  } else if (first === 's' && segments[1]) {
    // Highlight share shortlinks (/s/<base64_id>)
    if (!SHORTCODE_REGEX.test(segments[1])) {
      return { ok: false, error: 'Please paste a valid public Highlight link.' };
    }
    detectedKind = 'story';
    shortcode = segments[1];
  } else if (segments.length === 1 && !RESERVED_TOP_SEGMENTS.has(first) && USERNAME_REGEX.test(segments[0])) {
    detectedKind = 'profile_picture';
    accountHandle = segments[0].toLowerCase();
  } else if (
    segments.length >= 2 &&
    USERNAME_REGEX.test(segments[0]) &&
    !RESERVED_TOP_SEGMENTS.has(first) &&
    (segments[1].toLowerCase() === 'p' || segments[1].toLowerCase() === 'reel')
  ) {
    // Pattern: instagram.com/<username>/p/<shortcode>/ or instagram.com/<username>/reel/<shortcode>/
    accountHandle = segments[0].toLowerCase();
    const code = segments[2];
    if (!code || !SHORTCODE_REGEX.test(code)) {
      return { ok: false, error: 'Please paste a complete public Instagram link.' };
    }
    shortcode = code;
    detectedKind = segments[1].toLowerCase() === 'reel' ? 'reels' : preferredKind || 'photo';
  } else {
    return {
      ok: false,
      error:
        'Unsupported Instagram link format. Paste a public post (/p/), Reel (/reel/), Story (/stories/), or profile link.',
    };
  }

  // Strip all query/tracking parameters (igshid, utm_*, etc.) during normalization
  const cleanPathname = `/${segments.join('/')}/`;
  const normalizedUrl = `https://${canonicalHost}${cleanPathname}`;

  return {
    ok: true,
    value: {
      normalizedUrl,
      hostname: canonicalHost,
      pathname: cleanPathname,
      detectedKind,
      accountHandle,
      shortcode,
      urlHash: sha256Hex(normalizedUrl),
    },
  };
}
