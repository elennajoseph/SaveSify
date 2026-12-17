import type { MediaToolKind } from '@/lib/url-validator';

const ALLOWED_HOSTS = new Set([
  'instagram.com',
  'www.instagram.com',
  'm.instagram.com',
  'instagr.am',
  'www.instagr.am',
]);

const RESERVED_SEGMENTS = new Set([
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

export interface LiveUrlCheck {
  state: 'empty' | 'valid' | 'invalid';
  detectedKind?: MediaToolKind;
  message: string;
}

/**
 * Pure client-safe URL validator and content-type detector for instant feedback.
 * Server-side API still performs full SSRF, DNS, and allowlist enforcement.
 */
export function inspectInstagramUrlClient(raw: string): LiveUrlCheck {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { state: 'empty', message: '' };
  }

  let candidate = trimmed;
  if (/^(www\.|m\.)?(instagram\.com|instagr\.am)\//i.test(trimmed)) {
    candidate = `https://${trimmed}`;
  }

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return {
      state: 'invalid',
      message: 'Enter a complete link from instagram.com or instagr.am.',
    };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return {
      state: 'invalid',
      message: 'Only standard https:// web links are accepted.',
    };
  }

  if (!ALLOWED_HOSTS.has(parsed.hostname.toLowerCase())) {
    return {
      state: 'invalid',
      message: 'Only public instagram.com or instagr.am links are supported.',
    };
  }

  const segments = parsed.pathname
    .split('/')
    .map((s) => s.trim())
    .filter(Boolean);

  if (segments.length === 0) {
    return {
      state: 'invalid',
      message: 'Include a specific post, Reel, Story, or public profile path.',
    };
  }

  const first = segments[0].toLowerCase();

  if (first === 'reel' || first === 'reels') {
    if (!segments[1]) {
      return { state: 'invalid', message: 'Paste the full /reel/ code in the link.' };
    }
    return {
      state: 'valid',
      detectedKind: 'reels',
      message: 'Detected public Reels link',
    };
  }

  if (first === 'tv') {
    if (!segments[1]) {
      return { state: 'invalid', message: 'Paste the full /tv/ video link.' };
    }
    return {
      state: 'valid',
      detectedKind: 'video',
      message: 'Detected public Video link',
    };
  }

  if (first === 'p') {
    if (!segments[1]) {
      return { state: 'invalid', message: 'Paste the full /p/ post code in the link.' };
    }
    return {
      state: 'valid',
      detectedKind: 'photo',
      message: 'Detected public Post / Carousel link',
    };
  }

  if (first === 'stories' || (first === 's' && Boolean(segments[1]))) {
    return {
      state: 'valid',
      detectedKind: 'story',
      message: 'Detected public Story / Highlight link',
    };
  }

  if (segments.length >= 2 && (segments[1].toLowerCase() === 'reel' || segments[1].toLowerCase() === 'p')) {
    const detected = segments[1].toLowerCase() === 'reel' ? 'reels' : 'photo';
    return {
      state: 'valid',
      detectedKind: detected,
      message: detected === 'reels' ? 'Detected public Reels link' : 'Detected public Post link',
    };
  }

  if (segments.length === 1 && !RESERVED_SEGMENTS.has(first) && /^[a-zA-Z0-9._]{1,30}$/.test(segments[0])) {
    return {
      state: 'valid',
      detectedKind: 'profile_picture',
      message: 'Detected public Profile Picture link',
    };
  }

  return {
    state: 'invalid',
    message: 'Link format is not a supported public post, Reel, Story, or profile.',
  };
}
