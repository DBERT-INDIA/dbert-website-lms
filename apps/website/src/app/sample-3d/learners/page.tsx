import React from 'react';
import type { Metadata } from 'next';
import LearnersLadderHeroClient, {
  type LearnersLadderStage,
} from '@/components/unslop/LearnersLadderHeroClient';
import {
  RuleStatStrip,
  RuleColumns,
  EditorialLedger,
  TimelineRail,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import PrReviewTerminal from '@/components/ui/PrReviewTerminal';
import { getFeaturedTracks } from '@/data/courses.config';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Learners — 4-Stage AI Engineering Career Ladder | DBERT',
  description:
    'Progressive AI career trajectory across Launchpad (₹7,999), Accelerate (₹4,999), Applied Fellowship (₹1,999), and curated placement roles.',
  robots: { index: false, follow: false },
};

const LADDER_STAGES: LearnersLadderStage[] = [
  {
    num: '01',
    tag: 'Beginner Friendly',
    title: 'DBERT Launchpad',
    price: '₹7,999 / 2 months',
    forText: 'Complete beginners, non-CS students, and professionals moving into production code.',
    outcome: 'Master Python syntax, Git branching, CLI tooling & JSON/CSV formats.',
    ctaText: 'Start Launchpad ->',
    ctaHref: '/learners/launchpad',
  },
  {
    num: '02',
    tag: 'Industrial Training',
    title: 'DBERT Accelerate',
    price: '₹4,999 / 2 months',
    forText: 'Intermediate devs and graduates across 11 applied engineering tracks.',
    outcome: 'Ship 3 applied modules (APIs, RAG, SQL/BI, Security or DevOps) under PR review.',
    ctaText: 'Explore Accelerate ->',
    ctaHref: '/learners/accelerate',
  },
  {
    num: '03',
    tag: 'Live Production Repo',
    title: 'DBERT Fellowship',
    price: '₹1,999 / 2 months',
    forText: 'Code-ready builders contributing pull requests inside live client & venture repositories.',
    outcome: 'Graduate with merged PRs, signed LORs, and 3-doc verifiable proof packets.',
    ctaText: 'Inspect Fellowship ->',
    ctaHref: '/learners/fellowship',
  },
  {
    num: '04',
    tag: 'Verified Placement',
    title: 'AI Jobs & Referrals',
    price: 'Placement Board',
    forText: 'Verified fellows unlocking direct partner startup referrals and ATS interview prep.',
    outcome: 'Skip cold resume black holes with audited repository evidence.',
    ctaText: 'View AI jobs ->',
    ctaHref: '/learners/jobs',
  },
];

const FAQS = [
  {
    question: 'Does the DBERT Fellowship include live production repo assignment & placement support?',
    answer:
      'Yes. Our 2-month Applied Fellowship pairs admitted engineers with active DBERT portfolio ventures (Gayatri AI, Alkame, Dhanvee) and corporate partner repositories with dedicated placement referrals.',
  },
  {
    question: 'Can I skip Launchpad and enter Accelerate or Fellowship directly?',
    answer:
      'Yes. If you already know Python fundamentals and Git CLI, jump straight into Accelerate (₹4,999) or qualify directly for the ₹1,999 Fellowship via repository screening on lms.dbert.in.',
  },
  {
    question: 'Do you guarantee a job placement upon enrollment?',
    answer:
      'No — we believe in honest educational disclosure. We provide indisputable proof: merged pull requests on real codebases, Turnitin-vetted evaluation rubrics, signed mentor LORs, and partner startup referrals.',
  },
  {
    question: 'Has DBERT migrated from dbert.online to dbert.in?',
    answer:
      'Yes. DBERT now operates exclusively at dbert.in and lms.dbert.in. Do not use dbert.online as an active portal.',
  },
  {
    question: 'Are EMI installments available for Launchpad and Accelerate?',
    answer:
      'Yes, flexible monthly installments are supported on both Launchpad (₹7,999) and Accelerate (₹4,999).',
  },
];

