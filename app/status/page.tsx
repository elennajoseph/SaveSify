import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig, serverConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';
import { pingStore } from '@/lib/redis';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildPageMetadata({
  title: 'Service Status & Safeguards | Savesify',
  description:
    'Live operational health for Savesify web routes, Redis cache/rate limiter, provider mode, and removal blocklist enforcement.',
  pathname: '/status',
});

export default async function StatusPage() {
  const store = await pingStore();

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Status', item: buildCanonicalUrl('/status') },
    ],
  };

  const rows = [
    {
      component: 'Web Application & API Routes',
      state: 'Operational',
      detail: 'Next.js App Router & strict URL validator active',
    },
    {
      component: 'Rate Limiter & Metadata Cache',
      state: store.healthy ? 'Operational' : 'Degraded',
      detail:
        store.backend === 'redis'
          ? `Redis connected (${store.latencyMs}ms) · Max cache TTL ${Math.round(serverConfig.metadataCacheTtlSec / 3600)}h`
          : `In-memory fallback active (${store.latencyMs}ms) · Max cache TTL ${Math.round(serverConfig.metadataCacheTtlSec / 3600)}h`,
    },
    {
      component: 'MediaProvider Mode',
      state: serverConfig.enableLiveLookup ? 'Live Provider Flag Enabled' : 'Demo Preview Mode',
      detail: serverConfig.enableLiveLookup
        ? 'ENABLE_LIVE_LOOKUP=true'
        : 'ENABLE_LIVE_LOOKUP=false (default safe demo mode)',
    },
    {
      component: 'Rightsholder Removal Blocklist',
      state: 'Enforced',
      detail: 'Submitted URLs and accounts permanently blocked',
    },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'Service Status' }]} />

        <div className="space-y-4">
          <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            Service status
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Real-time health check for Savesify core components. Automated JSON health
            checks are available at{' '}
            <code className="font-mono text-sm text-neutral-950 dark:text-white">
              /api/health
            </code>
            .
          </p>
        </div>

        <div className="surface-card mt-8 divide-y divide-neutral-200 rounded-2xl dark:divide-neutral-800">
          {rows.map((row) => (
            <div
              key={row.component}
              className="flex flex-wrap items-center justify-between gap-4 px-6 py-5"
            >
              <div>
                <h2 className="text-base font-bold text-neutral-950 dark:text-white">
                  {row.component}
                </h2>
                <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                  {row.detail}
                </p>
              </div>
              <span className="text-sm font-semibold text-[#e1306c] tabular-nums">
                {row.state}
              </span>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-neutral-600 dark:text-neutral-400">
          Notice an issue? Report it on the{' '}
          <Link
            href="/contact"
            className="font-semibold text-[#e1306c] underline underline-offset-4"
          >
            Contact page
          </Link>
          .
        </p>
      </div>
    </>
  );
}
