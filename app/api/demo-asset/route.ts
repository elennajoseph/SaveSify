import { NextRequest, NextResponse } from 'next/server';

const ALLOWED_KINDS = new Set(['video', 'reels', 'photo', 'story', 'profile_picture']);

function sanitizeCode(raw: string | null): string {
  return (raw || 'demo').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'demo';
}

/**
 * Streams a lightweight, clearly labeled sample preview file directly from memory.
 * Never writes or stores downloaded media on disk.
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawKind = searchParams.get('kind') || 'photo';
  const kind = ALLOWED_KINDS.has(rawKind) ? rawKind : 'photo';
  const code = sanitizeCode(searchParams.get('code'));
  const variant = sanitizeCode(searchParams.get('variant'));

  const isVideoDemo = kind === 'video' || kind === 'reels';

  if (isVideoDemo) {
    // Minimal valid ftyp/moov placeholder notice text payload when in stub demo mode
    const demoNoticeBytes = Buffer.from(
      `Savesify Demo Mode Sample (${kind.toUpperCase()} - ${code})\n` +
        'Live Instagram media downloads are disabled by default.\n' +
        'Configure an authorized MediaProvider and set ENABLE_LIVE_LOOKUP=true for live media.\n',
      'utf8'
    );
    return new NextResponse(demoNoticeBytes, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': `attachment; filename="savesify-demo-${kind}-${code}.txt"`,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  const label = kind.replace('_', ' ').toUpperCase();
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#000000"/>
      <stop offset="100%" stop-color="#19050d"/>
    </linearGradient>
  </defs>
  <rect width="1080" height="1080" fill="url(#bg)"/>
  <rect x="84" y="84" width="912" height="912" rx="48" fill="#050204" stroke="#E1306C" stroke-opacity="0.55" stroke-width="3"/>
  <rect x="148" y="160" width="200" height="46" rx="14" fill="#E1306C" fill-opacity="0.16" stroke="#E1306C"/>
  <text x="248" y="190" text-anchor="middle" font-family="sans-serif" font-size="20" font-weight="700" fill="#ff74a4">DEMO SAMPLE</text>
  <text x="148" y="340" font-family="sans-serif" font-size="56" font-weight="700" fill="#ffffff">Savesify ${label}</text>
  <text x="148" y="410" font-family="sans-serif" font-size="30" fill="#d4d4d4">Reference: ${code} (${variant})</text>
  <text x="148" y="510" font-family="sans-serif" font-size="26" fill="#a3a3a3">Public links only · No media stored on server</text>
  <text x="148" y="560" font-family="sans-serif" font-size="26" fill="#a3a3a3">Own content or explicit permission required</text>
</svg>`;

  return new NextResponse(svgContent, {
    status: 200,
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Content-Disposition': `attachment; filename="savesify-demo-${kind}-${code}.svg"`,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
