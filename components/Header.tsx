'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useLocale } from '@/components/LocaleProvider';
import { ThemeToggle } from '@/components/ThemeToggle';
import { localizePath, stripLocalePrefix } from '@/lib/i18n';

export function Header() {
  const pathname = usePathname() || '/';
  const { locale, dict } = useLocale();
  const [mobileOpen, setMobileOpen] = useState(false);

  const normalizedPath = stripLocalePrefix(pathname);

  const navLinks = [
    { label: dict.nav.tools, href: '/instagram-video-downloader' },
    { label: dict.nav.howTo, href: '/how-to' },
    { label: dict.nav.guides, href: '/blog' },
    { label: dict.nav.faq, href: '/faq' },
    { label: dict.nav.responsibleUse, href: '/responsible-use' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/90 bg-white/90 backdrop-blur-md dark:border-neutral-800/90 dark:bg-[#050505]/90">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          href={localizePath('/', locale)}
          className="font-display text-xl font-bold tracking-tight text-neutral-950 whitespace-nowrap shrink-0 dark:text-white"
        >
          {dict.brand}
        </Link>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600 dark:text-neutral-300"
        >
          {navLinks.map((item) => {
            const active =
              normalizedPath === item.href || normalizedPath.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={localizePath(item.href, locale)}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-neutral-950 hover:underline hover:underline-offset-4 dark:hover:text-white ${
                  active ? 'font-semibold text-[#e1306c]' : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href={localizePath('/#tool-workspace', locale)}
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-xl bg-[#e1306c] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_8px_20px_-6px_rgba(225,48,108,0.55)] transition-colors hover:bg-[#c8235b]"
          >
            {dict.nav.openTool}
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-neutral-200 text-neutral-800 md:hidden dark:border-neutral-800 dark:text-neutral-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-white px-4 py-4 md:hidden dark:border-neutral-800 dark:bg-[#050505]"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={localizePath(item.href, locale)}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-neutral-900 hover:bg-neutral-100 dark:text-neutral-100 dark:hover:bg-neutral-900"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-3 dark:border-neutral-800">
              <LanguageSwitcher align="left" />
              <ThemeToggle compact />
            </div>

            <Link
              href={localizePath('/#tool-workspace', locale)}
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex min-h-[44px] items-center justify-center rounded-xl bg-[#e1306c] px-4 text-sm font-semibold text-white hover:bg-[#c8235b]"
            >
              {dict.nav.openTool}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
