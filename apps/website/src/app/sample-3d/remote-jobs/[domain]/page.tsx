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
    title: r ? `Remote ${r.title} Jobs | DBERT` : 'Remote Jobs',
    robots: { index: false, follow: false },
  };
}

export default async function SampleRemoteJobDomainPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const { domain } = await params;
  if (!GEO_ROLES[domain]) notFound();
  return <UnslopRemoteDetail kind="jobs" domainSlug={domain} />;
}
