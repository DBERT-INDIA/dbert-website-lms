import React from 'react';
import { pageMetadata } from '@/lib/seo';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  RuleColumns,
  DisclosureNote,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/startups/services/equity/term-sheets');

const faqs = [
  {
    question: 'Why does DBERT prefer advisory shares (FAST) over early priced equity rounds?',
    answer:
      'Executing a formal priced valuation consumes months of MCA/FDI overhead. Founder Advisor Standard Template (FAST) agreements align milestone deliverables immediately without complicating your early cap table.',
  },
  {
    question: 'What happens to assigned IP if engineering milestones are missed?',
    answer:
      'Every sprint deliverable must pass integration criteria on your Git repository before the associated equity tranche vests. Unfulfilled milestones vest zero equity and founders retain full rights to all contributed code.',
  },
  {
    question: 'Are DBERT term sheets compliant with Indian MCA guidelines?',
    answer:
      'Yes. Reference frameworks are adapted specifically for Indian Companies Act (2013) entities, MSME parameters, SHA clauses, and sweat-equity/ESOP pools.',
  },
  {
    question: 'How does this equity model interact with subsequent VC rounds?',
    answer:
      'DBERT advisory grants sit alongside standard founder equity and convert or dilute pro-rata alongside founding shareholders in Seed or Series A rounds.',
  },
  {
    question: 'Is there any retrospective cash obligation if our startup pivots or shuts down?',
    answer:
      'Never. If your startup pivots or shuts down, granted equity dissolves with zero retrospective cash clawback.',
  },
];

export default function SampleTermSheetsPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Equity Architecture · Rev 2026.2"
        title="Services-against-equity term sheets & legal frameworks"
        description="Transparent 2%–8% milestone-gated co-development term sheets modeled on YC SAFE and FAST frameworks for Indian AI founders."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'View equity model', href: '/startups/services/equity' }}
        trustItems={['Companies Act 2013', 'Milestone-Gated Vesting', 'Zero Cash Clawback']}
      />

      <DisclosureNote label="Statutory Legal Disclaimer:">
        These annotated contractual frameworks are curated for structural transparency and
        co-development modeling. They do not constitute formal binding legal advice; founders should
        review agreements with independent Indian corporate legal counsel under the Companies Act
        (2013).
      </DisclosureNote>

      <RuleColumns
        eyebrow="The 2%–8% co-development model"
        title="Three standardized equity engagement tiers"
        items={[
          {
            tag: 'Tier 1 · Advisory (2–3%)',
            title: 'Senior architecture oversight',
            body: 'Weekly codebase pull-request reviews, RAG schema optimization, access to 1,500+ audited learners, and 2-year vesting (6-month cliff).',
          },
          {
            tag: 'Tier 2 · Core MVP (4–6%) · Most deployed',
            title: 'Full-stack MVP squad build',
            body: 'Dedicated senior engineering squad shipping complete production MVP in 90 days, pgvector pipelines, and 3-month post-launch MLOps.',
          },
          {
            tag: 'Tier 3 · DeepTech (6–8%)',
            title: 'Custom LLM & infra build',
            body: 'Custom open-weights fine-tuning, bare-metal GPU VPC provisioning, ₹50K–₹5L compute grant eligibility, and investor introductions.',
          },
        ]}
      />

      <EditorialLedger
        eyebrow="Standardized clauses"
        title="Key term-sheet protections for founders"
        rows={[
          {
            title: '100% IP Assignment',
            meta: 'Clause 4.1 · Proprietary Ownership',
            description:
              'All repositories, database schemas, trained weights, and design assets assign exclusively to the founder’s corporate entity.',
          },
          {
            title: 'Milestone-Gated Tranches',
            meta: 'Clause 5.2 · Earned Vesting',
            description:
              'Equity vests only upon passing verified production repository integration milestones—never upfront.',
          },
          {
            title: 'Zero Exclusivity & Zero Cash Clawback',
            meta: 'Clause 7.4 · Founder Freedom',
            description:
              'Founders are free to raise from any VC or accelerator; shutting down incurs zero retrospective engineering cash bills.',
          },
        ]}
      />

      <FaqLedger
        eyebrow="Term sheet FAQs"
        heading="Legal & cap-table questions"
        items={faqs}
      />

      <CtaBand
        title="Review our terms and submit your venture"
        subtitle="Apply for the next incubation cohort or connect with our team to discuss custom milestones."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Read legal & IP compliance', href: '/startups/services/legal' }}
      />
    </div>
  );
}
