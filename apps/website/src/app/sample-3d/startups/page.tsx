import React from 'react';
import { pageMetadata } from '@/lib/seo';
import FastCalculator from '@/components/ui/FastCalculator';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  RuleColumns,
  TimelineRail,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/startups');

const selectionProcess = [
  {
    num: '01',
    title: 'Application review & repo audit',
    description:
      'Submit your pitch deck and MVP details outlining architectural bottlenecks, latency limits, or talent gaps.',
    meta: '≈ 5 days',
  },
  {
    num: '02',
    title: 'Technical architecture deep-dive',
    description:
      'Our engineering leadership evaluates vector DB indexing, token inference expenditure, team composition, and runway.',
    meta: '≈ 1 week',
  },
  {
    num: '03',
    title: 'Term sheet & alignment interview',
    description:
      'Discuss transparent equity exchange structures (FAST agreement) and incubation milestones openly with partners.',
    meta: '1 session',
  },
  {
    num: '04',
    title: 'Onboarding & dedicated sprint squads',
    description:
      'Sign standardized term sheets and launch active 2-week agile development sprints with your assigned engineering squad.',
    meta: '90-day MVP',
  },
];

const startupServices = [
  {
    title: 'Technical Assistance & Co-Development',
    meta: 'Engineering Studio',
    description:
      'Enterprise product architecture, pgvector RAG indexes, security hardening, PR code reviews, and MLOps pipelines.',
    link: { label: 'Explore technical', href: '/startups/services/technical' },
  },
  {
    title: 'Verified Engineering Hiring Support',
    meta: '0% Commission · 15-Day Sprint',
    description:
      'Recruit pre-vetted AI engineers directly from DBERT’s audited fellowship directory with zero agency markups.',
    link: { label: 'Explore hiring', href: '/startups/services/hiring' },
  },
  {
    title: 'Infrastructure Seed Funding Support',
    meta: '₹50K – ₹5L Non-Dilutive',
    description:
      'Direct technical compute grants to cover production cloud GPU hosting, database clusters, and LLM API budgets.',
    link: { label: 'Explore funding', href: '/startups/services/funding' },
  },
  {
    title: 'Services Against Equity (2–8%)',
    meta: 'Core Incubation · ₹0 Cash',
    description:
      'Exchange agile code sprints and infrastructure architectures for milestone-linked advisory equity shares.',
    link: { label: 'Explore equity', href: '/startups/services/equity' },
  },
  {
    title: 'Startup Term Sheet Structuring',
    meta: 'Open Source Legal',
    description:
      'Founder-friendly India term sheet templates modeled on YC SAFE and FAST architectures.',
    link: { label: 'Inspect term sheets', href: '/startups/services/equity/term-sheets' },
  },
  {
    title: 'Statutory Legal & IP Compliance',
    meta: 'SPICe+ · DPIIT · IP',
    description:
      'MCA filings, UDYAM/MSME recognition, contractor IP assignment contracts, and Startup India tax exemptions.',
    link: { label: 'Explore legal', href: '/startups/services/legal' },
  },
  {
    title: 'Private AI Infrastructure Setup',
    meta: 'Ollama · vLLM · VPC',
    description:
      'Deploy private cloud GPU clusters, configure local open-weights LLMs, and harden multi-tenant VPCs.',
    link: { label: 'Explore infrastructure', href: '/startups/services/infrastructure' },
  },
  {
    title: 'Angel Investor Network Access',
    meta: 'Capital Syndicate',
    description:
      'Direct introductions to Indian angel backers, seed venture funds, and technical AI advisors upon MVP milestones.',
    link: { label: 'Investor network', href: '/startups/investor-network' },
  },
];

