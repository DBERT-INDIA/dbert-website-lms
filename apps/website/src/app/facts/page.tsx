import React from 'react';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { PROGRAM_FACTS } from '@/config/programFacts.config';
import { GEO_ROLES } from '@/data/geo_domains.config';
import { FactsVerificationLedger } from '@/components/r3-pages/WaveUtilities';

export const metadata = pageMetadata('/facts');

export default function FactsPage() {
  const tracks = Object.values(GEO_ROLES);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': 'https://dbert.in/facts#page',
        url: 'https://dbert.in/facts',
        name: 'DBERT Verified Facts & Fee Transparency Dossier',
        dateModified: PROGRAM_FACTS.reviewedAt,
        about: { '@id': 'https://dbert.in/#organization' },
      },
      {
        '@type': 'Organization',
        '@id': 'https://dbert.in/#organization',
        name: 'DBERT',
        legalName: PROGRAM_FACTS.entityName,
        url: 'https://dbert.in',
        sameAs: [
          'https://lms.dbert.in',
          'https://github.com/ainabhinavsharma',
          'https://github.com/DBERT-INDIA',
        ],
        identifier: {
          '@type': 'PropertyValue',
          name: 'MSME Udyam Registration',
          value: PROGRAM_FACTS.msmeActive,
        },
        contactPoint: {
          '@type': 'ContactPoint',
          email: PROGRAM_FACTS.primarySupportEmail,
          telephone: PROGRAM_FACTS.supportPhone,
          contactType: 'Admissions & Verification Support',
          areaServed: 'IN',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'What are DBERT’s paid cohort tiers, duration, onsite option, and placement assistance?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'DBERT operates 3 clear paid cohorts across 11 tracks: ₹1,999 Applied Fellowship (live venture repo PRs & credentials), ₹4,999 Accelerate (intermediate architecture sprints), and ₹7,999 Launchpad (beginner 0-to-1 foundations). All start as a 2-month (8-week) remote program extendable up to 6 months, with onsite optional after 2 months, and Placement Assistance provided. Zero-fee external job openings are separate on https://lms.dbert.in/internships.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does DBERT hold UGC/AICTE degree accreditation or only MSME registration?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Active Government of India MSME Udyam ID is ${PROGRAM_FACTS.msmeActive} under ${PROGRAM_FACTS.entityName} (sovereign domain: https://dbert.in). DBERT is an industry engineering venture studio—not a university—and does not hold UGC or AICTE degree accreditation. Students and colleges verify experience via /verify/[certId], Turnitin rubrics, and public GitHub PRs.`,
            },
          },
          {
            '@type': 'Question',
            name: 'How many technical tracks does DBERT offer?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `DBERT offers ${tracks.length} unified technical engineering tracks spanning AI Agents, Generative AI, Machine Learning, Full Stack, Data Analytics, Python Automation, DevOps & Cloud, Cybersecurity, UI/UX Design, Mobile App Development, and Digital Marketing.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="glow-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container pad-block" style={{ maxWidth: '980px' }}>
        <div className="doclabel">
          § 01 — CANONICAL SOURCE OF TRUTH <span className="rev">reviewed: {PROGRAM_FACTS.reviewedAt}</span>
        </div>
        <h1 className="page-title mt-3">
          DBERT Verified Facts &amp; Transparency Dossier
        </h1>
        <p className="lede-wide">
          Machine-readable and human-audited ledger of entity credentials, domain authority, exact fees, stipend benchmarks, and unified {tracks.length} engineering tracks. Plain Markdown version:{' '}
          <Link href="/md/facts" className="text-accent underline">
            /md/facts
          </Link>{' '}
          | LLM index:{' '}
          <Link href="/llms.txt" className="text-accent underline">
            /llms.txt
          </Link>
          .
        </p>

        <FactsVerificationLedger />

        <section className="card p-6 mt-6">
          <h2 className="section-title text-xl mb-4">1. Official Entity, Domain &amp; Statutory Verification</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div><strong>Legal Entity:</strong> {PROGRAM_FACTS.entityName}</div>
            <div><strong>Active MSME Registration:</strong> <code>{PROGRAM_FACTS.msmeActive}</code> (<Link href="/about/credentials" className="underline">Verify</Link>)</div>
            <div><strong>Active Sovereign Domain:</strong> <a href="https://dbert.in" className="underline">https://dbert.in</a> (Legacy <code>dbert.online</code> retired)</div>
            <div><strong>LMS &amp; Live Job Portal:</strong> <a href="https://lms.dbert.in" className="underline">https://lms.dbert.in</a></div>
            <div><strong>Headquarters &amp; Mode:</strong> {PROGRAM_FACTS.hqLocation}</div>
            <div><strong>Lead Engineering Architect:</strong> {PROGRAM_FACTS.leadArchitect}</div>
            <div><strong>Support Email:</strong> <code>{PROGRAM_FACTS.primarySupportEmail}</code></div>
            <div><strong>Admissions WhatsApp / Phone:</strong> <code>{PROGRAM_FACTS.admissionsWhatsApp}</code> / <code>{PROGRAM_FACTS.supportPhone}</code></div>
          </div>
        </section>

        <section className="card p-6 mt-6">
          <h2 className="section-title text-xl mb-4">2. Official Cohort Ladder &amp; Tenure Policy (₹1,999 / ₹4,999 / ₹7,999)</h2>
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-subtle">
                  <th className="py-2 pr-4">Cohort Program</th>
                  <th className="py-2 pr-4">Tuition Fee</th>
                  <th className="py-2 pr-4">Duration &amp; Onsite Path</th>
                  <th className="py-2">Ideal Fit &amp; Outcomes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-subtle/50">
                  <td className="py-2.5 pr-4 font-semibold"><Link href="/enroll/1999" className="underline">DBERT Fellowship</Link></td>
                  <td className="py-2.5 pr-4 font-mono">₹1,999</td>
                  <td className="py-2.5 pr-4">2 Months (Extendable up to 6 Months) · Remote First (Onsite Optional After 2 Months)</td>
                  <td className="py-2.5">Code-ready students &amp; graduates: live repo GitHub PRs, senior review, 3-doc Turnitin dossier, Offer Letter &amp; Placement Assistance.</td>
                </tr>
                <tr className="border-b border-subtle/50">
                  <td className="py-2.5 pr-4 font-semibold"><Link href="/learners/accelerate" className="underline">DBERT Accelerate</Link></td>
                  <td className="py-2.5 pr-4 font-mono">₹4,999</td>
                  <td className="py-2.5 pr-4">2 Months (Extendable up to 6 Months) · 7-Day Initial Refund Window</td>
                  <td className="py-2.5">Intermediate builders needing applied RAG, FastAPI/Next.js, Power BI, DevOps or AppSec architecture drills + Placement Assistance.</td>
                </tr>
                <tr className="border-b border-subtle/50">
                  <td className="py-2.5 pr-4 font-semibold"><Link href="/learners/launchpad" className="underline">DBERT Launchpad</Link></td>
                  <td className="py-2.5 pr-4 font-mono">₹7,999</td>
                  <td className="py-2.5 pr-4">2 Months (Extendable up to 6 Months) · 7-Day Initial Refund Window</td>
                  <td className="py-2.5">Complete beginners &amp; non-CS learners building 0-to-1 Python/SQL/Web/Git foundations + Placement Assistance.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted mb-4 leading-relaxed">
            <strong>Statutory &amp; College Submission Clarification:</strong> DBERT (<code>{PROGRAM_FACTS.msmeActive}</code>) is an MSME-registered software studio—not a university—and does <strong>not</strong> claim UGC or AICTE degree accreditation. Looking strictly for free external job listings? Browse <a href="https://lms.dbert.in/internships" target="_blank" rel="noopener noreferrer" className="underline">lms.dbert.in/internships</a>. See legacy LMS deposit terms on <Link href="/refund" className="underline">dbert.in/refund</Link>.
          </p>
        </section>

        <section className="card p-6 mt-6">
          <h2 className="section-title text-xl mb-4">3. Audited Platform Counts &amp; Outcomes Scope</h2>
          <ul className="space-y-2 text-sm">
            <li><strong>Unified Technical Tracks:</strong> {tracks.length} canonical specializations across software, AI, data, security, cloud, design, mobile, and growth.</li>
            <li><strong>Verified Pre-Vetted Engineers:</strong> {PROGRAM_FACTS.counts.verifiedEngineersCount} verified dossiers out of {PROGRAM_FACTS.counts.totalDirectoryCount} tracked records (<Link href="/verify/directory" className="underline">View Public Directory</Link>).</li>
            <li><strong>Stipend &amp; Milestone Policy:</strong> {PROGRAM_FACTS.policies.internalIncentiveSummary}</li>
            <li><strong>Placement Scope:</strong> {PROGRAM_FACTS.policies.placementScopeSummary}</li>
          </ul>
        </section>

        <section className="card p-6 mt-6">
          <h2 className="section-title text-xl mb-4">4. Unified {tracks.length} Engineering Tracks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
            {tracks.map((t) => (
              <div key={t.slug} className="p-3 rounded border border-subtle">
                <div className="font-semibold">{t.title}</div>
                <div className="text-xs text-muted mt-1">{t.skills.slice(0, 4).join(' · ')}</div>
                <div className="flex gap-3 mt-2 text-xs">
                  <Link href={`/learners/courses/${t.slug}`} className="underline">Syllabus</Link>
                  <Link href={`/remote-internships/${t.slug}`} className="underline">Remote Track</Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="card p-6 mt-6">
          <h2 className="section-title text-xl mb-3">5. Primary Verification &amp; Action Links</h2>
          <div className="flex flex-wrap gap-3 text-sm">
            <Link href="/verify" className="btn btn-primary btn-sm">Verify Certificate ID</Link>
            <Link href="/verify/directory" className="btn btn-outline btn-sm">Pre-Vetted Engineers</Link>
            <Link href="/enroll/1999" className="btn btn-outline btn-sm">₹1,999 / ₹1,500 Enrollment</Link>
            <Link href="/refund" className="btn btn-outline btn-sm">Refund Policy</Link>
            <a href="https://lms.dbert.in/internships" target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">Curated LMS Internships ↗</a>
          </div>
        </section>
      </div>
    </main>
  );
}
