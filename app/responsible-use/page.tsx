// Legal text: draft for lawyer review (do not display this comment publicly).
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'Responsible Use Policy | Savesify',
  description:
    'Understand how to use Savesify lawfully: own content or explicit permission only, public links only, and respect for creator rights.',
  pathname: '/responsible-use',
});

export default function ResponsibleUsePage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Responsible Use',
        item: buildCanonicalUrl('/responsible-use'),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'Responsible Use' }]} />

        <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
          Responsible Use Guidelines
        </h1>
        <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
          Last updated {publicConfig.lastUpdated}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>
            Savesify is designed for creators, brand owners, educators, and researchers
            who need an ethical, reliable way to save public Instagram posts they own or
            have explicit authorization to archive. Using Savesify means agreeing to the
            boundaries below.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              1. Own content or explicit permission only
            </h2>
            <p>
              Do not download media created by someone else unless you hold the copyright,
              have written permission from the creator, or are relying on an explicit
              applicable license or statutory exception under local law.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              2. Public links only — never attempt private access
            </h2>
            <p>
              Savesify supports publicly accessible URLs only. We strictly prohibit any
              attempt to access private accounts, Close Friends stories, direct messages,
              or login-restricted material.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              3. Respect music licensing, privacy, and personality rights
            </h2>
            <p>
              Saving a video does not grant commercial sync rights for background music or
              publicity rights to use another person&apos;s likeness in advertising.
              Savesify intentionally excludes audio-only MP3 ripping of licensed tracks.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              4. No automated scraping or abuse
            </h2>
            <p>
              Automated bulk harvesting, bot traffic, and attempts to circumvent rate
              limits or blocklists are strictly prohibited and may result in permanent IP
              blocking.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              5. Rightsholder opt-out &amp; removal requests
            </h2>
            <p>
              If you are a creator or rightsholder and want your URLs or account blocked
              from Savesify permanently, submit a{' '}
              <Link
                href="/copyright-removal-request"
                className="font-semibold text-[#e1306c] underline underline-offset-4"
              >
                Copyright Removal Request
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
