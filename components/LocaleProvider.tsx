'use client';

import { createContext, useContext, useEffect, useMemo } from 'react';
import { usePathname } from 'next/navigation';
import {
  DEFAULT_LOCALE,
  extractLocaleFromPath,
  getLocaleMeta,
  type LocaleMeta,
  type SupportedLocale,
} from '@/lib/i18n';
import { getUiDictionary, type UiDictionary } from '@/lib/translations';

interface LocaleContextValue {
  locale: SupportedLocale;
  meta: LocaleMeta;
  dict: UiDictionary;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: DEFAULT_LOCALE,
  meta: getLocaleMeta(DEFAULT_LOCALE),
  dict: getUiDictionary(DEFAULT_LOCALE),
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const locale = extractLocaleFromPath(pathname);

  useEffect(() => {
    const meta = getLocaleMeta(locale);
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
  }, [locale]);

  const value = useMemo<LocaleContextValue>(() => {
    const meta = getLocaleMeta(locale);
    const dict = getUiDictionary(locale);
    return { locale, meta, dict };
  }, [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
