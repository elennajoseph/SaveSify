import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { checkRateLimit } from '@/lib/redis';

const ContactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  topic: z.enum(['general', 'bug', 'privacy', 'press']),
  message: z.string().trim().min(10).max(2000),
});

export async function POST(req: NextRequest) {
  const clientIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown';

  const rate = await checkRateLimit(`contact:${clientIp}`);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        message: `Please wait ${rate.resetInSec} seconds before sending another message.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > 4096) {
      return NextResponse.json({ ok: false, message: 'Message too large.' }, { status: 413 });
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, message: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = ContactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: 'Please fill out all fields with a valid email address.' },
      { status: 400 }
    );
  }

  const referenceId = `MSG-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;

  return NextResponse.json({
    ok: true,
    referenceId,
    message:
      'Thank you. Your inquiry has been received and assigned a reference number. We reply within 2 business days.',
  });
}
