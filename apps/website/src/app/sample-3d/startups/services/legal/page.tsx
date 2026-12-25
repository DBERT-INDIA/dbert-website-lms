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

export const metadata = pageMetadata('/startups/services/legal');

const steps = [
  {
    num: '01',
    title: 'Entity selection & name approval',
    description:
      'Select Private Limited vs LLP structures aligned with capital plans and submit MCA RUN name validation.',
    meta: 'Days 1–3',
  },
  {
    num: '02',
    title: 'Corporate registration filings',
    description:
      'Draft MOA/AOA instruments, configure cap tables, and file integrated SPICe+ MCA/PAN/GST registrations.',
    meta: '7–10 Days',
  },
  {
    num: '03',
    title: 'Startup India & MSME onboarding',
    description:
      'Execute DPIIT Startup India recognition and MSME Udyam filings to unlock tax holidays and patent rebates.',
    meta: '2–3 Weeks',
  },
  {
    num: '04',
    title: 'Founder & AI IP defense',
    description:
      'Execute 4-year vesting cliffs and explicit AI model weights & dataset IP assignment contracts.',
    meta: 'Protected IP',
  },
];

const faqs = [
  {
    question: 'Should an AI startup register as Private Limited or LLP in India?',
    answer:
      'Tech startups seeking angel/VC capital or issuing ESOPs universally require a Private Limited Company; LLPs suit closely held professional service firms.',
  },
  {
    question: 'How long does SPICe+ incorporation and DPIIT recognition take?',
    answer:
      'MCA SPICe+ incorporation (DSC, DIN, PAN, GST) takes 7–10 working days; DPIIT Startup India recognition follows in 2–3 weeks.',
  },
  {
    question: 'What exemptions does DPIIT Startup India unlock?',
    answer:
      'Section 80-IAC 3-year income tax exemptions, angel tax exemption, labor self-certification, and up to 80% patent fee rebates.',
  },
  {
    question: 'How do your agreements protect AI model weights and dataset IP?',
    answer:
      'Contracts embed explicit neural weight, embedding, and dataset ownership clauses ensuring every contributor assignment vests 100% in the startup.',
  },
];

export default function SampleLegalServicePage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Venture Legal Service · Statutory India Structuring"
        title="Protect your corporate entity & AI IP from day one"
        description="Secure your statutory Indian legal foundations before writing production code. Coordinate SPICe+ Private Limited incorporations, AI IP assignment contracts, and DPIIT Startup India recognition."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Inspect FAST term sheets', href: '/startups/services/equity/term-sheets' }}
        trustItems={['SPICe+ Incorporation', 'DPIIT Tax Onboarding', 'AI Weights IP Defense']}
      />

      <RuleStatStrip
        stats={[
          { label: 'Incorporation', value: '7–10d', sub: 'MCA SPICe+ · PAN · GST' },
          { label: 'DPIIT recognition', value: '2–3 wk', sub: 'Startup India tax filing' },
          { label: 'Founder vesting', value: '4 Yr', sub: 'with 1-year cliff defense' },
          { label: 'Standalone suite', value: '₹25K', sub: 'or bundled in incubation' },
        ]}
      />

      <TimelineRail
        eyebrow="Incorporation sequence"
        title="Entity setup to DPIIT tax exemption"
        steps={steps}
      />

      <RuleColumns
        eyebrow="Statutory deliverables"
        title="Contracts built specifically for Indian AI startups"
        items={[
          {
            tag: '01 · Entity Setup',
            title: 'SPICe+ & MSME registration',
            body: 'Complete Private Limited registration, DIN/DSC issuance, initial cap table structuring, and Udyam onboarding.',
          },
          {
            tag: '02 · Founder Alignment',
            title: '4-year cliff equity contracts',
            body: 'Prevent co-founder deadlock with clean Good Reason/Cause vesting schedules safeguarding unvested shares.',
          },
          {
            tag: '03 · Model Ownership',
            title: 'Dataset & weight IP clauses',
            body: 'Ensure employee and contractor contributions to training sets, RAG schemas, and weights belong 100% to the company.',
          },
        ]}
      />

      <FaqLedger
        eyebrow="Legal FAQs"
        heading="Incorporation & IP compliance questions"
        items={faqs}
      />

      <CtaBand
        title="Need statutory structuring or founder vesting agreements?"
        subtitle="Bundle legal setup into your equity incubation cohort or reach out for a standalone incorporation sprint."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Contact compliance team', href: '/about/contact' }}
      />
    </div>
  );
}
