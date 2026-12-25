import React from 'react';
import type { Metadata } from 'next';
import ResumeCheckerClient from '@/app/learners/resume-checker/ResumeCheckerClient';
import {
  UnslopHero,
  ProductPreviewFrame,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Free AI Resume & ATS Scanner 2026 | DBERT',
  description:
    'Audit your tech resume with our free AI ATS scanner — missing keyword analysis, impact density scoring, and verified role matching.',
  robots: { index: false, follow: false },
};

export default function SampleResumeCheckerPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Automated Applicant Tracking Audit · Free Utility"
        title="Free AI resume & ATS keyword scanner"
        description="Test your engineering resume against automated hiring filters. Pinpoint missing domain terminology, measure quantified impact density, and calibrate before applying to partner startups."
        primaryAction={{ label: 'Prepare for technical interviews', href: '/learners/interview-prep' }}
        secondaryAction={{ label: 'Browse verified jobs', href: '/learners/jobs' }}
        trustItems={['₹0 Free Diagnostic', 'Instant Gap Breakdown', 'No Login Required']}
        visual={
          <ProductPreviewFrame
            headerLeft="ats-scanner · heuristic scoring"
            headerRight="₹0 instant audit"
            rows={[
              { label: 'Keyword Coverage', value: 'Domain stack & production tooling check', accent: true },
              { label: 'Metric Density', value: 'Latency · accuracy · volume proof detection' },
              { label: 'Structure Check', value: 'Machine-readable headings & section signal' },
              { label: 'Matched Tracks', value: 'Mapped directly to open DBERT & partner roles' },
            ]}
            codeLine="next step: strengthen repo PR proof via 2-mo Fellowship"
          />
        }
      />

      <section className={styles.section} aria-label="Interactive AI ATS scanner">
        <div className={styles.frame}>
          <ResumeCheckerClient />
        </div>
      </section>

      <CtaBand
        eyebrow="Missing Real Production Code Proof?"
        title="Earn verified merged PRs and Turnitin-checked credentials in 2 months"
        subtitle="Upgrade weak tutorial bullets into cryptographically verifiable GitHub contributions on live startup codebases."
        primaryAction={{ label: 'Find your ideal cohort track', href: '/learners/track-finder' }}
        secondaryAction={{ label: 'Browse 11 courses', href: '/learners/courses' }}
      />
    </div>
  );
}
