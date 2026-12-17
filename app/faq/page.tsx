import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { FaqAccordion } from '@/components/FaqAccordion';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { HOME_FAQS, type FaqEntry } from '@/lib/content';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'Frequently Asked Questions | Savesify',
  description:
    'Answers about public-only Instagram saving, privacy, zero media storage, refusal messages, Demo Mode, and copyright removal requests.',
  pathname: '/faq',
});

const EXTRA_FAQS: FaqEntry[] = [
  ...HOME_FAQS,
  {
    question: 'Which Instagram URL domains are accepted?',
    answer:
      'Only canonical public links on instagram.com, www.instagram.com, m.instagram.com, and instagr.am are allowed. Any other domain, IP address, or off-allowlist redirect is rejected automatically.',
  },
  {
    question: 'Does Savesify log the URLs I paste or my IP address?',
    answer:
      'No. Full URLs are never logged. Cache and rate-limit keys use one-way cryptographic hashes that automatically expire.',
  },
  {
    question: 'What is the difference between Video, Reels, and Photo tools?',
    answer:
      'Each dedicated tool page pre-selects the matching media tab and explains the URL paths, typical aspect ratios, and device instructions specific to that format.',
  },
  {
    question: 'Can I use Savesify on a mobile phone without installing an app?',
    answer:
      'Yes. Savesify runs directly in Safari on iOS and Chrome or Firefox on Android with zero downloads or browser extensions.',
  },
];

export default function FaqPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'FAQ', item: buildCanonicalUrl('/faq') },
    ],
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: EXTRA_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd, faqJsonLd]} />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'FAQ' }]} />

        <div className="space-y-4">
          <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            Frequently asked questions
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Plain answers about how Savesify handles public Instagram links, privacy,
            caching, refusal states, and rightsholder removal requests.
          </p>
        </div>

        <div className="mt-8">
          <FaqAccordion items={EXTRA_FAQS} />
        </div>

        <div className="surface-card-pink mt-10 rounded-2xl p-6">
          <h2 className="text-base font-bold text-neutral-950 dark:text-white">
            Still have a question?
          </h2>
          <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300">
            Reach our support team via the{' '}
            <Link
              href="/contact"
              className="font-semibold text-[#e1306c] underline underline-offset-4"
            >
              Contact page
            </Link>{' '}
            or submit a{' '}
            <Link
              href="/copyright-removal-request"
              className="font-semibold text-[#e1306c] underline underline-offset-4"
            >
              Copyright Removal Request
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
