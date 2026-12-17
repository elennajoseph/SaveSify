import Link from 'next/link';
import { Check, X } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { DownloaderTool } from '@/components/DownloaderTool';
import { FaqAccordion } from '@/components/FaqAccordion';
import { Icon3DBadge } from '@/components/Icon3DBadge';
import { JsonLd } from '@/components/JsonLd';
import { FadeInBlock, HeroAura } from '@/components/MotionPrimitives';
import { ToolIcon3D } from '@/components/ToolIcon3D';
import { publicConfig } from '@/lib/config';
import type { ToolPageData } from '@/lib/content';
import { buildCanonicalUrl, localizePath, type SupportedLocale } from '@/lib/i18n';

export function ToolPageView({
  data,
  locale = 'en',
}: {
  data: ToolPageData;
  locale?: SupportedLocale;
}) {
  const canonicalUrl = buildCanonicalUrl(`/${data.slug}`, locale);
  const homeUrl = buildCanonicalUrl('/', locale);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: data.h1,
        item: canonicalUrl,
      },
    ],
  };

  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: data.h1,
    url: canonicalUrl,
    inLanguage: locale,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    description: data.seoDescription,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd, webAppJsonLd, faqJsonLd]} />

      <div className="relative overflow-hidden">
        <HeroAura />
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
          <Breadcrumbs items={[{ label: data.h1 }]} locale={locale} />

          {/* H1 + 40-60 word direct answer with active 3D icon */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <ToolIcon3D kind={data.kind} size={60} active priority />
            <div className="max-w-3xl space-y-3">
              <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
                {data.h1}
              </h1>
              <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
                {data.directAnswer}
              </p>
              <p className="text-xs font-medium text-[#e1306c]">
                No login required · Public links only · Last updated {publicConfig.lastUpdated}
              </p>
            </div>
          </div>

          {/* Interactive tool above the fold */}
          <div className="mt-8">
            <DownloaderTool
              initialKind={data.kind}
              placeholder={data.inputPlaceholder}
              navigateTabs
            />
          </div>

          <AdSlot slotId={`tool-${data.kind}-top`} />

          {/* Question-style H2 sections */}
          <div className="mt-14 space-y-10">
            {data.sections.map((section) => (
              <FadeInBlock key={section.heading}>
                <section className="space-y-3">
                  <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-3xl text-base leading-relaxed text-neutral-600 dark:text-neutral-300"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              </FadeInBlock>
            ))}
          </div>

          {/* Device-specific steps */}
          <section className="mt-14 space-y-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
              How do you save public {data.tabLabel.toLowerCase()} files by device?
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {data.deviceSteps.map((block, idx) => (
                <div key={block.device} className="surface-card rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <Icon3DBadge
                      name={idx === 2 ? 'laptop' : 'smartphone'}
                      variant={idx === 1 ? 'pink' : 'black'}
                      size={38}
                    />
                    <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                      {block.device}
                    </h3>
                  </div>
                  <ol className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {block.steps.map((step, index) => (
                      <li key={step} className="flex gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#e1306c] tabular-nums">
                          0{index + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </section>

          {/* What this tool can and cannot do */}
          <section className="mt-14 space-y-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
              What this tool can and cannot do
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="surface-card-pink rounded-2xl p-6">
                <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                  Supported capabilities
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                  {data.canDo.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#e1306c]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="surface-card rounded-2xl p-6">
                <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                  Unsupported &amp; refused requests
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-neutral-700 dark:text-neutral-300">
                  {data.cannotDo.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X
                        className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* FAQ section */}
          <section className="mt-14 space-y-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
              Frequently asked questions
            </h2>
            <FaqAccordion items={data.faqs} />
          </section>

          {/* Internal links */}
          <section className="surface-card mt-12 rounded-2xl p-6">
            <h2 className="text-base font-bold text-neutral-950 dark:text-white">
              Related tools &amp; guides
            </h2>
            <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
              {data.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={localizePath(link.href, locale)}
                  className="text-[#e1306c] underline underline-offset-4 hover:text-[#c8235b]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
