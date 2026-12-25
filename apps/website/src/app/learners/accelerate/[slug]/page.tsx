import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import AccelerateDomainView from '@/components/accelerate/AccelerateDomainView';
import DomainEcosystemMesh from '@/components/programs/DomainEcosystemMesh';
import { ACCELERATE_DOMAINS } from '@/data/accelerateDomains';
import { buildProgramHubBreadcrumbSchema, buildProgramHubMetadata } from '@/lib/programHubSeo';

export async function generateStaticParams() {
  return Object.keys(ACCELERATE_DOMAINS).map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildProgramHubMetadata('accelerate', slug);
}

export default async function AccelerateDomainSlugPage({ params }: PageProps) {
  const { slug } = await params;
  if (!ACCELERATE_DOMAINS[slug]) {
    notFound();
  }
  const breadcrumbSchema = buildProgramHubBreadcrumbSchema('accelerate', slug);

  return (
    <>
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      <AccelerateDomainView initialDomain={slug} />
      <DomainEcosystemMesh domainSlug={slug} currentSurface="accelerate" />
    </>
  );
}
