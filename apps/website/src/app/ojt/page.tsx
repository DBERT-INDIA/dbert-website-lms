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
    title: 'LinkedIn Credential Verification',
    body: 'Anchor your verified DBERT credential ID on LinkedIn and confirm public resolution at dbert.in/verify/<certId>. For college OJT credit, request an official HOD/TPO confirmation email via support@dbert.in.',
  },
  {
    index: 'GATE 02',
    title: 'Technical Article / Case Study (Turnitin <3%)',
    body: 'Publish a technical architecture write-up documenting your implementation decisions, verified under a strict <3% Turnitin similarity threshold.',
  },
  {
    index: 'GATE 03',
    title: 'Merged Pull Request on Official DBERT Orgs',
    body: 'Ship production code via an upstream Pull Request on official DBERT organization repositories (DBERT-INDIA, Alkameinc, Gayatri-Education, and partner orgs), reviewed against a 100-point rubric.',
  },
  {
    index: 'GATE 04',
    title: 'Admin / Architect Audit (80h / 120h & 2 Certs)',
    body: 'Final audit verifying 120 hours of tracked academic effort (80 hours standard benchmark), 75 bounty tasks, and 2 LMS certifications inside lms.dbert.in.',
  },
];

export default function CollegeOjtPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.eyebrow}>
          120H COLLEGE OJT · ROLLING MONDAY COHORTS · MSME UDYAM-UP-29-0109046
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
        <strong>Expectation &amp; Academic Documentation Clarity:</strong> Aligned with 60–120 hour college OJT logbook/HOD evaluation workflows (credit award remains subject to your university department norms; DBERT is an MSME venture studio, not UGC/AICTE degree accredited). DBERT paid cohorts are structured educational fellowships — not salaried employment. Any internal LMS milestone incentives are tracked solely inside lms.dbert.in after all 4 gates and Admin Audit. Full terms at{' '}
        <Link href="/refund">dbert.in/refund</Link>, real PRs at <Link href="/outcomes">dbert.in/outcomes</Link>, and grievance desk at <Link href="/grievance">dbert.in/grievance</Link>.
      </aside>
    </div>
  );
}
