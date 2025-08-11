"use client";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { submitContactForm } from '@/lib/actions/contact';
import { useTranslations, useLocale } from 'next-intl';
import LocaleProvider from '@/components/LocaleProvider';

export default function ContactPage() {
  const t = useTranslations('contact');
  const locale = useLocale();
  return (
    <LocaleProvider>
      <Header />
      <main className="px-6 py-12 max-w-2xl mx-auto">
        <h1 className="text-3xl font-heading mb-6">{t('title')}</h1>
        <form action={submitContactForm} className="space-y-4">
          <input type="hidden" name="company" className="hidden" autoComplete="off" />
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="name">{t('form.name')}</label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="w-full border border-bone-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-olive-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="email">{t('form.email')}</label>
            <input
              type="email"
              id="email"
              name="email"
              required
              className="w-full border border-bone-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-olive-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="projectType">{t('form.projectType')}</label>
            <input
              type="text"
              id="projectType"
              name="projectType"
              className="w-full border border-bone-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-olive-600"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="budget">{t('form.budget')}</label>
              <input
                type="text"
                id="budget"
                name="budget"
                className="w-full border border-bone-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-olive-600"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1" htmlFor="city">{t('form.city')}</label>
              <input
                type="text"
                id="city"
                name="city"
                className="w-full border border-bone-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-olive-600"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="timeline">{t('form.timeline')}</label>
            <input
              type="text"
              id="timeline"
              name="timeline"
              className="w-full border border-bone-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-olive-600"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1" htmlFor="message">{t('form.message')}</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              className="w-full border border-bone-100 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-olive-600"
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-terracotta-600 hover:bg-terracotta-900 text-bone-100 px-6 py-2 rounded focus:outline-none focus:ring-2 focus:ring-olive-600 transition"
          >
            {t('form.submit')}
          </button>
        </form>
      </main>
      <Footer />
    </LocaleProvider>
  );
}