import React from 'react';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import { NextIntlClientProvider, useMessages } from 'next-intl';
import type { Metadata } from 'next';
import { locales, defaultLocale, loadMessages } from '@/lib/i18n';
import '../globals.css';

export const dynamic = 'error';

type Props = {
  children: React.ReactNode;
  params: { locale: string };
};

export async function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = params;
  if (!locales.includes(locale as any)) {
    return {};
  }
  const messages = await loadMessages(locale as any);
  return {
    title: messages.meta?.title ?? 'Laila Nouri',
    description: messages.meta?.description
  };
}

export default async function LocaleLayout({ children, params: { locale } }: Props) {
  // Validate locale
  if (!locales.includes(locale as any)) {
    notFound();
  }
  // Set locale for server components
  unstable_setRequestLocale(locale);
  const messages = await loadMessages(locale as any);
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const headingFont = locale === 'ar' ? 'font-arabicHeading' : 'font-heading';
  const bodyFont = locale === 'ar' ? 'font-arabicBody' : 'font-body';
  return (
    <html lang={locale} dir={dir} className={`${bodyFont}`}> {/* Set body font; heading font applied selectively in components */}
      <body className={dir === 'rtl' ? 'rtl' : 'ltr'}>
        <NextIntlClientProvider locale={locale} messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}