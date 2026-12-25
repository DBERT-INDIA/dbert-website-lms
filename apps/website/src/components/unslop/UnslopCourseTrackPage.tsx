import React from 'react';
import Link from '@/components/unslop/SampleLink';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  RuleColumns,
  EditorialLedger,
  TimelineRail,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import CurriculumAccordion from '@/components/courses/CurriculumAccordion';
import VerifiedPRShowcase from '@/components/programs/VerifiedPRShowcase';
import TrackLeadCaptureForm from '@/components/forms/TrackLeadCaptureForm';
import {
  type FellowshipTrack,
  FELLOWSHIP_FEE,
  getRelatedTracks,
} from '@/data/courses.config';
import { GEO_CITIES, PRIMARY_HUB_CITY_SLUGS } from '@/data/geo_domains.config';
import { PRE_PAYMENT_CHECKLIST_FAQS } from '@/config/policy.config';
import { PRICING_CONFIG } from '@/config/pricing.config';
import directoryData from '@/data/directory_candidates.json';
import styles from '@/components/unslop/unslop.module.css';

interface DirectoryEntry {
  certId: string;
  holderName: string;
  domain?: string;
  score?: number;
  grade?: string;
  verified?: boolean;
}

const DOMAIN_KEYWORDS: Record<string, string[]> = {
  'ai-agent-development': ['agent', 'intelligence', 'learning'],
  'generative-ai': ['intelligence', 'learning', 'generative'],
  'machine-learning': ['learning', 'intelligence'],
  'full-stack-development': ['full stack', 'web'],
  'python-automation': ['python'],
  'data-analytics': ['data'],
  'ui-ux-design': ['ui', 'ux', 'design'],
  'devops-cloud': ['cloud', 'devops'],
  'mobile-app-development': ['mobile', 'flutter'],
  cybersecurity: ['security', 'cyber'],
  'digital-marketing': ['marketing', 'growth'],
};

function getTrackAlumni(slug: string): DirectoryEntry[] {
  const kw = DOMAIN_KEYWORDS[slug] || [slug.split('-')[0]];
  return (directoryData as DirectoryEntry[])
    .filter((c) => c.verified !== false && kw.some((k) => (c.domain || '').toLowerCase().includes(k)))
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 3);
}

