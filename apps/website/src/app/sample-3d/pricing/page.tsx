import React from 'react';
import { pageMetadata } from '@/lib/seo';
import { PRE_PAYMENT_CHECKLIST_FAQS } from '@/config/policy.config';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleColumns,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/pricing');

export default function SamplePricingPage() {
  const faqs = [
    {
      question:
        'Why are DBERT industrial training fees significantly lower than traditional software bootcamps?',
      answer:
        'Traditional IT bootcamps rely on aggressive external marketing budgets or Income Share Agreements (ISAs) taking up to 15% of future salary. DBERT operates an active engineering venture studio and passes operational efficiencies directly to learners through flat-rate fees with zero future salary encumbrance.',
    },
    {
      question:
        'How does the services-against-equity incubation model work for early-stage AI startups?',
      answer:
        'Instead of draining ₹10,00,000+ on outsourcing agencies, DBERT commits a senior AI squad, private GPU architecture, and builds your production MVP over a 90-day sprint in exchange for milestone-linked equity typically between 2% and 8%.',
    },
    {
      question: 'What is the refund policy for upskilling program enrollments?',
      answer:
        'DBERT Launchpad (₹7,999) and Accelerate (₹4,999) carry a 7-day transparent initial evaluation window. The ₹499 LMS Security Deposit track offers a 100% cash refund upon clean 2-month completion. Once live repo permissions unlock on the ₹1,999 Applied Fellowship, the seat is non-refundable.',
    },
    {
      question:
        'Can enterprises procure custom AI fine-tuning and standalone GPU sprints on a fixed-fee retainer?',
      answer:
        'Yes. Enterprises can engage DBERT researchers for architectural audits, custom Llama/Qwen quantization, pgvector RAG indexing, and AWS/RunPod cluster deployments via structured flat-fee commercial retainers.',
    },
    ...PRE_PAYMENT_CHECKLIST_FAQS,
  ];

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Commercial Structures · Zero Income Share"
        title="Transparent, outcome-focused unit economics"
        description="We reject hidden tuition markups, predatory ISAs, and speculative hourly billing. Explore flat-rate learner cohorts, 2–8% equity co-development, and fixed-fee enterprise VPC deployments."
        primaryAction={{ label: 'Explore learner tracks', href: '/learners' }}
        secondaryAction={{ label: 'Apply for startup incubation', href: '/startups/register' }}
        trustItems={['Flat-Rate Tuition', '0% Agency Cash Burn', 'GST Compliant Invoicing']}
        visual={
          <ProductPreviewFrame
            headerLeft="dbert-pricing · unit economics ledger"
            headerRight="Zero hidden margins"
            rows={[
              { label: 'DBERT Fellowship (2 Mo)', value: '₹1,999 · Live Repo PRs', accent: true },
              { label: 'DBERT Accelerate (2 Mo)', value: '₹4,999 · Applied Sprints' },
              { label: 'DBERT Launchpad (2 Mo)', value: '₹7,999 · 0-to-1 Track' },
              { label: 'Startup Co-Development', value: '2% – 8% Equity (₹0 Cash)' },
            ]}
            codeLine="seed compute grants: ₹50,000 – ₹5,00,000 non-dilutive"
          />
        }
      />

      <RuleColumns
        eyebrow="Three commercial pathways"
        title="Predictable unit economics across every audience"
        items={[
          {
            tag: 'Track 01 · Founders',
            title: 'Startup incubation',
            body: 'Services against equity (2–8%). Senior engineers, GPU infrastructure, and compute seed grants with ₹0 cash burn.',
            action: { label: 'Inspect incubation model', href: '/startups' },
          },
          {
            tag: 'Track 02 · Learners',
            title: 'Academy & fellowship',
            body: 'Flat-rate cohorts from ₹1,999 with Live Production Repo Assignment, Turnitin rubric verification, and Placement Assistance.',
            action: { label: 'Compare learner tracks', href: '/learners' },
          },
          {
            tag: 'Track 03 · Enterprises',
            title: 'Sovereign VPC retainers',
            body: 'Fixed-fee MLOps engineering retainers and perpetual-license deployable SaaS suites with sub-50ms inference.',
            action: { label: 'Inspect enterprise AI', href: '/ai-solutions' },
          },
        ]}
      />

      <EditorialLedger
        eyebrow="Upskilling fee schedule"
        title="Industrial training cohort tiers"
        subtitle="All three cohorts start at 2 months (8 weeks) remote-first, extendable up to 6 months, with Placement Assistance."
        rows={[
          {
            title: 'DBERT Fellowship',
            meta: 'High-performing contributors · Production squads',
            description:
              'Live venture GitHub repo PRs, weekly 1:1 senior reviews, 3-doc Turnitin dossier, Offer Letter & Placement Assistance.',
            spec: '₹1,999 · 2 Mo',
            link: { label: 'Enroll ₹1,999', href: '/enroll/1999' },
          },
          {
            title: 'DBERT Accelerate',
            meta: 'Intermediate developers & CS graduates',
            description:
              'Applied architecture sprints across 11 tracks (RAG, FastAPI/Next.js, Power BI, DevOps, Security) with senior PR evaluations.',
            spec: '₹4,999 · 7-day refund',
            link: { label: 'Explore Accelerate', href: '/learners/accelerate' },
          },
          {
            title: 'DBERT Launchpad',
            meta: 'Beginners & non-CS career switchers',
            description:
              'Domain-by-domain 0-to-1 foundations covering Python, SQL, Web, Git workflows, guided labs, and beginner capstones.',
            spec: '₹7,999 · 7-day refund',
            link: { label: 'Explore Launchpad', href: '/learners/launchpad' },
          },
        ]}
      />

      <FaqLedger
        eyebrow="Pricing & refund transparency"
        heading="Commercial & refund questions"
        items={faqs}
      />

      <CtaBand
        title="Ready to confirm your cohort seat or startup term sheet?"
        subtitle="Review our refund policy in full or proceed directly to enrollment."
        primaryAction={{ label: 'Enroll in Fellowship (₹1,999)', href: '/enroll/1999' }}
        secondaryAction={{ label: 'Read refund policy', href: '/refund' }}
      />
    </div>
  );
}
