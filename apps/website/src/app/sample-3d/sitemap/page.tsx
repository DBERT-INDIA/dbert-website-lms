import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  RuleStatStrip,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Complete Unslop Sample Directory & Hub Map | DBERT',
  description:
    'Interactive index of every Unslop-redesigned public route across DBERT mirrored under /sample-3d/*.',
  robots: { index: false, follow: false },
};

const HUB_1 = [
  { title: 'Studio Overview (3D)', meta: '/sample-3d', description: 'Flagship overview featuring Daylight DossierSlab3D, Stepped Progression Ladder & Editorial Ledger.', link: { label: 'Open', href: '/sample-3d' } },
  { title: 'About DBERT', meta: '/sample-3d/about', description: 'Studio origin, MSME entity overview, and 3 core pillars.', link: { label: 'Open', href: '/about' } },
  { title: 'Engineering Leadership & Team', meta: '/sample-3d/about/team', description: 'Principal architect dossier + verified contributor project roster.', link: { label: 'Open', href: '/about/team' } },
  { title: 'Careers at DBERT', meta: '/sample-3d/about/careers', description: 'Practitioner roles, code-review philosophy, and open builder tracks.', link: { label: 'Open', href: '/about/careers' } },
  { title: 'MSME & Statutory Credentials', meta: '/sample-3d/about/credentials', description: 'Public UDYAM-UP-29-0109046 inspection, Turnitin policy & domain verification.', link: { label: 'Open', href: '/about/credentials' } },
  { title: 'Contact DBERT', meta: '/sample-3d/about/contact', description: 'Direct admissions, enterprise scoping, and support channel intake.', link: { label: 'Open', href: '/about/contact' } },
  { title: 'Pricing & Fee Matrix', meta: '/sample-3d/pricing', description: 'Launchpad (₹7,999), Accelerate (₹4,999), Fellowship (₹1,999), and Enterprise SaaS.', link: { label: 'Open', href: '/pricing' } },
  { title: 'Verified Facts & Transparency', meta: '/sample-3d/facts', description: 'Full public disclosure audit covering fees, completion standards, and policies.', link: { label: 'Open', href: '/facts' } },
  { title: 'Knowledge Base Q&A', meta: '/sample-3d/qa', description: 'Searchable Q&A archive answering student, parent, founder, and HR checks.', link: { label: 'Open', href: '/qa' } },
  { title: 'DBERT.online -> DBERT.in Migration', meta: '/sample-3d/dbert-online', description: 'Canonical domain migration statement retiring dbert.online.', link: { label: 'Open', href: '/dbert-online' } },
  { title: 'Aivara Cohort Notice', meta: '/sample-3d/cohorts/aivara', description: 'Specialized cohort announcement and application portal.', link: { label: 'Open', href: '/cohorts/aivara' } },
  { title: 'AI Track Consultant', meta: '/sample-3d/ai-consultant', description: 'Interactive AI architecture & curriculum consultant guidance.', link: { label: 'Open', href: '/ai-consultant' } },
  { title: 'Verified Fellows Roster', meta: '/sample-3d/fellows/verified', description: 'Verified fellowship awardees and published technical proof.', link: { label: 'Open', href: '/fellows/verified' } },
  { title: 'Privacy Policy / Terms / Refund', meta: 'Legal Governance', description: 'Canonical statutory policies for candidates, enterprise clients, and partners.', link: { label: 'Privacy', href: '/privacy' } },
];

