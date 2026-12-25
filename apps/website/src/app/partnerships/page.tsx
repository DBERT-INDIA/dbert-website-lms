import React, { Suspense } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  FileText,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import PartnershipInquiryForm from '@/components/partnerships/PartnershipInquiryForm';
import { PartnershipCitySimulator } from '@/components/r3-pages/WaveUtilities';
import styles from '@/components/partnerships/partnerships.module.css';

export const metadata = pageMetadata('/partnerships');

const CURRICULUM_TRACKS = [
  'AI Agent Development',
  'Full Stack Development',
  'Data Analytics',
  'Python Automation',
  'Generative AI',
  'DevOps & Cloud',
  'Cybersecurity',
  'UI/UX Design',
  'Mobile App Development',
];

export default function PartnershipsPage() {
  return (
    <div className="container pad-block">
      <div className="mb-lg">
        <div className="doclabel">
          § 01 — 223-CITY INSTITUTIONAL PARTNERSHIPS <span className="rev">rev: 2026.4</span>
        </div>
        <h1>Launch a DBERT Authorized Study Center in Your City</h1>
        <p className="measure-md">
          Partner with Digital Blinc Education Research And Technology (DBERT) to deliver industry-grade AI, software engineering, and data curricula at your private college or training institute — powered by our LMS, verified credentials, and national sprint framework.
        </p>

        <div className={styles.heroActions}>
          <Link href="/partnerships/proposal" className="btn btn-primary">
            <FileText size={16} aria-hidden="true" />
            <span>View &amp; Print 120h Credit &amp; Draft MoU Kit (PDF)</span>
          </Link>
          <Link
            href="/about/careers/institutional-partnership-executive?src=partnerships_page"
            className="btn btn-outline"
          >
            <span>Hiring: 223-City Partnership Reps</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <PartnershipCitySimulator />

      <div className={styles.hubGrid}>
        <div>
          <div className={styles.pillarsGrid}>
            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}><Building2 size={20} aria-hidden="true" /></span>
              <h2 className={styles.pillarTitle}>Authorized Study Center Model</h2>
              <p className={styles.pillarBody}>
                Operate under an authorized DBERT curriculum &amp; co-branding license tailored for private coaching institutes, polytechnics, and degree colleges across 223 Tier-1, Tier-2, and Tier-3 cities.
              </p>
            </div>

            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}><BookOpen size={20} aria-hidden="true" /></span>
              <h2 className={styles.pillarTitle}>Turnkey 9-Domain Curriculum</h2>
              <p className={styles.pillarBody}>
                Ready-to-deliver syllabi, structured sprint tasks, lab assignments, and Launchpad / Accelerate / Fellowship pathways maintained centrally by DBERT engineering mentors.
              </p>
            </div>

            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}><Layers size={20} aria-hidden="true" /></span>
              <h2 className={styles.pillarTitle}>Managed LMS &amp; Student Tracking</h2>
              <p className={styles.pillarBody}>
                Your learners receive full access to lms.dbert.in for guided lessons, quizzes, attendance tracking, and project evaluation rubrics without building custom software.
              </p>
            </div>

            <div className={styles.pillarCard}>
              <span className={styles.pillarIcon}><ShieldCheck size={20} aria-hidden="true" /></span>
              <h2 className={styles.pillarTitle}>Cryptographic Credential Verification</h2>
              <p className={styles.pillarBody}>
                Graduating students earn publicly verifiable credentials hosted on dbert.in/verify along with project evaluation rubrics and placement directory eligibility.
              </p>
            </div>
          </div>

          <section className={styles.pillarCard}>
            <div className={styles.pillarTitle}>
              <Award size={16} aria-hidden="true" /> Included Technical Curriculum Domains
            </div>
            <p className={styles.pillarBody}>
              Authorized centers can offer any combination of DBERT’s core tracks across offline classroom cohorts, hybrid labs, or guided campus sprints. Explore our{' '}
              <Link href="/learners/courses">9-domain curriculum catalog</Link> or verify graduate records at{' '}
              <Link href="/verify">dbert.in/verify</Link>.
            </p>
            <div className={styles.domainChipRow}>
              {CURRICULUM_TRACKS.map((track) => (
                <span key={track} className={styles.domainChip}>
                  {track}
                </span>
              ))}
            </div>
          </section>

          <div className={styles.commercialNote}>
            <h3 className={styles.commercialTitle}>Commercial &amp; City-Tier Licensing Structure</h3>
            <p className={styles.commercialBody}>
              Custom city-tier licensing and revenue-share terms are shared directly on your discovery call based on your institute infrastructure, local student batch volume, and chosen partnership track.
            </p>
          </div>

          <div className={styles.hiringStrip}>
            <div>
              <div className={styles.hiringStripTitle}>
                Applying as an Institutional Partnership Executive?
              </div>
              <p className={styles.hiringStripSub}>
                We are hiring part-time WFH B2B partnership reps across regional languages (₹8,000–₹15,000/mo + incentives).
              </p>
            </div>
            <Link
              href="/about/careers/institutional-partnership-executive?src=partnerships_page"
              className="btn btn-outline btn-sm"
            >
              <span>Apply for Partnership Role</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div>
          <Suspense fallback={<div className={styles.pillarCard}>Loading inquiry form...</div>}>
            <PartnershipInquiryForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