export default function SampleLearnersHubPage() {
  const featuredTracks = getFeaturedTracks();

  return (
    <div className={styles.page}>
      <LearnersLadderHeroClient stages={LADDER_STAGES} />

      <RuleStatStrip
        stats={[
          { label: 'Stage 01 · Launchpad', value: '₹7,999', sub: '2-mo 0-to-1 beginner syntax & Git' },
          { label: 'Stage 02 · Accelerate', value: '₹4,999', sub: '2-mo intermediate systems sprints' },
          { label: 'Stage 03 · Fellowship', value: '₹1,999', sub: 'live repo PRs + 3-doc credentials' },
          { label: 'Domain catalog', value: '11 Tracks', sub: 'verified on /verify with UUIDs' },
        ]}
        footnote="Transparent 2-month core structure (extendable to 6 months for university credit) — start 100% remotely across India."
      />

      <RuleColumns
        eyebrow="Choose A Starting Point"
        title="Self-select your engineering velocity"
        columns={3}
        items={[
          {
            tag: 'Stage 01 · Beginner · ₹7,999',
            title: 'DBERT Launchpad',
            body: 'Python syntax, Git CLI branching, and structured JSON/CSV manipulation for non-CS students and career switchers.',
            action: { label: 'Start Launchpad', href: '/learners/launchpad' },
          },
          {
            tag: 'Stage 02 · Applied · ₹4,999',
            title: 'DBERT Accelerate',
            body: 'Build production RAG pipelines, configure local vLLM inference, and ship reviewed microservices.',
            action: { label: 'Explore Accelerate', href: '/learners/accelerate' },
          },
          {
            tag: 'Stage 03 · Fellowship · ₹1,999',
            title: 'Applied AI Fellowship',
            body: 'Join embedded venture squads to commit code directly into live production repositories and earn signed proof.',
            action: { label: 'Inspect Fellowship', href: '/learners/fellowship' },
          },
        ]}
      />

      <TimelineRail
        eyebrow="Why A Progressive Ladder Outperforms Video Catalogues"
        title="Cumulative systems mastery vs disconnected video certificates"
        subtitle="Real software engineering is cumulative: you cannot orchestrate autonomous agents reliably until API schemas, Git branching, and vector storage work together cleanly."
        steps={LADDER_STAGES.map((st) => ({
          num: st.num,
          title: `${st.title} (${st.price})`,
          description: `${st.forText} ${st.outcome}`,
          meta: st.tag,
        }))}
      />

      <section className={styles.section} aria-label="Pull request review simulation">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>Live Senior Code Review Standard</p>
            <h2 className={styles.headingLg}>Every credential is backed by reviewed code commits</h2>
          </div>
        </div>
        <div className={styles.frame}>
          <PrReviewTerminal />
        </div>
      </section>

      <RuleColumns
        eyebrow="Courses By Specialization"
        title="Featured applied AI & engineering tracks"
        columns={3}
        items={featuredTracks.map((domain) => ({
          tag: `${domain.badge} · ₹1,999 Fellowship`,
          title: domain.name,
          body: `${domain.shortDescription} (${domain.technologies.slice(0, 3).map((t) => t.name).join(' · ')})`,
          action: { label: 'Inspect career track', href: domain.canonicalPath },
        }))}
      />

      <EditorialLedger
        eyebrow="Free Diagnostic & Placement Tools"
        title="Check readiness before paying any cohort fee"
        rows={[
          {
            title: '30-Second Track Finder Quiz',
            meta: 'Diagnostic Triage',
            description: 'Answer four rapid engineering questions to get matched honestly across Launchpad, Accelerate, Fellowship, or ₹0 external LMS roles.',
            link: { label: 'Take track finder quiz', href: '/learners/track-finder' },
          },
          {
            title: 'Free AI Resume & ATS Scanner',
            meta: 'Zero-Cost Tool',
            description: 'Score your technical resume against automated recruiter filters and identify missing domain stack keywords.',
            link: { label: 'Run free ATS check', href: '/learners/resume-checker' },
          },
          {
            title: 'Technical Interview Prep',
            meta: 'Panel Coaching',
            description: 'Prepare for system design panels, GitHub README reviews, and live coding evaluations.',
            link: { label: 'Inspect interview prep', href: '/learners/interview-prep' },
          },
        ]}
      />

      <DisclosureNote label="The Evidence Wall · Transparent Verification">
        Attendance-based video certificates carry zero weight in modern AI hiring. Every DBERT credential ties directly to merged commits and public SHA-256 verification on /verify. Inspect complete disclosures on /facts.
      </DisclosureNote>

      <FaqLedger
        eyebrow="Learners Knowledge Base"
        heading="Program tracks, verification & EMI answers"
        items={FAQS}
      />

      <CtaBand
        eyebrow="Unsure Where To Start?"
        title="Take the 30-second readiness quiz or browse all 11 fellowship tracks"
        subtitle="Start 100% remotely across India with clear scope boundaries before committing a single rupee."
        primaryAction={{ label: 'Take 30s track finder', href: '/learners/track-finder' }}
        secondaryAction={{ label: 'Browse all 11 courses', href: '/learners/courses' }}
      />
    </div>
  );
}
