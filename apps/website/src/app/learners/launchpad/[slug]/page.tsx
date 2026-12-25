import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LaunchpadDomainView from '@/components/launchpad/LaunchpadDomainView';
import DomainEcosystemMesh from '@/components/programs/DomainEcosystemMesh';
import { LAUNCHPAD_DOMAINS } from '@/data/launchpadDomains';
import { buildProgramHubBreadcrumbSchema, buildProgramHubMetadata } from '@/lib/programHubSeo';

export async function generateStaticParams() {
  return Object.keys(LAUNCHPAD_DOMAINS).map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildProgramHubMetadata('launchpad', slug);
}

export default async function LaunchpadDomainSlugPage({ params }: PageProps) {
  const { slug } = await params;
  if (!LAUNCHPAD_DOMAINS[slug]) {
    notFound();
  }
  const breadcrumbSchema = buildProgramHubBreadcrumbSchema('launchpad', slug);

  return (
    <>
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      <LaunchpadDomainView initialDomain={slug} />
      <DomainEcosystemMesh domainSlug={slug} currentSurface="launchpad" />
    </>
  );
}