export default function UnslopCourseTrackPage({ track }: { track: FellowshipTrack }) {
  const relatedTracks = getRelatedTracks(track);
  const verifiedAlumni = getTrackAlumni(track.slug);
  const applyUrl = `https://lms.dbert.in/#signup?domain=${track.slug}&next=/internships/${track.slug}`;
  const whatsappUrl = `https://wa.me/${PRICING_CONFIG.admissionsWhatsApp}?text=${encodeURIComponent(
    `Hi DBERT Admissions, I have a question about the ${track.name} Fellowship (${track.canonicalPath}).`
  )}`;

  const allFaqs = [...track.faqs, ...PRE_PAYMENT_CHECKLIST_FAQS];

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`${track.badge} · ${track.category} · ${track.duration}`}
        title={track.name}
        description={track.heroOutcome}
        primaryAction={{
          label: `Confirm seat — ${FELLOWSHIP_FEE.formattedTotal}`,
          href: `/enroll/1999?domain=${encodeURIComponent(track.name)}`,
        }}
        secondaryAction={{ label: 'Apply via LMS portal ->', href: applyUrl }}
        trustItems={[
          `${FELLOWSHIP_FEE.formattedTotal} Total Program Fee`,
          `${track.duration} · ${track.weeklyCommitment}`,
          'Turnitin + 3-Doc Packet',
        ]}
        visual={
          <ProductPreviewFrame
            headerLeft={`${track.slug} · track dossier`}
            headerRight={track.capstone.status === 'active' ? 'Live Repo Active' : 'Guided Project'}
            rows={[
              { label: 'Program Fee', value: `${FELLOWSHIP_FEE.formattedTotal} (${FELLOWSHIP_FEE.formattedDeposit} deposit + ${FELLOWSHIP_FEE.formattedBalance} balance)`, accent: true },
              { label: 'Capstone Squad', value: track.capstone.ventureName },
              { label: 'Primary Stack', value: track.technologies.slice(0, 4).map((t) => t.name).join(' · ') },
              { label: 'Credential Proof', value: 'Certificate · Grade Card · Signed LOR' },
            ]}
            codeLine={`canonical: dbert.in/learners/courses/${track.slug}`}
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Total fee', value: FELLOWSHIP_FEE.formattedTotal, sub: '₹499 deposit credited to ₹1,500 balance' },
          { label: 'Duration', value: track.duration, sub: track.weeklyCommitment },
          { label: 'Curriculum', value: `${track.curriculum.length} Modules`, sub: 'weekly senior PR code reviews' },
          { label: 'Credential tier', value: '3 Docs', sub: 'cryptographically verifiable on /verify' },
        ]}
        footnote={FELLOWSHIP_FEE.label}
      />

      <RuleColumns
        eyebrow="Scope & Eligibility"
        title="What you build, who should apply, and entry baseline"
        subtitle={track.fullDescription}
        columns={3}
        items={[
          {
            tag: 'Target Builder Profile',
            title: 'Who Should Apply',
            body: track.whoShouldApply.join(' · '),
          },
          {
            tag: 'Baseline Readiness',
            title: 'Prerequisites',
            body: track.prerequisites.join(' · '),
          },
          {
            tag: 'Verified Graduates Ship',
            title: 'Engineering Outcomes',
            body: track.outcomes.join(' · '),
          },
        ]}
      />

      <RuleColumns
        eyebrow="Tools & Stack"
        title="Frameworks and runtimes mastered in production"
        columns={3}
        items={track.technologies.slice(0, 6).map((tech) => ({
          tag: 'Production Tooling',
          title: tech.name,
          body: tech.role,
        }))}
      />

      <section id="curriculum" className={styles.section} aria-label="8-week curriculum">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>8-Week Engineering Syllabus</p>
            <h2 className={styles.headingLg}>Module-by-module deliverables</h2>
            <p className={styles.subtitle}>
              Every sprint closes with mentor-reviewed repository pull requests and concrete verification artifacts.
            </p>
          </div>
          <Link href="/learners/track-finder" className={styles.quietLink}>
            <span>Not sure? Take 30s quiz</span>
          </Link>
        </div>
        <div className={styles.frame}>
          <CurriculumAccordion trackId={track.id} modules={track.curriculum} />
        </div>
      </section>

      <EditorialLedger
        eyebrow="Final Project & Grading"
        title={track.capstone.title}
        subtitle={`${track.capstone.description} (Venture partner: ${track.capstone.ventureName})`}
        action={
          track.capstone.repositoryUrl
            ? { label: 'View repository', href: track.capstone.repositoryUrl }
            : undefined
        }
        rows={track.capstone.acceptanceCriteria.map((criterion, idx) => ({
          title: `Gate ${String(idx + 1).padStart(2, '0')} · Acceptance Criterion`,
          meta: track.capstone.status === 'active' ? 'Live Team Repo' : 'Guided Project',
          description: criterion,
        }))}
      />

      {verifiedAlumni.length > 0 ? (
        <EditorialLedger
          eyebrow="Verified Track Graduates"
          title={`Top rated ${track.shortName} credentials`}
          action={{ label: 'Full directory (465+)', href: '/verify/directory' }}
          rows={verifiedAlumni.map((al) => ({
            title: al.holderName,
            meta: `${al.domain || track.name} · Score ${al.score ?? 90}/100`,
            description: `${al.grade || 'Verified Pre-Vetted Engineer'} · Cryptographically verifiable proof dossier.`,
            link: { label: al.certId, href: `/verify/${encodeURIComponent(al.certId)}` },
          }))}
        />
      ) : null}

      <section className={styles.section} aria-label="Shipped PR showcase and comparison">
        <h2 className={styles.headingLg}>Program Tiers & Live PR Evidence</h2>
        <div className={styles.stack} style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
          <VerifiedPRShowcase limit={2} heading={`Recent Shipped Pull Requests (${track.shortName})`} />
        </div>
      </section>

      <EditorialLedger
        eyebrow="Regional Hiring Hubs"
        title={`Explore ${track.shortName} sprints by Indian metro hub`}
        rows={PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c]))
          .slice(0, 6)
          .map((citySlug) => {
            const c = GEO_CITIES[citySlug];
            return {
              title: `${track.shortName} in ${c.name}`,
              meta: c.region,
              description: c.techCorridorFocus,
              link: {
                label: `Inspect ${c.shortName} hub`,
                href: `/learners/courses/${track.slug}/${c.slug}`,
              },
            };
          })}
      />

      {relatedTracks.length > 0 ? (
        <RuleColumns
          eyebrow="Related Tracks"
          title="Complementary engineering paths"
          columns={3}
          items={relatedTracks.slice(0, 3).map((rt) => ({
            tag: rt.category,
            title: rt.name,
            body: rt.shortDescription,
            action: { label: `Inspect ${rt.shortName}`, href: `/learners/courses/${rt.slug}` },
          }))}
        />
      ) : null}

      <section id="apply" className={styles.section} aria-label="Track syllabus and application form">
        <h2 className={styles.headingLg}>Request Syllabus Review & Qualification</h2>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <TrackLeadCaptureForm
            initialDomain={track.slug}
            initialProgram="fellowship"
            title={`${track.name} Application & Syllabus Check`}
          />
        </div>
      </section>

      <DisclosureNote label="Need Admissions Clarifications Before Paying?">
        Message admissions directly via WhatsApp at {whatsappUrl} or read our public verification policy at /facts before making any fee payment.
      </DisclosureNote>

      <FaqLedger
        eyebrow="Track & Enrollment FAQ"
        heading="Pre-payment rules, Turnitin grading & certificate verification"
        items={allFaqs}
      />

      <CtaBand
        eyebrow="Ready To Commit?"
        title={`Confirm your ${track.shortName} fellowship seat for ${FELLOWSHIP_FEE.formattedTotal}`}
        subtitle="Start 100% remotely across India with structured 1:1 PR reviews and verifiable 3-document credentials."
        primaryAction={{
          label: `Enroll now — ${FELLOWSHIP_FEE.formattedTotal}`,
          href: `/enroll/1999?domain=${encodeURIComponent(track.name)}`,
        }}
        secondaryAction={{ label: 'Apply on LMS portal', href: applyUrl }}
      />
    </div>
  );
}
