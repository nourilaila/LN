import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CVTimeline from '@/components/CVTimeline';
import { useTranslations, useLocale } from 'next-intl';
import Image from 'next/image';
import LocaleProvider from '@/components/LocaleProvider';

export default function AboutPage() {
  const t = useTranslations('about');
  const locale = useLocale();
  const cv = t.raw('cv') as any;
  const education = cv.education as any[];
  const experience = cv.experience as any[];
  const talks = cv.talks as any[];
  const awards = cv.awards as any[];
  return (
    <LocaleProvider>
      <Header />
      <main className="px-6 py-12 max-w-4xl mx-auto">
        <h1 className="text-3xl font-heading mb-6">{t('title')}</h1>
        {/* Portrait framed in arch */}
        <div className="mb-8 w-60 h-80 relative">
          <div className="absolute inset-0 rounded-t-full overflow-hidden shadow">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80"
              alt="Laila Nouri portrait"
              fill
              className="object-cover"
            />
          </div>
        </div>
        {/* Bio */}
        <p className="mb-4 text-base leading-relaxed">{t('shortBio')}</p>
        <p className="mb-8 text-base leading-relaxed">{t('statement')}</p>
        {/* CV timeline */}
        <CVTimeline
          sections={[
            { title: locale === 'ar' ? 'التعليم' : 'Education', items: education },
            { title: locale === 'ar' ? 'الخبرة' : 'Experience', items: experience },
            { title: locale === 'ar' ? 'المحاضرات' : 'Press & Talks', items: talks },
            { title: locale === 'ar' ? 'الجوائز' : 'Awards', items: awards }
          ]}
        />
      </main>
      <Footer />
    </LocaleProvider>
  );
}