import React from 'react';
import Link from '@/components/unslop/SampleLink';
import { pageMetadata } from '@/lib/seo';
import { PROGRAM_FACTS } from '@/config/programFacts.config';
import { GEO_ROLES } from '@/data/geo_domains.config';
import {
  UnslopHero,
  RuleStatStrip,
  EditorialLedger,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/facts');

export default function SampleFactsPage() {
  const tracks = Object.values(GEO_ROLES);

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`Canonical Source of Truth · Reviewed ${PROGRAM_FACTS.reviewedAt}`}
        title="DBERT verified facts & fee transparency dossier"
        description={`Human-audited and machine-readable ledger of entity credentials, domain authority, exact fees, stipend benchmarks, and all ${tracks.length} engineering tracks.`}
        primaryAction={{ label: 'Verify a certificate ID', href: '/verify' }}
        secondaryAction={{ label: 'Browse pre-vetted directory', href: '/verify/directory' }}
        trustItems={[
          `MSME: ${PROGRAM_FACTS.msmeActive}`,
          'Active Domain: dbert.in',
          `${tracks.length} Unified Tracks`,
        ]}
      />

      <RuleStatStrip
        stats={[
          { label: 'Verified engineers', value: String(PROGRAM_FACTS.counts.verifiedEngineersCount), sub: 'Tab 1 pre-vetted' },
          { label: 'Tracked directory', value: String(PROGRAM_FACTS.counts.totalDirectoryCount), sub: 'total candidate records' },
          { label: 'Technical tracks', value: String(tracks.length), sub: 'canonical specializations' },
          { label: 'MSME Udyam', value: 'Active', sub: PROGRAM_FACTS.msmeActive },
        ]}
      />

      <EditorialLedger
        eyebrow="1. Entity & statutory verification"
        title="Official organization, domain & contact registry"
        rows={[
          {
            title: 'Legal Entity & MSME Registration',
            meta: PROGRAM_FACTS.msmeActive,
            description: PROGRAM_FACTS.entityName,
            link: { label: 'Credentials', href: '/about/credentials' },
          },
          {
            title: 'Active Sovereign Domains',
            meta: 'dbert.online is retired',
            description: 'https://dbert.in (public studio) and https://lms.dbert.in (learning & sprint portal).',
            link: { label: 'Domain notice', href: '/dbert-online' },
          },
          {
            title: 'Headquarters & Lead Architect',
            meta: PROGRAM_FACTS.hqLocation,
            description: `Principal Architect: ${PROGRAM_FACTS.leadArchitect}`,
            link: { label: 'Leadership', href: '/about/team' },
          },
          {
            title: 'Verified Support Channels',
            meta: PROGRAM_FACTS.primarySupportEmail,
            description: `Admissions WhatsApp: ${PROGRAM_FACTS.admissionsWhatsApp} · Support: ${PROGRAM_FACTS.supportPhone}`,
            link: { label: 'Contact', href: '/about/contact' },
          },
        ]}
      />

      <EditorialLedger
        eyebrow="2. Official cohort ladder"
        title="Fee & tenure ledger (₹1,999 / ₹4,999 / ₹7,999)"
        rows={[
          {
            title: 'DBERT Fellowship',
            meta: 'Code-ready students & graduates',
            description:
              'Live venture repo GitHub PRs, senior code review, 3-doc Turnitin dossier, Offer Letter & Placement Assistance. Remote-first, 2 months extendable to 6, onsite optional after 2 months.',
            spec: '₹1,999',
            link: { label: 'Enroll', href: '/enroll/1999' },
          },
          {
            title: 'DBERT Accelerate',
            meta: 'Intermediate builders',
            description:
              'Applied RAG, FastAPI/Next.js, Power BI, DevOps or AppSec architecture sprints + Placement Assistance. 7-day initial refund window.',
            spec: '₹4,999',
            link: { label: 'Accelerate', href: '/learners/accelerate' },
          },
          {
            title: 'DBERT Launchpad',
            meta: 'Complete beginners & non-CS switchers',
            description:
              '0-to-1 Python, SQL, Web, and Git foundations + Placement Assistance. 7-day initial refund window.',
            spec: '₹7,999',
            link: { label: 'Launchpad', href: '/learners/launchpad' },
          },
        ]}
      />

      <DisclosureNote label="Statutory Clarification:">
        DBERT (<code>{PROGRAM_FACTS.msmeActive}</code>) is an MSME-registered software studio—not a
        university—and does <strong>not</strong> claim UGC or AICTE degree accreditation. Looking
        strictly for free external job listings? Browse{' '}
        <a href="https://lms.dbert.in/internships" target="_blank" rel="noopener noreferrer">
          lms.dbert.in/internships
        </a>
        . Policy summary: {PROGRAM_FACTS.policies.internalIncentiveSummary}{' '}
        {PROGRAM_FACTS.policies.placementScopeSummary}
      </DisclosureNote>

      <EditorialLedger
        eyebrow={`4. Unified ${tracks.length} engineering tracks`}
        title="All canonical specializations"
        rows={tracks.map((t) => ({
          title: t.title,
          meta: t.skills.slice(0, 4).join(' · '),
          description: 'Available across Launchpad (₹7,999), Accelerate (₹4,999), and Fellowship (₹1,999).',
          link: { label: 'Syllabus', href: `/learners/courses/${t.slug}` },
        }))}
      />

      <CtaBand
        title="Audit any record or confirm your cohort"
        subtitle="Inspect live certificate credentials or review full legal terms before enrolling."
        primaryAction={{ label: 'Verify certificate ID', href: '/verify' }}
        secondaryAction={{ label: 'Read refund policy', href: '/refund' }}
      />
    </div>
  );
}
