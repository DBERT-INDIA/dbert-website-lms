import React from 'react';
import Link from 'next/link';
import Faq from '@/components/seo/Faq';
import VerifiedPRShowcase from '@/components/programs/VerifiedPRShowcase';
import FellowshipReviewWalkthrough from '@/components/r3-pages/FellowshipReviewWalkthrough';
import FellowshipCredentialShowcase from '@/components/r3-pages/FellowshipCredentialShowcase';
import { PRE_PAYMENT_CHECKLIST_FAQS } from '@/config/policy.config';
import { pageMetadata } from '@/lib/seo';
import { seoConfig } from '@/data/seo.config';
import fs from './fellowship.module.css';

export const metadata = pageMetadata('/learners/fellowship');

const SPEC_ROWS = [
  { key: 'Program Fee', val: '₹1,999 all-inclusive (or ₹499 LMS deposit upgrade)' },
  { key: 'Duration & Mode', val: '2-month remote core · 10–12 hrs/wk · onsite optional to 6 mo' },
  { key: 'Active Codebases', val: 'Alkame · Gayatri AI · Aivara Insight Lite · DBERT Systems' },
  { key: 'Verification Packet', val: 'Certificate + Rubric Evaluation + Architect LOR (UUID QR)' },
  { key: 'Admission Path', val: 'DBERT Accelerate graduation or External Code Challenge' },
  { key: 'Placement Scope', val: 'Live Production Repo Assignment & Dedicated Placement Support' },
];

const SPRINT_PHASES = [
  {
    step: 'Sprint 01 · Weeks 1–2',
    title: 'Codebase Onboarding & Schema Setup',
    body: 'Join an active venture squad under a senior reviewer. Configure local databases, run existing test suites, and land your first scoped bug-fix or schema migration PR.',
  },
  {
    step: 'Sprint 02 · Weeks 3–6',
    title: 'Client Feature & API Delivery',
    body: 'Ship REST/streaming endpoints, RAG vector pipelines, or frontend workflows directly to production branches. Every PR is graded against linting, tests, and security checks.',
  },
  {
    step: 'Sprint 03 · Weeks 7–8',
    title: 'Audit, QR Dossier & Repo Placement',
    body: 'Complete Turnitin technical documentation (<3% threshold), receive your 3-document UUID credential packet, and unlock Score-Ranked Directory placement referrals.',
  },
];

const VENTURE_REPOS = [
  {
    name: 'Alkame',
    role: 'FinTech & Quantitative Signal Engine',
    body: 'Real-time market signal feeds, conformal prediction models, and high-throughput Postgres telemetry.',
    tags: ['Python', 'PostgreSQL', 'FastAPI'],
  },
  {
    name: 'Gayatri AI',
    role: 'Conversational RAG & Tutoring System',
    body: 'Vector Qdrant retrieval loops, localized embeddings, and multi-step agent function calling.',
    tags: ['Qdrant', 'Flask', 'Embeddings'],
  },
  {
    name: 'Aivara Insight Lite',
    role: 'Document AI & Structured Extraction',
    body: 'Automated OCR parsing, strict Pydantic schema validation, and batch pipeline observability.',
    tags: ['OCR', 'Pydantic', 'Async Pipelines'],
  },
  {
    name: 'DBERT Systems',
    role: 'Open-Weights LLMs & LMS Platform',
    body: 'Custom open-weights models (`DBERT/DBERT_AI`), Playwright automation suites, and verification APIs.',
    tags: ['Next.js', 'Playwright', 'Ollama'],
  },
];

const RUBRIC_CRITERIA = [
  { num: '01 · 25 pts', title: 'Code Quality & Typing', text: 'PEP8 / ESLint compliance, strict TypeScript or Python hints, modular separation.' },
  { num: '02 · 25 pts', title: 'Architecture & Security', text: 'Parameterized queries, reversible DB migrations, zero hardcoded secrets.' },
  { num: '03 · 25 pts', title: 'Testing & CI Stability', text: 'Unit/integration coverage, deterministic setups, reproducible build passes.' },
  { num: '04 · 25 pts', title: 'Technical ADRs & Docs', text: 'Clear READMEs, API contracts, and Turnitin-checked writeups (<3% similarity).' },
];

