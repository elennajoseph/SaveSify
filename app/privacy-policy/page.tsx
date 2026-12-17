// Legal text: draft for lawyer review (do not display this comment publicly).
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy | Savesify',
  description:
    'Privacy-by-design policy explaining data minimization, zero media storage, short-lived hashed rate limits, and your GDPR/UK rights.',
  pathname: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Privacy Policy',
        item: buildCanonicalUrl('/privacy-policy'),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

        <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
          Effective &amp; last updated {publicConfig.lastUpdated}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>
            Savesify is engineered on a privacy-by-design model. We do not offer user
            accounts, we do not ask for Instagram credentials, we do not run third-party
            tracking pixels, and we never store downloaded photos or videos on our
            servers.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              1. Data we process &amp; data minimization
            </h2>
            <ul className="list-disc space-y-2 ps-6 text-sm">
              <li>
                <strong className="text-neutral-950 dark:text-white">Submitted public URLs:</strong>{' '}
                Used solely in memory to validate allowlisted domains, check our removal
                blocklist via a one-way SHA-256 hash, and fetch preview metadata. Full
                URLs are never written to logs.
              </li>
              <li>
                <strong className="text-neutral-950 dark:text-white">Network security &amp; rate limiting:</strong>{' '}
                To prevent abuse, we compute a short-lived cryptographic hash of the
                requester&apos;s IP address in Redis. Raw IP addresses are not retained
                beyond ephemeral rate-limit windows.
              </li>
              <li>
                <strong className="text-neutral-950 dark:text-white">Contact &amp; Removal forms:</strong>{' '}
                If you submit the Contact or Copyright Removal Request form, we process
                your name, email address, and message solely to handle your request.
              </li>
              <li>
                <strong className="text-neutral-950 dark:text-white">Optional performance telemetry:</strong>{' '}
                Only when you grant analytics consent do we accept anonymized Core Web
                Vitals (LCP, INP, CLS) with no cookies or user identifiers.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              2. Retention schedule
            </h2>
            <div className="surface-card overflow-x-auto rounded-2xl">
              <table className="w-full text-start text-sm">
                <thead className="bg-neutral-50 text-xs font-semibold text-neutral-700 dark:bg-[#111111] dark:text-neutral-300">
                  <tr>
                    <th className="px-4 py-3">Data category</th>
                    <th className="px-4 py-3">Maximum retention</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                  <tr>
                    <td className="px-4 py-3">Downloaded media files</td>
                    <td className="px-4 py-3 tabular-nums">0 seconds (never stored)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Hashed rate-limit keys</td>
                    <td className="px-4 py-3 tabular-nums">60 seconds</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Hashed public metadata cache</td>
                    <td className="px-4 py-3 tabular-nums">Up to 6 hours</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3">Hashed blocklist entries (DMCA)</td>
                    <td className="px-4 py-3">Permanent (for rightsholder protection)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              3. Your rights &amp; data requests
            </h2>
            <p>
              If you are located in the European Economic Area, the United Kingdom,
              Switzerland, or another jurisdiction granting data rights (access,
              correction, erasure, objection, or withdrawal of consent), contact us at{' '}
              <a
                href={`mailto:${publicConfig.contactEmail}`}
                className="font-semibold text-[#e1306c] underline underline-offset-4"
              >
                {publicConfig.contactEmail}
              </a>{' '}
              or update your browser preferences anytime using the{' '}
              <Link
                href="/cookie-policy"
                className="font-semibold text-[#e1306c] underline underline-offset-4"
              >
                Cookie Policy
              </Link>{' '}
              and footer consent link.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
