import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import { ArrowRight, Banknote, Laptop, Scroll } from 'lucide-react';
import StepTimeline from '@/components/ui/StepTimeline';
import Faq from '@/components/seo/Faq';
import VerifiedPRShowcase from '@/components/programs/VerifiedPRShowcase';
import { PRE_PAYMENT_CHECKLIST_FAQS } from '@/config/policy.config';
import { seoConfig } from '@/data/seo.config';
import FellowshipHero3D from './FellowshipHero3D';
import styles from '../page.module.css';

export const metadata: Metadata = {
  title: 'Sample 3D Fellowship',
  description:
    'Unslopped 3D sample of DBERT Applied Fellowship — live client repos, 3-document verifiable credentials, track comparison, PR proof, and FAQs.',
  alternates: { canonical: 'https://dbert.in/sample-3d/fellowship' },
};

const steps = [
  {
    number: '01',
    title: 'Technical Onboarding & Architecture Setup (Weeks 1–2)',
    description:
      'You are assigned to an active venture squad under a senior engineer, granted direct repository access, and set up locally against production database schemas. Weeks 1–2 focus on architecture orientation, CI/CD pipelines, and your first reviewed pull request.',
  },
  {
    number: '02',
    title: 'Active Contribution Sprints & Senior Code Reviews (Weeks 3–6)',
    description:
      'You build REST and streaming API routes, configure vector indexes, write migrations, and submit pull requests directly to live venture repositories. Every PR is rigorously reviewed, commented, and graded by senior engineering staff before merging.',
  },
  {
    number: '03',
    title: 'System Hardening, Verifiable Credentials & Live Production Repo Assignment (Weeks 7–8)',
    description:
      'Final system hardening, integration tests, and documentation. You receive your official 3-document credential packet (verifiable on /verify and directory), Live Production Repo Assignment & Dedicated Placement Support across internal ventures or external partner network, and pre-vetted directory profile.',
  },
];

