// Legal text: draft for lawyer review (do not display this comment publicly).
import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'Disclaimer | Savesify',
  description:
    'Independent service notice, creator ownership disclaimer, public-only policy, and limitation of liability for Savesify.',
  pathname: '/disclaimer',
});

export default function DisclaimerPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Disclaimer',
        item: buildCanonicalUrl('/disclaimer'),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'Disclaimer' }]} />

        <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
          Disclaimer
        </h1>
        <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
          Last updated {publicConfig.lastUpdated}
        </p>

        <div className="surface-card mt-8 rounded-2xl p-6 text-base leading-relaxed text-neutral-800 sm:p-8 dark:text-neutral-200">
          <p>
            Savesify is an independent service and is not affiliated with, endorsed by or
            sponsored by Instagram or Meta Platforms, Inc. Instagram is a trademark of its
            owner. Savesify does not host, store or own any Instagram content; all media
            remains the property of its creators and rightsholders. The tool is intended
            only for saving public content that you own or have explicit permission to use,
            in line with applicable law and Instagram&apos;s Terms of Use. You are solely
            responsible for how you use any file you save, including respecting copyright,
            privacy and personality rights. Savesify does not support private accounts,
            login-protected or restricted content, and will refuse such requests. We
            respond promptly to valid takedown and removal requests and may block URLs or
            accounts at a rightsholder&apos;s request. The service is provided &apos;as
            is&apos; without warranties; to the fullest extent permitted by law, Savesify
            is not liable for misuse, unavailable or changed content, or any loss arising
            from use of the site. Third-party advertising and links are outside our control.
            Contact us to report a problem or request removal.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
          <Link
            href="/contact"
            className="text-[#e1306c] underline underline-offset-4"
          >
            Contact Savesify
          </Link>
          <Link
            href="/copyright-removal-request"
            className="text-[#e1306c] underline underline-offset-4"
          >
            Submit Copyright Removal Request
          </Link>
        </div>
      </article>
    </>
  );
}
