import type { Metadata } from 'next';
import { publicConfig } from '@/lib/config';

/**
 * Multi-language subfolder localization (18 languages + hreflang + RTL support).
 * Default locale ('en') lives at '/', while localized versions live at '/<code>/...'.
 */
export const SUPPORTED_LOCALES = [
  'en',
  'es',
  'fr',
  'de',
  'pt',
  'it',
  'nl',
  'pl',
  'tr',
  'ru',
  'uk',
  'ar',
  'hi',
  'id',
  'ja',
  'ko',
  'zh',
  'vi',
] as const;

export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];
export const DEFAULT_LOCALE: SupportedLocale = 'en';

export const NON_DEFAULT_LOCALES = SUPPORTED_LOCALES.filter(
  (loc): loc is Exclude<SupportedLocale, 'en'> => loc !== 'en'
);

export interface LocaleMeta {
  code: SupportedLocale;
  nativeName: string;
  englishName: string;
  ogLocale: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALE_META: Record<SupportedLocale, LocaleMeta> = {
  en: { code: 'en', nativeName: 'English', englishName: 'English', ogLocale: 'en_US', dir: 'ltr' },
  es: { code: 'es', nativeName: 'Español', englishName: 'Spanish', ogLocale: 'es_ES', dir: 'ltr' },
  fr: { code: 'fr', nativeName: 'Français', englishName: 'French', ogLocale: 'fr_FR', dir: 'ltr' },
  de: { code: 'de', nativeName: 'Deutsch', englishName: 'German', ogLocale: 'de_DE', dir: 'ltr' },
  pt: { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', ogLocale: 'pt_BR', dir: 'ltr' },
  it: { code: 'it', nativeName: 'Italiano', englishName: 'Italian', ogLocale: 'it_IT', dir: 'ltr' },
  nl: { code: 'nl', nativeName: 'Nederlands', englishName: 'Dutch', ogLocale: 'nl_NL', dir: 'ltr' },
  pl: { code: 'pl', nativeName: 'Polski', englishName: 'Polish', ogLocale: 'pl_PL', dir: 'ltr' },
  tr: { code: 'tr', nativeName: 'Türkçe', englishName: 'Turkish', ogLocale: 'tr_TR', dir: 'ltr' },
  ru: { code: 'ru', nativeName: 'Русский', englishName: 'Russian', ogLocale: 'ru_RU', dir: 'ltr' },
  uk: { code: 'uk', nativeName: 'Українська', englishName: 'Ukrainian', ogLocale: 'uk_UA', dir: 'ltr' },
  ar: { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', ogLocale: 'ar_AR', dir: 'rtl' },
  hi: { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', ogLocale: 'hi_IN', dir: 'ltr' },
  id: { code: 'id', nativeName: 'Bahasa Indonesia', englishName: 'Indonesian', ogLocale: 'id_ID', dir: 'ltr' },
  ja: { code: 'ja', nativeName: '日本語', englishName: 'Japanese', ogLocale: 'ja_JP', dir: 'ltr' },
  ko: { code: 'ko', nativeName: '한국어', englishName: 'Korean', ogLocale: 'ko_KR', dir: 'ltr' },
  zh: { code: 'zh', nativeName: '简体中文', englishName: 'Chinese (Simplified)', ogLocale: 'zh_CN', dir: 'ltr' },
  vi: { code: 'vi', nativeName: 'Tiếng Việt', englishName: 'Vietnamese', ogLocale: 'vi_VN', dir: 'ltr' },
};

export function isSupportedLocale(value: string | undefined | null): value is SupportedLocale {
  if (!value) return false;
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getLocaleMeta(locale: SupportedLocale = DEFAULT_LOCALE): LocaleMeta {
  return LOCALE_META[locale] || LOCALE_META.en;
}

export function extractLocaleFromPath(pathname: string | null | undefined): SupportedLocale {
  if (!pathname) return DEFAULT_LOCALE;
  const firstSegment = pathname.split('/').filter(Boolean)[0];
  if (firstSegment && isSupportedLocale(firstSegment)) {
    return firstSegment;
  }
  return DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = clean.split('/').filter(Boolean);
  if (segments.length > 0 && isSupportedLocale(segments[0])) {
    const rest = segments.slice(1).join('/');
    return rest ? `/${rest}` : '/';
  }
  return clean === '/' ? '/' : clean.replace(/\/+$/, '') || '/';
}

export function localizePath(pathname: string, locale: SupportedLocale = DEFAULT_LOCALE): string {
  const [rawPath, hashPart] = pathname.split('#');
  const basePath = stripLocalePrefix(rawPath || '/');
  let target: string;

  if (locale === DEFAULT_LOCALE) {
    target = basePath;
  } else {
    target = basePath === '/' ? `/${locale}` : `/${locale}${basePath}`;
  }

  return hashPart ? `${target}#${hashPart}` : target;
}

export function buildCanonicalUrl(
  pathname: string,
  locale: SupportedLocale = DEFAULT_LOCALE
): string {
  const localized = localizePath(pathname, locale);
  const cleanPath = localized === '/' ? '' : localized;
  return `${publicConfig.siteUrl}${cleanPath}`;
}

export function buildHreflangAlternates(
  pathname: string,
  activeLocale: SupportedLocale = DEFAULT_LOCALE
): Metadata['alternates'] {
  const basePath = stripLocalePrefix(pathname);
  const canonical = buildCanonicalUrl(basePath, activeLocale);
  const languages: Record<string, string> = {};

  for (const loc of SUPPORTED_LOCALES) {
    languages[loc] = buildCanonicalUrl(basePath, loc);
  }
  languages['x-default'] = buildCanonicalUrl(basePath, DEFAULT_LOCALE);

  return {
    canonical,
    languages,
  };
}

export function buildPageMetadata({
  title,
  description,
  pathname,
  locale = DEFAULT_LOCALE,
  type = 'website',
}: {
  title: string;
  description: string;
  pathname: string;
  locale?: SupportedLocale;
  type?: 'website' | 'article';
}): Metadata {
  const canonical = buildCanonicalUrl(pathname, locale);
  const meta = getLocaleMeta(locale);

  return {
    title,
    description,
    alternates: buildHreflangAlternates(pathname, locale),
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: publicConfig.siteName,
      locale: meta.ogLocale,
      type,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}
