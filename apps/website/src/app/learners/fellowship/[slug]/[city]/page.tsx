import { notFound, permanentRedirect } from 'next/navigation';
import { GEO_CITIES, GEO_SHORT_DOMAIN_LABELS } from '@/data/geo_domains.config';

interface PageProps {
  params: Promise<{ slug: string; city: string }>;
}

export default async function FellowshipCityRedirectPage({ params }: PageProps) {
  const { slug, city } = await params;
  if (!GEO_SHORT_DOMAIN_LABELS[slug] || !GEO_CITIES[city]) {
    notFound();
  }
  permanentRedirect(`/learners/courses/${slug}/${city}`);
}
