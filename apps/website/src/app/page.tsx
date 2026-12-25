import React from 'react';
import type { Metadata } from 'next';
import HomeR3Shell from '@/components/home-r3/HomeR3Shell';

export const metadata: Metadata = {
  // `absolute` bypasses the "%s | DBERT" template in layout.tsx, which would
  // otherwise append a second brand suffix.
  title: { absolute: 'AI Venture Studio India — Incubation, SaaS & AI Careers | DBERT' },
  description:
    "DBERT is India's AI venture studio: equity-based startup incubation, enterprise AI products, and job-focused engineering programs. Built in Delhi NCR.",
  alternates: {
    canonical: 'https://dbert.in',
    types: {
      'text/markdown': 'https://dbert.in/md',
    },
  },
};

export default function HomePage() {
  return <HomeR3Shell />;
}
