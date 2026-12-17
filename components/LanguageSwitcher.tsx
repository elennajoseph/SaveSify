'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Check, ChevronDown, Globe, Search } from 'lucide-react';
import { useLocale } from '@/components/LocaleProvider';
import {
  LOCALE_META,
  SUPPORTED_LOCALES,
  localizePath,
  type SupportedLocale,
} from '@/lib/i18n';

export function LanguageSwitcher({
  compact = false,
  align = 'right',
}: {
  compact?: boolean;
  align?: 'left' | 'right';
}) {
  const { locale, meta, dict } = useLocale();
  const pathname = usePathname() || '/';
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredLocales = SUPPORTED_LOCALES.filter((code) => {
    if (!normalizedQuery) return true;
    const item = LOCALE_META[code];
    return (
      item.nativeName.toLowerCase().includes(normalizedQuery) ||
      item.englishName.toLowerCase().includes(normalizedQuery) ||
      item.code.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleSelect = (nextLocale: SupportedLocale) => {
    setOpen(false);
    setQuery('');
    const targetHref = localizePath(pathname, nextLocale);
    router.push(targetHref);
  };

  return (
    <div ref={containerRef} className="relative inline-block text-left">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`${dict.languageSwitcher.label}: ${meta.nativeName}`}
        className="inline-flex min-h-[36px] items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-neutral-900 whitespace-nowrap shrink-0 transition-colors hover:border-[#e1306c] dark:border-neutral-800 dark:bg-[#111111] dark:text-neutral-100 dark:hover:border-[#e1306c]"
      >
        <Globe className="h-3.5 w-3.5 text-[#e1306c]" aria-hidden="true" />
        <span>{compact ? meta.code.toUpperCase() : meta.nativeName}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-neutral-500 transition-transform duration-150 ${
            open ? 'rotate-180 text-[#e1306c]' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={dict.languageSwitcher.label}
          className={`absolute z-50 mt-2 w-72 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl dark:border-neutral-800 dark:bg-[#0d0d0d] ${
            align === 'right' ? 'end-0' : 'start-0'
          }`}
        >
          <div className="border-b border-neutral-200 p-2.5 dark:border-neutral-800">
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 start-2.5 h-3.5 w-3.5 -translate-y-1/2 text-neutral-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={dict.languageSwitcher.searchPlaceholder}
                autoFocus
                className="h-9 w-full rounded-lg border border-neutral-200 bg-neutral-50 pe-3 ps-8 text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#e1306c] focus:outline-none dark:border-neutral-800 dark:bg-[#141414] dark:text-white"
              />
            </div>
          </div>

          <ul
            role="listbox"
            aria-label={dict.languageSwitcher.label}
            className="max-h-72 overflow-y-auto p-1.5"
          >
            {filteredLocales.length === 0 ? (
              <li className="px-3 py-4 text-center text-xs text-neutral-500 dark:text-neutral-400">
                {dict.languageSwitcher.noResults}
              </li>
            ) : (
              filteredLocales.map((code) => {
                const item = LOCALE_META[code];
                const isSelected = code === locale;
                return (
                  <li key={code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleSelect(code)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-start text-xs transition-colors ${
                        isSelected
                          ? 'bg-[#e1306c]/12 font-semibold text-[#e1306c]'
                          : 'text-neutral-800 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-900'
                      }`}
                    >
                      <span className="flex min-w-0 flex-col">
                        <span className="truncate font-semibold">{item.nativeName}</span>
                        <span className="truncate text-[11px] text-neutral-500 dark:text-neutral-400">
                          {item.englishName} · {item.code.toUpperCase()}
                        </span>
                      </span>
                      {isSelected && (
                        <Check className="h-4 w-4 shrink-0 text-[#e1306c]" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
