"use client";
import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/lib/projects';
import { useTranslations, useLocale } from 'next-intl';

const categoryKeys = ['all', 'residential', 'hospitality', 'retail'] as const;

export default function ProjectsPage() {
  const [selected, setSelected] = useState<'all' | 'residential' | 'hospitality' | 'retail'>('all');
  const t = useTranslations('projects.filter');
  const locale = useLocale();
  const filtered = selected === 'all' ? projects : projects.filter((p) => p.category === selected);
  return (
    <>
      <Header />
      <main className="px-6 py-12">
        <h1 className="text-3xl font-heading mb-6">Projects</h1>
        <div className="flex gap-3 mb-8">
          {categoryKeys.map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSelected(key)}
              className={`px-3 py-1 text-sm rounded-full border ${selected === key ? 'bg-olive-600 text-bone-100' : 'border-olive-600 text-olive-600 hover:bg-olive-600 hover:text-bone-100'}`}
            >
              {t(key)}
            </button>
          ))}
        </div>
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}