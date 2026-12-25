import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { pageMetadata } from '@/lib/seo';
import ProposalPrintButton from '@/components/partnerships/ProposalPrintButton';
import styles from '@/components/partnerships/partnerships.module.css';

export const metadata = pageMetadata('/partnerships/proposal');

export default function PartnershipProposalBriefPage() {
  return (
    <div className="container pad-block">
      <div className={`${styles.proposalControls} ${styles.noPrint}`}>
        <Link href="/partnerships" className="btn btn-outline btn-sm">
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back to Partnerships Hub</span>
        </Link>
        <div className={styles.heroActions}>
          <Link href="/learners/courses" className="btn btn-outline btn-sm">
            <span>View Curriculum</span>
          </Link>
          <Link href="/verify" className="btn btn-outline btn-sm">
            <span>Verify Credentials</span>
          </Link>
          <ProposalPrintButton />
        </div>
      </div>

      <article className={styles.proposalSheet}>
        <header className={styles.sheetHeader}>
          <div>
            <h1 className={styles.sheetBrand}>DBERT Authorized Study Center &amp; Curriculum Proposal</h1>
            <div className={styles.sheetTag}>
              Digital Blinc Education Research And Technology · 223-City Institutional Expansion Brief
            </div>
          </div>
          <span className={styles.sheetBadge}>2026–2027 EDITION</span>
        </header>

        <section className={styles.sheetSection}>
          <h2 className={styles.sheetSectionTitle}>1. Partnership Overview</h2>
          <p className={styles.sheetText}>
            DBERT partners with private colleges, polytechnics, and local computer/coaching institutes across Tier-1, Tier-2, and Tier-3 Indian cities to operate Authorized Study Centers and deliver industry-aligned applied AI, Full Stack, Data Analytics, and Automation curricula.
          </p>
        </section>

        <section className={styles.sheetSection}>
          <h2 className={styles.sheetSectionTitle}>2. What DBERT Provides to Partner Institutes</h2>
          <ul className={styles.sheetList}>
            <li><strong>Complete 9-Domain Curriculum &amp; Labs:</strong> Structured syllabi, sprint assignments, daily knowledge checks, and capstone project rubrics.</li>
            <li><strong>Hosted LMS Infrastructure (lms.dbert.in):</strong> Learner login portals, attendance tracking, quiz engines, and mentor review workflows.</li>
            <li><strong>Co-Branded Authorization &amp; Marketing Kit:</strong> Official Authorized Study Center identity guidelines and student onboarding collateral.</li>
            <li><strong>Cryptographic Credential Verification (dbert.in/verify):</strong> Publicly verifiable completion certificates and 9-dimension evaluation packets.</li>
          </ul>
        </section>

        <section className={styles.sheetSection}>
          <h2 className={styles.sheetSectionTitle}>3. Partnership Models</h2>
          <table className={styles.sheetTable}>
            <thead>
              <tr>
                <th>Track</th>
                <th>Best Suited For</th>
                <th>Core Deliverables</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Authorized Study Center</strong></td>
                <td>Local Coaching &amp; Skill Training Centers</td>
                <td>Co-branded center authorization, 9-domain curriculum, LMS seats, verified certificates</td>
              </tr>
              <tr>
                <td><strong>Curriculum Licensing</strong></td>
                <td>Private Colleges &amp; Autonomous Campuses</td>
                <td>Semester/workshop syllabus integration, LMS lab environment, faculty onboarding</td>
              </tr>
              <tr>
                <td><strong>Campus Incubation Tie-Up</strong></td>
                <td>Placement Cells &amp; Technical Societies</td>
                <td>2-month applied production sprints, 1-on-1 code reviews, and placement directory indexing</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className={styles.sheetSection}>
          <h2 className={styles.sheetSectionTitle}>4. Commercial &amp; Onboarding Process</h2>
          <p className={styles.sheetText}>
            Custom city-tier licensing and revenue-share terms are shared during a 20-minute discovery call based on your institute’s location, lab setup, and student cohort size. Onboarding takes 5–7 business days following MoU confirmation.
          </p>
        </section>

        <section className={styles.sheetSection}>
          <h2 className={styles.sheetSectionTitle}>5. 120-Hour Academic Credit Mapping &amp; Draft Institutional MoU Terms</h2>
          <ul className={styles.sheetList}>
            <li><strong>NEP 2020 / University 120-Hour Verification:</strong> Enrolled students can opt for the extended <strong>120-hour attendance audit</strong>, exporting timestamped LMS session logs, 75-task completion ledgers, and Turnitin (&lt;3%) capstone PDFs for college faculty credit sign-off.</li>
            <li><strong>Standard MoU Scope &amp; Non-Deception Clause:</strong> Partner institutions receive dedicated Placement Officer verification access on <code>dbert.in/verify</code>, clear separation between educational cohorts and external employer jobs, and strict zero-unconditional-job-guarantee compliance.</li>
            <li><strong>Signed Institutional MoU Registry:</strong> Currently <strong>0</strong> external college MoUs are published publicly until countersigned consent records (<code>mou_signed = TRUE</code>) are executed and verified.</li>
            <li><strong>Grievance &amp; Privacy Governance:</strong> Student disputes under campus tie-ups follow DBERT&apos;s published 48h acknowledgement / 7-business-day SLA at <code>dbert.in/grievance</code> and DPDP Act 2023 consent rules.</li>
          </ul>
        </section>

        <footer className={styles.sheetFooter}>
          <span>Official Portal: https://dbert.in/partnerships</span>
          <span>Email: contactus@dbert.in · Phone: +91 89580 06294</span>
        </footer>
      </article>
    </div>
  );
}
