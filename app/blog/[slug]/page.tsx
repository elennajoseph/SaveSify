import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { GuideImage } from '@/components/GuideImage';
import { JsonLd } from '@/components/JsonLd';
import { publicConfig } from '@/lib/config';
import { BLOG_ARTICLES } from '@/lib/content';
import { buildCanonicalUrl, buildPageMetadata } from '@/lib/i18n';

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((item) => item.slug === slug);
  if (!article) {
    return buildPageMetadata({
      title: 'Article Not Found | Savesify',
      description: 'The requested guide could not be found.',
      pathname: '/blog',
    });
  }
  return buildPageMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    pathname: `/blog/${article.slug}`,
    type: 'article',
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((item) => item.slug === slug);
  if (!article) {
    notFound();
  }

  const canonicalUrl = buildCanonicalUrl(`/blog/${article.slug}`);

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: publicConfig.siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: buildCanonicalUrl('/blog') },
      { '@type': 'ListItem', position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.seoDescription,
    datePublished: article.publishedIso,
    dateModified: article.publishedIso,
    mainEntityOfPage: canonicalUrl,
    author: {
      '@type': 'Person',
      name: article.authorName,
      jobTitle: article.authorRole,
    },
    publisher: {
      '@type': 'Organization',
      name: publicConfig.siteName,
      url: publicConfig.siteUrl,
    },
  };

  return (
    <>
      <JsonLd data={[breadcrumbJsonLd, articleJsonLd]} />
      <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
        <Breadcrumbs
          items={[
            { label: 'Guides', href: '/blog' },
            { label: article.title },
          ]}
        />

        <header className="space-y-4 border-b border-neutral-200 pb-8 dark:border-neutral-800">
          <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span className="font-semibold text-[#e1306c]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedIso}>{article.publishedAt}</time>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="font-display text-balance-heading text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            {article.title}
          </h1>

          <p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            {article.excerpt}
          </p>

          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Written by <strong className="text-neutral-900 dark:text-white">{article.authorName}</strong> ·{' '}
            {article.authorRole}
          </p>

          <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-950 dark:border-neutral-800">
            <GuideImage
              slug={article.slug}
              alt={article.imageAlt}
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        </header>

        <div className="mt-8 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950 dark:text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-neutral-700 dark:text-neutral-300"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <aside className="surface-card-pink mt-12 rounded-2xl p-6">
          <h2 className="text-base font-bold text-neutral-950 dark:text-white">
            Next steps
          </h2>
          <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
            <Link
              href={article.relatedToolHref}
              className="text-[#e1306c] underline underline-offset-4 hover:text-[#c8235b]"
            >
              {article.relatedToolLabel}
            </Link>
            <Link
              href="/blog"
              className="text-neutral-700 underline underline-offset-4 hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white"
            >
              All guides
            </Link>
          </div>
        </aside>
      </article>
    </>
  );
}
