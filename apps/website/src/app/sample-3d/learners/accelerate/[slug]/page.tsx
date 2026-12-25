import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import UnslopAcceleratePage from '@/components/unslop/UnslopAcceleratePage';
import { ACCELERATE_DOMAINS } from '@/data/accelerateDomains';

export const dynamicParams = true;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const d = ACCELERATE_DOMAINS[slug];
  return {
    title: d ? `${d.name} — DBERT Accelerate` : 'DBERT Accelerate',
    description: d?.tagline || 'Applied intermediate engineering sprints (₹4,999).',
    robots: { index: false, follow: false },
  };
}

export default async function SampleAccelerateDomainPage({ params }: PageProps) {
  const { slug } = await params;
  if (!ACCELERATE_DOMAINS[slug]) {
    notFound();
  }
  return <UnslopAcceleratePage initialDomain={slug} />;
}
