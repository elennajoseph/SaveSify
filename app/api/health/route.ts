import { NextResponse } from 'next/server';
import { serverConfig } from '@/lib/config';
import { pingStore } from '@/lib/redis';

export async function GET() {
  const store = await pingStore();
  return NextResponse.json(
    {
      status: 'ok',
      service: 'savesify',
      store,
      liveLookupEnabled: serverConfig.enableLiveLookup,
      metadataCacheMaxHours: Math.round(serverConfig.metadataCacheTtlSec / 3600),
      timestamp: new Date().toISOString(),
    },
    {
      headers: {
        'Cache-Control': 'no-store',
      },
    }
  );
}
