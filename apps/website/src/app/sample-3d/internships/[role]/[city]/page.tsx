import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import UnslopGeoInternshipPage from '@/components/unslop/UnslopGeoInternshipPage';
import { GEO_CITIES, GEO_ROLES } from '@/data/geo_domains.config';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ role: string; city: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { role, city } = await params;
  const r = GEO_ROLES[role];
  const c = GEO_CITIES[city];
  return {
    title: r && c ? `${r.title} Internship in ${c.shortName} | DBERT` : 'Internship Not Found',
    robots: { index: false, follow: false },
  };
}

export default async function SampleInternshipCityPage({ params }: PageProps) {
  const { role, city } = await params;
  const roleData = GEO_ROLES[role];
  const cityData = GEO_CITIES[city];

  if (!roleData || !cityData) {
    notFound();
  }

  return <UnslopGeoInternshipPage roleData={roleData} cityData={cityData} />;
}
