'use client';

import React, { useState } from 'react';
import Link from '@/components/unslop/SampleLink';
import {
  ArrowRight,
  MessageSquare,
  FileText,
  ShieldCheck,
  Users,
  MonitorSmartphone,
  Plus,
  Layers,
  Building2,
  Terminal,
} from 'lucide-react';
import DossierSlab3D, { VERIFIED_SAMPLES } from '@/components/3d/DossierSlab3D';
import Ladder3DShowcase from '@/components/3d/Ladder3DShowcase';
import AITrustBanner from '@/components/common/AITrustBanner';
import CaseProof from '@/components/ui/CaseProof';
import FounderNote from '@/components/ui/FounderNote';
import styles from './page.module.css';

export interface FeaturedTrackSummary {
  slug: string;
  title: string;
  desc: string;
  skills: string[];
  fee: string;
}

const DOORS = [
  {
    icon: Layers,
    who: 'Founders',
    title: 'Trade equity for an engineering team',
    description:
      'Skip the early cash burn. We architect, build, and ship your MVP as your technical co-founder.',
    ctaLabel: 'See the incubation model',
    href: '/startups',
  },
  {
    icon: Building2,
    who: 'Enterprises',
    title: 'Deploy production-ready AI',
    description:
      'Five battle-tested SaaS products — from secure LLM chat to document pipelines — ready for your VPC.',
    ctaLabel: 'Browse products',
    href: '/ai-solutions',
  },
  {
    icon: Terminal,
    who: 'Learners',
    title: 'Build your way into an AI career',
    description:
      'A four-stage ladder from first Python script to a verified production internship with dedicated placement assistance on real client systems.',
    ctaLabel: 'Start the ladder',
    href: '/learners',
  },
];

const INCUBATION_STEPS = [
  {
    n: '01',
    title: 'Application review',
    description: 'Submit your pitch deck and MVP details. We reply to every application.',
    duration: '≈ 5 working days',
  },
  {
    n: '02',
    title: 'Technical audit',
    description: 'Our engineers pressure-test your architecture, data strategy, and scope.',
    duration: '≈ 1 week',
  },
  {
    n: '03',
    title: 'Partner interview',
    description: 'Equity terms and incubation scope, discussed openly with our partners.',
    duration: '1 session',
  },
  {
    n: '04',
    title: 'Onboarding & sprints',
    description: 'Sign the term sheet. Your dedicated squad starts building in week one.',
    duration: 'sprint 0 → launch',
  },
];

const PRODUCTS = [
  {
    icon: MessageSquare,
    title: 'DBERT Chat',
    description:
      'Secure LLM chat over your internal knowledge base. Runs inside your VPC — nothing leaves your network.',
    bornFrom: "a client who couldn't use ChatGPT for compliance reasons",
    spec: 'SOC2-ready · self-host',
    href: '/ai-solutions/products/dbert-chat',
  },
  {
    icon: FileText,
    title: 'Document AI',
    description:
      'OCR and structured parsing for contracts, invoices, and unstructured PDFs — at pipeline scale.',
    bornFrom: '8,000 legal PDFs nobody wanted to read manually',
    spec: '99.2% field accuracy',
    href: '/ai-solutions/products/document-ai',
  },
  {
    icon: ShieldCheck,
    title: 'Certificate API',
    description:
      'Cryptographically verifiable credentials — issue, revoke, and validate with one endpoint.',
    bornFrom: 'people forging our own internship certificates',
    spec: 'REST + webhooks',
    href: '/ai-solutions/products/certificate-verification-api',
  },
  {
    icon: Users,
    title: 'Hiring Suite',
    description:
      'Resume parsing, structured scoring, and interview scheduling — tuned for engineering roles.',
    bornFrom: 'screening 1,400 fellowship applications by hand. once.',
    spec: 'ATS integrations',
    href: '/ai-solutions/products/hiring-automation-suite',
  },
  {
    icon: MonitorSmartphone,
    title: 'Intern Manager',
    description:
      'The portal we run our own fellowship on — squads, sprints, reviews, and certificates end-to-end.',
    bornFrom: 'our own chaos, before we systemized it',
    spec: 'Runs our studio',
    href: '/ai-solutions/products/intern-management-system',
  },
  {
    icon: Plus,
    title: 'Custom LLM & Hosting',
    description:
      'Private LLM fine-tuning and hosting, built on your data, deployed on your infrastructure.',
    bornFrom: 'dedicated VPC weights and custom evaluation suites',
    spec: 'Private deployment',
    href: '/ai-solutions/llm-training',
  },
];

