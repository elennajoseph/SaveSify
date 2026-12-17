import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactForm } from '@/components/ContactForm';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'Contact Savesify Support & Privacy Team | Savesify',
  description:
    'Contact Savesify for general questions, bug reports, privacy requests, or editorial inquiries.',
  pathname: '/contact',
});

export default function ContactPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: buildCanonicalUrl('/contact') },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'Contact' }]} />

        <div className="space-y-4">
          <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            Contact Savesify
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Have a question, privacy inquiry, or bug report? Send us a message below or
            email{' '}
            <a
              href={`mailto:${publicConfig.contactEmail}`}
              className="font-semibold text-[#e1306c] underline underline-offset-4"
            >
              {publicConfig.contactEmail}
            </a>
            . For copyright takedowns, please use our dedicated{' '}
            <Link
              href="/copyright-removal-request"
              className="font-semibold text-[#e1306c] underline underline-offset-4"
            >
              Copyright Removal Request form
            </Link>
            .
          </p>
        </div>

        <div className="mt-8">
          <ContactForm />
        </div>
      </div>
    </>
  );
}
