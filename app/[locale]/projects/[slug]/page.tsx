import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PullQuote from '@/components/PullQuote';
import MaterialSwatch from '@/components/MaterialSwatch';
import { projects } from '@/lib/projects';
import Link from 'next/link';

interface Props {
  params: { locale: string; slug: string };
}

export async function generateStaticParams() {
  return projects.map((project) => {
    const slugSegments = project.slug.split('/').filter(Boolean);
    const last = slugSegments[slugSegments.length - 1];
    return { slug: last };
  });
}

export default function ProjectDetailPage({ params }: Props) {
  const slug = params.slug;
  // Build full slug path (without locale prefix)
  const fullSlug = '/projects/' + slug;
  const project = projects.find((p) => p.slug === fullSlug);
  if (!project || !project.details) {
    notFound();
  }
  const { title, location, year, details } = project;
  // Determine previous and next projects for navigation
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = projects[index - 1] ?? null;
  const nextProject = projects[index + 1] ?? null;
  return (
    <>
      <Header />
      <main className="px-6 py-12 max-w-3xl mx-auto">
        {/* Hero image */}
        <div className="relative w-full h-64 md:h-96 mb-8">
          <Image
            src={project.thumbnail}
            alt={title}
            fill
            className="object-cover rounded-lg shadow-sm"
          />
        </div>
        {/* Metadata */}
        <h1 className="text-3xl font-heading mb-2">{title}</h1>
        <p className="text-sm text-gray-700 mb-4">
          {location} · {year} · {details.role}
        </p>
        {/* Narrative */}
        <p className="mb-4 text-base leading-relaxed">{details.scope}</p>
        <p className="mb-4 text-base leading-relaxed">{details.constraints}</p>
        <p className="mb-8 text-base leading-relaxed">{details.outcome}</p>
        {/* Pull quote */}
        <PullQuote>{details.pullQuote}</PullQuote>
        {/* Materials */}
        <div className="my-8">
          <h2 className="text-2xl font-heading mb-4">Materials</h2>
          <div className="flex flex-wrap gap-4">
            {details.spec.finishes.split(',').map((finish) => (
              <MaterialSwatch key={finish.trim()} label={finish.trim()} color={
                finish.trim().toLowerCase().includes('terracotta')
                  ? '#DFA58F'
                  : finish.trim().toLowerCase().includes('brass')
                  ? '#B35E44'
                  : finish.trim().toLowerCase().includes('olive')
                  ? '#586B4A'
                  : '#2F3C2C'
              } />
            ))}
          </div>
        </div>
        {/* Specification sheet */}
        <div className="my-8 border-t border-bone-100 py-4">
          <h2 className="text-2xl font-heading mb-2">Specification</h2>
          <ul className="space-y-1 text-sm">
            <li><strong>Dimensions:</strong> {details.spec.dimensions}</li>
            <li><strong>Suppliers:</strong> {details.spec.suppliers}</li>
            <li><strong>Finishes:</strong> {details.spec.finishes}</li>
          </ul>
        </div>
        {/* Navigation */}
        <nav className="flex justify-between mt-12">
          {prevProject ? (
            <Link href={prevProject.slug} className="hover:underline">
              ← {prevProject.title}
            </Link>
          ) : <span />}
          {nextProject ? (
            <Link href={nextProject.slug} className="hover:underline">
              {nextProject.title} →
            </Link>
          ) : <span />}
        </nav>
      </main>
      <Footer />
    </>
  );
}