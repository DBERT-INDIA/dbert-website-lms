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

export const metadata = pageMetadata('/startups/services/equity');

const steps = [
  {
    num: '01',
    title: 'Scope definition & estimate',
    description:
      'Analyze MVP architecture parameters, estimate developer sprint volume, and align mutually fair equity fractions.',
    meta: 'Week 1',
  },
  {
    num: '02',
    title: 'Bilateral agreement execution',
    description:
      'Draft and sign transparent incubation agreements establishing explicit release milestones and vesting cliffs.',
    meta: 'FAST / Common',
  },
  {
    num: '03',
    title: 'Sprint execution & launch',
    description:
      'Engineering squad writes, tests, and commits tested logic directly to your repositories, launching a production MVP in 90 days.',
    meta: '90-Day MVP',
  },
  {
    num: '04',
    title: 'Post-launch MLOps support',
    description:
      'Three additional months of server monitoring, bug fixes, and database scaling bundled post-launch.',
    meta: '+3 Mo Support',
  },
];

const faqs = [
  {
    question: 'How do you determine the exact equity percentage required for co-development?',
    answer:
      'Equity scope spans 2% to 8% based on architectural complexity and sprint volume—lightweight prototype refactoring starts near 2%, while ground-up RAG and multi-agent systems scale toward 6–8%.',
  },
  {
    question: 'Are there any hidden cash development retainers alongside the equity fraction?',
    answer:
      'Zero. Under pure equity incubation, founders pay ₹0 in sourcing, architecture consulting, or management fees during the 90-day build window.',
  },
  {
    question: 'What happens if DBERT fails to deliver the committed MVP within 90 days?',
    answer:
      'Equity agreements enforce strict milestone-based vesting. Unmet release criteria leave associated equity unvested and retained on your cap table.',
  },
  {
    question: 'Do we receive ongoing MLOps support after the 90-day launch?',
    answer:
      'Yes. Every equity incubation engagement includes 3 months of post-launch monitoring, database scaling, and bug resolutions.',
  },
];

export default function SampleEquityServicePage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Venture Equity Service · 2–8% Co-Development"
        title="Launch your AI MVP without burning operating cash"
        description="Stop draining pre-seed reserves on outsourcing agencies. DBERT assigns senior AI engineering squads to design, build, and deploy your proprietary product for milestone-vested equity."
        primaryAction={{ label: 'Apply for equity incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Inspect annotated term sheets', href: '/startups/services/equity/term-sheets' }}
        trustItems={['2–8% Milestone Equity', '₹0 Cash Retainers', '3-Mo Post-Launch MLOps']}
        visual={
          <ProductPreviewFrame
            headerLeft="equity-model · vesting mechanics"
            headerRight="Milestone-Gated"
            rows={[
              { label: 'Tier 1 · Advisory Oversight', value: '2% – 3% (Reviews & Hiring)' },
              { label: 'Tier 2 · Core MVP Sprint', value: '4% – 6% (Full-Stack + RAG)', accent: true },
              { label: 'Tier 3 · DeepTech Co-Build', value: '6% – 8% (Custom LLM + Infra)' },
              { label: 'Founder Cash Retainer', value: '₹0 during 90-day sprint' },
            ]}
            codeLine="unmet milestone = 0 equity vested · 0 retrospective cash clawback"
          />
        }
      />

      <RuleColumns
        eyebrow="Operational provenance"
        title="Built to bridge Indian engineering to venture value"
        items={[
          {
            tag: '01 · Cash preservation',
            title: 'Keep runway for growth',
            body: 'Instead of losing 100% of seed capital before product-market fit, founders preserve cash for distribution and customers.',
          },
          {
            tag: '02 · Shared conviction',
            title: 'Co-founder precision',
            body: 'Because our compensation only gains value if your startup succeeds, our squads engineer for maintainability and scale.',
          },
          {
            tag: '03 · Open templates',
            title: 'Clause-by-clause transparency',
            body: 'Review our standardized Indian FAST and sweat-equity structures with your legal counsel before signing.',
            action: { label: 'Read annotated term sheets', href: '/startups/services/equity/term-sheets' },
          },
        ]}
      />

      <TimelineRail
        eyebrow="Execution cadence"
        title="How services-against-equity sprints work"
        steps={steps}
      />

      <FaqLedger
        eyebrow="Equity FAQs"
        heading="Questions on vesting, IP & risk"
        items={faqs}
      />

      <CtaBand
        title="Ready to preserve runway and ship in 90 days?"
        subtitle="Inspect our annotated term sheets or submit your startup application."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Read term sheets', href: '/startups/services/equity/term-sheets' }}
      />
    </div>
  );
}
