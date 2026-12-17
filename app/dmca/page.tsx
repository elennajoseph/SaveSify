// Legal text: draft for lawyer review (do not display this comment publicly).
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'DMCA & Copyright Removal Policy | Savesify',
  description:
    'Read Savesify’s DMCA takedown procedure, blocklist enforcement, counter-notice instructions, and repeat-infringer policy.',
  pathname: '/dmca',
});

export default function DmcaPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'DMCA Policy', item: buildCanonicalUrl('/dmca') },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'DMCA Policy' }]} />

        <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
          DMCA &amp; Copyright Removal Procedure
        </h1>
        <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
          Last updated {publicConfig.lastUpdated}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>
            Savesify respects the intellectual property rights of creators, photographers,
            filmmakers, musicians, and brands. Because Savesify does not host, upload, or
            permanently store any user media, our primary copyright safeguard is a
            permanent URL and account blocklist that refuses lookups for designated works.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              1. How to submit a copyright removal notice
            </h2>
            <p>
              You may submit a removal request instantly using our{' '}
              <Link
                href="/copyright-removal-request"
                className="font-semibold text-[#e1306c] underline underline-offset-4"
              >
                Copyright Removal Request form
              </Link>{' '}
              or send a written notice to our designated copyright agent at{' '}
              <a
                href={`mailto:${publicConfig.legalEmail}`}
                className="font-semibold text-[#e1306c] underline underline-offset-4"
              >
                {publicConfig.legalEmail}
              </a>
              .
            </p>
            <p>Please include the following details under 17 U.S.C. § 512(c)(3):</p>
            <ul className="list-disc space-y-1.5 ps-6 text-sm">
              <li>
                Identification of the copyrighted work claimed to have been infringed.
              </li>
              <li>
                The exact public Instagram URL(s) or Instagram username(s) to be blocked.
              </li>
              <li>
                Your full name, email address, and relationship to the copyright owner.
              </li>
              <li>
                A statement of good-faith belief that the disputed use is not authorized
                by the copyright owner, its agent, or the law.
              </li>
              <li>
                A statement under penalty of perjury that the notice is accurate and that
                you are authorized to act on behalf of the owner.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              2. Prompt enforcement &amp; blocklist hashing
            </h2>
            <p>
              Valid requests submitted through our online form are hashed and added to
              our blocklist immediately, and any cached metadata for those links is
              ignored. Written email notices are processed within 24–48 business hours.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              3. Repeat-infringer policy
            </h2>
            <p>
              Although Savesify operates without user accounts, we enforce a strict
              repeat-infringer policy. Any IP range, network, or automated client that
              repeatedly attempts to look up blocked URLs, circumvent blocklists, or
              submit unauthorized private-account requests is subject to escalating rate
              limits and permanent access termination.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              4. Counter-notification procedure
            </h2>
            <p>
              If you believe a URL or account you own was blocked by mistake or
              misidentification, email{' '}
              <a
                href={`mailto:${publicConfig.legalEmail}`}
                className="font-semibold text-[#e1306c] underline underline-offset-4"
              >
                {publicConfig.legalEmail}
              </a>{' '}
              with proof of account ownership, the affected URL(s), and a statement under
              penalty of perjury explaining the error.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
