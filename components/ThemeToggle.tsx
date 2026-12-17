'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useLocale } from '@/components/LocaleProvider';
import { useTheme, type ThemeChoice } from '@/components/ThemeProvider';

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme } = useTheme();
  const { dict } = useLocale();

  const options: { value: ThemeChoice; label: string; Icon: typeof Sun }[] = [
    { value: 'light', label: dict.theme.light, Icon: Sun },
    { value: 'dark', label: dict.theme.dark, Icon: Moon },
    { value: 'system', label: dict.theme.auto, Icon: Monitor },
  ];

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex items-center gap-0.5 rounded-xl border border-neutral-200 bg-neutral-100 p-0.5 dark:border-neutral-800 dark:bg-[#111111]"
    >
      {options.map(({ value, label, Icon }) => {
        const active = theme === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            aria-pressed={active}
            title={`${label} theme`}
            className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              active
                ? 'bg-[#e1306c] text-white shadow-xs'
                : 'text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white'
            }`}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            {!compact && <span>{label}</span>}
          </button>
        );
      })}
    </div>
  );
}
