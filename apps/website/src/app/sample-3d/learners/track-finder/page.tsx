import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import TrackFinderClient from '@/app/learners/track-finder/TrackFinderClient';
import VerifiedPRShowcase from '@/components/programs/VerifiedPRShowcase';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: '30-Second Engineering Track Finder | DBERT',
  description:
    'Interactive diagnostic matching learners to Launchpad (₹7,999), Accelerate (₹4,999), Applied Fellowship (₹1,999), or external LMS openings.',
  robots: { index: false, follow: false },
};

const FAQS = [
  {
    question: 'How do I choose between Launchpad (₹7,999), Accelerate (₹4,999), and Fellowship (₹1,999)?',
    answer:
      'Choose Launchpad (₹7,999) if you need 0-to-1 syntax and Git fundamentals, Accelerate (₹4,999) for intermediate architecture sprints, or the ₹1,999 Applied Fellowship if you already write code and want live venture GitHub PRs and Turnitin-verified credentials.',
  },
  {
    question: 'Where should I go if I only want zero-fee external openings?',
    answer:
      'Browse curated external employer postings directly at https://lms.dbert.in/internships without enrolling in a paid cohort.',
  },
];

export default function SampleTrackFinderPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Cohort Readiness Diagnostic · 30 Seconds"
        title="Find your ideal DBERT track without overpaying"
        description="Transparent tier matching across our 2-month cohorts — or jump straight to zero-fee curated company openings if you only want external applications."
        primaryAction={{ label: 'Audit fee matrix on /facts', href: '/facts' }}
        secondaryAction={{ label: 'Inspect sample dossier', href: '/verify/CERT-DBERT-2026-DA-001' }}
        trustItems={['UDYAM-UP-29-0109046', '₹1,999 – ₹7,999', '100% Remote Cohorts']}
        visual={
          <ProductPreviewFrame
            headerLeft="track-finder · tier matrix"
            headerRight="Honest triage"
            rows={[
              { label: '01 · Launchpad (₹7,999)', value: 'Zero-to-one Python, Git CLI & CSV/JSON', accent: true },
              { label: '02 · Accelerate (₹4,999)', value: 'Applied microservices & senior PR reviews' },
              { label: '03 · Fellowship (₹1,999)', value: 'Live venture repo PRs + 3-doc verification' },
              { label: '04 · External LMS Board', value: '₹0 direct employer & startup postings' },
            ]}
            codeLine="all paid cohorts: 2 months core (extendable to 6 mo campus credit)"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Core cohort length', value: '2 Months', sub: 'extendable up to 6 months college credit' },
          { label: 'Work mode', value: 'Remote', sub: 'onsite optional after month 2' },
          { label: 'Placement support', value: 'Included', sub: 'verified dossier & Round-1 waivers' },
          { label: 'Live verification', value: 'UUID/SHA', sub: 'every credential public on /verify' },
        ]}
      />

      <section className={styles.section} aria-label="Interactive track finder">
        <div className={styles.frame}>
          <TrackFinderClient />
        </div>
      </section>

      <section className={styles.section} aria-label="Verify before paying">
        <h2 className={styles.headingLg}>Verify Before You Enroll (MSME UDYAM-UP-29-0109046)</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px', marginBottom: '20px' }}>
          <Link href="/verify/CERT-DBERT-2026-DA-001" className={styles.primaryBtn}>
            Inspect Live Sample Dossier
          </Link>
          <Link href="/blog/final-year-btech-bca-mca-2-month-verifiable-internship-certificate-india" className={styles.secondaryBtn}>
            College Verification Guide
          </Link>
          <Link href="/blog/dbert-vs-unstop-vs-internshala-india-internships-2027" className={styles.secondaryBtn}>
            DBERT vs Unstop & Internshala
          </Link>
          <Link href="/blog/dbert-1999-4999-7999-vs-scaler-and-coding-bootcamps-india" className={styles.secondaryBtn}>
            DBERT vs Scaler & Bootcamps
          </Link>
        </div>
        <VerifiedPRShowcase limit={2} heading="Live Shipped Code: Sample Merged Intern Pull Requests" />
      </section>

      <FaqLedger
        eyebrow="Selection FAQ"
        heading="Program differences & zero-fee alternatives"
        items={FAQS}
      />

      <CtaBand
        eyebrow="Still Comparing?"
        title="Inspect full fee disclosures, Turnitin rules & MSME proof"
        subtitle="Audit exact breakdown between Launchpad, Accelerate, and Fellowship on our public transparency page."
        primaryAction={{ label: 'Read /facts transparency ledger', href: '/facts' }}
        secondaryAction={{ label: 'Explore all 11 courses', href: '/learners/courses' }}
      />
    </div>
  );
}
