import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { Icon3DBadge } from '@/components/Icon3DBadge';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'About Savesify & Editorial Policy | Savesify',
  description:
    'Learn who runs Savesify, our editorial standards, privacy-by-design architecture, and how to contact our editorial and legal teams.',
  pathname: '/about',
});

export default function AboutPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'About', item: buildCanonicalUrl('/about') },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'About & Editorial Policy' }]} />

        <div className="space-y-4">
          <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            About Savesify &amp; our editorial policy
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Savesify is an independent web utility built to help creators, educators, and
            social teams archive public Instagram posts they own or have explicit
            permission to keep—without logins, browser tracking, or server-side media
            storage.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          <section className="surface-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3.5">
              <Icon3DBadge name="file-check" variant="pink" size={40} />
              <h2 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
                Editorial standards &amp; fact-checking
              </h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              Every device guide, format reference, and policy explainer on Savesify is
              reviewed by our editorial team before publication and updated whenever
              mobile browser workflows or platform guidelines change.
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300">
              <li>
                <strong className="text-neutral-950 dark:text-white">No misleading claims:</strong>{' '}
                We state clearly what public-link saving can and cannot do, and we never
                advertise private-account access.
              </li>
              <li>
                <strong className="text-neutral-950 dark:text-white">Accuracy dates:</strong>{' '}
                Tool pages and guides carry visible last-updated dates ({publicConfig.lastUpdated}).
              </li>
              <li>
                <strong className="text-neutral-950 dark:text-white">Editorial independence:</strong>{' '}
                Savesify is not affiliated with, endorsed by, or sponsored by Instagram or
                Meta Platforms, Inc.
              </li>
            </ul>
          </section>

          <section className="surface-card rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3.5">
              <Icon3DBadge name="shield" variant="black" size={40} />
              <h2 className="font-display text-2xl font-bold text-neutral-950 dark:text-white">
                Editorial team &amp; direct contacts
              </h2>
            </div>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
                <p className="text-base font-bold text-neutral-950 dark:text-white">
                  Maya Lin
                </p>
                <p className="text-xs font-medium text-[#e1306c]">
                  Technical Archiving Editor
                </p>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                  Oversees device saving instructions, container format accuracy, and
                  accessibility audits.
                </p>
              </div>
              <div className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
                <p className="text-base font-bold text-neutral-950 dark:text-white">
                  David Okafor
                </p>
                <p className="text-xs font-medium text-[#e1306c]">
                  Policy &amp; Compliance Lead
                </p>
                <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
                  Maintains rightsholder removal workflows, privacy minimization rules,
                  and consent standards.
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-neutral-200 pt-5 text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-300">
              <p>
                General &amp; privacy support:{' '}
                <a
                  href={`mailto:${publicConfig.contactEmail}`}
                  className="font-semibold text-[#e1306c] underline underline-offset-4"
                >
                  {publicConfig.contactEmail}
                </a>
              </p>
              <p className="mt-1">
                Copyright &amp; removal notices:{' '}
                <a
                  href={`mailto:${publicConfig.legalEmail}`}
                  className="font-semibold text-[#e1306c] underline underline-offset-4"
                >
                  {publicConfig.legalEmail}
                </a>{' '}
                or submit directly via our{' '}
                <Link
                  href="/copyright-removal-request"
                  className="font-semibold text-[#e1306c] underline underline-offset-4"
                >
                  Copyright Removal Request form
                </Link>
                .
              </p>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
