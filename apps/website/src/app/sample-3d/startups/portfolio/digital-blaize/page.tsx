import React from 'react';
import type { Metadata } from 'next';
import VentureCaseStudyPage from '@/components/unslop/VentureCaseStudyPage';

export const metadata: Metadata = {
  title: 'Digital Blaize — Enterprise AI & Onboarding Case Study | DBERT',
  description: 'Containerized local code audit sandboxes achieving 60% load improvement across 500+ learners.',
  robots: { index: false, follow: false },
};

export default function SampleDigitalBlaizePage() {
  return (
    <VentureCaseStudyPage
      spec={{
        slug: 'digital-blaize',
        name: 'Digital Blaize',
        sector: 'Enterprise AI & Developer Upskilling',
        tagline:
          'Offline-first, containerized engineering onboarding sandboxes backed by local DBERT_AI code review pipelines across 6 technical domains.',
        externalUrl: 'https://digitalblaize.com/',
        externalLabel: 'digitalblaize.com',
        stats: [
          { label: 'Load improvement', value: '60%', sub: 'faster sandbox initialization & checks' },
          { label: 'Active learners', value: '500+', sub: 'onboarded across technical tracks' },
          { label: 'Training domains', value: '6 Tracks', sub: 'standardized repository templates' },
          { label: 'Time-to-PR', value: '15 Days', sub: '50% reduction in junior onboarding' },
        ],
        previewRows: [
          { label: 'Code Audit Engine', value: 'DBERT_AI local weights inference', accent: true },
          { label: 'Isolation Model', value: 'Ephemeral Docker dev containers' },
          { label: 'Scale Reached', value: '500+ active learners · 6 domains' },
          { label: 'Performance', value: '60% load improvement verified' },
        ],
        stackLine: 'Docker Sandboxes · DBERT_AI Local · CI Code Audits',
        challenge:
          'Needed a scalable, secure, offline-first internal onboarding platform capable of reviewing junior developer code submissions against production engineering standards without SaaS API leaks.',
        contribution:
          'DBERT provisioned containerized development sandboxes and integrated local DBERT_AI model weights to automate code reviews, linting verification, and structured competency checks.',
        outcome:
          'Improved runtime load times by 60%, onboarded 500+ learners across 6 domains, and cut onboarding timelines in half so engineers shipped compliant pull requests within 15 days.',
        metricsSummary: '60% Load Improvement · 500+ Learners · 6 Technical Domains',
      }}
    />
  );
}
