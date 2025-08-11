import { getRequestConfig } from 'next-intl/server';

export const locales = ['en', 'fr', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

/**
 * Load translations for a given locale. Messages live in the top‑level `messages` folder.
 */
export const loadMessages = async (locale: Locale) => {
  try {
    const messages = (await import(`../messages/${locale}.json`)).default;
    return messages;
  } catch (error) {
    throw new Error(`Unable to load messages for locale ${locale}`);
  }
};

// next‑intl server config function
export const getIntlConfig = getRequestConfig(async ({ locale }) => {
  return {
    messages: await loadMessages(locale as Locale)
  };
});