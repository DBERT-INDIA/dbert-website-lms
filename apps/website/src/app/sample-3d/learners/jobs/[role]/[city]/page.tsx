import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import UnslopGeoRolePage from '@/components/unslop/UnslopGeoRolePage';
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
    title: r && c ? `${r.title} Jobs in ${c.shortName} | DBERT` : 'Jobs Not Found',
    robots: { index: false, follow: false },
  };
}

export default async function SampleJobCityPage({ params }: PageProps) {
  const { role, city } = await params;
  const roleData = GEO_ROLES[role];
  const cityData = GEO_CITIES[city];

  if (!roleData || !cityData) {
    notFound();
  }

  return <UnslopGeoRolePage roleData={roleData} cityData={cityData} />;
}
