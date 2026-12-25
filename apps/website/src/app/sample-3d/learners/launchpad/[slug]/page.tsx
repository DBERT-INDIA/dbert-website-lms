import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import LaunchpadSampleClient from '@/app/sample-3d/launchpad/LaunchpadSampleClient';
import { LAUNCHPAD_DOMAINS } from '@/data/launchpadDomains';

export const dynamicParams = true;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const d = LAUNCHPAD_DOMAINS[slug];
  return {
    title: d ? `${d.name} — DBERT Launchpad` : 'DBERT Launchpad',
    description: d?.tagline || 'Zero-to-one engineering foundations (₹7,999).',
    robots: { index: false, follow: false },
  };
}

export default async function SampleLaunchpadDomainPage({ params }: PageProps) {
  const { slug } = await params;
  if (!LAUNCHPAD_DOMAINS[slug]) {
    notFound();
  }
  return <LaunchpadSampleClient initialDomain={slug} />;
}