const faqs = [
  {
    question: 'Does the ₹1,999 Fellowship include Live Production Repo Assignment & Placement Support?',
    answer:
      'Yes. Fellows receive Live Production Repo Assignment & Dedicated Placement Support across internal DBERT portfolio ventures (Gayatri AI, Alkame, Aivara) or verified hiring partners upon sprint completion. Direct applicants seeking LMS internship appointments apply via lms.dbert.in/apply.',
  },
  {
    question: 'Do you guarantee a full-time corporate job at the end?',
    answer:
      'No. We provide a real production internship assignment on live repositories, senior PR reviews, a verifiable 3-document UUID credential packet, and curated partner referrals on /learners/jobs — not an unconditional third-party job guarantee.',
  },
  {
    question: 'What is the difference between the ₹499 LMS Track and the ₹1,999 Fellowship?',
    answer:
      'DBERT has no ₹0 free internship track. The ₹499 LMS Security Deposit Track uses guided portal tasks with a 100% ₹499 cash refund back to bank/UPI on clean 2-month completion. The ₹1,999 Applied Fellowship adds weekly 1:1 mentor reviews, live venture GitHub PRs, Turnitin audit, and Live Production Repo Assignment & Dedicated Placement Support.',
  },
  {
    question: 'Do I need to complete DBERT Accelerate before joining?',
    answer:
      'No. You can graduate from DBERT Accelerate or qualify directly through our external code screening challenge based on a working GitHub repository or deployed app.',
  },
  {
    question: 'Is it remote and compatible with final-year college OJT requirements?',
    answer:
      'Yes. The core cohort runs 100% remotely across India for 2 months (80–120 hours, 10–12 focused hrs/wk) with an optional onsite extension up to 6 months and HOD/TPO confirmation letters.',
  },
  ...PRE_PAYMENT_CHECKLIST_FAQS.slice(0, 2),
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Course',
      name: 'DBERT Applied Engineering Fellowship',
      description: seoConfig['/learners/fellowship'].description,
      provider: {
        '@type': 'Organization',
        name: 'Digital Blinc Education Research And Technology',
        alternateName: 'DBERT',
        url: 'https://dbert.in',
      },
      url: 'https://dbert.in/learners/fellowship',
      hasCourseInstance: {
        '@type': 'CourseInstance',
        courseMode: 'online',
        courseWorkload: 'P2M',
      },
      offers: {
        '@type': 'Offer',
        category: 'Paid',
        price: '1999',
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
        url: 'https://dbert.in/enroll/1999',
      },
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    },
  ],
};

