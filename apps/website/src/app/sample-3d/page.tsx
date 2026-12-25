import type { Metadata } from 'next';
import { getFeaturedTracks, FELLOWSHIP_FEE } from '@/data/courses.config';
import Sample3DClient, { type FeaturedTrackSummary } from './Sample3DClient';

export const metadata: Metadata = {
  title: 'Sample 3D Studio Page',
  description:
    'Unslopped 3D sample of DBERT homepage — equity-based startup incubation, enterprise AI SaaS, and engineering career ladder.',
  alternates: {
    canonical: 'https://dbert.in/sample-3d',
  },
};

export default function Sample3DPage() {
  const featuredTracks: FeaturedTrackSummary[] = getFeaturedTracks().map((track) => ({
    slug: track.slug,
    title: track.name,
    desc: track.shortDescription,
    skills: track.technologies.slice(0, 4).map((t) => t.name),
    fee: FELLOWSHIP_FEE.formattedTotal,
  }));

  return <Sample3DClient featuredTracks={featuredTracks} />;
}
