import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import EnrollmentClient from './EnrollmentClient';
import s from './enroll.module.css';
import { ALL_FELLOWSHIP_TRACKS } from '@/data/courses.config';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}): Promise<Metadata> {
  const params = await searchParams;
  const hasParams = Object.keys(params || {}).length > 0;
  return {
    title: 'Technical Incubation Enrollment (₹1,999 Program)',
    description:
      'Complete your technical incubation enrollment for the ₹1,999 program. Official DBERT admissions and technical incubation enrollment portal. Access production GitHub repositories, 1:1 mentor code reviews, and verified credentials.',
    robots: hasParams ? { index: false, follow: true } : { index: true, follow: true },
    alternates: {
      canonical: 'https://dbert.in/enroll/1999',
      types: {
        'text/markdown': 'https://dbert.in/md/enroll/1999',
      },
    },
    openGraph: {
      title: 'Technical Incubation Enrollment (₹1,999 Program) — DBERT',
      description:
        'Official DBERT admissions and technical incubation enrollment portal. Complete program fee payment and UTR submission to confirm your seat.',
      url: 'https://dbert.in/enroll/1999',
      siteName: 'DBERT — Digital Blinc Education Research and Technology',
      images: [
        {
          url: 'https://dbert.in/images/og-verify.png',
          width: 1200,
          height: 630,
          alt: 'DBERT Technical Incubation Enrollment',
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
  };
}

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

export default async function Enrollment1999Page({
  searchParams,
}: {
  searchParams: Promise<{ domain?: string; certid?: string; certId?: string }>;
}) {
  const params = await searchParams;
  const track = resolveServerTrack(params.domain);
  const isCyber = track.slug === 'cybersecurity';

  return (
    <>
      <Suspense
        fallback={
          <div className={s.container}>
            <div className={s.headerCard}>
              <h1 className={s.pageTitle}>
                120-Hour College Project &amp; Verified Fellowship Enrollment (₹1,999 Program)
              </h1>
              <p className={s.pageSubtitle}>Loading DBERT Enrollment Portal...</p>
            </div>
          </div>
        }
      >
        <EnrollmentClient />
      </Suspense>

      {/* Server-Rendered Statutory Agreement & Track Verification (Visible to all browsers and AI crawlers) */}
      <section
        aria-label="Pre-Payment Written Track Agreement and Statutory Terms"
        className={s.agreementSection}
      >
        <div className={s.agreementCard}>
          <div className={s.agreementHeader}>
            <strong className={s.agreementTitle}>
              Pre-Payment Written Track Agreement · {track.name} (2 Months Core · Extendable Up to 6 Months)
            </strong>
            <Link href={track.canonicalPath} className={s.agreementLink}>
              View Published {track.name} Syllabus →
            </Link>
          </div>
          <ul className={s.agreementList}>
            <li>
              <strong>Program &amp; Fee:</strong> ₹1,999 all-inclusive for the 2-month Applied Incubation Fellowship (extendable up to 6 months) across all 11 tracks including <strong>{track.name}</strong>. <strong>Turnitin originality checks &amp; 3-document credential verification are included</strong> (standalone ₹299 verification fees are discontinued). Carries a 7-day initial refund window before live repo access unlocks; non-refundable once unlocked or after 7 days (<Link href="/refund" className={s.agreementInlineLink}>dbert.in/refund</Link>).
            </li>
            <li>
              <strong>Assigned Repo &amp; Lead Reviewer:</strong> {track.capstone.ventureName} ({track.capstone.repositoryUrl || 'https://github.com/DBERT-INDIA/Internshipportal'}), reviewed by Lead Architect <strong>Abhinav Sharma</strong> (Founder &amp; CTO, <a href="https://github.com/ainabhinavsharma" target="_blank" rel="noopener noreferrer" className={s.agreementInlineLink}>@ainabhinavsharma</a>) and DBERT mentors.
            </li>
            <li>
              <strong>100% Remote Mode (Onsite Optional After 2 Months) &amp; MSME Identity:</strong> Starts 100% remotely across India with onsite optional after 2 months (Active MSME: <code>UDYAM-UP-29-0109046</code>, HQ: Noida/Ghaziabad). Written confirmations: <a href="mailto:support@dbert.in" className={s.agreementInlineLink}>support@dbert.in</a> | Support: +91 89580 06294 | Admissions WA: +91 81929 11360.
            </li>
            <li>
              <strong>Offer Letter &amp; Placement Assistance:</strong> Enrollees receive an Official Offer Letter. <strong>Placement Assistance Provided</strong> (Pre-Vetted Engineers Directory showcase, resume reviews &amp; Live Production Repo Assignment across DBERT or verified partner engineering projects upon 8-week completion — distinct from an unconditional third-party corporate job offer). Any internal LMS milestone bounties are performance-indexed across 4 verification gates on lms.dbert.in.
            </li>
            {isCyber && (
              <li className={s.agreementCyber}>
                <strong>Cybersecurity Track Scope:</strong> Covers AppSec, OWASP Top 10 remediation PRs, Burp Suite Community, Wireshark, Linux/Nginx hardening, and Wazuh SIEM sandbox log correlation — does not include Splunk/Microsoft Sentinel licenses or external Tier-1 corporate SOC Analyst job guarantees.
              </li>
            )}
          </ul>
        </div>
      </section>
    </>
  );
}
