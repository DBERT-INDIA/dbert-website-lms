import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { UnslopRemoteDetail } from '@/components/unslop/UnslopRemoteProgramPage';
import { GEO_CITIES, GEO_ROLES } from '@/data/geo_domains.config';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ domain: string; city: string }>;
}): Promise<Metadata> {
  const { domain, city } = await params;
  const r = GEO_ROLES[domain];
  const c = GEO_CITIES[city];
  return {
    title: r && c ? `${r.title} Remote Internship — ${c.shortName} | DBERT` : 'Remote Internship',
    robots: { index: false, follow: false },
  };
}

export default async function SampleRemoteInternshipCityPage({
  params,
}: {
  params: Promise<{ domain: string; city: string }>;
}) {
  const { domain, city } = await params;
  if (!GEO_ROLES[domain] || !GEO_CITIES[city] || city === 'remote') notFound();
  return <UnslopRemoteDetail kind="internships" domainSlug={domain} citySlug={city} />;
}
