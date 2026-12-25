import React from 'react';
import type { Metadata } from 'next';
import CertificateVerifyPage from '@/app/verify/page';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Verify DBERT Certificate & Credential Dossier | DBERT',
  description:
    'Cryptographic certificate verification engine — validate SHA-256 credentials, Turnitin originality audits, and live production pull requests.',
  robots: { index: false, follow: false },
};

const SAMPLE_DOSSIERS = [
  {
    title: 'CERT-DBERT-2026-DA-001 · Sample Verified Data Analyst Dossier',
    meta: 'Verified Credential · 9-Dimension Rubric',
    description: 'Inspect Turnitin originality report, repo pull request history, signed mentor LOR, and 3-document credential packet.',
    link: { label: 'Open dossier', href: '/verify/CERT-DBERT-2026-DA-001' },
  },
  {
    title: 'Browse Full Pre-Vetted Directory (465+ Candidates)',
    meta: 'Hiring Matrix · Zero Recruiter Fee',
    description: 'Filter verified production builders by technical domain, stack chips, evaluation rubric score, and readiness.',
    link: { label: 'Explore directory', href: '/verify/directory' },
  },
];

export default function SampleVerifyHubPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Cryptographic Credential Registry · SHA-256 & UUID"
        title="Verify DBERT engineering credentials in milliseconds"
        description="Enter any DBERT Certificate ID below to inspect cryptographically backed completion records, Turnitin originality checks, and merged repository contributions."
        primaryAction={{ label: 'Browse pre-vetted directory', href: '/verify/directory' }}
        secondaryAction={{ label: 'View sample verified dossier', href: '/verify/CERT-DBERT-2026-DA-001' }}
        trustItems={['UDYAM-UP-29-0109046', 'SHA-256 Parity Checked', '465+ Public Records']}
        visual={
          <ProductPreviewFrame
            headerLeft="verify · cryptographic lookup"
            headerRight="Registry active"
            rows={[
              { label: 'Lookup Endpoint', value: 'GET /api/verify?certid=...', accent: true },
              { label: 'Evaluation Proof', value: 'Turnitin check + 9-dimension rubric' },
              { label: 'Packet Contents', value: 'Certificate · Grade Card · Signed LOR' },
              { label: 'Domain Authority', value: 'dbert.in (dbert.online permanently retired)' },
            ]}
            codeLine="example: CERT-DBERT-2026-DA-001"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Public candidates', value: '465+', sub: '65+ verified + provisional fellows' },
          { label: 'Lookup latency', value: '<25ms', sub: 'immutable SHA-256 backend index' },
          { label: 'Originality check', value: 'Turnitin', sub: 'enforced before full verification' },
          { label: 'HR licensing fee', value: '₹0', sub: 'public lookup free for all employers' },
        ]}
      />

      <section className={styles.section} aria-label="Interactive certificate verification engine">
        <div className={styles.frame}>
          <CertificateVerifyPage />
        </div>
      </section>

      <EditorialLedger
        eyebrow="Quick Dossier Samples"
        title="Inspect live verification records directly"
        rows={SAMPLE_DOSSIERS}
      />

      <CtaBand
        eyebrow="Provisional Candidate?"
        title="Complete your ₹1,999 fellowship enrollment to unlock verified credentials"
        subtitle="Prior ₹499 caution deposits credit in full toward the remaining ₹1,500 balance."
        primaryAction={{ label: 'Open enrollment ledger (/enroll/1999)', href: '/enroll/1999' }}
        secondaryAction={{ label: 'Hire pre-vetted engineers', href: '/hire/pre-vetted-engineers' }}
      />
    </div>
  );
}