const LADDER_STEPS = [
  {
    num: 'R1',
    tag: 'Foundation',
    title: 'DBERT Launchpad',
    forText:
      'For career switchers and beginners starting from zero. Python fundamentals, AI literacy, and your first GitHub portfolio.',
    outcome: 'a working portfolio and a clear trajectory',
  },
  {
    num: 'R2',
    tag: 'Production skills · Most popular',
    title: 'DBERT Accelerate',
    forText:
      'For engineers and Launchpad alumni. Ship real AI systems — RAG pipelines, agents, deployments — under senior review.',
    outcome: 'deployment credentials + industry certification',
  },
  {
    num: 'R3',
    tag: 'Real experience · Live repo internship',
    title: 'DBERT Fellowship',
    forText:
      'Top performers join squads building production systems for real incubated clients — with Live Production Repo Assignment & Dedicated Placement Support.',
    outcome: 'verified client experience + dedicated placement assistance',
  },
  {
    num: 'R4',
    tag: 'Career outcome',
    title: 'AI job placement',
    forText:
      'Direct referrals and portfolio reviews for verified builders — into our portfolio companies and partner enterprises.',
    outcome: 'an AI engineering role, on merit you can prove',
  },
];

export default function Sample3DClient({
  featuredTracks,
}: {
  featuredTracks: FeaturedTrackSummary[];
}) {
  const [selectedFellow, setSelectedFellow] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const currentFellow = VERIFIED_SAMPLES[selectedFellow] ?? VERIFIED_SAMPLES[0];

  return (
    <div className={styles.page}>
      {/* Hero: Open Editorial + Unboxed 3D Dossier */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>DBERT Venture Studio · Delhi NCR</p>
          <h1 className={styles.headline}>The venture studio that writes the code</h1>
          <p className={styles.subhead}>
            DBERT incubates AI startups for equity, ships sovereign enterprise SaaS, and trains the
            engineers who build both — one technical flywheel, run from Delhi NCR.
          </p>
          <div className={styles.actions}>
            <Link href="/startups/register" className={styles.primaryBtn}>
              <span>Apply for incubation</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
            <Link href="/learners" className={styles.quietLink}>
              Explore learner programs
            </Link>
          </div>
          <div className={styles.trustLine}>
            <span>MSME Registered</span>
            <span aria-hidden="true">·</span>
            <span>100% IP Retained</span>
            <span aria-hidden="true">·</span>
            <span>Delhi NCR Studio</span>
            <span aria-hidden="true">·</span>
            <span>SOC2-ready VPC</span>
          </div>
        </div>

        <div className={styles.heroStage}>
          <DossierSlab3D selectedIndex={selectedFellow} />
          <div className={styles.stageControls}>
            <div className={styles.tabStrip} role="tablist" aria-label="Verified fellow dossiers">
              {VERIFIED_SAMPLES.map((item, idx) => {
                const isActive = selectedFellow === idx;
                return (
                  <button
                    key={item.certId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedFellow(idx)}
                    className={`${styles.tabTextBtn} ${
                      isActive ? styles.tabTextBtnActive : ''
                    }`}
                  >
                    {item.holderName}
                  </button>
                );
              })}
            </div>
            <Link href={`/verify/${currentFellow.certId}`} className={styles.quietLink}>
              Inspect dossier
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Hairline Rule Stat Strip */}
      <section aria-label="Studio metrics">
        <div className={styles.ruleStatStrip}>
          <div className={styles.ruleStatCell}>
            <span className={styles.monoMeta}>The studio</span>
            <span className={styles.statNumber}>4</span>
            <span className={styles.statLabel}>ventures incubated</span>
          </div>
          <div className={styles.ruleStatCell}>
            <span className={styles.monoMeta}>Products</span>
            <span className={styles.statNumber}>5</span>
            <span className={styles.statLabel}>SaaS products live</span>
          </div>
          <div className={styles.ruleStatCell}>
            <span className={styles.monoMeta}>Learning</span>
            <span className={styles.statNumber}>120+</span>
            <span className={styles.statLabel}>fellows trained</span>
          </div>
          <div className={styles.ruleStatCell}>
            <span className={styles.monoMeta}>Time to market</span>
            <span className={styles.statNumber}>~6 mo</span>
            <span className={styles.statLabel}>faster to market*</span>
          </div>
        </div>
        <p className={styles.footnote}>
          *measured across our last three ventures, first commit → first paying user.
        </p>
      </section>

      <AITrustBanner />

      {/* Three Doors In (Rule-Divided Columns) */}
      <section className={styles.section} aria-labelledby="audience-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.monoCode}>Choose your path</span>
          <h2 id="audience-heading" className={styles.sectionTitle}>
            One studio. Three doors in.
          </h2>
          <p className={styles.sectionSub}>
            Whether you&apos;re building a startup, deploying enterprise AI, or learning to ship
            production code — DBERT was designed to serve all three.
          </p>
        </div>

        <div className={styles.ruleCols3}>
          {DOORS.map((door) => {
            const Icon = door.icon;
            return (
              <article key={door.who} className={styles.ruleColItem}>
                <div className={styles.colHead}>
                  <Icon size={16} strokeWidth={1.5} />
                  <span>{door.who}</span>
                </div>
                <h3 className={styles.colTitle}>{door.title}</h3>
                <p className={styles.colBody}>{door.description}</p>
                <div>
                  <Link href={door.href} className={styles.quietLink}>
                    {door.ctaLabel}
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Incubation Pipeline (Horizontal Timeline Rail) */}
      <section className={styles.section} id="incubation" aria-labelledby="inc-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.monoCode}>01 · Incubation</span>
          <h2 id="inc-heading" className={styles.sectionTitle}>
            Application to first sprint in four steps
          </h2>
          <p className={styles.sectionSub}>
            A defined pipeline, not a black box. Every startup that enters knows exactly where it
            stands and what comes next.
          </p>
        </div>

        <div className={styles.timelineRail}>
          {INCUBATION_STEPS.map((step) => (
            <article key={step.n} className={styles.timelineStop}>
              <div className={styles.timelineMetaRow}>
                <span className={styles.monoCode}>{step.n}</span>
                <span className={styles.monoMeta}>{step.duration}</span>
              </div>
              <h3 className={styles.colTitle}>{step.title}</h3>
              <p className={styles.colBody}>{step.description}</p>
            </article>
          ))}
        </div>

        <div className={styles.disclosureNote}>
          <strong style={{ color: 'var(--text-primary)' }}>Honest disclosure:</strong> we accept
          fewer than one in five applications. Our engineers join your cap table with you — so we
          only take on ventures we genuinely believe we can build. If it&apos;s a no, we&apos;ll
          tell you why.
        </div>
      </section>

      {/* Production Software Ledger */}
      <section className={styles.section} id="products" aria-labelledby="products-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.monoCode}>02 · Products</span>
          <h2 id="products-heading" className={styles.sectionTitle}>
            Software we run in production, sold as a product
          </h2>
          <p className={styles.sectionSub}>
            Nothing here was built to be sold. Each one solved a problem inside our own studio first
            — then got hardened for enterprise deployment.
          </p>
        </div>

        <div className={styles.ledger}>
          {PRODUCTS.map((product) => {
            const Icon = product.icon;
            return (
              <div key={product.title} className={styles.ledgerRow}>
                <div className={styles.ledgerPrimary}>
                  <span
                    className={styles.ledgerTitle}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  >
                    <Icon size={16} strokeWidth={1.5} style={{ color: 'var(--text-muted)' }} />
                    {product.title}
                  </span>
                  <span className={styles.monoMeta}>Born from: {product.bornFrom}</span>
                </div>
                <div className={styles.ledgerDesc}>{product.description}</div>
                <div className={styles.monoMeta}>{product.spec}</div>
                <div>
                  <Link href={product.href} className={styles.quietLink}>
                    Explore
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* For Learners: Interactive 3D Ladder + Track Table */}
      <section className={styles.section} id="learners" aria-labelledby="learners-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.monoCode}>03 · For learners</span>
          <h2 id="learners-heading" className={styles.sectionTitle}>
            Four rungs from zero to hired
          </h2>
          <p className={styles.sectionSub}>
            This is a sequence, not a catalog — each rung exists to qualify you for the next, and
            the top feeds directly into our incubated startups.
          </p>
        </div>

        <div className={styles.ladderSplit}>
          <div className={styles.ladderList} role="tablist" aria-label="Career ladder stages">
            {LADDER_STEPS.map((step, idx) => {
              const isActive = activeStage === idx;
              return (
                <button
                  key={step.num}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStage(idx)}
                  className={`${styles.ladderRow} ${isActive ? styles.ladderRowActive : ''}`}
                >
                  <div className={styles.ladderRowHead}>
                    <span className={styles.monoCode}>{step.num}</span>
                    <span className={styles.ladderName}>{step.title}</span>
                    <span className={styles.monoMeta}>{step.tag}</span>
                  </div>
                  <p className={styles.ladderSummary}>{step.forText}</p>
                  <span className={styles.monoMeta}>Outcome: {step.outcome}</span>
                </button>
              );
            })}
          </div>

          <div className={styles.heroStage}>
            <div className={styles.stageControls} style={{ borderTop: 'none', paddingTop: 0 }}>
              <span className={styles.monoMeta}>Stepped progression</span>
              <span className={styles.monoCode}>
                {LADDER_STEPS[activeStage]?.num} · {LADDER_STEPS[activeStage]?.title}
              </span>
            </div>
            <Ladder3DShowcase
              steps={LADDER_STEPS}
              activeStage={activeStage}
              onSelectStage={setActiveStage}
            />
          </div>
        </div>

        {/* Featured 6 Engineering Tracks Ledger */}
        <div className={styles.sectionHeaderRow} style={{ marginTop: '16px' }}>
          <div className={styles.sectionHeader}>
            <span className={styles.monoCode}>Applied fellowships · 2-month sprints</span>
            <h3 className={styles.sectionTitle} style={{ fontSize: '26px' }}>
              Featured engineering tracks
            </h3>
            <p className={styles.sectionSub}>
              Every fellow builds production features with Live Production Repo Assignment &amp;
              Dedicated Placement Support across internal ventures and hiring partners.
            </p>
          </div>
          <Link href="/learners/courses" className={styles.quietLink}>
            View all 11 tracks
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>

        <div className={styles.ledger}>
          {featuredTracks.map((track) => (
            <div key={track.slug} className={styles.ledgerRow}>
              <div className={styles.ledgerPrimary}>
                <span className={styles.ledgerTitle}>{track.title}</span>
                <span className={styles.monoMeta}>{track.skills.join(' · ')}</span>
              </div>
              <div className={styles.ledgerDesc}>{track.desc}</div>
              <div className={styles.monoMeta}>{track.fee} · 2 Mo</div>
              <div>
                <Link href={`/learners/courses/${track.slug}`} className={styles.quietLink}>
                  Curriculum
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Proof */}
      <section className={styles.section} id="proof" aria-labelledby="proof-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.monoCode}>04 · Portfolio proof</span>
          <h2 id="proof-heading" className={styles.sectionTitle}>
            What incubation looks like in numbers
          </h2>
        </div>

        <CaseProof
          kicker="Case study · Alkame"
          quote="Alkame shipped its conformal-prediction engine to market months ahead of plan, with our engineering squad committing directly to their main branch under a 2–6% equity exchange. No agency retainers, no token-escalation surprises — just deterministic MLOps and audited PR reviews."
          authorName="Abhinav"
          authorRole="Founder, DBERT Labs"
          authorInitial="A"
          stamp="Verified build"
          data={[
            { label: 'Time to MVP', value: 'faster', accent: '6 mo' },
            { label: 'Founder cash spent on dev', value: '₹0' },
            { label: 'Engineers on squad', value: '5' },
            { label: 'Codebase ownership', value: '100%' },
          ]}
        />
      </section>

      {/* Founder's Note */}
      <section aria-label="Founder note">
        <FounderNote
          label="A note from the founder"
          heading="Why we built DBERT this way"
          avatarSrc="/founder.jpg"
          paragraphs={[
            <>
              Most incubators give startups advice and a co-working desk. Most edtechs give students
              videos and a certificate. We watched both fail the same way: nobody actually{' '}
              <em>builds</em> anything.
            </>,
            <>
              So we wired the three together. Our fellows learn by writing production code for our
              incubated startups. Our startups get an engineering team without burning cash. Our
              products exist because we needed them ourselves first. When one part of the studio
              ships, the other two get stronger.
            </>,
            <>
              It&apos;s slower to explain than &ldquo;we&apos;re an AI company.&rdquo; But it works,
              and every number on this page is one we can show you the commit history for.
            </>,
          ]}
          signature="— Abhinav"
          attribution={
            <>
              Founder, DBERT
              <br />
              Digital Blinc Education Research &amp; Technology · Delhi
            </>
          }
        />
      </section>

      {/* What is DBERT + Official Domain Notice */}
      <section className={styles.prose} style={{ maxWidth: '68ch' }}>
        <h2>What is DBERT?</h2>
        <p>
          DBERT — Digital Blinc Education Research and Technology — is an AI venture studio based in
          Delhi, India. It runs three connected businesses. It works as an{' '}
          <Link href="/startups">AI startup incubator in India</Link>, taking equity instead of fees
          and delivering <Link href="/startups/services">startup incubation services</Link> from
          architecture through MVP. It sells the{' '}
          <Link href="/ai-solutions">enterprise AI solutions</Link> that studio work produced,
          including self-hosted LLM chat, document AI, and{' '}
          <Link href="/verify">verifiable certificates</Link>. And it runs{' '}
          <Link href="/learners">AI career programs</Link>, from{' '}
          <Link href="/learners/track-finder">₹1,999, ₹4,999 &amp; ₹7,999 cohorts</Link> (2 months
          extendable up to 6 months, remote-first with onsite optional after 2 months, and
          Placement Assistance), plus{' '}
          <Link href="/blog/final-year-btech-bca-mca-2-month-verifiable-internship-certificate-india">
            verifiable college submission certificates
          </Link>{' '}
          and <Link href="/learners/courses">courses with certificates</Link> up to an applied
          engineering fellowship with Live Production Repo Assignment &amp; Dedicated Placement
          Support on real client systems. Each part feeds the others — fellows staff the startup
          builds, and the startup builds harden the products. Compare{' '}
          <Link href="/blog/dbert-vs-unstop-vs-internshala-india-internships-2027">
            DBERT vs Unstop &amp; Internshala
          </Link>
          , see <Link href="/pricing">what everything costs</Link>, or read the{' '}
          <Link href="/blog">engineering blog</Link>.
        </p>

        <div className={styles.disclosureNote}>
          <strong style={{ color: 'var(--text-primary)' }}>
            Official Domain Notice: DBERT.online is Now DBERT.in
          </strong>
          <p style={{ marginTop: '6px' }}>
            Please note that <strong>dbert.online is not the active platform</strong>. All official
            operations, startup incubation tracks, and learner certifications have permanently moved
            to <strong>dbert.in</strong>. Read our full{' '}
            <Link href="/dbert-online">dbert.online domain migration advisory</Link>.
          </p>
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className={styles.ctaBand}>
        <h2 className={styles.sectionTitle}>Bring the idea. We bring the engineering.</h2>
        <p className={styles.sectionSub}>
          Applications for the 2026/2027 venture incubation cohort are open. Every submission
          undergoes a structured technical evaluation by our engineering team.
        </p>
        <div className={styles.actions}>
          <Link href="/startups/register" className={styles.primaryBtn}>
            <span>Apply for incubation</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
        <div className={styles.trustLine} style={{ borderTop: 'none', paddingTop: 0 }}>
          <span>Batch 2026/2027 Open</span>
          <span aria-hidden="true">·</span>
          <span>5 Working Days Review Window</span>
          <span aria-hidden="true">·</span>
          <span>Direct Technical Review</span>
          <span aria-hidden="true">·</span>
          <span>Partner-Level Engineering Review</span>
        </div>
      </section>

      {/* Quiet Sample Footer Navigation */}
      <footer className={styles.sampleFooter} aria-label="Sample page navigation">
        <span>DBERT Editorial Sample Pages</span>
        <div className={styles.sampleFooterLinks}>
          <Link href="/sample-3d" className={`${styles.sampleFooterLink} ${styles.sampleFooterLinkActive}`}>
            Studio Overview
          </Link>
          <Link href="/sample-3d/portfolio" className={styles.sampleFooterLink}>
            Portfolio
          </Link>
          <Link href="/sample-3d/launchpad" className={styles.sampleFooterLink}>
            Launchpad
          </Link>
          <Link href="/sample-3d/fellowship" className={styles.sampleFooterLink}>
            Fellowship
          </Link>
        </div>
      </footer>
    </div>
  );
}