const HUB_2 = [
  { title: 'Startups Venture Studio Hub', meta: '/sample-3d/startups', description: 'Services-against-equity co-development, compute grants, and founder economics.', link: { label: 'Open', href: '/startups' } },
  { title: 'Startup Incubation Application', meta: '/sample-3d/startups/register', description: 'Founding team & technical co-development intake form.', link: { label: 'Open', href: '/startups/register' } },
  { title: 'Portfolio Overview (3D)', meta: '/sample-3d/portfolio', description: 'Interactive 3D fanned dossier showcase of 5 incubated startups.', link: { label: 'Open', href: '/portfolio' } },
  { title: 'Alkame Inc. Case Study', meta: '/sample-3d/startups/portfolio/alkame', description: 'Pre-registered NIFTY 500 conformal prediction research & SEBI Circular design.', link: { label: 'Open', href: '/startups/portfolio/alkame' } },
  { title: 'Cognitive Solutions / Dhanvee / Blaize / Gayatri AI', meta: '4 Venture Dossiers', description: 'Dedicated architectural outcomes, metrics & live venture squad rosters.', link: { label: 'Cognitive', href: '/startups/portfolio/cognitive-solutions' } },
  { title: 'Investor Network & 7 Studio Services', meta: '/startups/services/*', description: 'Equity, FAST Calculator, Funding, Hiring, Infrastructure, Legal, and Technical sprints.', link: { label: 'Open', href: '/startups/services' } },
];

const HUB_3 = [
  { title: 'Sovereign AI Solutions Hub', meta: '/sample-3d/ai-solutions', description: 'Private VPC vs cloud API token economics, 5 SaaS modules, and open weights.', link: { label: 'Open', href: '/ai-solutions' } },
  { title: 'AI System Architecture Consultation', meta: '/sample-3d/ai-solutions/consultation', description: '10-day ₹35,000 flat-fee bottleneck audit & RAG schematic sprint.', link: { label: 'Open', href: '/ai-solutions/consultation' } },
  { title: 'Custom LLM Training & 5-Stage Pipeline', meta: '/ai-solutions/llm-training', description: 'Data sanitization, NF4 QLoRA, DBERT_AI on Ollama, and India hosting benchmarks.', link: { label: 'Open', href: '/ai-solutions/llm-training' } },
  { title: 'Enterprise SaaS Products Catalog', meta: '/ai-solutions/products', description: 'DBERT Chat, Document AI, Certificate Verification API, Hiring Suite, Intern OS.', link: { label: 'Open', href: '/ai-solutions/products' } },
];

const HUB_4 = [
  { title: 'Learners 4-Stage Ladder Hub', meta: '/sample-3d/learners', description: 'Interactive stepped progression across Launchpad, Accelerate, Fellowship, Jobs.', link: { label: 'Open', href: '/learners' } },
  { title: 'Launchpad (3D Blueprint) & Accelerate', meta: '₹7,999 · ₹4,999', description: 'All 11 domain tabs + city cohort views across India.', link: { label: 'Launchpad', href: '/learners/launchpad' } },
  { title: 'Applied Fellowship (3D Packet)', meta: '/sample-3d/learners/fellowship', description: '3-document credential showcase, PR audits, and Turnitin standards.', link: { label: 'Open', href: '/learners/fellowship' } },
  { title: '11 Canonical Courses & City Pages', meta: '/sample-3d/learners/courses', description: 'Full syllabus accordions, verified alumni, and live PR showcases across 11 tracks.', link: { label: 'Open', href: '/learners/courses' } },
  { title: 'Track Finder · Interview Prep · ATS Scanner', meta: 'Free Diagnostic Utilities', description: '30-second quiz, 1-on-1 panel prep, and instant resume ATS check.', link: { label: 'Track Finder', href: '/learners/track-finder' } },
  { title: 'AI & Verified Tech Jobs Board', meta: '/sample-3d/learners/jobs', description: 'Live LMS openings + 223-city role filters.', link: { label: 'Open', href: '/learners/jobs' } },
];

const HUB_5 = [
  { title: 'Cryptographic Credential Verifier', meta: '/sample-3d/verify', description: 'Interactive SHA-256 certificate lookup and instant validation.', link: { label: 'Open', href: '/verify' } },
  { title: 'Sample Dossier (CERT-DBERT-2026-DA-001)', meta: '/sample-3d/verify/[certId]', description: 'Dynamic candidate rubric, Turnitin score, LOR & LinkedIn credential widget.', link: { label: 'Open', href: '/verify/CERT-DBERT-2026-DA-001' } },
  { title: 'Pre-Vetted Engineers Directory (465+)', meta: '/sample-3d/verify/directory', description: 'Score-ranked recruiter directory with domain filters (/verify/directory/[domainSlug]).', link: { label: 'Open', href: '/verify/directory' } },
  { title: 'Fellowship Enrollment Ledger (₹1,999 / ₹1,500 Balance)', meta: '/sample-3d/enroll/1999', description: 'Candidate lookup autofill, 1-tap UPI QR, UTR check & statutory agreement.', link: { label: 'Open', href: '/enroll/1999' } },
];

