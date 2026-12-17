import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AdSlot } from '@/components/AdSlot';
import { DownloaderTool } from '@/components/DownloaderTool';
import { FaqAccordion } from '@/components/FaqAccordion';
import { GuidesCarousel } from '@/components/GuidesCarousel';
import { Icon3DBadge, type IconBadgeName } from '@/components/Icon3DBadge';
import { JsonLd } from '@/components/JsonLd';
import {
  FadeInBlock,
  HeroAura,
  StaggerGrid,
  StaggerItem,
} from '@/components/MotionPrimitives';
import { ToolIcon3D } from '@/components/ToolIcon3D';
import { BLOG_ARTICLES, HOME_FAQS, TOOL_TABS } from '@/lib/content';
import { buildCanonicalUrl, localizePath, type SupportedLocale } from '@/lib/i18n';
import { getUiDictionary } from '@/lib/translations';

const STEP_ICON_NAMES: IconBadgeName[] = ['copy', 'scan', 'download'];
const SAFEGUARD_ICON_NAMES: IconBadgeName[] = ['lock', 'clock', 'ban', 'shield'];

export function HomeView({ locale = 'en' }: { locale?: SupportedLocale }) {
  const dict = getUiDictionary(locale);
  const canonicalUrl = buildCanonicalUrl('/', locale);

  const webAppJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: dict.brand,
    url: canonicalUrl,
    inLanguage: locale,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    description: dict.hero.subheading,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: HOME_FAQS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={[webAppJsonLd, faqJsonLd]} />

      {/* Hero with atmospheric pink aura and paste workspace above the fold */}
      <section className="relative overflow-hidden pt-10 pb-14 lg:pt-14 lg:pb-18">
        <HeroAura />
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#e1306c] sm:text-sm">
              {dict.trustLine}
            </p>
            <h1 className="font-display text-balance-heading text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl dark:text-white">
              {dict.hero.headline}
            </h1>
            <p className="text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
              {dict.hero.subheading}
            </p>
          </div>

          <div className="mt-8">
            <DownloaderTool initialKind="video" />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <AdSlot slotId="home-below-hero" />
      </div>

      {/* Step-by-step How It Works */}
      <section className="border-t border-neutral-200 bg-white py-16 dark:border-neutral-800 dark:bg-[#080808]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <FadeInBlock className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
              {dict.sections.stepsTitle}
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
              {dict.sections.stepsSubtitle}
            </p>
          </FadeInBlock>

          <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-3">
            {dict.sections.steps.map((step, idx) => (
              <StaggerItem key={step.number}>
                <div className="surface-card h-full rounded-2xl p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#e1306c]/60">
                  <div className="flex items-center justify-between gap-3">
                    <Icon3DBadge
                      name={STEP_ICON_NAMES[idx] || 'copy'}
                      variant={idx === 1 ? 'pink' : 'black'}
                      size={42}
                    />
                    <span className="font-mono text-xs font-semibold text-[#e1306c] tabular-nums">
                      {step.number}.
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-neutral-950 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {step.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Dedicated Tool Pages Directory */}
      <section className="border-t border-neutral-200 py-16 dark:border-neutral-800">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <FadeInBlock className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                {dict.sections.directoryTitle}
              </h2>
              <p className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
                {dict.sections.directorySubtitle}
              </p>
            </div>
            <Link
              href={localizePath('/how-to', locale)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e1306c] hover:underline"
            >
              <span>{dict.sections.directoryCta}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </FadeInBlock>

          <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TOOL_TABS.map((tool, index) => (
              <StaggerItem key={tool.kind} className={index === 0 ? 'lg:col-span-2' : ''}>
                <Link
                  href={localizePath(tool.href, locale)}
                  className="surface-card group flex h-full items-start gap-4 rounded-2xl p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#e1306c]"
                >
                  <ToolIcon3D kind={tool.kind} size={50} active={index === 0} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-bold text-neutral-950 transition-colors group-hover:text-[#e1306c] dark:text-white dark:group-hover:text-[#ff5c93]">
                      {dict.sections.formatGuidePrefix} {dict.tool.tabs[tool.kind]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                      {dict.sections.formatGuideSuffix}
                    </p>
                  </div>
                  <ArrowRight
                    className="mt-1 h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#e1306c]"
                    aria-hidden="true"
                  />
                </Link>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Feature / Safeguards Asymmetric Grid */}
      <section className="border-t border-neutral-200 bg-white py-16 dark:border-neutral-800 dark:bg-[#080808]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <FadeInBlock className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
              {dict.sections.safeguardsTitle}
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
              {dict.sections.safeguardsSubtitle}
            </p>
          </FadeInBlock>

          <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-2">
            {dict.sections.safeguards.map((card, idx) => (
              <StaggerItem key={card.title}>
                <div className="surface-card h-full rounded-2xl p-6 transition-all duration-150 hover:border-[#e1306c]/60">
                  <Icon3DBadge
                    name={SAFEGUARD_ICON_NAMES[idx] || 'shield'}
                    variant={idx % 2 === 0 ? 'black' : 'pink'}
                    size={42}
                  />
                  <h3 className="mt-4 text-lg font-bold text-neutral-950 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {card.body}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Dynamic Guides & Topics Carousel */}
      <GuidesCarousel articles={BLOG_ARTICLES} />

      {/* Responsible Use Callout */}
      <section className="border-t border-neutral-200 bg-white py-16 dark:border-neutral-800 dark:bg-[#080808]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <FadeInBlock className="surface-card-pink rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-2xl space-y-2">
                <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                  {dict.sections.responsibleTitle}
                </h2>
                <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {dict.sections.responsibleBody}
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Link
                  href={localizePath('/responsible-use', locale)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-neutral-300 bg-white px-4 py-2 text-sm font-semibold text-neutral-950 whitespace-nowrap shrink-0 transition-colors hover:border-[#e1306c] dark:border-neutral-700 dark:bg-[#141414] dark:text-white dark:hover:border-[#e1306c]"
                >
                  {dict.sections.responsibleBtn}
                </Link>
                <Link
                  href={localizePath('/copyright-removal-request', locale)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#e1306c] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_24px_-8px_rgba(225,48,108,0.6)] transition-colors hover:bg-[#c8235b]"
                >
                  {dict.sections.removalBtn}
                </Link>
              </div>
            </div>
          </FadeInBlock>
        </div>
      </section>

      {/* Home FAQ Accordion */}
      <section className="border-t border-neutral-200 py-16 dark:border-neutral-800">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
              {dict.sections.faqTitle}
            </h2>
            <Link
              href={localizePath('/faq', locale)}
              className="text-sm font-semibold text-[#e1306c] hover:underline"
            >
              {dict.sections.faqViewAll}
            </Link>
          </div>
          <div className="mt-6">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}
