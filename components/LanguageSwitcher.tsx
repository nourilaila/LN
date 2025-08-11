"use client";

import { locales } from '@/lib/i18n';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import clsx from 'clsx';

/**
 * Render a list of locale links. Highlights the current locale.
 */
export default function LanguageSwitcher() {
  const pathname = usePathname();
  if (!pathname) return null;
  const segments = pathname.split('/').filter(Boolean);
  const currentLocale = locales.includes(segments[0] as any) ? segments[0] : null;
  // Base path after locale segment if present
  const basePath = currentLocale ? '/' + segments.slice(1).join('/') : pathname;
  return (
    <nav aria-label="Select language" className="flex gap-2 text-sm">
      {locales.map((locale) => {
        const href = `/${locale}${basePath.startsWith('/') ? basePath : '/' + basePath}`;
        const active = locale === currentLocale;
        return (
          <Link
            key={locale}
            href={href}
            className={clsx(
              'px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-olive-600',
              active ? 'text-terracotta-900 underline' : 'hover:text-olive-600'
            )}
            locale={false}
          >
            {locale.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}