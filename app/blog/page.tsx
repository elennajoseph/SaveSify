import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { GuideImage } from '@/components/GuideImage';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { BLOG_ARTICLES } from '@/lib/content';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export const metadata: Metadata = buildPageMetadata({
  title: 'Guides & Editorial Resources | Savesify',
  description:
    'Practical guides on backing up your public Instagram content safely, understanding copyright and permission, and choosing media formats.',
  pathname: '/blog',
});

export default function BlogIndexPage() {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: buildCanonicalUrl('/blog') },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs items={[{ label: 'Guides' }]} />

        <div className="space-y-4">
          <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            Editorial guides &amp; creator archiving handbook
          </h1>
          <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            Clear, accurate guides on responsible social media archiving, copyright
            etiquette, and technical media formats.
          </p>
        </div>

        <div className="mt-10 space-y-6">
          {BLOG_ARTICLES.map((article, idx) => (
            <article
              key={article.slug}
              className="surface-card overflow-hidden rounded-2xl transition-colors hover:border-[#e1306c]/60 md:grid md:grid-cols-12"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-neutral-950 md:col-span-5 md:aspect-auto md:min-h-[240px]"
              >
                <GuideImage
                  slug={article.slug}
                  alt={article.imageAlt}
                  sizes="(max-width: 768px) 100vw, 360px"
                  priority={idx === 0}
                  className="transition-transform duration-300 hover:scale-[1.03]"
                />
              </Link>

              <div className="flex flex-col justify-between p-6 sm:p-7 md:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="font-semibold text-[#e1306c]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={article.publishedIso}>{article.publishedAt}</time>
                    <span aria-hidden="true">·</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl dark:text-white">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="transition-colors hover:text-[#e1306c]"
                    >
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-4 text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                  <span>
                    By {article.authorName} · {article.authorRole}
                  </span>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e1306c] hover:underline"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
