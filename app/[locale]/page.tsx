import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { HomeView } from '@/components/HomeView';
import {
  NON_DEFAULT_LOCALES,
  buildPageMetadata,
  getLocaleMeta,
  isSupportedLocale,
} from '@/lib/i18n';
import { getUiDictionary } from '@/lib/translations';

export function generateStaticParams() {
  return NON_DEFAULT_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isSupportedLocale(locale) || locale === 'en') {
    return buildPageMetadata({
      title: 'Savesify – Save Public Instagram Posts Responsibly',
      description:
        'Save public Instagram videos, Reels, photos, Stories, and profile pictures you own or have permission to archive.',
      pathname: '/',
    });
  }

  const dict = getUiDictionary(locale);
  const meta = getLocaleMeta(locale);

  return buildPageMetadata({
    title: `${dict.brand} (${meta.nativeName}) – ${dict.hero.headline}`.slice(0, 60),
    description: dict.hero.subheading.slice(0, 155),
    pathname: '/',
    locale,
  });
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale) || locale === 'en') {
    notFound();
  }

  return <HomeView locale={locale} />;
}
