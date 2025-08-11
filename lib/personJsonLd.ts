/**
 * Helper to generate JSON‑LD for the Person schema.
 * Use this on pages where SEO for your personal profile is needed.
 */
export function generatePersonJsonLd({
  name,
  description,
  url,
  image,
  email,
  sameAs
}: {
  name: string;
  description?: string;
  url: string;
  image?: string;
  email?: string;
  sameAs?: string[];
}) {
  const data: Record<string, any> = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name,
    url
  };
  if (description) data.description = description;
  if (image) data.image = image;
  if (email) data.email = email;
  if (sameAs && sameAs.length) data.sameAs = sameAs;
  return data;
}