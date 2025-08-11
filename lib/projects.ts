export interface Project {
  slug: string;
  title: string;
  location: string;
  year: string;
  category: 'residential' | 'hospitality' | 'retail';
  thumbnail: string;
  description: string;
  details?: {
    role: string;
    scope: string;
    constraints: string;
    outcome: string;
    pullQuote: string;
    spec: {
      dimensions: string;
      suppliers: string;
      finishes: string;
    };
  };
}

export const projects: Project[] = [
  {
    slug: '/projects/riad-renewal',
    title: 'Riad Renewal',
    location: 'Marrakech',
    year: '2024',
    category: 'hospitality',
    thumbnail:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    description:
      'Complete transformation of a historic riad into a boutique guesthouse blending traditional zellige craftsmanship with contemporary comfort.',
    details: {
      role: 'Lead Designer',
      scope: 'Complete transformation of a historic riad into a boutique guesthouse.',
      constraints: 'Preserving heritage and integrating sustainable materials.',
      outcome: 'A serene sanctuary that marries ancestral craftsmanship with modern comfort.',
      pullQuote: 'Every tile and arch whispers of stories past and present.',
      spec: {
        dimensions: '350 m²',
        suppliers: 'Local artisans, Zellige workshops',
        finishes: 'Terracotta, brass, olive wood'
      }
    }
  },
  {
    slug: '/projects/casablanca-loft',
    title: 'Casablanca Loft',
    location: 'Casablanca',
    year: '2023',
    category: 'residential',
    thumbnail:
      'https://images.unsplash.com/photo-1595526114035-49f3e26b976c?auto=format&fit=crop&w=800&q=80',
    description:
      'A light‑filled apartment refurbishment using limewashed walls and handmade brass fixtures to evoke coastal serenity.',
    details: {
      role: 'Interior Designer',
      scope: 'Renovation of a loft apartment to maximize light and spatial flow.',
      constraints: 'Budget limits and structural columns.',
      outcome: 'An airy home where Moroccan textures meet modern lines.',
      pullQuote: 'Light is the material; walls merely frame it.',
      spec: {
        dimensions: '120 m²',
        suppliers: 'Artisan brass smiths, local carpenters',
        finishes: 'Limewash, brass, cedar wood'
      }
    }
  },
  {
    slug: '/projects/andalusian-retreat',
    title: 'Andalusian Retreat',
    location: 'Seville',
    year: '2022',
    category: 'hospitality',
    thumbnail:
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80',
    description:
      'Conversion of a country house into a serene retreat, combining mud plaster walls with arched niches.',
    details: {
      role: 'Design Consultant',
      scope: 'Space planning, material palette and custom furnishings.',
      constraints: 'Extreme summer heat and conservation rules.',
      outcome: 'A cool haven that invites introspection and rest.',
      pullQuote: 'Silence is a luxury designed into every corner.',
      spec: {
        dimensions: '200 m²',
        suppliers: 'Local tile makers, reclaimed wood suppliers',
        finishes: 'Mud plaster, terracotta tiles, wrought iron'
      }
    }
  }
];