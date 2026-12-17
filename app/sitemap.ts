import type { MetadataRoute } from 'next';
import { publicConfig } from '@/lib/config';
import { BLOG_ARTICLES, TOOL_PAGES } from '@/lib/content';
import {
  DEFAULT_LOCALE,
  SUPPORTED_LOCALES,
  buildCanonicalUrl,
} from '@/lib/i18n';

function buildSitemapAlternates(pathname: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = buildCanonicalUrl(pathname, loc);
  }
  languages['x-default'] = buildCanonicalUrl(pathname, DEFAULT_LOCALE);
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(publicConfig.lastUpdatedIso);

  const baseEntries: Array<{
    path: string;
    priority: number;
    changeFrequency: 'weekly' | 'monthly' | 'daily';
    modified?: Date;
  }> = [
    { path: '/', priority: 1.0, changeFrequency: 'weekly' },
    ...Object.keys(TOOL_PAGES).map((slug) => ({
      path: `/${slug}`,
      priority: 0.9,
      changeFrequency: 'weekly' as const,
    })),
    { path: '/how-to', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/faq', priority: 0.8, changeFrequency: 'monthly' },
    { path: '/blog', priority: 0.8, changeFrequency: 'weekly' },
    ...BLOG_ARTICLES.map((article) => ({
      path: `/blog/${article.slug}`,
      priority: 0.7,
      changeFrequency: 'monthly' as const,
      modified: new Date(article.publishedIso),
    })),
    { path: '/about', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/status', priority: 0.5, changeFrequency: 'daily' },
    { path: '/responsible-use', priority: 0.7, changeFrequency: 'monthly' },
    { path: '/copyright-removal-request', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/dmca', priority: 0.6, changeFrequency: 'monthly' },
    { path: '/privacy-policy', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/cookie-policy', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/terms', priority: 0.5, changeFrequency: 'monthly' },
    { path: '/disclaimer', priority: 0.5, changeFrequency: 'monthly' },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const item of baseEntries) {
    const languages = buildSitemapAlternates(item.path);
    for (const locale of SUPPORTED_LOCALES) {
      entries.push({
        url: buildCanonicalUrl(item.path, locale),
        lastModified: item.modified || lastModified,
        changeFrequency: item.changeFrequency,
        priority: locale === DEFAULT_LOCALE ? item.priority : Math.max(0.4, item.priority - 0.1),
        alternates: {
          languages,
        },
      });
    }
  }

  return entries;
}
