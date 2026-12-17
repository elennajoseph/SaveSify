import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { addToBlocklist } from '@/lib/blocklist';
import { checkRateLimit } from '@/lib/redis';
import { validatePublicInstagramUrl } from '@/lib/url-validator';

const RemovalRequestSchema = z.object({
  requesterName: z.string().trim().min(2).max(120),
  requesterEmail: z.string().trim().email().max(160),
  relationship: z.enum([
    'copyright_owner',
    'authorized_agent',
    'featured_individual',
    'brand_representative',
  ]),
  targetUrls: z.string().trim().max(2000).optional().default(''),
  targetAccount: z.string().trim().max(60).optional().default(''),
  reason: z.string().trim().min(10).max(2000),
  goodFaithDeclaration: z.literal(true),
  accuracyDeclaration: z.literal(true),
});

export async function POST(req: NextRequest) {
  const clientIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  const rate = await checkRateLimit(`removal:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Rate limit reached. Please try again in ${rate.resetInSec} seconds.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > 8192) {
      return NextResponse.json(
        { ok: false, message: 'Submission exceeds maximum size.' },
        { status: 413 }
      );
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Invalid JSON submission.' },
      { status: 400 }
    );
  }

  const parsed = RemovalRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message:
          'Please complete all required fields, provide a valid email, and confirm both declarations.',
      },
      { status: 400 }
    );
  }

  const rawLines = parsed.data.targetUrls
    .split(/[\n,\s]+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .slice(0, 20);

  const normalizedUrls: string[] = [];
  const accountHandles: string[] = [];

  for (const candidate of rawLines) {
    const validated = validatePublicInstagramUrl(candidate);
    if (validated.ok) {
      normalizedUrls.push(validated.value.normalizedUrl);
      if (validated.value.accountHandle) {
        accountHandles.push(validated.value.accountHandle);
      }
    }
  }

  const cleanAccount = parsed.data.targetAccount
    .replace(/^@/, '')
    .trim()
    .toLowerCase();
  if (cleanAccount && /^[a-z0-9._]{1,30}$/.test(cleanAccount)) {
    accountHandles.push(cleanAccount);
  }

  if (normalizedUrls.length === 0 && accountHandles.length === 0) {
    return NextResponse.json(
      {
        ok: false,
        message:
          'Provide at least one valid instagram.com / instagr.am URL or a valid Instagram account username.',
      },
      { status: 400 }
    );
  }

  const result = await addToBlocklist({ normalizedUrls, accountHandles });
  const referenceId = `RM-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

  return NextResponse.json({
    ok: true,
    referenceId,
    blockedUrlsCount: normalizedUrls.length,
    blockedAccountsCount: accountHandles.length,
    newlyAddedUrls: result.addedUrls,
    newlyAddedAccounts: result.addedAccounts,
    message:
      'Your removal request has been processed and the submitted URLs/accounts are now permanently blocked from Savesify lookups.',
  });
}