const faqs = [
  {
    question: 'How much equity does DBERT take?',
    answer:
      'Standard agreements range from 2% to 8% equity via FAST Advisory Shares or Common Stock, scaled to sprint duration and infrastructure scope.',
  },
  {
    question: 'Who owns the Intellectual Property (IP)?',
    answer:
      'You retain 100% ownership of your proprietary IP. Every line of code written by DBERT engineers or fellows is assigned to your corporate entity upon sprint milestones.',
  },
  {
    question: 'Do you require exclusivity or board seats?',
    answer:
      'No. You remain completely free to raise independent capital, join accelerators (YC, Peak XV), or recruit external CTOs.',
  },
  {
    question: 'What happens if the startup fails or pivots?',
    answer:
      'If the venture pivots or ceases operations, granted advisory equity simply becomes worthless. There is zero retrospective cash clawback.',
  },
  {
    question: 'How quickly can your squads deliver our initial MVP?',
    answer:
      'Typical zero-to-MVP sprints range between 4 and 8 weeks using our battle-tested RAG, local LLM, and Next.js frameworks.',
  },
  {
    question: 'Do you provide direct financial seed grants?',
    answer:
      'Yes. Qualifying incubated startups receive ₹50,000 to ₹5,00,000 in non-dilutive compute grants for GPUs, APIs, and vector databases.',
  },
];

export default function SampleStartupsPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="For Founders · Venture Studio"
        title="An AI startup incubator that builds with you, for equity"
        description="Skip early agency cash burn. DBERT commits a senior full-stack AI engineering squad, private GPU clusters, and non-dilutive compute grants to ship your production MVP in 90 days."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Inspect 5 portfolio startups', href: '/startups/portfolio' }}
        trustItems={['2–8% Milestone Equity', '100% IP Retained', '₹50K–₹5L Compute Grants']}
        visual={
          <ProductPreviewFrame
            headerLeft="venture-studio · founder deal terms"
            headerRight="0% Cash Retainer"
            rows={[
              { label: 'Development Cash Burn', value: '₹0 upfront', accent: true },
              { label: 'Milestone Equity Range', value: '2% – 8% FAST / Common' },
              { label: 'Compute Seed Grant', value: '₹50,000 – ₹5,00,000' },
              { label: 'Codebase Ownership', value: '100% Assigned to Founder' },
            ]}
            codeLine="acceptance rate: < 20% · every submission receives a human reply"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Equity range', value: '2–8%', sub: 'milestone-vested FAST' },
          { label: 'Upfront cash', value: '₹0', sub: 'no dev retainers' },
          { label: 'Compute grants', value: '₹5L max', sub: 'non-dilutive GPU credits' },
          { label: 'MVP sprint', value: '90 days', sub: 'first commit → production' },
        ]}
      />

      <RuleColumns
        eyebrow="Three stages of founder support"
        title="From architecture audit to core engineering team"
        items={[
          {
            tag: 'Stage 01 · Zero to MVP',
            title: 'Pre-seed MVP build',
            body: 'We architect, write production code, and deploy your AI application as your technical co-founder without agency burn.',
            action: { label: 'Apply for incubation', href: '/startups/register' },
          },
          {
            tag: 'Stage 02 · Compute Seed Grants',
            title: 'GPU & cloud grants',
            body: '₹50,000 to ₹5,00,000 in non-dilutive compute grants for local model weights, vector databases, and API credits.',
            action: { label: 'Inspect funding', href: '/startups/services/funding' },
          },
          {
            tag: 'Stage 03 · Direct Talent Handoff',
            title: 'Hire your builders',
            body: 'Transition proven DBERT fellowship engineers directly into your full-time core team with zero recruiting markups.',
            action: { label: 'Browse squads', href: '/startups/services/hiring' },
          },
        ]}
      />

      <TimelineRail
        eyebrow="Selection pipeline"
        title="Application to sprint 0 in four structured stages"
        steps={selectionProcess}
        disclosure={{
          label: 'Honest capacity note:',
          text: 'Our senior engineers join your cap table directly, so we limit each cohort strictly and accept fewer than 1 in 5 applications.',
        }}
      />

      <section className={styles.section} aria-label="FAST Equity Calculator">
        <FastCalculator />
      </section>

      <EditorialLedger
        eyebrow="All 8 incubation capabilities"
        title="Modular services bundled into incubation or available standalone"
        rows={startupServices}
      />

      <FaqLedger
        eyebrow="Founder clarity"
        heading="Incubation & equity questions"
        items={faqs}
      />

      <CtaBand
        title="Ready to build your MVP without burning seed cash?"
        subtitle="Submit your pitch deck or GitHub repository. Every startup submission gets a technical review within 5 working days."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'View portfolio case studies', href: '/startups/portfolio' }}
      />
    </div>
  );
}
