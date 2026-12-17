// Legal text: draft for lawyer review (do not display this comment publicly).
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { RemovalRequestForm } from '@/components/RemovalRequestForm';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'Copyright & Content Removal Request | Savesify',
  description:
    'Permanently block specific public Instagram URLs or an entire account username from Savesify lookups.',
  pathname: '/copyright-removal-request',
});

export default function CopyrightRemovalRequestPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Copyright Removal Request',
        item: buildCanonicalUrl('/copyright-removal-request'),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'Copyright Removal Request' }]} />

        <div className="space-y-4">
          <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            Copyright &amp; Content Removal Request
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Savesify does not host or store any Instagram media files. However,
            rightsholders and depicted individuals may use this form to permanently add
            specific URLs or an Instagram account handle to our lookup blocklist. Review
            our full{' '}
            <Link
              href="/dmca"
              className="font-semibold text-[#e1306c] underline underline-offset-4"
            >
              DMCA &amp; Removal Procedure
            </Link>
            .
          </p>
        </div>

        <div className="mt-8">
          <RemovalRequestForm />
        </div>
      </div>
    </>
  );
}
