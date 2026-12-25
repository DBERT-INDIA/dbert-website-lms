import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import UnslopGeoRolePage from '@/components/unslop/UnslopGeoRolePage';
import { GEO_CITIES, GEO_ROLES } from '@/data/geo_domains.config';

export const dynamic = 'force-dynamic';

interface PageProps {
  params: Promise<{ role: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { role: slug } = await params;
  if (GEO_CITIES[slug]) {
    return {
      title: `AI & Engineering Jobs in ${GEO_CITIES[slug].shortName} | DBERT`,
      robots: { index: false, follow: false },
    };
  }
  if (GEO_ROLES[slug]) {
    return {
      title: `${GEO_ROLES[slug].title} Jobs in India | DBERT`,
      robots: { index: false, follow: false },
    };
  }
  return {
    title: 'Tech Jobs Across India | DBERT',
    robots: { index: false, follow: false },
  };
}

export default async function SampleJobsSlugDispatcher({ params }: PageProps) {
  const { role: slug } = await params;

  let cityData = GEO_CITIES[slug];
  let roleData = GEO_ROLES[slug];

  if (!cityData && !roleData) {
    const match = slug.match(/^([a-z-]+)-jobs-in-([a-z-]+)$/);
    if (match) {
      const [, rSlug, cSlug] = match;
      roleData = GEO_ROLES[rSlug];
      cityData = GEO_CITIES[cSlug];
    }
  }

  if (!cityData && !roleData) {
    notFound();
  }

  return <UnslopGeoRolePage roleData={roleData} cityData={cityData} />;
}
