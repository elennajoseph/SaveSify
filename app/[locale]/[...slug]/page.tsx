import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AboutPage from '@/app/about/page';
import BlogArticlePage from '@/app/blog/[slug]/page';
import BlogIndexPage from '@/app/blog/page';
import ContactPage from '@/app/contact/page';
import CookiePolicyPage from '@/app/cookie-policy/page';
import CopyrightRemovalRequestPage from '@/app/copyright-removal-request/page';
import DisclaimerPage from '@/app/disclaimer/page';
import DmcaPage from '@/app/dmca/page';
import FaqPage from '@/app/faq/page';
import HowToPage from '@/app/how-to/page';
import PrivacyPolicyPage from '@/app/privacy-policy/page';
import ResponsibleUsePage from '@/app/responsible-use/page';
import StatusPage from '@/app/status/page';
import TermsPage from '@/app/terms/page';
import { ToolPageView } from '@/components/ToolPageView';
import { BLOG_ARTICLES, TOOL_PAGES } from '@/lib/content';
import {
  NON_DEFAULT_LOCALES,
  buildPageMetadata,
  getLocaleMeta,
  isSupportedLocale,
} from '@/lib/i18n';
import { getUiDictionary } from '@/lib/translations';

type ToolSlug = keyof typeof TOOL_PAGES;

const STATIC_SLUGS = [
  'how-to',
  'faq',
  'blog',
  'about',
  'contact',
  'status',
  'responsible-use',
  'copyright-removal-request',
  'dmca',
  'privacy-policy',
  'cookie-policy',
  'terms',
  'disclaimer',
] as const;

export function generateStaticParams() {
  const params: Array<{ locale: string; slug: string[] }> = [];
  const toolSlugs = Object.keys(TOOL_PAGES);

  for (const locale of NON_DEFAULT_LOCALES) {
    for (const s of STATIC_SLUGS) {
      params.push({ locale, slug: [s] });
    }
    for (const t of toolSlugs) {
      params.push({ locale, slug: [t] });
    }
    for (const article of BLOG_ARTICLES) {
      params.push({ locale, slug: ['blog', article.slug] });
    }
  }
  return params;
}

function isToolSlug(slug: string): slug is ToolSlug {
  return slug in TOOL_PAGES;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isSupportedLocale(locale) || locale === 'en') {
    return {};
  }

  const joined = slug.join('/');
  const pathname = `/${joined}`;
  const dict = getUiDictionary(locale);
  const meta = getLocaleMeta(locale);

  if (slug.length === 1 && isToolSlug(slug[0])) {
    const data = TOOL_PAGES[slug[0]];
    return buildPageMetadata({
      title: `${data.seoTitle} (${meta.code.toUpperCase()})`.slice(0, 60),
      description: data.seoDescription,
      pathname,
      locale,
    });
  }

  if (slug.length === 2 && slug[0] === 'blog') {
    const article = BLOG_ARTICLES.find((a) => a.slug === slug[1]);
    if (article) {
      return buildPageMetadata({
        title: `${article.seoTitle} (${meta.code.toUpperCase()})`.slice(0, 60),
        description: article.seoDescription,
        pathname,
        locale,
        type: 'article',
      });
    }
  }

  const pageLabels: Record<string, { title: string; desc: string }> = {
    'how-to': {
      title: `${dict.nav.howTo} | ${dict.brand}`,
      desc: dict.hero.subheading,
    },
    faq: {
      title: `${dict.nav.faq} | ${dict.brand}`,
      desc: dict.hero.subheading,
    },
    blog: {
      title: `${dict.nav.guides} | ${dict.brand}`,
      desc: dict.hero.subheading,
    },
    about: {
      title: `About | ${dict.brand}`,
      desc: dict.footer.description,
    },
    contact: {
      title: `Contact | ${dict.brand}`,
      desc: dict.footer.description,
    },
    status: {
      title: `Status | ${dict.brand}`,
      desc: dict.footer.description,
    },
    'responsible-use': {
      title: `${dict.nav.responsibleUse} | ${dict.brand}`,
      desc: dict.sections.responsibleBody,
    },
    'copyright-removal-request': {
      title: `${dict.sections.removalBtn} | ${dict.brand}`,
      desc: dict.sections.responsibleBody,
    },
    dmca: {
      title: `DMCA | ${dict.brand}`,
      desc: dict.footer.description,
    },
    'privacy-policy': {
      title: `Privacy Policy | ${dict.brand}`,
      desc: dict.footer.description,
    },
    'cookie-policy': {
      title: `Cookie Policy | ${dict.brand}`,
      desc: dict.footer.description,
    },
    terms: {
      title: `Terms of Use | ${dict.brand}`,
      desc: dict.footer.description,
    },
    disclaimer: {
      title: `Disclaimer | ${dict.brand}`,
      desc: dict.footer.description,
    },
  };

  const chosen = pageLabels[joined];
  if (!chosen) {
    return {};
  }

  return buildPageMetadata({
    title: chosen.title.slice(0, 60),
    description: chosen.desc.slice(0, 155),
    pathname,
    locale,
  });
}

export default async function LocalizedCatchAllPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  if (!isSupportedLocale(locale) || locale === 'en') {
    notFound();
  }

  if (slug.length === 1) {
    const key = slug[0];
    if (isToolSlug(key)) {
      return <ToolPageView data={TOOL_PAGES[key]} locale={locale} />;
    }

    switch (key) {
      case 'how-to':
        return <HowToPage />;
      case 'faq':
        return <FaqPage />;
      case 'blog':
        return <BlogIndexPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'status':
        return <StatusPage />;
      case 'responsible-use':
        return <ResponsibleUsePage />;
      case 'copyright-removal-request':
        return <CopyrightRemovalRequestPage />;
      case 'dmca':
        return <DmcaPage />;
      case 'privacy-policy':
        return <PrivacyPolicyPage />;
      case 'cookie-policy':
        return <CookiePolicyPage />;
      case 'terms':
        return <TermsPage />;
      case 'disclaimer':
        return <DisclaimerPage />;
      default:
        notFound();
    }
  }

  if (slug.length === 2 && slug[0] === 'blog') {
    return <BlogArticlePage params={Promise.resolve({ slug: slug[1] })} />;
  }

  notFound();
}
