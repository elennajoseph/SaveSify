import Link from 'next/link';
import { localizePath, type SupportedLocale } from '@/lib/i18n';
import { getUiDictionary } from '@/lib/translations';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({
  items,
  locale = 'en',
}: {
  items: BreadcrumbItem[];
  locale?: SupportedLocale;
}) {
  const dict = getUiDictionary(locale);

  return (
    <nav
      aria-label="Breadcrumb"
      className="mb-6 text-xs text-neutral-500 dark:text-neutral-400"
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link
            href={localizePath('/', locale)}
            className="transition-colors hover:text-[#e1306c]"
          >
            {dict.breadcrumbs.home}
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <span aria-hidden="true">/</span>
            {item.href ? (
              <Link
                href={localizePath(item.href, locale)}
                className="transition-colors hover:text-[#e1306c]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-neutral-900 dark:text-white">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
