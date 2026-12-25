import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import UnslopCityProgramPage from '@/components/unslop/UnslopCityProgramPage';
import { GEO_CITIES, GEO_SHORT_DOMAIN_LABELS } from '@/data/geo_domains.config';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ slug: string; city: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, city } = await params;
  const domain = GEO_SHORT_DOMAIN_LABELS[slug] || slug;
  const cityName = GEO_CITIES[city]?.shortName || city;
  return {
    title: `${domain} Course & Fellowship in ${cityName} | DBERT`,
    robots: { index: false, follow: false },
  };
}

export default async function SampleCourseCityPage({ params }: PageProps) {
  const { slug, city } = await params;
  if (!GEO_SHORT_DOMAIN_LABELS[slug] || !GEO_CITIES[city]) {
    notFound();
  }
  return <UnslopCityProgramPage tier="fellowship" slug={slug} city={city} />;
}
