import React from 'react';
import Link from 'next/link';
import HandNote from '@/components/ui/HandNote';
import { pageMetadata } from '@/lib/seo';
import { buildJobPostingJsonLd, CAREER_ROLES } from '@/data/careersRoles';
import { Briefcase, Sparkles, ArrowRight, PhoneCall, Building2 } from 'lucide-react';
import styles from '../about.module.css';

export const metadata = pageMetadata('/about/careers');

export default function CareersPage() {
  const teleRole = CAREER_ROLES.TELECALLING;
  const partnerRole = CAREER_ROLES.INSTITUTE_PARTNERSHIP;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      buildJobPostingJsonLd(teleRole),
      buildJobPostingJsonLd(partnerRole),
      {
        '@type': 'JobPosting',
        title: 'AI Engineering Fellow & Technical Mentor',
        description:
          '<p>Join DBERT as an AI practitioner, researcher, or technical mentor. Guide incubation fellows across production LLM systems, code reviews, and applied AI ventures.</p><p><strong>Requirements:</strong> Hands-on experience with Python, PyTorch, modern LLM architectures, microservices, and student mentorship.</p>',
        datePosted: '2026-12-01T00:00:00+05:30',
        validThrough: '2027-02-28T23:59:59+05:30',
        employmentType: 'FULL_TIME',
        hiringOrganization: {
          '@type': 'Organization',
          name: 'DBERT (Applied AI Incubation & Research)',
          sameAs: 'https://dbert.in',
          logo: 'https://dbert.in/images/dbert_seal.png',
        },
        jobLocationType: 'TELECOMMUTE',
        applicantLocationRequirements: {
          '@type': 'Country',
          name: 'IN',
        },
        directApply: true,
      },
    ],
  };

  return (
    <div className="container pad-block">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mb-lg">
        <div className="doclabel">
          § 01 — CAREERS, BUSINESS &amp; PARTNER HIRING <span className="rev">rev: 2026.4</span>
        </div>
        <div className="stack-h justify-start align-baseline gap-3 flex-wrap mb-2">
          <h1>Careers &amp; Hiring Opportunities</h1>
          <HandNote tone="blue">
            wfh · regional languages · engineering ✍
          </HandNote>
        </div>
        <p>
          Join DBERT across paid work-from-home counseling and 223-city institutional partnership roles, or apply for engineering cohorts.
        </p>
      </div>

      {/* Paid Part-Time WFH Business & Partnership Roles */}
      <section aria-labelledby="wfh-business-roles" className="mb-8">
        <div className={styles.centeredNarrow}>
          <div className="doclabel justify-center mb-2">
            § 02 — OPEN BUSINESS &amp; 223-CITY PARTNERSHIP ROLES (DIRECT APPLY · WFH)
          </div>
        </div>

        <div className={styles.careersGrid}>
          {/* Role 1: Telecalling Counselor */}
          <article className={styles.roleHighlightCard}>
            <div>
              <div className={styles.roleHighlightTop}>
                <span className={styles.roleCodePill}>
                  <PhoneCall size={12} aria-hidden="true" /> {teleRole.jobCode}
                </span>
                <span className={styles.roleSalaryPill}>{teleRole.salaryBand}</span>
              </div>
              <h2 className="card-title mt-3">{teleRole.title}</h2>
              <p className={styles.bodyMuted}>{teleRole.overview}</p>
              <div className={styles.roleMetaSpecs}>
                <div><strong>Schedule:</strong> {teleRole.scheduleSummary}</div>
                <div><strong>Experience:</strong> {teleRole.experienceSummary}</div>
                <div><strong>Languages:</strong> {teleRole.languagesSummary}</div>
                <div><strong>Setup:</strong> {teleRole.hardwareRequirement}</div>
              </div>
            </div>
            <div className={styles.roleCtaRow}>
              <Link
                href={`${teleRole.href}?src=careers_hub`}
                className="btn btn-primary inline-flex align-center gap-2"
              >
                <span>{teleRole.ctaLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* Role 2: Institute Partnerships (223 Cities Plan) */}
          <article className={styles.roleHighlightCard}>
            <div>
              <div className={styles.roleHighlightTop}>
                <span className={styles.roleCodePill}>
                  <Building2 size={12} aria-hidden="true" /> {partnerRole.jobCode}
                </span>
                <span className={styles.roleSalaryPill}>{partnerRole.salaryBand}</span>
              </div>
              <h2 className="card-title mt-3">{partnerRole.title}</h2>
              <p className={styles.bodyMuted}>{partnerRole.overview}</p>
              <div className={styles.roleMetaSpecs}>
                <div><strong>Schedule:</strong> {partnerRole.scheduleSummary}</div>
                <div><strong>Experience:</strong> {partnerRole.experienceSummary}</div>
                <div><strong>Languages:</strong> {partnerRole.languagesSummary}</div>
                <div><strong>Setup:</strong> {partnerRole.hardwareRequirement}</div>
              </div>
            </div>
            <div className={styles.roleCtaRow}>
              <Link
                href={`${partnerRole.href}?src=careers_hub`}
                className="btn btn-primary inline-flex align-center gap-2"
              >
                <span>{partnerRole.ctaLabel}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/partnerships?src=careers_hub" className="btn btn-outline">
                <span>View 223-City Model</span>
              </Link>
            </div>
          </article>
        </div>
      </section>

      <div className={styles.centeredNarrow}>
        {/* Active Aivara Technologies Hiring Cohort Card */}
        <div className={`card card-lift ${styles.pad6} mb-6 border-accent`}>
          <div className="stack-h align-center gap-2 mb-2">
            <span className="icon-chip"><Sparkles size={18} aria-hidden="true" /></span>
            <span className="doclabel text-accent border-accent">
              NOW RECRUITING • APPLICATIONS OPEN
            </span>
          </div>
          <h2 className="card-title">Aivara Technologies Hiring Cohort (2026/2027)</h2>
          <p className={styles.bodyMuted}>
            Join our 2-month engineering sprint across 5 specialized domains: AI Agent Development, Full Stack, Python Automation, Data Analytics, and Data Engineering/ML. Direct production repos, senior review rubrics, and placement tracks.
          </p>
          <div className="mt-4">
            <Link href="/cohorts/aivara" className="btn btn-primary inline-flex align-center gap-2">
              Apply for Cohort <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className={`card card-lift ${styles.pad6}`}>
          <span className="icon-chip"><Briefcase aria-hidden="true" /></span>
          <h2 className="card-title">General Talent Network</h2>
          <p className={styles.bodyMuted}>
            We are always looking for passionate AI practitioners, researchers, and technical mentors. Feel free to reach out to us with your portfolio.
          </p>
          <a href="mailto:contactus@dbert.in" className="btn btn-outline">Submit Your Portfolio</a>
        </div>
      </div>
    </div>
  );
}
