"use client";

import React, { useEffect } from 'react';
import { useLocale } from 'next-intl';

/**
 * Client‑side provider to set document direction and optionally apply RTL styles.
 * This complements the server layout which sets dir and lang attributes.
 */
export default function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useLocale();
  useEffect(() => {
    const dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', dir);
  }, [locale]);
  return <>{children}</>;
}