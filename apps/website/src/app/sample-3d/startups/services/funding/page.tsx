import React from 'react';
import { pageMetadata } from '@/lib/seo';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleColumns,
  TimelineRail,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/startups/services/funding');

const steps = [
  {
    num: '01',
    title: 'Milestone definition & audit',
    description:
      'Map verifiable engineering milestones (RAG deployment, live load, beta metrics) aligned with non-equity micro-grant tranches.',
    meta: 'Sprint 1',
  },
  {
    num: '02',
    title: 'Pitch deck & valuation prep',
    description:
      'Refine investment narrative, build defensible cap-table dilution models, and structure institutional technical data rooms.',
    meta: 'Data Room',
  },
  {
    num: '03',
    title: 'Venture & angel referrals',
    description:
      'Execute warm direct introductions to active Indian tech angel syndicates and early-stage AI venture funds.',
    meta: 'Warm Intros',
  },
  {
    num: '04',
    title: 'Post-launch seed scale',
    description:
      'Support ongoing diligence audits as your startup progresses from pre-seed prototype to commercial seed round.',
    meta: 'Seed Ready',
  },
];

const faqs = [
  {
    question: 'Do we give up equity for DBERT micro-grants?',
    answer:
      'Zero equity is taken for micro-grants. Allocations of ₹50,000 to ₹5,00,000 are non-dilutive compute grants covering GPU hosting, domains, and database hosting.',
  },
  {
    question: 'What qualifies a startup to unlock micro-grant tranches?',
    answer:
      'Verifiable technical execution—deploying a live pgvector index, achieving sub-100ms inference latency, or onboarding 100 beta users.',
  },
  {
    question: 'How do you structure warm referrals to angel investors and VCs?',
    answer:
      'Our engineering partners conduct direct introduction calls with curated investors from our network once your AI product reaches deployment stability.',
  },
  {
    question: 'What belongs in an institutional technical data room?',
    answer:
      'Codebase architecture diagrams, IP assignment NDAs, open-source license schedules (MIT/Apache 2.0), latency benchmarks, and cloud vulnerability reports.',
  },
];

export default function SampleFundingServicePage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Venture Funding Service · Non-Dilutive Compute Grants"
        title="Fuel your AI growth from day one—dilution-free"
        description="Access DBERT's non-dilutive milestone micro-grants from ₹50,000 to ₹5,00,000, assemble institutional technical data rooms, and connect directly with active Indian tech angel networks."
        primaryAction={{ label: 'Apply for incubation & grants', href: '/startups/register' }}
        secondaryAction={{ label: 'Explore investor network', href: '/startups/investor-network' }}
        trustItems={['₹50K – ₹5L Compute Grants', '0% Grant Dilution', 'Institutional Data Rooms']}
        visual={
          <ProductPreviewFrame
            headerLeft="funding-readiness · grant & angel stack"
            headerRight="0% Grant Dilution"
            rows={[
              { label: 'Tranche Range', value: '₹50,000 – ₹5,00,000', accent: true },
              { label: 'Eligible Spend', value: 'GPUs, Vector DBs, Cloud & Domains' },
              { label: 'Additional Dilution', value: '0% (Non-dilutive grant)' },
              { label: 'Investor Network', value: 'Pre-Seed ₹25L – ₹1Cr+ Angels' },
            ]}
            codeLine="unlocked by technical shipping milestones, not slide decks"
          />
        }
      />

      <RuleColumns
        eyebrow="Capital support"
        title="Three pillars of non-dilutive & seed readiness"
        items={[
          {
            tag: '01 · Compute Micro-Grants',
            title: '₹50K to ₹5L in GPU & cloud credits',
            body: 'Eliminate early server and LLM API cash friction without giving up additional share capital.',
          },
          {
            tag: '02 · Cap-Table Modeling',
            title: 'Defensible financial & SAFE scenarios',
            body: 'Build pro-forma runway forecasts and SAFE dilution sheets engineered for tier-1 institutional scrutiny.',
          },
          {
            tag: '03 · Angel Introductions',
            title: 'Direct syndicate partner intros',
            body: 'Skip cold outreach—we introduce code-verified founders directly to angels inside our investor syndicate.',
          },
        ]}
      />

      <TimelineRail
        eyebrow="Funding path"
        title="From technical milestones to institutional readiness"
        steps={steps}
      />

      <FaqLedger
        eyebrow="Funding FAQs"
        heading="Questions on micro-grants & investor intros"
        items={faqs}
      />

      <CtaBand
        title="Apply for incubation and unlock non-dilutive compute grants"
        subtitle="Submit your technical architecture for cohort and grant review."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Join investor network', href: '/startups/investor-network' }}
      />
    </div>
  );
}
