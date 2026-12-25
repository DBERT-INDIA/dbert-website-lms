import type { Metadata } from 'next';
import Link from 'next/link';
import OjtCalculatorWidget from '@/components/r3-pages/OjtCalculatorWidget';
import styles from './ojt.module.css';

export const metadata: Metadata = {
  title: '120h College OJT & Mentored Engineering Fellowship',
  description:
    'Official 120-hour College On-the-Job Training (OJT) & Mentored Engineering Fellowship by DBERT (MSME UDYAM-UP-29-0109046). Includes HOD confirmation letters, merged GitHub PRs, 2 LMS certifications, and Turnitin-checked technical portfolios.',
  alternates: {
    canonical: 'https://dbert.in/ojt',
  },
  openGraph: {
    title: '120h College OJT & Mentored Engineering Fellowship — DBERT',
    description:
      'Structured 120-hour College OJT & Engineering Fellowship with HOD confirmation letters, merged GitHub PRs, and verifiable QR credentials.',
    url: 'https://dbert.in/ojt',
    siteName: 'DBERT — Digital Blinc Education Research and Technology',
    locale: 'en_IN',
    type: 'website',
  },
};

const OJT_GATES = [
  {
    index: 'GATE 01',
    title: 'HOD & Academic OJT Confirmation',
    body: 'Request an official joining confirmation email to your Head of Department or TPO via support@dbert.in with your Intern Reference ID, domain track, and 120-hour schedule.',
  },
  {
    index: 'GATE 02',
    title: 'Turnitin-Verified Technical Article (<3%)',
    body: 'Publish a technical architecture write-up documenting your implementation decisions, verified under a strict <3% Turnitin similarity threshold.',
  },
  {
    index: 'GATE 03',
    title: '2 LMS Certifications & 120h Attendance',
    body: 'Complete your domain coursework, module assessments, and 120 hours of tracked academic effort (80 hours standard benchmark) inside lms.dbert.in.',
  },
  {
    index: 'GATE 04',
    title: 'Merged Pull Request on Official DBERT Orgs',
    body: 'Ship production code via an upstream Pull Request on DBERT-INDIA, Alkameinc, or Gayatri-Education repositories, reviewed against a 100-point rubric.',
  },
];

export default function CollegeOjtPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.eyebrow}>
          120H COLLEGE OJT · JAN 2027 COHORT CLOSING DEC 21 (5:00 PM IST) · MSME UDYAM-UP-29-0109046
        </div>
        <h1 className={styles.h1}>
          Structured 120-Hour College OJT &amp; Mentored Engineering Fellowship
        </h1>
        <p className={styles.lead}>
          Built for B.Tech, B.Sc., BCA, MCA, and M.Sc. students fulfilling university On-the-Job Training (OJT) or academic credit requirements through reviewed GitHub Pull Requests, Turnitin-checked technical writing, and cryptographically verifiable QR credentials.
        </p>
        <div className={styles.actions}>
          <Link href="/enroll/1999" className={styles.btnPrimary}>
            Enroll in ₹1,999 Fellowship →
          </Link>
          <Link href="/outcomes" className={styles.btnSecondary}>
            Inspect Verified Outcomes
          </Link>
          <a href="https://lms.dbert.in/internships" className={styles.quietLink}>
            Looking for zero-fee external jobs? Browse /internships →
          </a>
        </div>
      </section>

      <OjtCalculatorWidget />

      <section aria-labelledby="ojt-gates-heading">
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>Verification Standard</div>
          <h2 id="ojt-gates-heading" className={styles.sectionTitle}>
            What You Complete for 120-Hour Academic Credit
          </h2>
        </div>
        <div className={styles.grid2}>
          {OJT_GATES.map((gate) => (
            <article key={gate.index} className={styles.card}>
              <div className={styles.cardIndex}>{gate.index}</div>
              <h3 className={styles.cardTitle}>{gate.title}</h3>
              <p className={styles.cardBody}>{gate.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="ojt-tracks-heading">
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>Program Separation</div>
          <h2 id="ojt-tracks-heading" className={styles.sectionTitle}>
            College OJT Cohorts vs Free External Jobs
          </h2>
        </div>
        <div className={styles.tableWrap} tabIndex={0} role="region" aria-label="College OJT cohorts vs free external jobs matrix">
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Track</th>
                <th>Fee</th>
                <th>Refund &amp; Credit Terms</th>
                <th>Best For</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.trackName}>Refundable Security Deposit</td>
                <td className={styles.feeMono}>₹499</td>
                <td>
                  Refundable in 7–10 business days (max 30 days) after completing 2 months, 10 hrs/week, assigned tasks, and exit formalities — or 1-time credit toward ₹1,999.
                </td>
                <td>Self-driven learners fulfilling 80h–120h college OJT credit.</td>
              </tr>
              <tr>
                <td className={styles.trackName}>Mentored Engineering Fellowship</td>
                <td className={styles.feeMono}>₹1,999</td>
                <td>
                  7-day initial refund window before sprint, repo, and mentor access unlocks. Includes 1:1 PR reviews, Turnitin check, and 3-doc QR dossier.
                </td>
                <td>Students wanting guided GitHub PR reviews and verified portfolios.</td>
              </tr>
              <tr>
                <td className={styles.trackName}>External Company Internships &amp; Jobs</td>
                <td className={styles.feeMono}>₹0</td>
                <td>
                  Zero fee. Direct applications to external partner and public openings on{' '}
                  <a href="https://lms.dbert.in/internships">lms.dbert.in/internships</a>.
                </td>
                <td>Candidates seeking zero-fee salaried employment or external roles.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <aside className={styles.footnote}>
        <strong>Expectation &amp; Academic Documentation Clarity:</strong> Aligned with 60–120 hour college OJT logbook/HOD evaluation workflows (credit award remains subject to your university department norms; DBERT is an MSME venture studio, not UGC/AICTE degree accredited). DBERT paid cohorts are structured educational fellowships — not salaried employment. Internal LMS milestone incentives are capped at ₹5,000 total post-monetization after Admin Audit. Full terms at{' '}
        <Link href="/refund">dbert.in/refund</Link>, real PRs at <Link href="/outcomes">dbert.in/outcomes</Link>, and grievance desk at <Link href="/grievance">dbert.in/grievance</Link>.
      </aside>
    </main>
  );
}
