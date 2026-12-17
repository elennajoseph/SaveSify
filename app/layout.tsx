import type { Metadata } from 'next';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';
import { ConsentBanner } from '@/components/ConsentBanner';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { LocaleProvider } from '@/components/LocaleProvider';
import { ThemeProvider } from '@/components/ThemeProvider';
import { WebVitalsReporter } from '@/components/WebVitalsReporter';
import { publicConfig } from '@/lib/config';
import { NON_DEFAULT_LOCALES, buildHreflangAlternates } from '@/lib/i18n';

export const metadata: Metadata = {
  metadataBase: new URL(publicConfig.siteUrl),
  title: 'Savesify – Save Public Instagram Posts Responsibly',
  description:
    'Save public Instagram videos, Reels, photos, Stories, and profile pictures you own or have permission to archive. No login and no stored media.',
  alternates: buildHreflangAlternates('/'),
  openGraph: {
    title: 'Savesify – Save Public Instagram Posts Responsibly',
    description:
      'Save public Instagram videos, Reels, photos, Stories, and profile pictures you own or have permission to archive.',
    url: publicConfig.siteUrl,
    siteName: publicConfig.siteName,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Savesify – Save Public Instagram Posts Responsibly',
    description:
      'Save public Instagram videos, Reels, photos, Stories, and profile pictures you own or have permission to archive.',
  },
};

const LOCALE_AND_THEME_INIT_SCRIPT = `
(function(){
  try {
    var saved = localStorage.getItem('savesify-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var useDark = saved === 'dark' || (saved !== 'light' && prefersDark);
    if (useDark) document.documentElement.classList.add('dark');
    var supported = ${JSON.stringify(NON_DEFAULT_LOCALES)};
    var seg = window.location.pathname.split('/').filter(Boolean)[0];
    if (seg && supported.indexOf(seg) !== -1) {
      document.documentElement.lang = seg;
      document.documentElement.dir = seg === 'ar' ? 'rtl' : 'ltr';
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: publicConfig.siteName,
    url: publicConfig.siteUrl,
    email: publicConfig.contactEmail,
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: publicConfig.siteName,
    url: publicConfig.siteUrl,
    inLanguage: 'en',
  };

  return (
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: LOCALE_AND_THEME_INIT_SCRIPT }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[var(--bg-canvas)] font-sans text-[var(--text-primary)] antialiased"
      >
        <JsonLd data={[orgJsonLd, websiteJsonLd]} />
        <LocaleProvider>
          <ThemeProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
            <ConsentBanner />
            <WebVitalsReporter />
          </ThemeProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
