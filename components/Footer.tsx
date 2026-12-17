'use client';

import Link from 'next/link';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useLocale } from '@/components/LocaleProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import { publicConfig } from '@/lib/config';
import { localizePath } from '@/lib/i18n';

export function Footer() {
  const { locale, dict } = useLocale();

  const toolLinks = [
    { label: `${dict.sections.formatGuidePrefix} ${dict.tool.tabs.video}`, href: '/instagram-video-downloader' },
    { label: `${dict.sections.formatGuidePrefix} ${dict.tool.tabs.reels}`, href: '/instagram-reels-downloader' },
    { label: dict.tool.tabs.photo, href: '/instagram-photo-downloader' },
    { label: dict.tool.tabs.story, href: '/instagram-story-downloader' },
    { label: dict.tool.tabs.profile_picture, href: '/instagram-profile-picture-downloader' },
  ];

  const resourceLinks = [
    { label: dict.nav.howTo, href: '/how-to' },
    { label: dict.nav.faq, href: '/faq' },
    { label: dict.nav.guides, href: '/blog' },
    { label: 'About & Editorial Policy', href: '/about' },
    { label: 'Contact Us', href: '/contact' },
    { label: 'Service Status', href: '/status' },
  ];

  const legalLinks = [
    { label: dict.nav.responsibleUse, href: '/responsible-use' },
    { label: dict.sections.removalBtn, href: '/copyright-removal-request' },
    { label: 'DMCA & Repeat Infringer Policy', href: '/dmca' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Cookie Policy', href: '/cookie-policy' },
    { label: 'Terms of Use', href: '/terms' },
    { label: 'Disclaimer', href: '/disclaimer' },
  ];

  const openConsentManager = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('savesify:open-consent'));
    }
  };

  return (
    <footer className="border-t border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#050505]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href={localizePath('/', locale)}
              className="font-display text-xl font-bold tracking-tight text-neutral-950 dark:text-white"
            >
              {dict.brand}
            </Link>
            <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {dict.footer.description}
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <LanguageSwitcher align="left" />
              <ThemeToggle compact />
            </div>
            <div>
              <button
                type="button"
                onClick={openConsentManager}
                className="text-xs font-medium text-neutral-600 underline underline-offset-4 hover:text-[#e1306c] dark:text-neutral-400 dark:hover:text-[#ff5c93]"
              >
                {dict.footer.cookieSettings}
              </button>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-neutral-950 dark:text-white">
              {dict.footer.toolsHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400">
              {toolLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localizePath(item.href, locale)}
                    className="transition-colors hover:text-[#e1306c]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-neutral-950 dark:text-white">
              {dict.footer.guidesHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400">
              {resourceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localizePath(item.href, locale)}
                    className="transition-colors hover:text-[#e1306c]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-neutral-950 dark:text-white">
              {dict.footer.legalHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={localizePath(item.href, locale)}
                    className="transition-colors hover:text-[#e1306c]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Full required Disclaimer notice */}
        <div className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
            Savesify is an independent service and is not affiliated with, endorsed by or
            sponsored by Instagram or Meta Platforms, Inc. Instagram is a trademark of its
            owner. Savesify does not host, store or own any Instagram content; all media
            remains the property of its creators and rightsholders. The tool is intended
            only for saving public content that you own or have explicit permission to use,
            in line with applicable law and Instagram&apos;s Terms of Use. You are solely
            responsible for how you use any file you save, including respecting copyright,
            privacy and personality rights. Savesify does not support private accounts,
            login-protected or restricted content, and will refuse such requests. We
            respond promptly to valid takedown and removal requests and may block URLs or
            accounts at a rightsholder&apos;s request. The service is provided &apos;as
            is&apos; without warranties; to the fullest extent permitted by law, Savesify
            is not liable for misuse, unavailable or changed content, or any loss arising
            from use of the site. Third-party advertising and links are outside our control.{' '}
            <Link
              href={localizePath('/contact', locale)}
              className="font-medium underline underline-offset-2 hover:text-[#e1306c]"
            >
              Contact us
            </Link>{' '}
            to report a problem or request removal.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
            <p>
              &copy; {new Date().getFullYear()} {publicConfig.siteName}.{' '}
              {dict.footer.allRightsReserved}
            </p>
            <p>
              {dict.footer.supportLabel}: {publicConfig.contactEmail} ·{' '}
              {dict.footer.removalLabel}: {publicConfig.legalEmail}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
