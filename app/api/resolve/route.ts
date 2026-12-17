import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isBlockedTarget } from '@/lib/blocklist';
import { getActiveMediaProvider, type MediaPreviewResult } from '@/lib/providers/media-provider';
import { checkRateLimit, getCachedMetadata, setCachedMetadata } from '@/lib/redis';
import { verifyTurnstileToken } from '@/lib/turnstile';
import {
  assertSafePublicHost,
  validatePublicInstagramUrl,
  type MediaToolKind,
} from '@/lib/url-validator';

const ResolveRequestSchema = z.object({
  url: z.string().trim().min(1).max(512),
  preferredKind: z
    .enum(['video', 'reels', 'photo', 'story', 'profile_picture'])
    .optional(),
  turnstileToken: z.string().max(2048).optional(),
});

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return req.headers.get('x-real-ip') || 'unknown';
}

export async function POST(req: NextRequest) {
  const contentLength = Number.parseInt(req.headers.get('content-length') || '0', 10);
  if (contentLength > 4096) {
    return NextResponse.json(
      { ok: false, code: 'invalid_request', message: 'Request payload is too large.' },
      { status: 413 }
    );
  }

  let body: unknown;
  try {
    const rawText = await req.text();
    if (rawText.length > 4096) {
      return NextResponse.json(
        { ok: false, code: 'invalid_request', message: 'Request payload is too large.' },
        { status: 413 }
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { ok: false, code: 'invalid_request', message: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = ResolveRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        code: 'invalid_url',
        message: 'Please paste a valid public Instagram link.',
      },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(req);

  // 1. Per-IP rate limiting (hashed key, short TTL)
  const rate = await checkRateLimit(clientIp);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        code: 'rate_limited',
        message: `Too many requests. Please wait ${rate.resetInSec} seconds before trying again.`,
      },
      {
        status: 429,
        headers: { 'Retry-After': String(rate.resetInSec) },
      }
    );
  }

  // 2. Bot protection check (Turnstile when enabled)
  const turnstile = await verifyTurnstileToken(parsed.data.turnstileToken, clientIp);
  if (!turnstile.verified) {
    return NextResponse.json(
      {
        ok: false,
        code: 'bot_check_failed',
        message: 'Human verification failed. Please complete the check and try again.',
      },
      { status: 403 }
    );
  }

  // 3. Strict URL allowlist validation
  const validated = validatePublicInstagramUrl(
    parsed.data.url,
    parsed.data.preferredKind as MediaToolKind | undefined
  );
  if (!validated.ok) {
    return NextResponse.json(
      { ok: false, code: 'invalid_url', message: validated.error },
      { status: 400 }
    );
  }

  // 4. SSRF DNS host check
  const safeHost = await assertSafePublicHost(validated.value.hostname);
  if (!safeHost) {
    return NextResponse.json(
      {
        ok: false,
        code: 'blocked',
        message: 'Could not verify a safe public destination for this link.',
      },
      { status: 400 }
    );
  }

  // 5. Rightsholder removal-request permanent blocklist check
  const blocked = await isBlockedTarget(
    validated.value.urlHash,
    validated.value.accountHandle
  );
  if (blocked) {
    return NextResponse.json(
      {
        ok: false,
        code: 'removed_by_rightsholder',
        message:
          'This URL or account has been permanently disabled at the request of the rightsholder.',
      },
      { status: 451 }
    );
  }

  // 6. Short-lived metadata cache check (max 6 hours)
  const cacheKey = `${validated.value.urlHash}:${validated.value.detectedKind}`;
  const cached = await getCachedMetadata<MediaPreviewResult>(cacheKey);
  if (cached) {
    return NextResponse.json({ ok: true, cached: true, data: cached });
  }

  // 7. Execute pluggable MediaProvider (StubDemoProvider by default)
  const provider = getActiveMediaProvider();
  const result = await provider.resolve(validated.value);

  if (!result.ok) {
    const statusMap: Record<string, number> = {
      private: 403,
      login_required: 403,
      deleted: 404,
      blocked: 422,
      removed_by_rightsholder: 451,
      rate_limited: 429,
      unsupported_type: 400,
      live_lookup_disabled: 503,
    };
    return NextResponse.json(result, {
      status: statusMap[result.code] || 400,
    });
  }

  await setCachedMetadata(cacheKey, result.data);

  return NextResponse.json({
    ok: true,
    cached: false,
    data: result.data,
  });
}
