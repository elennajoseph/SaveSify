import type { MetadataRoute } from 'next';
import { publicConfig } from '@/lib/config';

export default function robots(): MetadataRoute.Robots {
  const commonDisallow = ['/api/'];

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: commonDisallow },
      { userAgent: 'GPTBot', allow: '/', disallow: commonDisallow },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow: commonDisallow },
      { userAgent: 'ClaudeBot', allow: '/', disallow: commonDisallow },
      { userAgent: 'PerplexityBot', allow: '/', disallow: commonDisallow },
      { userAgent: 'Google-Extended', allow: '/', disallow: commonDisallow },
      { userAgent: 'Applebot-Extended', allow: '/', disallow: commonDisallow },
      { userAgent: 'CCBot', allow: '/', disallow: commonDisallow },
    ],
    sitemap: `${publicConfig.siteUrl}/sitemap.xml`,
  };
}