const faqs = [
  {
    question:
      'Does the ₹1,999 Fellowship include Live Production Repo Assignment & Placement Support?',
    answer:
      'Yes. Fellows receive Live Production Repo Assignment & Dedicated Placement Support across internal DBERT portfolio ventures (Gayatri AI, Alkame, Aivara) or verified corporate hiring partners upon successful sprint completion. Direct applicants seeking LMS internship appointments undergo selective recruitment via lms.dbert.in/apply.',
  },
  {
    question: 'Do I have to complete DBERT Accelerate first?',
    answer:
      'No. There are two entry routes. The first is completing DBERT Accelerate, where mentors have evaluated your foundational code. The second is direct evaluation via our external code screening challenge, open to any engineer regardless of academic background. DBERT does not offer a free internship track; cohort participation uses either the ₹499 Security Deposit Track or the ₹1,999 Applied Fellowship.',
  },
  {
    question: 'Do you guarantee permanent corporate employment or jobs at the end?',
    answer:
      'No, and you should be sceptical of any programme in India that claims a 100% unconditional job guarantee. What we guarantee is real: guaranteed assignment to an active client repository, senior engineering code review on every PR, an independently verifiable Certificate UUID at dbert.in/verify, and an official experience letter. Partner startups review fellow performance logs when hiring, but a referral is an earned introduction, not an unconditional offer.',
  },
  {
    question: 'What kind of work do fellows actually do?',
    answer:
      'Production engineering on live venture codebases with active users. Recent fellows have built REST and token-streaming APIs, Postgres schema migrations, vector RAG retrieval pipelines, and responsive React interfaces across venture projects such as Alkame, Gayatri AI, Aivara Insight Lite, and DBERT Systems.',
  },
  {
    question: 'How long is the fellowship and what does the ₹1,999 fee cover?',
    answer:
      'The programme runs 2 months (8 weeks). The one-time fee of ₹1,999 covers 1-on-1 mentorship, senior code reviews, guaranteed assignment to an active production repository, issuance of the 3-document verifiable credential packet, and Live Production Repo Assignment & Dedicated Placement Support across internal or external partner squads.',
  },
  {
    question: 'Is this remote, and does it work alongside a degree or a job?',
    answer:
      'It is fully remote and squad-based. Sprints are structured around delivery milestones rather than fixed office hours, making it workable alongside final-year college coursework. It involves real production deadlines, requiring approximately 12–15 focused hours per week.',
  },
  {
    question: 'How is the credential verified by recruiters and employers?',
    answer:
      'Every graduate receives an official Certificate of Completion, Academic Project Evaluation, and Letter of Recommendation with a unique UUID. Recruiters can verify the credential instantly at dbert.in/verify or explore all graduates in our public Alphabetical Credential Directory at dbert.in/verify/directory.',
  },
  {
    question: 'Where do I apply, and what are the official internship track fees?',
    answer:
      'DBERT does not have a free or ₹0 internship track. Candidates choose between the ₹499 LMS Security Deposit Track (guided portal tasks & milestones with 100% ₹499 cash refund back to bank/UPI upon clean 2-month completion, plus Certificate of Completion & performance-based LOR provided to everyone) and the ₹1,999 Applied Incubation Fellowship on dbert.in/enroll/1999 (live venture GitHub repo PRs, weekly 1:1 senior reviews, Turnitin credentialing included, and guaranteed partner-project placement).',
  },
  ...PRE_PAYMENT_CHECKLIST_FAQS.slice(0, 4),
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Course',
      name: 'DBERT Fellowship — paid AI internship',
      description: seoConfig['/learners/fellowship'].description,
      provider: {
        '@type': 'Organization',
        name: 'Digital Blinc Education Research And Technology',
        alternateName: 'DBERT',
        url: 'https://dbert.in',
      },
      url: 'https://dbert.in/sample-3d/fellowship',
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

export default function Sample3DFellowshipPage() {
  return (
    <div className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero: Clean Editorial Manifesto + Unboxed 3D Credential Packet */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>DBERT Fellowship · 8 Weeks · ₹1,999</p>
          <h1 className={styles.headline}>A paid AI internship where the code ships</h1>
          <p className={styles.subhead}>
            The DBERT Fellowship places you on a real client codebase under senior review —
            production systems for incubated startups, not practice projects. You leave with
            merged commits, a Live Production Repo Assignment &amp; Dedicated Placement Support,
            and an experience letter a recruiter can verify.
          </p>

          <div className={styles.actions}>
            <Link href="/enroll/1999" className={styles.primaryBtn}>
              <span>Confirm fellowship seat (₹1,999)</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
            <a href="#placement-policy" className={styles.quietLink}>
              Read placement &amp; refund policy
            </a>
          </div>
        </div>

        <FellowshipHero3D />
      </section>

      {/* Hairline Verification Strip + Rule-Divided 3 Key Facts */}
      <section aria-labelledby="facts-heading">
        <h2 id="facts-heading" className="sr-only">
          Verification and key fellowship facts
        </h2>

        <div className={styles.verifyStrip}>
          <Link href="/verify" className={styles.verifyLink}>
            Verifiable Credential UUID
          </Link>
          <Link href="/verify/directory" className={styles.verifyLink}>
            465+ Certified Fellows Directory
          </Link>
          <span style={{ color: 'var(--ok)', fontWeight: 500 }}>
            Live Production Repo Assignment &amp; Placement Support
          </span>
          <Link href="/about/credentials" className={styles.verifyLink}>
            MSME Registered Entity
          </Link>
        </div>

        <div className={styles.ruleCols3} style={{ borderTop: 'none' }}>
          <article className={styles.ruleColItem}>
            <div className={styles.colHead}>
              <Laptop size={16} strokeWidth={1.5} />
              <span>Production work</span>
            </div>
            <h3 className={styles.colTitle}>Real client codebases</h3>
            <p className={styles.colBody}>
              Write secure API routes, configure databases, and deploy model pipelines for
              incubated startups.
            </p>
          </article>
          <article className={styles.ruleColItem}>
            <div className={styles.colHead}>
              <Banknote size={16} strokeWidth={1.5} />
              <span>Post-sprint transition</span>
            </div>
            <h3 className={styles.colTitle}>Live Production Repo Assignment</h3>
            <p className={styles.colBody}>
              Live Production Repo Assignment &amp; Dedicated Placement Support across internal
              DBERT portfolio ventures or hiring partners upon sprint completion.
            </p>
          </article>
          <article className={styles.ruleColItem}>
            <div className={styles.colHead}>
              <Scroll size={16} strokeWidth={1.5} />
              <span>Recruiter proof</span>
            </div>
            <h3 className={styles.colTitle}>Verifiable letters</h3>
            <p className={styles.colBody}>
              Experience letters and LORs signed by the DBERT engineers who reviewed your pull
              requests.
            </p>
          </article>
        </div>
      </section>

      {/* Asymmetrical Editorial Manifesto Spread (65ch Prose + Sticky Marginalia Rail) */}
      <section className={styles.editorialSpread} aria-label="Fellowship architectural manifesto">
        <div className={styles.prose}>
          <h2 style={{ marginTop: 0 }}>What a paid AI internship in India usually gets wrong</h2>
          <p>
            Search for a paid AI internship in India and most of what comes back is a course with an
            internship label stapled to it. The work is a sandbox: a to-do app, a chatbot against a
            public API, a notebook that runs once and is never opened again. The certificate at the
            end certifies attendance. Recruiters have learned to read straight past it, which is why
            so many candidates with three internships on a CV still cannot answer a question about
            production incidents, migrations, or code review.
          </p>
          <p>
            The gap is not knowledge. It is evidence. An engineer who has shipped to a repository
            with users on the other end has a different set of habits — they write migrations that
            can be rolled back, they read a stack trace before they read Stack Overflow, and they
            can explain why a pull request was rejected. Those habits are visible in an interview
            within about ten minutes, and no amount of coursework simulates them. For deeper
            strategic guidance on separating legitimate technical engagements from marketing
            sandboxes, review our{' '}
            <Link href="/blog/paid-ai-internship-india-guide-2026">
              2026 Guide to Paid AI Internships in India
            </Link>
            .
          </p>

          <h2>What the DBERT Fellowship actually is</h2>
          <p>
            The fellowship is a 2-month (8-week), selection-based technical incubation programme that
            places you inside a development squad building software for DBERT&apos;s own incubated
            startups and enterprise clients. It sits at the top of the{' '}
            <Link href="/learners">AI career programs</Link> ladder, after{' '}
            <Link href="/learners/accelerate">the Accelerate engineering programme</Link>, and it is
            the rung where the work stops being ours and starts being a client&apos;s.
          </p>
          <p>
            That distinction drives everything else about the programme. Because a client is waiting
            on the output, your pull requests are reviewed by senior engineers against the same bar
            as any other contributor&apos;s, and rejected on the same grounds. Because the systems
            are live, the work is unglamorous in the specific way real work is unglamorous — schema
            changes, retrieval quality, error handling, the long tail of things that only matter
            when someone is actually using the software.
          </p>

          <h3>Live venture repositories &amp; client deployments</h3>
          <p>
            Fellows work directly on production codebases rather than sandboxes or tutorial
            rebuilds. Recent squads have contributed directly to:
          </p>
          <ul>
            <li>
              <strong>Alkame:</strong> Quantitative financial market intelligence platform featuring
              real-time signal processing, streaming news feeds, and vector-similarity retrieval
              pipelines.
            </li>
            <li>
              <strong>Gayatri AI:</strong> Conversational AI and agent reasoning system with
              localized embeddings and specialized function-calling loops.
            </li>
            <li>
              <strong>Aivara Insight Lite:</strong> High-throughput document intelligence and
              automated pipeline extraction for enterprise records.
            </li>
            <li>
              <strong>DBERT Systems:</strong> Open-weights custom LLMs (e.g.{' '}
              <code>ollama run DBERT/DBERT_AI</code>) and developer infrastructure for reproducible
              agent workflows.
            </li>
          </ul>

          <h3>Selection &amp; two official internship tracks</h3>
          <p>
            The first route is completing{' '}
            <Link href="/learners/accelerate">DBERT Accelerate</Link>, which is how most fellows
            arrive — by then we have evaluated weeks of their code. The second is the external code
            screening challenge, open to anyone regardless of academic background. DBERT offers{' '}
            <strong>no free internship track</strong> — admitted cohort interns join under either
            the <strong>₹499 Security Deposit Track</strong> on LMS or the{' '}
            <strong>₹1,999 Applied Fellowship</strong>.
          </p>
          <p>
            Either way, the application asks for code — a GitHub repository, a deployed application,
            or a screening submission. That is what the selection decision is made on.
          </p>

          <h3>How the Live Production Repo Assignment &amp; Placement Support works</h3>
          <p>
            Graduates of the 2-month applied fellowship receive{' '}
            <strong>Live Production Repo Assignment &amp; Dedicated Placement Support</strong>{' '}
            across internal DBERT portfolio ventures (Gayatri AI, Alkame, Aivara) or verified
            corporate hiring partners. Sprint contributions are audited by senior staff against 4
            objective engineering dimensions:
          </p>
          <ul>
            <li>
              <strong>Code Quality &amp; Cleanliness:</strong> Adherence to strict linting
              (PEP8/ESLint), TypeScript or Python typing, modular architecture, and proper error
              boundaries.
            </li>
            <li>
              <strong>Architecture &amp; Security:</strong> Secure parameterization, database
              migrations, clean API route structures, and zero hardcoded secrets.
            </li>
            <li>
              <strong>Practical Feasibility &amp; Testing:</strong> Passing unit and integration
              tests, reproducible Docker/local setups, and live deployment verification.
            </li>
            <li>
              <strong>Technical Documentation:</strong> Clear READMEs, architecture decision
              records, and endpoint documentation.
            </li>
          </ul>
          <p>
            Upon satisfying capstone audit benchmarks, candidates are transitioned directly into
            active deployment across internal venture repositories or external hiring partner
            squads.
          </p>
          <p>
            The programme fee is <strong>₹1,999</strong> for the 2 months of technical incubation,
            covering 1-on-1 mentorship, senior pull request reviews, guaranteed assignment to an
            active client repository, and official verifiable credential issuance.
          </p>

          <h2>What you leave with</h2>
          <p>Three things, in descending order of how much they matter in an interview:</p>
          <ol>
            <li>
              <strong>Merged commits on a system with users.</strong> Public on GitHub where the
              client permits it, describable in detail where they do not. This is the tangible
              evidence that transforms technical interviews.
            </li>
            <li>
              <strong>An official 3-document credential packet:</strong> Certificate of Completion,
              Academic Project Evaluation, and Letter of Recommendation naming the engineer who
              reviewed your work. Each document carries a unique UUID that anyone can verify
              independently at <Link href="/verify">dbert.in/verify</Link> or in our public{' '}
              <Link href="/verify/directory">Alphabetical Credential Directory</Link>.
            </li>
            <li>
              <strong>Visibility to partner startups.</strong> Hiring partners review fellow sprint
              logs when hiring, and{' '}
              <Link href="/learners/jobs">the AI jobs board for verified builders</Link> is reserved
              for fellows with that verified record.
            </li>
          </ol>

          <h2 id="placement-policy">What we guarantee vs what we do not claim</h2>
          <div className={styles.disclosureNote}>
            <p style={{ marginBottom: '12px' }}>
              <strong style={{ color: 'var(--text-primary)' }}>What we guarantee:</strong> We
              guarantee 100% internship placement across internal DBERT portfolio ventures (Gayatri
              AI, Alkame, Aivara) or verified corporate hiring partners for graduates of the ₹1,999
              Applied Fellowship, active assignment to live repositories under senior engineer code
              review, and an independently verifiable 3-document credential packet upon milestone
              completion.
            </p>
            <p style={{ marginBottom: '12px' }}>
              <strong style={{ color: 'var(--text-primary)' }}>
                Internal &amp; External Venture Placement:
              </strong>{' '}
              Placements are executed directly into active venture projects or partner engineering
              teams based on technical domain fit. This is a real production internship assignment,
              not an unconditional full-time job offer.
            </p>
            <p>
              <strong style={{ color: 'var(--text-primary)' }}>
                100% ₹499 Cash Refund &amp; Track Boundaries:
              </strong>{' '}
              DBERT offers no free internship track. The ₹499 LMS Security Deposit Track covers
              guided portal tasks/milestones, provides Certificate of Completion &amp;
              performance-based LOR to everyone, and delivers a{' '}
              <strong>100% ₹499 cash refund back to bank/UPI</strong> on clean 2-month completion.
              Standalone ₹299 verification fees are discontinued — Turnitin checks and 3-document
              credentials are <strong>included</strong> in the ₹1,999 Fellowship. Live venture repo
              PRs, weekly 1:1 mentorship, and structured partner-repo sprint assignment require the ₹1,999
              Fellowship (distinct from external corporate employment guarantees). See our <Link href="/refund">refund &amp; deposit policy</Link>,{' '}
              <Link href="/terms">terms of service</Link>, and <Link href="/grievance">grievance redressal</Link> before payment.
            </p>
          </div>

          <h2>Why this is structured as a fellowship, not a course</h2>
          <p>
            A course can be run at any scale — the marginal cost of one more student is close to
            zero. Client work cannot. Every fellow consumes senior engineering review time on a
            repository with a deadline, which is the scarcest thing DBERT has. That constraint is
            why the programme is selective, why squads are small, and why we cannot simply admit
            everyone who applies.
          </p>
          <p>
            It is also why the fellowship is high-velocity and deliverables-oriented. The
            programme only works if fellows ship: a squad carrying someone who does not is a squad
            missing a client deadline.
          </p>
        </div>

        {/* Sticky Marginalia Rail */}
        <aside className={styles.marginalia} aria-label="Fellowship comparison and key distinctions">
          <div>
            <span className={styles.monoCode}>The honest comparison</span>
            <div style={{ marginTop: '8px' }}>
              <div className={styles.diffRow}>
                <span className={styles.diffDel}>Unpaid prompt engineering on toy notebooks</span>
                <span className={styles.diffAdd}>→ Merged commits on live venture repos</span>
              </div>
              <div className={styles.diffRow}>
                <span className={styles.diffDel}>Certificate of online video attendance</span>
                <span className={styles.diffAdd}>→ Verifiable UUID credential on /verify</span>
              </div>
              <div className={styles.diffRow}>
                <span className={styles.diffDel}>
                  Paying ₹1.5L upfront with empty job guarantees
                </span>
                <span className={styles.diffAdd}>
                  → Live Production Repo Assignment &amp; Placement Support
                </span>
              </div>
            </div>
          </div>

          <div>
            <span className={styles.monoCode}>What makes the fellowship different</span>
            <ul className={styles.topicList} style={{ marginTop: '12px' }}>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Not sandbox toys</strong> —
                production databases and live API pipelines, on the client repository.
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Senior code review</strong> — every
                pull request reviewed and graded before it merges.
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Independently verifiable</strong>{' '}
                — the letter carries an ID a recruiter can check without asking us.
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Direct hiring visibility</strong> —
                partner startups read performance logs when they hire.
              </li>
            </ul>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <span className={styles.monoMeta}>Jump to audit proof</span>
            <a href="#track-comparison" className={styles.quietLink}>
              ₹499 vs ₹1,999 Matrix
            </a>
            <a href="#shipped-proof" className={styles.quietLink}>
              Merged GitHub PR Proof
            </a>
            <a href="#timeline" className={styles.quietLink}>
              8-Week Sprint Timeline
            </a>
            <a href="#faqs" className={styles.quietLink}>
              12 Frequently Asked Questions
            </a>
          </div>
        </aside>
      </section>

      {/* Verified PR Showcase */}
      <section className={styles.section}>
        <VerifiedPRShowcase trackSlug="python-automation" limit={6} />
      </section>

      {/* 2-Month Incubation Timeline */}
      <section id="timeline" className={styles.section} aria-labelledby="timeline-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.monoCode}>Sprint cadence</span>
          <h2 id="timeline-heading" className={styles.sectionTitle}>
            How the 2-month incubation is structured
          </h2>
        </div>
        <StepTimeline steps={steps} />
      </section>

      {/* Full FAQs */}
      <section id="faqs" className={styles.section}>
        <Faq items={faqs} heading="Paid AI internship — common questions" />
      </section>

      {/* Detailed Engineering & Program Guides Strip */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.monoCode}>Engineering references</span>
          <h3 className={styles.sectionTitle} style={{ fontSize: '26px' }}>
            Detailed engineering &amp; program guides
          </h3>
        </div>
        <div className={styles.verifyStrip}>
          <Link
            href="/blog/dbert-unpaid-internship-vs-paid-corporate-vs-self-learning"
            className={styles.verifyLink}
          >
            DBERT vs. Paid Corporate vs. Self-Learning →
          </Link>
          <Link
            href="/blog/dbert-1999-program-non-refundable-value-breakdown"
            className={styles.verifyLink}
          >
            ₹1,999 Policy Breakdown →
          </Link>
          <Link
            href="/blog/inside-dbert-engineering-sprints-rag-saas-security-qa-ocr-bots"
            className={styles.verifyLink}
          >
            Real Sprint Proof: RAG, SaaS &amp; Bots →
          </Link>
          <Link
            href="/blog/how-to-verify-dbert-internship-and-get-hired"
            className={styles.verifyLink}
          >
            Verify &amp; Get Hired →
          </Link>
        </div>
      </section>

      {/* Closing CTA Band */}
      <section className={styles.ctaBand}>
        <h2 className={styles.sectionTitle}>Applications open for the next cohort</h2>
        <p className={styles.sectionSub}>
          Entry is by completing{' '}
          <Link href="/learners/accelerate" style={{ color: 'var(--accent)' }}>
            DBERT Accelerate
          </Link>{' '}
          or by passing the external code screening challenge. Bring code, not a CV.
        </p>
        <div className={styles.actions}>
          <Link href="/enroll/1999" className={styles.primaryBtn}>
            <span>Confirm Fellowship Seat (₹1,999 All-Inclusive)</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
          <Link href="/learners/courses" className={styles.quietLink}>
            Explore all 11 domain syllabi
          </Link>
        </div>
      </section>

      {/* Quiet Sample Footer Navigation */}
      <footer className={styles.sampleFooter} aria-label="Sample page navigation">
        <span>DBERT Editorial Sample Pages</span>
        <div className={styles.sampleFooterLinks}>
          <Link href="/sample-3d" className={styles.sampleFooterLink}>
            Studio Overview
          </Link>
          <Link href="/sample-3d/portfolio" className={styles.sampleFooterLink}>
            Portfolio
          </Link>
          <Link href="/sample-3d/launchpad" className={styles.sampleFooterLink}>
            Launchpad
          </Link>
          <Link
            href="/sample-3d/fellowship"
            className={`${styles.sampleFooterLink} ${styles.sampleFooterLinkActive}`}
          >
            Fellowship
          </Link>
        </div>
      </footer>
    </div>
  );
}
