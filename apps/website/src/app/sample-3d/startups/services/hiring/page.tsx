import React from 'react';
import { pageMetadata } from '@/lib/seo';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  RuleStatStrip,
  TimelineRail,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/startups/services/hiring');

const steps = [
  {
    num: '01',
    title: 'Talent pool filtration',
    description:
      'Filter our directory of 1,500+ evaluated learners and 465+ certified fellows by commit velocity and live repo architecture.',
    meta: '48h Match',
  },
  {
    num: '02',
    title: '15-day alignment sprint',
    description:
      'Selected candidates run a zero-cost 15-day trial sprint directly inside your schema, API framework, and codebase.',
    meta: 'Zero Risk',
  },
  {
    num: '03',
    title: 'Contract & onboarding',
    description:
      'Verify SHA-256 credential serial IDs, execute NDAs, and onboard directly with zero agency commission fees.',
    meta: '0% Fee',
  },
  {
    num: '04',
    title: 'Continuous studio backing',
    description:
      'Optional access to our AI Hiring Suite for automated resume scoring and plagiarism audits on external applicants.',
    meta: 'ATS Ready',
  },
];

const faqs = [
  {
    question: 'Why do incubated startups pay 0% hiring commissions?',
    answer:
      'Our economic model derives from engineering skill development and early studio equity—never recruitment brokerage commissions.',
  },
  {
    question: 'How does the free 15-day technical alignment sprint work?',
    answer:
      'Selected fellows spend 15 days paired with your team configuring local dev environments and solving real repository tasks before you extend a full-time offer.',
  },
  {
    question: 'What stack paradigms are DBERT candidate engineers vetted on?',
    answer:
      'Next.js App Router, TypeScript, React 19, PostgreSQL pgvector RAG, Python FastAPI, Ollama local serving, Docker, and Git PR review workflows.',
  },
  {
    question: 'How do you verify candidate credentials?',
    answer:
      'Every diploma, LOR, and project rubric is encoded inside our SHA-256 verification engine at dbert.in/verify.',
  },
];

export default function SampleHiringServicePage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Venture Hiring Service · 0% Recruitment Markup"
        title="Assemble the AI engineering team that ships"
        description="Skip generic job boards and whiteboard puzzles. Tap into 1,500+ evaluated engineers and run a zero-risk 15-day alignment sprint directly on your codebase."
        primaryAction={{ label: 'Browse pre-vetted engineers', href: '/hire/pre-vetted-engineers' }}
        secondaryAction={{ label: 'Explore 465+ verified directory', href: '/verify/directory' }}
        trustItems={['0% Commission Fees', '15-Day Alignment Sprint', 'SHA-256 Verified PRs']}
      />

      <RuleStatStrip
        stats={[
          { label: 'Recruiter markup', value: '0%', sub: 'direct founder hiring' },
          { label: 'Trial sprint', value: '15 days', sub: 'on your live repository' },
          { label: 'Certified pool', value: '465+', sub: 'UUID-verified fellows' },
          { label: 'Match turnaround', value: '48h', sub: 'curated shortlist' },
        ]}
      />

      <TimelineRail
        eyebrow="Hiring workflow"
        title="From shortlist to full-time core hire"
        steps={steps}
      />

      <RuleColumns
        eyebrow="Verified technical bar"
        title="Every candidate brings audited proof, not claims"
        items={[
          {
            tag: '01 · Live GitHub PRs',
            title: 'Real merged code history',
            body: 'Inspect actual pull requests reviewed by senior architects across Alkame, Gayatri AI, and Aivara.',
          },
          {
            tag: '02 · Modern AI Stack',
            title: 'Full-stack & RAG fluency',
            body: 'Engineers trained in Next.js, TypeScript, FastAPI, PostgreSQL pgvector, and containerized model runtimes.',
          },
          {
            tag: '03 · Zero Risk Trial',
            title: '15-day alignment sprint',
            body: 'Validate code quality, async communication, and speed inside your own repo before signing permanent offers.',
          },
        ]}
      />

      <FaqLedger
        eyebrow="Hiring FAQs"
        heading="Questions on sprints & direct hiring"
        items={faqs}
      />

      <CtaBand
        title="Ready to interview pre-vetted AI engineers?"
        subtitle="Explore our public engineering directory or schedule a direct hiring match."
        primaryAction={{ label: 'Browse pre-vetted engineers', href: '/hire/pre-vetted-engineers' }}
        secondaryAction={{ label: 'View public credential directory', href: '/verify/directory' }}
      />
    </div>
  );
}
