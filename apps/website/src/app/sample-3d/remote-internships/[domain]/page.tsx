import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { UnslopRemoteDetail } from '@/components/unslop/UnslopRemoteProgramPage';
import { GEO_ROLES } from '@/data/geo_domains.config';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ domain: string }>;
}): Promise<Metadata> {
  const { domain } = await params;
  const r = GEO_ROLES[domain];
  return {
    title: r ? `${r.title} Remote Internship | DBERT` : 'Remote Internships',
    robots: { index: false, follow: false },
  };
}

export default async function SampleRemoteInternshipDomainPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const { domain } = await params;
  if (!GEO_ROLES[domain]) notFound();
  return <UnslopRemoteDetail kind="internships" domainSlug={domain} />;
}
