import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  RuleColumns,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Hire Pre-Vetted AI & Full Stack Engineers in 48 Hours | DBERT',
  description:
    'Onboard pre-vetted AI, Full Stack, and Data engineers evaluated on live production commits, Turnitin checks, and system rubrics with zero agency commission.',
  robots: { index: false, follow: false },
};

const HIRING_FAQS = [
  {
    question: 'How does DBERT vet candidate engineering competence?',
    answer:
      'We evaluate candidates beyond algorithmic trivia — inspecting actual production repository commits, system design blueprints, PR review threads, and Turnitin originality reports.',
  },
  {
    question: 'What is the turnaround time for onboarding a pre-vetted engineer?',
    answer:
      'Matched candidates already ship code in active DBERT sprints and typically interview and join within 48 to 72 hours.',
  },
  {
    question: 'Which technical specializations are ready to hire?',
    answer:
      'Generative AI & RAG Agents, Full Stack Web (Next.js, FastAPI, PostgreSQL), Python Automation & Playwright, and Data Analytics (SQL, Power BI).',
  },
  {
    question: 'How does the 14-day risk-free trial guarantee work?',
    answer:
      'Test matched engineers directly inside your repository during the first 14 days — if fit or velocity misses expectations, you pay zero placement fee.',
  },
];

export default function SampleHirePreVettedEngineersPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="§ B2B Hiring — Talent Platform"
        title="Hire pre-vetted AI & software engineers in 48 hours"
        description="Vetted through live system builds, code reviews, and production commit histories — not resume keyword stuffing. Onboard deployment-ready engineers with zero agency commissions."
        primaryAction={{ label: 'Browse pre-vetted directory', href: '/verify/directory' }}
        secondaryAction={{
          label: '1-Tap WhatsApp talent concierge ->',
          href: 'https://wa.me/918192911360?text=Hi%20DBERT%20Talent%20Team%2C%20I%20am%20looking%20to%20hire%20pre-vetted%20engineers%20for%20our%20team.',
        }}
        trustItems={['Top 3% Screening Bar', '48h Match Turnaround', '14-Day Risk-Free Trial']}
        visual={
          <ProductPreviewFrame
            headerLeft="dbert-talent · hiring telemetry"
            headerRight="48h SLA"
            rows={[
              { label: 'Screening Filter', value: 'Merged client repo PRs + Turnitin check', accent: true },
              { label: 'Agency Markup', value: '₹0 (Direct hire via lms.dbert.in)' },
              { label: 'Trial Protection', value: '14-day evaluation inside your codebase' },
              { label: 'IP Ownership', value: '100% client assignment & compliance' },
            ]}
            codeLine="employer portal: https://lms.dbert.in/company/signup?ref=directory"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Screening bar', value: 'Top 3%', sub: 'evaluated on real pull requests' },
          { label: 'Shortlist speed', value: '48h', sub: 'interview & deploy in under 72 hours' },
          { label: 'Recruiter markup', value: '0%', sub: 'zero agency fees for direct hires' },
          { label: 'Trial guarantee', value: '14 Days', sub: 'risk-free evaluation in your repo' },
        ]}
      />

      <RuleColumns
        eyebrow="Industrial Vetting Standards"
        title="Audited on live production commits, not rote puzzles"
        columns={3}
        items={[
          {
            tag: 'Standard 01',
            title: 'Top 3% Technical Screening',
            body: 'Only engineers passing multi-tier code architecture reviews, Turnitin checks, and senior PR audits enter Tab 1.',
          },
          {
            tag: 'Standard 02',
            title: '14-Day Risk-Free Trial',
            body: 'Evaluate engineering cadence directly inside your actual team codebase before committing to long-term retention.',
          },
          {
            tag: 'Standard 03',
            title: 'Production-Ready Stack',
            body: 'Fluent across Next.js 15/16, Python FastAPI, PostgreSQL pgvector, LangChain, PyTorch, and Docker.',
          },
        ]}
      />

      <EditorialLedger
        eyebrow="Domain Directories"
        title="Filter pre-vetted candidates directly by stack"
        action={{ label: 'View full roster', href: '/verify/directory' }}
        rows={[
          {
            title: 'AI & LLM Engineers',
            meta: 'PyTorch · LangChain · FastAPI · pgvector',
            description: 'Specialists building sovereign RAG pipelines, tool-calling agent workflows, and low-latency endpoints.',
            link: { label: 'Inspect AI roster', href: '/verify/directory/ai-machine-learning' },
          },
          {
            title: 'Full Stack Web Developers',
            meta: 'Next.js · TypeScript · PostgreSQL · Node.js',
            description: 'Builders experienced in SSR/RSC dashboards, Drizzle/Prisma schemas, and production REST/SSE APIs.',
            link: { label: 'Inspect Full Stack roster', href: '/verify/directory/full-stack-development' },
          },
          {
            title: 'Data Analysts & Automation',
            meta: 'SQL · Pandas · Power BI · Playwright',
            description: 'Data & automation specialists verified on ETL pipelines, QA bots, and business intelligence reporting.',
            link: { label: 'Inspect Data roster', href: '/verify/directory/data-analytics' },
          },
        ]}
      />

      <FaqLedger
        eyebrow="Employer FAQ"
        heading="Screening rubrics, turnaround & trial guarantees"
        items={HIRING_FAQS}
      />

      <CtaBand
        eyebrow="Ready To Interview?"
        title="Sign in to LMS Company Portal or inspect live proof dossiers"
        subtitle="Connect with verified fellows directly with zero recruiter brokerage."
        primaryAction={{ label: 'Open employer signup ->', href: 'https://lms.dbert.in/company/signup?ref=directory' }}
        secondaryAction={{ label: 'Browse full directory', href: '/verify/directory' }}
      />
    </div>
  );
}
