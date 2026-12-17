'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { GuideImage } from '@/components/GuideImage';
import { useLocale } from '@/components/LocaleProvider';
import type { BlogArticle } from '@/lib/content';
import { localizePath } from '@/lib/i18n';

const AUTO_CYCLE_MS = 6500;

export function GuidesCarousel({ articles }: { articles: BlogArticle[] }) {
  const { locale, dict } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const count = articles.length;
  const current = articles[activeIndex] || articles[0];

  const goToIndex = useCallback(
    (nextIdx: number, explicitDir?: 1 | -1) => {
      if (count <= 1) return;
      const wrapped = ((nextIdx % count) + count) % count;
      setDirection(explicitDir ?? (wrapped >= activeIndex ? 1 : -1));
      setActiveIndex(wrapped);
    },
    [activeIndex, count]
  );

  const goPrev = useCallback(() => {
    goToIndex(activeIndex - 1, -1);
  }, [activeIndex, goToIndex]);

  const goNext = useCallback(() => {
    goToIndex(activeIndex + 1, 1);
  }, [activeIndex, goToIndex]);

  useEffect(() => {
    if (!isAutoPlaying || isHovered || shouldReduceMotion || count <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % count);
    }, AUTO_CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHovered, shouldReduceMotion, count]);

  if (!current) return null;

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(count).padStart(2, '0');

  return (
    <section
      aria-roledescription="carousel"
      aria-label={dict.guidesCarousel.title}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goPrev();
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goNext();
        }
      }}
      className="border-t border-neutral-200 py-16 dark:border-neutral-800"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top Row: Heading + Controls */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
              {dict.guidesCarousel.title}
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
              {dict.guidesCarousel.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="me-1 font-mono text-xs font-semibold text-neutral-500 tabular-nums dark:text-neutral-400">
              {formattedIndex} / {formattedTotal}
            </span>

            <button
              type="button"
              onClick={goPrev}
              aria-label={dict.guidesCarousel.prevSlide}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 transition-colors hover:border-[#e1306c] hover:text-[#e1306c] dark:border-neutral-800 dark:bg-[#111111] dark:text-white dark:hover:border-[#e1306c]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              aria-label={
                isAutoPlaying
                  ? dict.guidesCarousel.pauseAuto
                  : dict.guidesCarousel.playAuto
              }
              aria-pressed={!isAutoPlaying}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 transition-colors hover:border-[#e1306c] hover:text-[#e1306c] dark:border-neutral-800 dark:bg-[#111111] dark:text-white dark:hover:border-[#e1306c]"
            >
              {isAutoPlaying ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label={dict.guidesCarousel.nextSlide}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white text-neutral-900 transition-colors hover:border-[#e1306c] hover:text-[#e1306c] dark:border-neutral-800 dark:bg-[#111111] dark:text-white dark:hover:border-[#e1306c]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <Link
              href={localizePath('/blog', locale)}
              className="ms-1 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#e1306c] whitespace-nowrap shrink-0 hover:underline"
            >
              <span>{dict.guidesCarousel.viewAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Active Featured Carousel Card */}
        <div className="surface-card mt-8 overflow-hidden rounded-3xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={current.slug}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction * 20 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -20 }
              }
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid items-stretch lg:grid-cols-12"
            >
              {/* 4:3 High-Resolution Topic Image */}
              <Link
                href={localizePath(`/blog/${current.slug}`, locale)}
                className="group relative block aspect-[4/3] w-full overflow-hidden bg-neutral-950 lg:col-span-6 lg:aspect-auto lg:min-h-[360px]"
              >
                <GuideImage
                  slug={current.slug}
                  alt={current.imageAlt}
                  sizes="(max-width: 1024px) 100vw, 520px"
                  priority={activeIndex === 0}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />
                <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-xs font-medium text-white/90">
                  <span className="font-semibold text-[#ff5c93]">
                    {current.category}
                  </span>
                  <span className="font-mono tabular-nums">{current.readTime}</span>
                </div>
              </Link>

              {/* Editorial Topic Details */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="font-semibold text-[#e1306c]">
                      {current.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={current.publishedIso}>{current.publishedAt}</time>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{current.readTime}</span>
                  </div>

                  <h3 className="mt-3 font-display text-balance-heading text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
                    <Link
                      href={localizePath(`/blog/${current.slug}`, locale)}
                      className="transition-colors hover:text-[#e1306c]"
                    >
                      {current.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base dark:text-neutral-300">
                    {current.excerpt}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    By{' '}
                    <strong className="font-semibold text-neutral-900 dark:text-white">
                      {current.authorName}
                    </strong>{' '}
                    · {current.authorRole}
                  </p>

                  <Link
                    href={localizePath(`/blog/${current.slug}`, locale)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#e1306c] px-5 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_24px_-8px_rgba(225,48,108,0.6)] transition-colors hover:bg-[#c8235b]"
                  >
                    <span>{dict.guidesCarousel.readGuide}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Topic Thumbnail Selector Strip */}
        <div
          role="tablist"
          aria-label="Guide topics"
          className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {articles.map((article, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={article.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => goToIndex(idx)}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border text-start transition-all duration-150 ${
                  isSelected
                    ? 'border-[#e1306c] bg-[#e1306c]/8 shadow-[0_8px_20px_-10px_rgba(225,48,108,0.5)] dark:bg-[#e1306c]/14'
                    : 'border-neutral-200 bg-white hover:border-[#e1306c]/50 dark:border-neutral-800 dark:bg-[#0d0d0d] dark:hover:border-[#e1306c]/60'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950">
                  <GuideImage
                    slug={article.slug}
                    alt={article.imageAlt}
                    sizes="(max-width: 768px) 45vw, 200px"
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                  />
                  <span className="pointer-events-none absolute start-2.5 bottom-2 font-mono text-[11px] font-semibold text-white tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex-1 p-3">
                  <p className="text-[11px] font-semibold text-[#e1306c]">
                    {article.category}
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs font-semibold leading-snug text-neutral-950 dark:text-white">
                    {article.title}
                  </p>
                </div>

                {/* Progress bar on active slide */}
                <span
                  aria-hidden="true"
                  className="block h-0.5 w-full bg-neutral-200 dark:bg-neutral-800"
                >
                  {isSelected && (
                    <motion.span
                      key={`progress-${activeIndex}-${isAutoPlaying && !isHovered}`}
                      initial={{ scaleX: isAutoPlaying && !isHovered && !shouldReduceMotion ? 0 : 1 }}
                      animate={{ scaleX: 1 }}
                      transition={
                        isAutoPlaying && !isHovered && !shouldReduceMotion
                          ? { duration: AUTO_CYCLE_MS / 1000, ease: 'linear' }
                          : { duration: 0.15 }
                      }
                      style={{ transformOrigin: 'left' }}
                      className="block h-full w-full bg-[#e1306c]"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
