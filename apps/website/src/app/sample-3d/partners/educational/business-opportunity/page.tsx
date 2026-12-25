import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import { PARTNER_CITIES } from '@/data/partner_cities.config';
import PartnerApplyForm from '@/components/partners/PartnerApplyForm';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Educational Partner Business Opportunity — ₹0 Institutional Fee | DBERT',
  description:
    'Collaborate with DBERT under Founding 100 (₹0 license fee): Campus AI Engineering Cells, TPO Readiness Dashboard, and NAAC/NBA compliance.',
  robots: { index: false, follow: false },
};

const PARTNER_BLOG_LINKS = [
  {
    slug: 'dbert-educational-partner-business-opportunity-india-2026',
    title: 'DBERT Educational Partner Business Opportunity: Zero-Fee Institutional AI Lab (2026)',
  },
  {
    slug: 'how-coding-institutes-coaching-centers-partner-with-dbert-2026',
    title: 'How Coding Institutes & Coaching Centers Partner With DBERT for Live Production Internships',
  },
  {
    slug: 'naac-nba-nirf-internship-compliance-partner-guide-colleges-2026',
    title: 'NAAC, NBA & NIRF Internship Compliance Playbook for Partner Colleges',
  },
  {
    slug: 'tier-2-tier-3-college-placement-cell-partnership-model-2026',
    title: 'Fixing Tier-2 & Tier-3 Campus Placements With Verified GitHub Sprints',
  },
  {
    slug: 'edtech-franchise-vs-dbert-educational-partner-model-2026',
    title: 'Traditional EdTech Franchise vs DBERT Educational Partner Model (Zero License Fee)',
  },
  {
    slug: 'tpo-student-readiness-dashboard-verified-hiring-analytics-2026',
    title: 'Inside the DBERT TPO Student Readiness Dashboard & Verified Hiring Pipeline',
  },
];

const FAQS = [
  {
    question: 'What is the business model and license fee under Founding 100?',
    answer:
      'Institutional licensing and setup fees are 100% waived (₹0) for the first 100 colleges, universities, polytechnics, and training centers enrolling batches of 10+ students.',
  },
  {
    question: 'How do coaching institutes and private colleges benefit financially & academically?',
    answer:
      'Institutes raise admission conversion and student placement proof by packaging verified 2-month production internships across 11 tracks alongside SHA-256 credentials on dbert.in/verify.',
  },
  {
    question: 'How fast can our institution launch a partner cohort?',
    answer:
      'Within 48 hours of signing the digital Institutional MoU and designating your TPO / Faculty Coordinator.',
  },
];

export default function SampleEducationalPartnerBusinessOpportunityPage() {
  const topCities = PARTNER_CITIES.slice(0, 18);

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Educational Partners · Business Opportunity · ₹0 License Fee"
        title="Launch a zero-fee campus AI lab & verified placement cell"
        description="A commercial-grade collaboration model for private colleges, universities, polytechnics, and coding institutes — replacing costly EdTech franchise royalties with verified production internships."
        primaryAction={{ label: 'Apply for founding partner waiver', href: '#partner-opportunity-form' }}
        secondaryAction={{ label: 'Back to partners hub', href: '/partners/educational' }}
        trustItems={['₹0 Franchise / Setup Fee', '48h MoU Activation', '11 AI & Software Tracks']}
        visual={
          <ProductPreviewFrame
            headerLeft="partners · institutional economics"
            headerRight="Founding 100 Waiver"
            rows={[
              { label: 'License Fee', value: '₹0 (vs traditional franchise royalties)', accent: true },
              { label: 'Cohort Minimum', value: '10 learners per cycle on lms.dbert.in' },
              { label: 'Compliance Evidence', value: 'NAAC · NBA · NIRF auditable PR logs' },
              { label: 'Go-Live Window', value: '48 hours post coordinator nomination' },
            ]}
            codeLine="dashboard: TPO student readiness & employer connect metrics"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Setup royalty', value: '₹0', sub: 'Founding 100 institutional waiver' },
          { label: 'Activation speed', value: '48h', sub: 'digital MoU to batch onboarding' },
          { label: 'Minimum batch', value: '10 Students', sub: 'flexible seasonal intakes' },
          { label: 'Verified tracks', value: '11 Domains', sub: 'AI Agents, Full Stack, Data, Cloud' },
        ]}
      />

      <EditorialLedger
        eyebrow="Partner Guides & Compliance Playbooks"
        title="Read complete institutional analysis & TPO case studies"
        rows={PARTNER_BLOG_LINKS.map((item, idx) => ({
          title: item.title,
          meta: `Briefing 0${idx + 1} · Institutional Partner Guide`,
          description: 'Detailed playbook covering campus ROI, accreditation evidence, and placement cell workflows.',
          link: { label: 'Read briefing', href: `/blog/${item.slug}` },
        }))}
      />

      <section className={styles.section} aria-label="Top Indian partner hub cities">
        <h2 className={styles.headingLg}>Explore Partner City Blueprints</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
          {topCities.map((c) => (
            <Link key={c.slug} href={`/partners/educational/${c.slug}`} className={styles.secondaryBtn}>
              {c.name} ({c.state})
            </Link>
          ))}
        </div>
      </section>

      <section id="partner-opportunity-form" className={styles.section} aria-label="Submit partner collaboration inquiry">
        <h2 className={styles.headingLg}>Collaborate as an Official Educational Partner</h2>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <PartnerApplyForm />
        </div>
      </section>

      <FaqLedger
        eyebrow="Partnership Economics FAQ"
        heading="Commercial structure, student outcomes & MoU activation"
        items={FAQS}
      />

      <CtaBand
        eyebrow="Verify Student Proof First"
        title="Inspect live graduate dossiers and venture portfolio placements"
        subtitle="See exact verification credentials and shipped startup codebars before speaking with our campus team."
        primaryAction={{ label: 'Browse verified engineers directory', href: '/verify/directory' }}
        secondaryAction={{ label: 'View portfolio startups', href: '/startups/portfolio' }}
      />
    </div>
  );
}
