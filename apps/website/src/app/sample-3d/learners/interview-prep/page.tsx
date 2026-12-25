import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleColumns,
  EditorialLedger,
  TimelineRail,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'AI Technical Interview Preparation & System Design Audits | DBERT',
  description:
    '1-on-1 mock engineering panels, live coding drills, GitHub README & architecture reviews, and ATS keyword calibration.',
  robots: { index: false, follow: false },
};

const PREP_STEPS = [
  {
    num: '01',
    title: '1-on-1 Mock Technical Audits',
    description:
      'Schedule mock technical panels with practitioners receiving direct critique on runtime efficiency, system design trade-offs, and SQL query tuning.',
    meta: 'Live code & architecture review',
  },
  {
    num: '02',
    title: 'GitHub & Resume ATS Scoring',
    description:
      'Calibrate repositories, README documentation, LinkedIn headings, and impact statements to clear engineering ATS filters cleanly.',
    meta: 'Keyword & proof alignment',
  },
  {
    num: '03',
    title: 'System Design Question Banks',
    description:
      'Drill multi-agent coordination loops, pgvector HNSW retrieval scaling, and streaming SSE token cache architectures.',
    meta: 'AI systems depth',
  },
];

export default function SampleInterviewPrepPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Technical Interview Audit · Placement Readiness"
        title="Land your first AI or systems engineering role"
        description="Build the coding depth, GitHub presentation, and system-design articulation required to clear demanding technical interviews without failing automated ATS filters."
        primaryAction={{ label: 'Test resume with AI ATS scanner', href: '/learners/resume-checker' }}
        secondaryAction={{ label: 'Explore verified jobs board', href: '/learners/jobs' }}
        trustItems={['1-on-1 Practitioner Panels', 'Live Coding Drills', 'GitHub README Audits']}
        visual={
          <ProductPreviewFrame
            headerLeft="interview-prep · readiness rubric"
            headerRight="3-stage audit"
            rows={[
              { label: '01 · Mock Panels', value: 'Coding speed + SQL & system clarity', accent: true },
              { label: '02 · Code Drills', value: 'REST APIs · Python RAM limits · async loops' },
              { label: '03 · Repo Hygiene', value: 'Architecture diagrams · Benchmarks · Diffs' },
              { label: 'Automated Gate', value: 'Free ATS Keyword & Gap Scanner' },
            ]}
            codeLine="next: run /learners/resume-checker before partner referral"
          />
        }
      />

      <RuleColumns
        eyebrow="Key Preparation Tracks"
        title="Three concrete signal layers interviewers test"
        columns={3}
        items={[
          {
            tag: 'Pillar 01',
            title: 'Mock Interviews',
            body: '1-on-1 mock panel sessions with senior engineers focusing on live problem-solving and schema design.',
          },
          {
            tag: 'Pillar 02',
            title: 'Live Coding Drills',
            body: 'Real-time algorithm exercises covering REST endpoints, Python memory footprints, and structured parsing.',
          },
          {
            tag: 'Pillar 03',
            title: 'Portfolio Reviews',
            body: 'Exhaustive audits of active GitHub repositories, README documentation, flow diagrams, and commit cleanliness.',
          },
        ]}
      />

      <EditorialLedger
        eyebrow="Hiring Pipeline Strategy"
        title="Why generic project lists fail technical screening"
        subtitle="Recruiters test whether you can explain vector dimensionality, write clean SQL indices, and quantify throughput rather than recite tutorial names."
        action={{ label: 'Run free AI ATS scanner', href: '/learners/resume-checker' }}
        rows={[
          {
            title: 'Keyword Alignment',
            meta: 'ATS Filter Survival',
            description: 'Target precise production primitives (pgvector, CrewAI, SSE token caching, Docker) with measured proof rather than filler buzzwords.',
          },
          {
            title: 'Commit History Curation',
            meta: 'Git Signal Quality',
            description: 'Organize atomic commits, architecture ASCII/Mermaid diagrams, reproducible tests, and setup commands across READMEs.',
          },
          {
            title: 'Outcome Framing',
            meta: 'Quantified Latency & Scale',
            description: 'Frame every bullet around latency reductions, token cost savings, accuracy gains, and test coverage verified by code.',
          },
        ]}
      />

      <TimelineRail
        eyebrow="Career Acceleration Roadmap"
        title="Structured sequence from audit to partner referral"
        steps={PREP_STEPS}
      />

      <CtaBand
        eyebrow="Immediate Diagnostic"
        title="Score your current resume in 10 seconds with our free ATS scanner"
        subtitle="Or join our 2-month Applied Fellowship to graduate with real merged venture pull requests."
        primaryAction={{ label: 'Open AI resume scanner', href: '/learners/resume-checker' }}
        secondaryAction={{ label: 'Explore Fellowship ladder', href: '/learners/fellowship' }}
      />
    </div>
  );
}
