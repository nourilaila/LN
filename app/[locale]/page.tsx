import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import MaterialSwatch from '@/components/MaterialSwatch';
import LocaleProvider from '@/components/LocaleProvider';
import { projects } from '@/lib/projects';
import { useTranslations } from 'next-intl';

export default function HomePage() {
  const tHome = useTranslations('home');
  return (
    <LocaleProvider>
      <Header />
      <main>
        {/* Hero section */}
        <section className="min-h-[60vh] flex flex-col justify-center items-start px-6 py-16 bg-sand-50 relative overflow-hidden">
          <h1 className="text-4xl md:text-6xl font-heading mb-4 text-terracotta-900">
            {tHome('hero.title')}
          </h1>
          <h2 className="text-xl md:text-3xl font-heading mb-2 text-olive-900">
            {tHome('hero.subtitle')}
          </h2>
          <p className="max-w-xl text-lg mb-6">
            {tHome('hero.positioning')}
          </p>
        </section>
        {/* Selected Works */}
        <section id="works" className="px-6 py-12">
          <h2 className="text-3xl font-heading mb-6">{tHome('selectedWorks')}</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        </section>
        {/* Approach */}
        <section className="px-6 py-12 bg-bone-100">
          <h2 className="text-3xl font-heading mb-8">{tHome('approach.title')}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {(['craft', 'climate', 'culture'] as const).map((key) => (
              <div key={key} className="flex flex-col gap-4">
                <MaterialSwatch
                  label={tHome(`approach.pillars.${key}.title`)}
                  color={key === 'craft' ? '#DFA58F' : key === 'climate' ? '#586B4A' : '#7B3E2E'}
                />
                <p className="text-sm text-gray-800">
                  {tHome(`approach.pillars.${key}.description`)}
                </p>
              </div>
            ))}
          </div>
        </section>
        {/* Callout */}
        <section className="px-6 py-12 text-center">
          <p className="text-lg font-medium italic">
            {tHome('callout')}
          </p>
        </section>
      </main>
      <Footer />
    </LocaleProvider>
  );
}