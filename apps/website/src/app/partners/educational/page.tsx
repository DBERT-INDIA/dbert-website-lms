import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PARTNER_CITIES, getAllPartnerStates } from '@/data/partner_cities.config';
import PartnerApplyForm from '@/components/partners/PartnerApplyForm';
import PartnerCityDirectory from '@/components/partners/PartnerCityDirectory';

export const metadata: Metadata = {
  title: 'Educational Partner Program for Indian Colleges',
  description:
    'Partner with DBERT as an Official Educational Partner. Institutional license fee waived for the first 100 partners (min 10 students). NAAC/NBA internship compliance, TPO dashboard, and verified placements.',
  alternates: { canonical: 'https://dbert.in/partners/educational' },
  openGraph: {
    title: 'DBERT Educational Partner Program — Pan-India',
    description:
      'Institutional AI Lab, NAAC/NBA compliance, TPO readiness dashboard, and direct startup hiring for private colleges & institutes. Fee waived for first 100 partners.',
    url: 'https://dbert.in/partners/educational',
    type: 'website',
  },
};

export default function EducationalPartnersHubPage() {
  const states = getAllPartnerStates();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'DBERT Educational Partner Program',
        provider: { '@type': 'EducationalOrganization', name: 'DBERT', url: 'https://dbert.in' },
        areaServed: 'India (222 Tier-1, Tier-2 & Tier-3 Cities)',
        description:
          'Institutional AI Engineering Lab, TPO Readiness Dashboard, NAAC/NBA internship compliance, and verified student hiring pipeline. License fee waived for first 100 partners.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is the fee to become a DBERT Educational Partner?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The institutional license fee is 100% waived (₹0 setup/annual fee) for the First 100 Founding Educational Partners across India.',
            },
          },
          {
            '@type': 'Question',
            name: 'What is the minimum student cohort requirement?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Any private college, university, polytechnic, or coding/training institute with a minimum cohort of 10 students can partner with DBERT.',
            },
          },
          {
            '@type': 'Question',
            name: 'What benefits do partner institutes and their students receive?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Institutes get a real-time TPO Readiness Dashboard, NAAC/NBA/NIRF internship documentation, co-branded cryptographic credentials on dbert.in/verify, and direct access to DBERT startup & partner hiring drives.',
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="section-subpage-hero">
        <div className="wrap">
          <div className="doclabel mb-2">
            § 01 — INSTITUTIONAL PARTNERSHIPS <span className="rev">FOUNDING 100 OFFER</span>
          </div>
          <h1>DBERT Educational Partner Program</h1>
          <p className="intro-copy max-w-3xl">
            Bring production AI engineering sprints, verified remote internships, NAAC/NBA outcome reporting, and direct startup placements to your campus — with <strong>100% Institutional License Fee waived for the first 100 partners</strong>.
          </p>
          <div className="stack-h gap-3 flex-wrap mt-4">
            <a href="#apply-partner" className="btn btn-primary">Claim Founding Partner Fee Waiver &rarr;</a>
            <Link href="/partners/educational/business-opportunity" className="btn btn-outline">Business Opportunity &amp; Collaboration Models &rarr;</Link>
            <Link href="/verify/directory" className="btn btn-outline">Inspect Verified Engineers Directory</Link>
            <Link href="/startups/portfolio" className="btn btn-outline">View Hiring Portfolio Startups</Link>
          </div>
        </div>
      </section>

      <section className="wrap section-breath border-t border-line">
        <div className="doclabel mb-2">§ 02 — ROLE, BENEFITS &amp; REQUIREMENTS</div>
        <h2 className="mb-6">How the Educational Partnership Works</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem' }}>
          <div className="card">
            <div className="doclabel mb-1">PARTNER ROLE</div>
            <h3>What the Institute Does</h3>
            <ul className="body-copy" style={{ paddingLeft: '1.15rem', lineHeight: 1.7 }}>
              <li>Sign the digital DBERT Institutional MoU and nominate a TPO / Faculty Coordinator.</li>
              <li>Onboard cohorts of 10+ students into DBERT pathways (`Launchpad ₹7,999`, `Accelerate ₹4,999`, `Incubation ₹1,999`) on `lms.dbert.in`.</li>
              <li>Facilitate semester/sprint schedules and uphold Turnitin &amp; GitHub code-review integrity.</li>
            </ul>
          </div>

          <div className="card">
            <div className="doclabel mb-1">INSTITUTE &amp; STUDENT BENEFITS</div>
            <h3>What DBERT Delivers</h3>
            <ul className="body-copy" style={{ paddingLeft: '1.15rem', lineHeight: 1.7 }}>
              <li><strong>Founding 100 Offer</strong>: ₹0 Institutional License &amp; setup fee (100% waived).</li>
              <li><strong>NAAC / NBA / NIRF Ready</strong>: Exportable internship attendance, 100-point rubrics, and Turnitin originality reports.</li>
              <li><strong>TPO Readiness Dashboard</strong>: Track student GitHub commits, PR reviews, and `dbert.in/verify` credentials in real time.</li>
              <li><strong>Direct Startup Hiring</strong>: Priority placement drives from DBERT&apos;s portfolio (`Alkame`, `Dhanvee`, `Cognitive Solutions`, `Digital Blaize`, `Gayatri AI`).</li>
            </ul>
          </div>

          <div className="card">
            <div className="doclabel mb-1">ELIGIBILITY REQUIREMENTS</div>
            <h3>Who Can Apply</h3>
            <ul className="body-copy" style={{ paddingLeft: '1.15rem', lineHeight: 1.7 }}>
              <li>Open to private engineering colleges, universities, BCA/MCA/B.Sc IT colleges, polytechnics, and coding/training institutes.</li>
              <li><strong>Minimum Cohort</strong>: At least <strong>10 students</strong> per batch/year.</li>
              <li><strong>Coordinator</strong>: 1 nominated TPO, HOD, or Director point-of-contact.</li>
              <li><strong>Compliance</strong>: Zero tolerance for fake/backdated certificates; all work is GitHub + Turnitin audited.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="apply-partner" className="wrap section-breath border-t border-line">
        <PartnerApplyForm />
      </section>

      <section className="wrap section-breath border-t border-line pb-16">
        <div className="doclabel mb-2">§ 03 — PAN-INDIA TIER-1, TIER-2 &amp; TIER-3 COVERAGE</div>
        <h2 className="mb-4">Explore All {PARTNER_CITIES.length} Educational Partner Cities</h2>
        <PartnerCityDirectory cities={PARTNER_CITIES} states={states} />
      </section>
    </>
  );
}
