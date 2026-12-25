import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PARTNER_CITIES } from '@/data/partner_cities.config';
import PartnerApplyForm from '@/components/partners/PartnerApplyForm';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata('/partners/educational/business-opportunity');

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

export default function EducationalPartnerBusinessOpportunityPage() {
  const topCities = PARTNER_CITIES.slice(0, 18);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: 'DBERT Educational Partner Business Opportunity & Institutional Collaboration',
        provider: { '@type': 'EducationalOrganization', name: 'DBERT', url: 'https://dbert.in' },
        areaServed: 'India (223 Cities)',
        description:
          'Collaborate with DBERT as an Official Educational Partner with ₹0 Institutional License Fee (Founding 100 Offer), Campus AI Engineering Cells, TPO Readiness Dashboard, NAAC/NBA internship audits, and startup placement pipelines.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dbert.in' },
          { '@type': 'ListItem', position: 2, name: 'Educational Partners', item: 'https://dbert.in/partners/educational' },
          { '@type': 'ListItem', position: 3, name: 'Business Opportunity', item: 'https://dbert.in/partners/educational/business-opportunity' },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What is the business model and license fee to collaborate with DBERT as an Educational Partner?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Under DBERT Founding 100, the institutional license and setup fee is 100% waived (₹0). Colleges, universities, polytechnics, and training centers collaborate with a minimum cohort of 10 students per batch.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can coaching institutes and private colleges benefit financially and academically?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Training centers and colleges elevate student conversion and placement outcomes by offering verified 2-month production internships across 11 AI & software domains, co-branded cryptographic credentials on dbert.in/verify, and direct startup placement drives.',
            },
          },
          {
            '@type': 'Question',
            name: 'How fast can our institution launch a DBERT Educational Partner cohort?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Once the digital Institutional MoU is executed and a TPO or Faculty Coordinator is nominated, student cohort onboarding on lms.dbert.in goes live within 48 hours.',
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
            <Link href="/partners/educational">EDUCATIONAL PARTNERS</Link> / BUSINESS OPPORTUNITY <span className="rev">FOUNDING 100 · ₹0 FEE</span>
          </div>
          <h1>Business Opportunity: Collaborate With DBERT as an Official Educational Partner</h1>
          <p className="intro-copy max-w-3xl">
            Partner with DBERT across <strong>223 Indian cities</strong> to launch a Campus AI Engineering Lab, offer Turnitin &amp; GitHub-audited production internships across 11 tech domains, and unlock verified startup placements — with <strong>₹0 Institutional License Fee for our first 100 founding partners</strong>.
          </p>
          <div className="stack-h gap-3 flex-wrap mt-4">
            <a href="#apply-partner-opportunity" className="btn btn-primary">Apply for Founding 100 Collaboration &rarr;</a>
            <Link href="/partners/educational" className="btn btn-outline">Browse 222 Partner Cities</Link>
            <Link href="/verify/directory" className="btn btn-outline">Inspect Pre-Vetted Talent Proof</Link>
          </div>
        </div>
      </section>

      <section className="wrap section-breath border-t border-line">
        <div className="doclabel mb-2">§ 01 — THREE INSTITUTIONAL COLLABORATION MODELS</div>
        <h2 className="mb-6">Choose the Partnership Track Built for Your Institution</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem' }}>
          <div className="card">
            <div className="doclabel mb-1">TRACK 1 · COLLEGES &amp; UNIVERSITIES</div>
            <h3>Campus AI Engineering Cell</h3>
            <p className="body-copy mb-3">
              Designed for B.Tech, BCA, MCA, B.Sc IT, and Polytechnic campuses seeking NAAC/NBA/NIRF-compliant industry internships without capital expenditure.
            </p>
            <ul className="body-copy" style={{ paddingLeft: '1.15rem', lineHeight: 1.65 }}>
              <li>Exportable attendance, 100-point rubric &amp; Turnitin originality reports.</li>
              <li>Real-time TPO Readiness Dashboard across all enrolled students.</li>
              <li>Semester-aligned 8-week remote sprints across 11 domains.</li>
            </ul>
          </div>

          <div className="card">
            <div className="doclabel mb-1">TRACK 2 · COACHING &amp; TRAINING INSTITUTES</div>
            <h3>Co-Branded Production Cohort Partner</h3>
            <p className="body-copy mb-3">
              Built for coding bootcamps, computer academies, and career institutes looking to add verifiable client GitHub experience &amp; MSME credentials to their curriculum.
            </p>
            <ul className="body-copy" style={{ paddingLeft: '1.15rem', lineHeight: 1.65 }}>
              <li>Zero franchise royalty or ₹0 annual license fee (Founding 100).</li>
              <li>Plug-and-play student ladder: Launchpad (₹7,999), Accelerate (₹4,999), Fellowship (₹1,999).</li>
              <li>Co-branded 3-document credential packets verifiable 24/7 on `dbert.in/verify`.</li>
            </ul>
          </div>

          <div className="card">
            <div className="doclabel mb-1">TRACK 3 · PLACEMENT CONSORTIUM</div>
            <h3>Startup &amp; Venture Hiring Pipeline</h3>
            <p className="body-copy mb-3">
              Connect your top-performing campus builders directly with DBERT&apos;s venture studio startups and verified corporate hiring partners across India.
            </p>
            <ul className="body-copy" style={{ paddingLeft: '1.15rem', lineHeight: 1.65 }}>
              <li>Featured talent profiles in the Pre-Vetted Engineers Directory.</li>
              <li>Priority screening for Alkame, Dhanvee, Gayatri AI, Cognitive Solutions &amp; Digital Blaize.</li>
              <li>Dedicated LMS job &amp; internship placement feed at `lms.dbert.in`.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap section-breath border-t border-line">
        <div className="doclabel mb-2">§ 02 — TRADITIONAL FRANCHISE VS DBERT EDUCATIONAL PARTNER</div>
        <h2 className="mb-4">Transparent Institutional Collaboration Economics</h2>
        <div className="card" style={{ overflowX: 'auto' }} tabIndex={0} role="region" aria-label="Traditional EdTech franchise vs DBERT Founding 100 Partner">
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.92rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-strong)' }}>
                <th style={{ padding: '0.75rem' }}>Collaboration Dimension</th>
                <th style={{ padding: '0.75rem' }}>Traditional EdTech Franchise</th>
                <th style={{ padding: '0.75rem', color: 'var(--accent)' }}>DBERT Founding 100 Partner</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.75rem' }}>Setup / Institutional License Fee</td>
                <td style={{ padding: '0.75rem' }}>₹1.5L – ₹5.0L upfront</td>
                <td style={{ padding: '0.75rem', color: 'var(--ok)', fontWeight: 700 }}>₹0 (100% Waived for First 100)</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.75rem' }}>Minimum Cohort Requirement</td>
                <td style={{ padding: '0.75rem' }}>100+ seats locked annually</td>
                <td style={{ padding: '0.75rem' }}>Minimum 10 students per batch</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '0.75rem' }}>Student Deliverable</td>
                <td style={{ padding: '0.75rem' }}>Static recorded videos &amp; PDFs</td>
                <td style={{ padding: '0.75rem' }}>Live GitHub PRs, Turnitin &amp; Rubric Dossier</td>
              </tr>
              <tr>
                <td style={{ padding: '0.75rem' }}>Accreditation &amp; Placement Proof</td>
                <td style={{ padding: '0.75rem' }}>Manual spreadsheets</td>
                <td style={{ padding: '0.75rem' }}>NAAC/NBA/NIRF logs + `dbert.in/verify` + LMS Hiring</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap section-breath border-t border-line">
        <div className="doclabel mb-2">§ 03 — BUSINESS OPPORTUNITY PLAYBOOKS &amp; GUIDES</div>
        <h2 className="mb-4">Educational Partner Guides &amp; Case Playbooks</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1rem' }}>
          {PARTNER_BLOG_LINKS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="card card-lift"
              style={{ textDecoration: 'none', padding: '1.15rem' }}
            >
              <div className="doclabel mb-1">PARTNER PLAYBOOK</div>
              <div style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: '0.98rem', lineHeight: 1.4 }}>{post.title}</div>
              <div className="accent-label mt-3" style={{ fontSize: '0.82rem' }}>Read Guide &rarr;</div>
            </Link>
          ))}
        </div>
      </section>

      <section id="apply-partner-opportunity" className="wrap section-breath border-t border-line">
        <PartnerApplyForm />
      </section>

      <section className="wrap section-breath border-t border-line pb-16">
        <div className="doclabel mb-2">§ 04 — INTERCONNECTED ECOSYSTEM ACROSS 223 INDIAN CITIES</div>
        <div className="stack-h gap-2 flex-wrap mb-4">
          <Link href="/partnerships?src=partners_business_opportunity" className="tag-chip">
            223-City Authorized Study Center &amp; Proposal Brief
          </Link>
          <Link href="/about/careers/institutional-partnership-executive?src=partners_business_opportunity" className="tag-chip">
            Hiring: Institutional Partnership Executive (WFH)
          </Link>
          <Link href="/learners/courses" className="tag-chip">11 Technical Courses</Link>
          <Link href="/internships" className="tag-chip">223-City Internships</Link>
          <Link href="/learners/jobs" className="tag-chip">223-City Tech Jobs</Link>
          <Link href="/verify/directory" className="tag-chip">Pre-Vetted Engineers Directory</Link>
          <Link href="/partners/educational" className="tag-chip">All {PARTNER_CITIES.length} Partner Cities</Link>
        </div>
        <div className="stack-h gap-2 flex-wrap">
          {topCities.map((c) => (
            <Link key={c.slug} href={`/partners/educational/${c.slug}`} className="tag-chip">
              {c.name} Partner Program
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
