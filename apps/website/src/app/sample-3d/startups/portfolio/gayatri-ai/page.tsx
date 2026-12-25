import React from 'react';
import type { Metadata } from 'next';
import VentureCaseStudyPage from '@/components/unslop/VentureCaseStudyPage';

export const metadata: Metadata = {
  title: 'Gayatri AI — EdTech & Offline Multi-Agent Case Study | DBERT',
  description: 'Open-source offline multi-agent classroom simulator deployed across 10+ schools at zero recurring API cost.',
  robots: { index: false, follow: false },
};

export default function SampleGayatriAiPage() {
  return (
    <VentureCaseStudyPage
      spec={{
        slug: 'gayatri-ai',
        name: 'Gayatri AI',
        sector: 'EdTech & Open Source Multi-Agent Systems',
        tagline:
          'Lightweight, open-source multi-agent classroom simulation tools engineered to run reliably on standard school PCs with intermittent connectivity.',
        externalUrl: 'https://gayatridevi.ai/',
        externalLabel: 'gayatridevi.ai',
        stats: [
          { label: 'Schools deployed', value: '10+', sub: 'offline campus installations live' },
          { label: 'Recurring API bill', value: '₹0', sub: '100% local edge execution' },
          { label: 'Licensing model', value: 'Open Source', sub: 'MIT / community forkable stack' },
          { label: 'Hardware floor', value: 'Low Spec', sub: 'runs cleanly on classroom PCs' },
        ],
        previewRows: [
          { label: 'Execution Runtime', value: 'Offline multi-agent orchestrator', accent: true },
          { label: 'Cloud Dependency', value: 'Zero recurring external token fees' },
          { label: 'Field Footprint', value: '10+ local school labs active' },
          { label: 'Repository Access', value: 'github.com/Gayatri-Education' },
        ],
        stackLine: 'Local Multi-Agent Runtime · Quantized Models · Open Source',
        challenge:
          'Distributing hands-on multi-agent AI educational labs to local schools constrained by limited bandwidth and zero budget for metered commercial API calls.',
        contribution:
          'DBERT co-developed quantized local orchestration modules and memory-efficient agent scripts capable of running offline on commodity classroom desktop hardware.',
        outcome:
          'Deployed across 10+ schools with ₹0 ongoing API expenditure, letting students design, test, and debug multi-agent workflows locally.',
        metricsSummary: '10+ Schools Deployed · ₹0 API Costs · Open Source',
      }}
    />
  );
}
