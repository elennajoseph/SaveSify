import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const VitalsSchema = z.object({
  name: z.enum(['LCP', 'INP', 'CLS', 'FCP', 'TTFB']),
  value: z.number().min(0).max(120000),
  rating: z.enum(['good', 'needs-improvement', 'poor']),
  path: z.string().max(120),
});

/**
 * Privacy-first Core Web Vitals telemetry endpoint.
 * Accepts anonymous performance metrics without cookies, IPs, or personal identifiers.
 */
export async function POST(req: NextRequest) {
  try {
    const raw = await req.text();
    if (raw.length > 1024) {
      return NextResponse.json({ ok: false }, { status: 413 });
    }
    const parsed = VitalsSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