export default function FellowshipProgramPage() {
  return (
    <main className={fs.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Asymmetric Engineering Hero + Spec Ledger */}
      <section className={fs.heroGrid} aria-labelledby="fellowship-hero-title">
        <div className={fs.heroLeft}>
          <div className={fs.eyebrow}>§ 03 — Applied Fellowship · Technical Incubation</div>
          <h1 id="fellowship-hero-title" className={fs.h1}>
            120-Hour College Project &amp; Verified AI Fellowship
          </h1>
          <p className={fs.lead}>
            Ship senior-reviewed pull requests on active venture codebases across an 8-week remote core (extendable onsite up to 6 months). Leaves every fellow with merged production commits, Turnitin audit, and a cryptographically verifiable 3-document dossier.
          </p>
          <div className={fs.ctaRow}>
            <Link href="/enroll/1999" className="btn btn-primary btn-lg">
              Confirm Fellowship Seat (₹1,999) &rarr;
            </Link>
            <Link href="/verify/CERT-DBERT-2026-DA-001" className="btn btn-outline btn-lg">
              Inspect Sample Dossier
            </Link>
          </div>
          <div className={fs.factBar}>
            <span>MSME UDYAM-UP-29-0109046</span>
            <span>·</span>
            <span>10–12 hrs/wk Async Sprints</span>
            <span>·</span>
            <Link href="/verify/directory">465+ Certified Fellows Directory</Link>
          </div>
        </div>

        <aside className={fs.specCard} aria-label="Fellowship technical specification">
          <div className={fs.specHeader}>
            <span>Cohort Specification</span>
            <span className={fs.specStatus}>● Rolling 2026/2027</span>
          </div>
          <ul className={fs.specList}>
            {SPEC_ROWS.map((row) => (
              <li key={row.key} className={fs.specRow}>
                <span className={fs.specKey}>{row.key}</span>
                <span className={fs.specVal}>{row.val}</span>
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {/* 2. Interactive PR Walkthrough + 3D Packet + Sprint Architecture */}
      <section aria-labelledby="fellowship-architecture-heading">
        <FellowshipReviewWalkthrough />
        <FellowshipCredentialShowcase />
        <div className={fs.sectionHead} style={{ marginTop: '40px' }}>
          <div>
            <div className={fs.sectionLabel}>01 · Execution Model</div>
            <h2 id="fellowship-architecture-heading" className={fs.sectionTitle}>
              8-Week Sprint Cadence &amp; Active Repositories
            </h2>
            <p className={fs.sectionSub}>
              Every fellow works against real deployment branches and passes a 100-point staff audit — no isolated classroom exercises.
            </p>
          </div>
        </div>

        <div className={fs.grid3}>
          {SPRINT_PHASES.map((phase) => (
            <article key={phase.step} className={fs.card}>
              <div className={fs.cardStep}>{phase.step}</div>
              <h3 className={fs.cardTitle}>{phase.title}</h3>
              <p className={fs.cardBody}>{phase.body}</p>
            </article>
          ))}
        </div>

        <div className={`${fs.grid2} ${fs.mtGrid}`}>
          {VENTURE_REPOS.map((repo) => (
            <article key={repo.name} className={fs.card}>
              <div className={fs.cardStep}>{repo.role}</div>
              <h3 className={fs.cardTitle}>{repo.name}</h3>
              <p className={fs.cardBody}>{repo.body}</p>
              <div className={fs.tagRow}>
                {repo.tags.map((t) => (
                  <span key={t} className={fs.tag}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className={`${fs.grid4} ${fs.mtGrid}`}>
          {RUBRIC_CRITERIA.map((item) => (
            <div key={item.num} className={fs.rubricCard}>
              <div className={fs.rubricNum}>{item.num}</div>
              <h3 className={fs.rubricTitle}>{item.title}</h3>
              <p className={fs.rubricText}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Track Matrix & Policy Boundaries */}
      <section id="placement-policy" aria-labelledby="track-matrix-heading">
        <div className={fs.sectionHead}>
          <div>
            <div className={fs.sectionLabel}>02 · Fee &amp; Refund Clarity</div>
            <h2 id="track-matrix-heading" className={fs.sectionTitle}>
              Track Separation &amp; Written Commitments
            </h2>
          </div>
        </div>

        <div className={fs.policyBox}>
          <div className={fs.policyTitle}>Written Scope &amp; Refund Rules (Zero Hidden Fees)</div>
          <div className={fs.policyGrid}>
            <div>
              <strong>What you get in writing</strong>
              Live Production Repo Assignment across DBERT or partner squads, senior PR code review, Dedicated Placement Support, and a UUID-verified 3-doc dossier.
            </div>
            <div>
              <strong>Track fee boundaries</strong>
              No ₹0 free internship track exists. Choose the ₹499 LMS Deposit Track (100% refunded on clean completion) or the ₹1,999 Fellowship (Turnitin + 1:1 reviews included; ₹299 standalone fee discontinued).
            </div>
            <div>
              <strong>Governing policies</strong>
              All seat enrollments follow published{' '}
              <Link href="/refund">refund &amp; deposit terms</Link>, <Link href="/terms">terms of service</Link>, and{' '}
              <Link href="/verify/directory">Score-Ranked Directory</Link> verification rules.
            </div>
          </div>
        </div>
      </section>

      {/* 4. Auditable Shipped PR Proof */}
      <section aria-labelledby="shipped-code-heading">
        <h2 id="shipped-code-heading" className="sr-only">
          Auditable Shipped Code: Merged Intern Pull Requests
        </h2>
        <VerifiedPRShowcase trackSlug="python-automation" limit={4} />
      </section>

      {/* 5. Focused FAQ & Enroll Bar */}
      <section aria-labelledby="fellowship-faq-heading">
        <h2 id="fellowship-faq-heading" className="sr-only">
          Frequently Asked Questions
        </h2>
        <Faq items={faqs} heading="Common questions" />

        <div className={`${fs.actionCard} ${fs.mtAction}`}>
          <div>
            <div className={fs.sectionLabel}>Ready for Cohort Enrollment</div>
            <h3 className={fs.sectionTitle}>Bring code, not an attendance certificate</h3>
            <p className={fs.sectionSub}>
              Qualify through DBERT Accelerate or enroll directly for the upcoming 2-month Applied Fellowship cohort.
            </p>
          </div>
          <div className={fs.ctaRow}>
            <Link href="/enroll/1999" className="btn btn-primary btn-lg">
              Confirm Fellowship Seat (₹1,999) &rarr;
            </Link>
            <Link href="/learners/courses" className="btn btn-outline btn-lg">
              Explore All 11 Domain Syllabi &rarr;
            </Link>
          </div>
          <div className={fs.guideLinks}>
            <Link href="/blog/dbert-1999-program-non-refundable-value-breakdown">
              ₹1,999 Fee Breakdown &rarr;
            </Link>
            <Link href="/blog/inside-dbert-engineering-sprints-rag-saas-security-qa-ocr-bots">
              Real Sprint Walkthroughs &rarr;
            </Link>
            <Link href="/blog/how-to-verify-dbert-internship-and-get-hired">
              How Verification Works &rarr;
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
