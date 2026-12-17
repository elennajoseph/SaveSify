// Legal text: draft for lawyer review (do not display this comment publicly).
import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'Cookie Policy & Consent Mode | Savesify',
  description:
    'Learn how Savesify uses essential local storage, Google Consent Mode v2, and IAB TCF preferences before loading non-essential scripts.',
  pathname: '/cookie-policy',
});

export default function CookiePolicyPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Cookie Policy',
        item: buildCanonicalUrl('/cookie-policy'),
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'Cookie Policy' }]} />

        <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
          Cookie Policy &amp; Consent Choices
        </h1>
        <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
          Last updated {publicConfig.lastUpdated}
        </p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
          <p>
            Savesify minimizes cookies and browser storage. No advertising cookies or
            analytics scripts are loaded prior to affirmative user consent in the
            European Economic Area (EEA), the United Kingdom, and Switzerland.
          </p>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              1. Strictly necessary browser storage
            </h2>
            <ul className="list-disc space-y-1.5 ps-6 text-sm">
              <li>
                <code className="font-mono text-[#e1306c]">savesify-theme</code>: Stores
                your manual Light, Dark, or Auto color-scheme selection.
              </li>
              <li>
                <code className="font-mono text-[#e1306c]">savesify-cmp-consent-v2</code>:
                Records your Consent Management Platform preferences so we do not re-prompt
                you on every visit.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              2. Google Consent Mode v2 &amp; IAB TCF integration
            </h2>
            <p>
              Our consent banner initializes Google Consent Mode v2 defaults with{' '}
              <code className="font-mono text-sm">ad_storage</code>,{' '}
              <code className="font-mono text-sm">analytics_storage</code>,{' '}
              <code className="font-mono text-sm">ad_user_data</code>, and{' '}
              <code className="font-mono text-sm">ad_personalization</code> set to{' '}
              <code className="font-mono text-sm">denied</code> in EEA, UK, and Swiss
              regions until you choose otherwise. Advertising slots are disabled by
              default on this deployment.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-neutral-950 dark:text-white">
              3. Updating or withdrawing consent
            </h2>
            <p>
              You can change or withdraw your consent at any moment by clicking{' '}
              <strong className="text-neutral-950 dark:text-white">
                Cookie &amp; Privacy Settings
              </strong>{' '}
              in the website footer, or by clearing site storage in your browser settings.
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
