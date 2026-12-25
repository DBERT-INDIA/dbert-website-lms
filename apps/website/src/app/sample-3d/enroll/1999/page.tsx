import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import EnrollmentClient from '@/app/enroll/1999/EnrollmentClient';
import { ALL_FELLOWSHIP_TRACKS } from '@/data/courses.config';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  DisclosureNote,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Technical Incubation Enrollment (₹1,999 Program) | DBERT',
  description:
    'Complete your ₹1,999 fellowship enrollment — ₹499 caution deposit credited toward ₹1,500 remaining balance with UPI UTR verification.',
  robots: { index: false, follow: false },
};

function resolveServerTrack(domainParam?: string) {
  const q = (domainParam || '').toLowerCase();
  let slug = 'data-analytics';
  if (q.includes('cyber') || q.includes('sec')) slug = 'cybersecurity';
  else if (q.includes('full')) slug = 'full-stack-development';
  else if (q.includes('agent')) slug = 'ai-agent-development';
  else if (q.includes('gen')) slug = 'generative-ai';
  else if (q.includes('ai') || q.includes('ml') || q.includes('machine')) slug = 'machine-learning';
  else if (q.includes('python') || q.includes('auto')) slug = 'python-automation';
  else if (q.includes('devops') || q.includes('cloud')) slug = 'devops-cloud';
  else if (q.includes('ui') || q.includes('ux')) slug = 'ui-ux-design';
  else if (q.includes('mobile') || q.includes('android') || q.includes('flutter')) slug = 'mobile-app-development';
  else if (q.includes('market') || q.includes('seo')) slug = 'digital-marketing';

  return ALL_FELLOWSHIP_TRACKS.find((t) => t.slug === slug) || ALL_FELLOWSHIP_TRACKS[0];
}

export default async function SampleEnrollment1999Page({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string; certid?: string; certId?: string }>;
}) {
  const params = await searchParams;
  const track = resolveServerTrack(params.domain);
  const isCyber = track.slug === 'cybersecurity';

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="DBERT Admissions & Technical Incubation Portal"
        title="Finalize ₹1,999 Fellowship enrollment & credentials"
        description="Already paid your ₹499 caution deposit? It credits in full toward the remaining ₹1,500 net balance payable via instant 1-tap UPI and idempotent UTR verification."
        primaryAction={{ label: `View ${track.shortName} syllabus`, href: track.canonicalPath }}
        secondaryAction={{ label: 'Inspect refund terms', href: '/refund' }}
        trustItems={['₹1,999 Total Fee', '-₹499 Deposit Credited', '₹1,500 Balance Payable']}
        visual={
          <ProductPreviewFrame
            headerLeft="enroll · financial ledger breakdown"
            headerRight="VPA: Q652429146@ybl"
            rows={[
              { label: 'Total Program Fee', value: '₹1,999 all-inclusive (2-mo cohort)', accent: true },
              { label: 'Caution Deposit Credit', value: '-₹499 credited in full' },
              { label: 'Net Remaining Balance', value: '₹1,500 payable via UPI QR' },
              { label: 'Autofill API', value: 'GET /api/enroll/lookup?certid=...' },
            ]}
            codeLine="post: /api/enroll/balance · duplicate UTR protection enabled"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Total program fee', value: '₹1,999', sub: 'Turnitin & 3-doc packet included' },
          { label: 'Deposit credited', value: '-₹499', sub: 'applied automatically on lookup' },
          { label: 'Remaining balance', value: '₹1,500', sub: '12-digit UPI UTR verification' },
          { label: 'MSME entity', value: 'UDYAM', sub: 'UDYAM-UP-29-0109046 (Noida)' },
        ]}
      />

      <section className={styles.section} aria-label="Interactive enrollment and UPI balance portal">
        <div className={styles.frame}>
          <Suspense
            fallback={<p className={styles.monoMeta}>Loading DBERT Enrollment Portal...</p>}
          >
            <EnrollmentClient />
          </Suspense>
        </div>
      </section>

      <EditorialLedger
        eyebrow={`Pre-Payment Written Track Agreement · ${track.name}`}
        title="Statutory cohort disclosures before committing fees"
        action={{ label: `View ${track.shortName} syllabus`, href: track.canonicalPath }}
        rows={[
          {
            title: '01 · Program & Fee Scope',
            meta: '₹1,999 All-Inclusive (2 Months Core)',
            description: `Includes Turnitin originality checks & 3-document credential verification across all 11 tracks including ${track.name}. Standalone ₹299 fees are discontinued. Non-refundable once live repo access unlocks (dbert.in/refund).`,
          },
          {
            title: '02 · Assigned Venture Repo & Lead Reviewer',
            meta: track.capstone.ventureName,
            description: `Reviewed by Lead Architect Abhinav Sharma (Founder & CTO, github.com/ainabhinavsharma) and DBERT mentors on ${track.capstone.repositoryUrl || 'github.com/DBERT-INDIA/Internshipportal'}.`,
          },
          {
            title: '03 · 100% Remote Mode & Statutory Support',
            meta: 'UDYAM-UP-29-0109046',
            description:
              'Starts 100% remotely pan-India with optional onsite alignment after 2 months. Support: support@dbert.in | +91 89580 06294 | Admissions WA: +91 81929 11360.',
          },
          {
            title: '04 · Offer Letter & Placement Assistance',
            meta: '4-Gate LMS Milestone Tracking',
            description:
              'Includes Official Offer Letter and Placement Assistance (Directory showcase, resume audit, and Live Production Repo Assignment upon 8-week completion). Internal LMS milestone stipends remain performance-indexed across 4 verification gates.',
          },
        ]}
      />

      {isCyber ? (
        <DisclosureNote label="Cybersecurity Track Scope Clarification">
          Covers AppSec, OWASP Top 10 remediation PRs, Burp Suite Community, Wireshark, Linux/Nginx hardening, and Wazuh SIEM sandbox log correlation — excludes commercial Splunk/Sentinel licenses or external corporate SOC job guarantees.
        </DisclosureNote>
      ) : null}
    </div>
  );
}
