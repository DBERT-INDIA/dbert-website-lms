import React, { Suspense } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  Globe,
  IndianRupee,
  Laptop,
  MapPin,
} from 'lucide-react';
import {
  buildJobPostingJsonLd,
  CAREER_ROLES,
  type CareerJobRoleKey,
} from '@/data/careersRoles';
import CareerApplyForm from './CareerApplyForm';
import styles from './careers.module.css';

export default function RoleDetailView({ jobRole }: { jobRole: CareerJobRoleKey }) {
  const role = CAREER_ROLES[jobRole];
  const jsonLd = buildJobPostingJsonLd(role);

  return (
    <div className="container pad-block">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Link href="/about/careers" className={styles.backLink}>
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Back to All Open Roles</span>
      </Link>

      <div className="mb-lg">
        <div className="doclabel">
          § {role.jobCode} · {role.badge}
        </div>
        <h1>{role.title}</h1>
        <p className="measure-md">{role.overview}</p>

        <div className={styles.heroMetaRow}>
          <span className={`${styles.metaPill} ${styles.metaPillAccent}`}>
            <IndianRupee size={14} aria-hidden="true" />
            {role.salaryBand}
          </span>
          <span className={styles.metaPill}>
            <Clock size={14} aria-hidden="true" />
            {role.scheduleSummary}
          </span>
          <span className={`${styles.metaPill} ${styles.metaPillWarm}`}>
            <MapPin size={14} aria-hidden="true" />
            {role.workMode}
          </span>
          <span className={styles.metaPill}>
            <Laptop size={14} aria-hidden="true" />
            {role.hardwareRequirement}
          </span>
          <span className={styles.metaPill}>
            <Globe size={14} aria-hidden="true" />
            {role.languagesSummary}
          </span>
        </div>
      </div>

      <div className={styles.applyTopSection}>
        <Suspense fallback={<div className={styles.formCard}>Loading application form...</div>}>
          <CareerApplyForm jobRole={jobRole} />
        </Suspense>
      </div>

      <div className={styles.jdBelowGrid}>
        <section className={styles.jdCard}>
          <h2 className={styles.jdCardTitle}>Key Responsibilities</h2>
          <ul className={styles.jdList}>
            {role.responsibilities.map((item) => (
              <li key={item} className={styles.jdListItem}>
                <CheckCircle2 size={16} className={styles.jdBulletIcon} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.jdCard}>
          <h2 className={styles.jdCardTitle}>Eligibility &amp; Candidate Profile</h2>
          <ul className={styles.jdList}>
            {role.requirements.map((item) => (
              <li key={item} className={styles.jdListItem}>
                <Briefcase size={16} className={styles.jdBulletIcon} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${styles.jdCard} ${styles.jdFullWidth}`}>
          <h2 className={styles.jdCardTitle}>Compensation &amp; Incentive Structure</h2>
          <p className={styles.jdBody}>{role.incentivesNote}</p>
          <div className={styles.heroMetaRow}>
            <Link href="/learners/courses" className="btn btn-outline btn-sm">
              Explore 9 Curriculum Domains
            </Link>
            <Link href="/learners/fellowship" className="btn btn-outline btn-sm">
              About DBERT Fellowship
            </Link>
            <Link href="/partnerships" className="btn btn-outline btn-sm">
              223-City Partnerships Hub
            </Link>
            {jobRole === 'INSTITUTE_PARTNERSHIP' && (
              <Link href="/partnerships/proposal" className="btn btn-outline btn-sm">
                <span>View Proposal Brief</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            )}
            <Link
              href={
                jobRole === 'TELECALLING'
                  ? '/about/careers/institutional-partnership-executive'
                  : '/about/careers/telecalling-executive'
              }
              className="btn btn-outline btn-sm"
            >
              {jobRole === 'TELECALLING'
                ? 'See Partnership Executive Role'
                : 'See Telecalling Counselor Role'}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
