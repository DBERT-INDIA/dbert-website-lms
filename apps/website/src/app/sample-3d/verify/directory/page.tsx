import React from 'react';
import type { Metadata } from 'next';
import DirectoryClient, { type CandidateDirectoryItem } from '@/app/verify/directory/DirectoryClient';
import directoryData from '@/data/directory_candidates.json';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Pre-Vetted Engineers & Candidate Directory | DBERT',
  description:
    'Search DBERT’s pre-vetted AI, Full Stack & Data engineers ranked by verified Turnitin rubrics and production code dossiers.',
  robots: { index: false, follow: false },
};

const RECRUITER_FAQS = [
  {
    question: 'How does DBERT pre-vet candidates listed in this directory?',
    answer:
      'Every verified engineer completes 60-day sprints on live production repositories covering 1:1 mentor PR code reviews, Turnitin originality checks, and 100-point architectural rubrics.',
  },
  {
    question: 'What is included inside each Proof Dossier?',
    answer:
      'Turnitin originality score, 9-dimension evaluation rubric breakdown, signed mentor Letter of Recommendation, repository proof links, and direct LMS interview connection.',
  },
  {
    question: 'Are there recruiter markups or placement commissions?',
    answer:
      'Zero. Hiring directly from the verified roster carries zero recruiter markup and zero agency commission.',
  },
  {
    question: 'How fast can matched engineers join a sprint?',
    answer:
      'Matched candidates already passed screening and can interview and onboard into engineering sprints within 48 to 72 hours.',
  },
];

export default function SampleDirectoryPage() {
  const verifiedCandidates = (directoryData as CandidateDirectoryItem[])
    .filter((c) => !c.isProvisional && (c.status?.toUpperCase() === 'VERIFIED' || c.verified === true))
    .sort((a, b) => (b.score || 0) - (a.score || 0) || a.holderName.localeCompare(b.holderName) || a.certId.localeCompare(b.certId));

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Talent Intelligence · Verified Engineers Roster"
        title="Search pre-vetted engineers ranked by production proof"
        description="Filter across technical domains, stack keywords, and 100-point rubric tiers. Zero agency markup, 48-hour shortlist turnaround, and cryptographic verification on every profile."
        primaryAction={{ label: 'Explore B2B hiring & 14-day trial', href: '/hire/pre-vetted-engineers' }}
        secondaryAction={{ label: 'Verify a specific cert ID', href: '/verify' }}
        trustItems={[`${verifiedCandidates.length} Verified Engineers`, '48h Match Turnaround', '0% Agency Commission']}
        visual={
          <ProductPreviewFrame
            headerLeft="directory · hireability matrix"
            headerRight="Top 3% Bar"
            rows={[
              { label: 'Tier 01 · Pre-Vetted', value: `${verifiedCandidates.length} Verified & Ready to Hire`, accent: true },
              { label: 'Filtering Model', value: 'Domain · Stack Chips · 80+/85+/90+ Score' },
              { label: 'Recruiter Actions', value: 'View Proof Dossier · Connect on LMS' },
              { label: 'Verification Check', value: '9-Dimension Rubric + Turnitin Audited' },
            ]}
            codeLine="portal: lms.dbert.in/company/signup?ref=directory"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Verified roster', value: `${verifiedCandidates.length}`, sub: 'completed full evaluation & LOR' },
          { label: 'Selection threshold', value: 'Top 3%', sub: 'merged PRs & Turnitin pass required' },
          { label: 'Match turnaround', value: '48h', sub: 'interview-ready shortlists' },
          { label: 'Commission fee', value: '₹0', sub: 'zero recruiter markup for direct hires' },
        ]}
      />

      <section className={styles.section} aria-label="Interactive searchable candidate directory">
        <div className={styles.frame}>
          <DirectoryClient candidates={verifiedCandidates} />
        </div>
      </section>

      <FaqLedger
        eyebrow="Hiring Intelligence FAQ"
        heading="Evaluation rubrics, code dossiers & direct LMS outreach"
        items={RECRUITER_FAQS}
      />

      <CtaBand
        eyebrow="Need A Dedicated Squad?"
        title="Deploy pre-vetted AI & Full Stack engineers within 48 hours"
        subtitle="Backed by audited pull requests, originality checks, and a 14-day risk-free sprint trial."
        primaryAction={{ label: 'Explore B2B hiring & retainers', href: '/hire/pre-vetted-engineers' }}
        secondaryAction={{ label: 'Startups incubation model', href: '/startups' }}
      />
    </div>
  );
}
