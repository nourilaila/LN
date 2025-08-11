import Link from 'next/link';
import Image from 'next/image';
import React from 'react';

export interface ProjectCardProps {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: string;
  thumbnail: string;
}

export default function ProjectCard({ slug, title, location, year, thumbnail }: ProjectCardProps) {
  return (
    <Link
      href={slug}
      className="group block relative overflow-hidden rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-olive-600"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={thumbnail}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 640px) 50vw, 100vw"
        />
        <div className="absolute inset-0 bg-olive-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-0 left-0 right-0 p-4 text-bone-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="text-lg font-heading mb-1">{title}</h3>
          <p className="text-sm">{location} · {year}</p>
        </div>
      </div>
    </Link>
  );
}