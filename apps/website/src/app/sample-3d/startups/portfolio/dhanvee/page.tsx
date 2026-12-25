import React from 'react';
import type { Metadata } from 'next';
import VentureCaseStudyPage from '@/components/unslop/VentureCaseStudyPage';

export const metadata: Metadata = {
  title: 'Dhanvee — Fintech & People-First Lending Case Study | DBERT',
  description: 'Full-stack Next.js 15 + Drizzle ORM + PostgreSQL fintech platform co-architected with DBERT Venture Studio.',
  robots: { index: false, follow: false },
};

export default function SampleDhanveePage() {
  return (
    <VentureCaseStudyPage
      spec={{
        slug: 'dhanvee',
        name: 'Dhanvee',
        sector: 'Fintech & People-First Lending',
        tagline:
          'Transparent, jargon-free P2P lending beta featuring an explainable AI credit simulator, Drizzle + PostgreSQL ledger, and multi-city engineering recruitment.',
        externalUrl: 'https://dhanvee.info/',
        externalLabel: 'dhanvee.info',
        stats: [
          { label: 'LMS role tracks', value: '4 Tracks', sub: 'live verified internship pipelines' },
          { label: 'Active tech hubs', value: '7 Cities', sub: '28 city-role acquisition pages' },
          { label: 'Core simulator', value: 'AI Credit', sub: 'explainable EMI & score clarity' },
          { label: 'Release state', value: 'Beta Live', sub: 'borrower & retail lender journeys' },
        ],
        previewRows: [
          { label: 'Web Platform', value: 'Next.js 15 App Router SSR', accent: true },
          { label: 'Ledger Schema', value: 'Drizzle ORM · PostgreSQL' },
          { label: 'Talent Pipeline', value: '4 Live Role Tracks on DBERT LMS' },
          { label: 'Regional Footprint', value: '7 Hub Cities · Beta Production' },
        ],
        stackLine: 'Next.js 15 · Drizzle ORM · PostgreSQL · TypeScript',
        challenge:
          'Borrowers and retail lenders needed a transparent, jargon-free P2P lending beta with instant EMI clarity, explainable credit scoring, and a structured engineering and growth talent pipeline across 7 Indian tech hubs.',
        contribution:
          'DBERT co-architected the Next.js 15 + Drizzle ORM + PostgreSQL platform, built the interactive AI credit simulator and beta onboarding workflows, and integrated a 4-track internship pipeline directly with DBERT LMS.',
        outcome:
          'Shipped a full-stack fintech beta (dhanvee.info) with live borrower and lender journeys, 28 city-role landing pages, and continuous vetted contributor sourcing on lms.dbert.in.',
        metricsSummary: '4 Live Role Tracks on LMS · 7 Hub Cities · AI Credit Simulator · Beta Live',
      }}
    />
  );
}
