import { notFound, permanentRedirect } from 'next/navigation';
import { GEO_SHORT_DOMAIN_LABELS } from '@/data/geo_domains.config';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function SampleFellowshipSlugRedirectPage({ params }: PageProps) {
  const { slug } = await params;
  if (!GEO_SHORT_DOMAIN_LABELS[slug]) {
    notFound();
  }
  permanentRedirect(`/sample-3d/learners/courses/${slug}`);
}
