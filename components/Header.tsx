"use client";
import Link from 'next/link';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useLocale, useTranslations } from 'next-intl';

export default function Header() {
  const locale = useLocale();
  const t = useTranslations('home');
  return (
    <header className="flex items-center justify-between py-4 px-6 bg-sand-50/70 backdrop-blur sticky top-0 z-50 border-b border-bone-100">
      <Link href={`/${locale}`} className="text-lg font-heading tracking-wide hover:text-terracotta-600">
        Laila&nbsp;Nouri
      </Link>
      <div className="flex items-center gap-6">
        <nav className="hidden md:flex gap-4 text-sm">
          <Link href={`/${locale}#works`} className="hover:underline underline-offset-4">
            {t('selectedWorks')}
          </Link>
          <Link href={`/${locale}/projects`} className="hover:underline underline-offset-4">
            Projects
          </Link>
          <Link href={`/${locale}/about`} className="hover:underline underline-offset-4">
            About
          </Link>
          <Link href={`/${locale}/journal`} className="hover:underline underline-offset-4">
            Journal
          </Link>
          <Link href={`/${locale}/contact`} className="hover:underline underline-offset-4">
            Contact
          </Link>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}