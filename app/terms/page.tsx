// Legal text: draft for lawyer review (do not display this comment publicly).
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms of Use | Savesify',
  description:
    'Terms governing your use of Savesify, permitted public-content archiving, intellectual property boundaries, and liability disclaimers.',
  pathname: '/terms',
});

export default function TermsPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Terms of Use', item: buildCanonicalUrl('/terms') },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'Terms of Use' }]} />

        <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
          Terms of Use
        </h1>
        <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
          Last updated {publicConfig.lastUpdated}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              1. Acceptance of terms
            </h2>
            <p>
              By accessing or using Savesify, you agree to these Terms of Use and our{' '}
              <Link
                href="/responsible-use"
                className="font-semibold text-[#e1306c] underline underline-offset-4"
              >
                Responsible Use Guidelines
              </Link>
              . If you do not agree, do not use the service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              2. Permitted use &amp; ownership confirmation
            </h2>
            <p>
              Savesify is intended exclusively for saving public Instagram content that
              you own or have explicit authorization from the rightsholder to save. You
              remain solely responsible for verifying rights and complying with
              applicable copyright laws and Instagram&apos;s Terms of Use.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              3. Prohibited conduct
            </h2>
            <ul className="list-disc space-y-1.5 ps-6 text-sm">
              <li>Attempting to access private accounts or login-protected content.</li>
              <li>Automated scraping, bulk harvesting, or bypassing rate limits.</li>
              <li>Removing watermarks, copyright notices, or creator attribution.</li>
              <li>
                Using the service to infringe copyright, privacy, or personality rights.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              4. No warranties &amp; limitation of liability
            </h2>
            <p>
              Savesify is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
              without warranties of any kind. To the fullest extent permitted by law,
              Savesify is not liable for indirect, incidental, or consequential damages,
              or for any misuse of saved media by users. See our full{' '}
              <Link
                href="/disclaimer"
                className="font-semibold text-[#e1306c] underline underline-offset-4"
              >
                Disclaimer
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              5. Changes &amp; contact
            </h2>
            <p>
              We may update these terms as our service evolves. Questions may be sent to{' '}
              <a
                href={`mailto:${publicConfig.contactEmail}`}
                className="font-semibold text-[#e1306c] underline underline-offset-4"
              >
                {publicConfig.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
