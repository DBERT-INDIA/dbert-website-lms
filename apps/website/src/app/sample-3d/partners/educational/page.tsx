import React from 'react';
import type { Metadata } from 'next';
import { PARTNER_CITIES, getAllPartnerStates } from '@/data/partner_cities.config';
import PartnerApplyForm from '@/components/partners/PartnerApplyForm';
import PartnerCityDirectory from '@/components/partners/PartnerCityDirectory';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'DBERT Educational Partner Program — Pan-India | DBERT',
  description:
    'Institutional AI Engineering Lab, TPO Readiness Dashboard, NAAC/NBA internship compliance, and verified campus placements with ₹0 Founding Partner fee waiver.',
  robots: { index: false, follow: false },
};

const PARTNER_FAQS = [
  {
    question: 'What is the fee to become a DBERT Educational Partner?',
    answer:
      'The institutional setup and licensing fee is 100% waived (₹0) for the First 100 Founding Educational Partners across India.',
  },
  {
    question: 'What is the minimum student cohort requirement?',
    answer:
      'Any private college, university, polytechnic, or training institute onboarding a minimum batch cohort of 10 students qualifies.',
  },
  {
    question: 'What infrastructure and reporting do partner TPOs receive?',
    answer:
      'Real-time TPO Student Readiness Dashboards, NAAC/NBA/NIRF internship verification records, co-branded SHA-256 credentials on dbert.in/verify, and startup hiring access.',
  },
];

export default function SampleEducationalPartnersHubPage() {
  const states = getAllPartnerStates();

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="§ 01 — Institutional Partnerships · Founding 100 Offer"
        title="DBERT educational partner program for Indian campuses"
        description="Bring production AI engineering sprints, verifiable remote internships, NAAC/NBA outcome reporting, and direct startup placements to your students — with 100% institutional license fee waived for the first 100 partners."
        primaryAction={{ label: 'Claim founding partner fee waiver', href: '#apply-partner' }}
        secondaryAction={{ label: 'Explore business opportunity model', href: '/partners/educational/business-opportunity' }}
        trustItems={['₹0 Setup Fee (First 100)', 'Min 10 Students / Cohort', 'NAAC & NBA Ready']}
        visual={
          <ProductPreviewFrame
            headerLeft="tpo-dashboard · campus integration"
            headerRight="Founding 100"
            rows={[
              { label: 'License Fee', value: '₹0 Institutional Waiver (First 100 Partners)', accent: true },
              { label: 'Compliance Pack', value: 'NAAC · NBA · NIRF internship telemetry' },
              { label: 'Student Pathways', value: 'Launchpad · Accelerate · ₹1,999 Incubation' },
              { label: 'Go-Live SLA', value: '48 hours post digital Institutional MoU' },
            ]}
            codeLine={`states covered: ${states.length} · cities: ${PARTNER_CITIES.length}`}
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Institutional fee', value: '₹0', sub: 'waived for first 100 founding partners' },
          { label: 'Minimum batch', value: '10+', sub: 'students per institutional cohort' },
          { label: 'Pan-India reach', value: `${PARTNER_CITIES.length}`, sub: `cities across ${states.length} states & UTs` },
          { label: 'TPO telemetry', value: 'Live', sub: 'Turnitin & PR readiness analytics' },
        ]}
      />

      <RuleColumns
        eyebrow="Role, Benefits & Requirements"
        title="How campus collaboration works"
        columns={3}
        items={[
          {
            tag: 'Campus Role',
            title: 'What Your Institute Does',
            body: 'Sign the digital Institutional MoU, nominate a TPO or Faculty Coordinator, and onboard cohorts of 10+ learners onto lms.dbert.in.',
          },
          {
            tag: 'DBERT Infrastructure',
            title: 'What DBERT Supplies',
            body: 'TPO Readiness Dashboard, mentor PR reviews across 11 tracks, co-branded SHA-256 credentials on /verify, and NAAC/NBA evidence archives.',
          },
          {
            tag: 'Commercial Growth',
            title: 'Zero-Franchise Alternative',
            body: 'Elevate campus placements cleanly without traditional EdTech franchise markups or expensive lab software licenses.',
            action: { label: 'Read business opportunity', href: '/partners/educational/business-opportunity' },
          },
        ]}
      />

      <section id="apply-partner" className={styles.section} aria-label="Apply to become an educational partner">
        <h2 className={styles.headingLg}>Claim Founding 100 Institutional Fee Waiver</h2>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <PartnerApplyForm />
        </div>
      </section>

      <section className={styles.section} aria-label="All 222 partner cities by state">
        <h2 className={styles.headingLg}>Explore Partner Programs Across {PARTNER_CITIES.length} Indian Cities</h2>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <PartnerCityDirectory cities={PARTNER_CITIES} states={states} />
        </div>
      </section>

      <FaqLedger
        eyebrow="Campus Partnership FAQ"
        heading="Fee waivers, MoU turnaround & NAAC/NBA documentation"
        items={PARTNER_FAQS}
      />

      <CtaBand
        eyebrow="Explore Detailed Playbooks"
        title="Inspect institutional collaboration economics & verified talent directories"
        subtitle="Audit live graduate dossiers before onboarding your first campus cohort."
        primaryAction={{ label: 'Business opportunity playbook', href: '/partners/educational/business-opportunity' }}
        secondaryAction={{ label: 'Verified engineers directory', href: '/verify/directory' }}
      />
    </div>
  );
}