const HUB_6 = [
  { title: 'Hire Pre-Vetted Engineers (48h)', meta: '/sample-3d/hire/pre-vetted-engineers', description: 'B2B hiring retainers, 14-day trial guarantee, and 0% commission direct connects.', link: { label: 'Open', href: '/hire/pre-vetted-engineers' } },
  { title: 'Educational Partners (Founding 100 · ₹0)', meta: '/sample-3d/partners/educational', description: 'Campus partnerships across 222 cities, business opportunity model & TPO telemetry.', link: { label: 'Open', href: '/partners/educational' } },
  { title: 'DBERT Labs (R&D · Publications · OSS · Collaborate)', meta: '/sample-3d/labs', description: 'Zenodo DOI briefings, Ollama weights, verified PRs, and research proposal form.', link: { label: 'Open', href: '/labs' } },
  { title: 'Internships & Pan-India Remote Tracks', meta: '/internships · /remote-*', description: 'Role and city landing hubs across 223 Indian corridors + async remote paths.', link: { label: 'Internships', href: '/internships' } },
  { title: 'Engineering Blog & Reader', meta: '/sample-3d/blog', description: 'Static MDX + live LMS benchmarks, categories, and author proof dossiers.', link: { label: 'Open', href: '/blog' } },
];

export default function SampleSitemapPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Complete Sample Ecosystem · 6 Hubs · All Public Routes"
        title="Interactive index of every Unslop sample route"
        description="Every public static and dynamic template of the DBERT website has been redesigned under /sample-3d/* using modular editorial primitives while leaving live production routes completely untouched."
        primaryAction={{ label: 'Return to 3D Studio Home', href: '/' }}
        secondaryAction={{ label: 'Browse Verified Directory', href: '/verify/directory' }}
        trustItems={['5 Interactive 3D Modules', 'All 6 Ecosystem Hubs', '0 Live Production Edits']}
      />

      <RuleStatStrip
        stats={[
          { label: 'Core & Trust', value: '15 Routes', sub: 'about, pricing, facts, legal' },
          { label: 'Startups & Services', value: '17 Routes', sub: 'portfolio, 5 studies, 7 services' },
          { label: 'AI & Enterprise', value: '12 Routes', sub: 'consultation, LLM, 5 SaaS' },
          { label: 'Learners · Verify · Blog', value: '50+ Routes', sub: 'courses, verify, jobs, labs, blogs' },
        ]}
      />

      <EditorialLedger eyebrow="Hub 01" title="Core, About, Trust & Legal (15 Routes)" rows={HUB_1} />
      <EditorialLedger eyebrow="Hub 02" title="Startups, Venture Portfolio & 7 Services (17 Routes)" rows={HUB_2} />
      <EditorialLedger eyebrow="Hub 03" title="Sovereign AI Solutions, LLM Training & 5 SaaS (12 Routes)" rows={HUB_3} />
      <EditorialLedger eyebrow="Hub 04" title="Learners Ladder, 11 Courses, Cities & Jobs (27+ Routes)" rows={HUB_4} />
      <EditorialLedger eyebrow="Hub 05" title="Verification Engine, Directory & Enrollment (9 Routes)" rows={HUB_5} />
      <EditorialLedger eyebrow="Hub 06" title="Hire, Educational Partners, Labs, Internships, Remote & Blog (22+ Routes)" rows={HUB_6} />

      <CtaBand
        eyebrow="Ready To Audit In Browser?"
        title="Jump directly into key flagship routes"
        subtitle="Navigate via the sticky top bar on every page — all internal links stay scoped cleanly inside /sample-3d/*."
        primaryAction={{ label: 'Open Studio Overview', href: '/' }}
        secondaryAction={{ label: 'Open Courses Hub', href: '/learners/courses' }}
      />
    </div>
  );
}
