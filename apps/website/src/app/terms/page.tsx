import React from 'react';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/terms');

export default function TermsPage() {
  return (
    <div className="container pad-block">
      <div className="measure-lg">
        <div className="mb-lg">
          <div className="doclabel">
            § 01 — STATUTORY TERMS <span className="rev">rev: 2026.4</span>
          </div>
          <div className="stack-h justify-start align-baseline gap-3 flex-wrap mb-2">
            <h1 className="mb-0">Terms &amp; Conditions</h1>
          </div>
          <p className="page-intro">
            Operating agreements, track boundaries, conditional deposit refund rules, stipend gate criteria, and governance policies for DBERT (https://dbert.in and https://lms.dbert.in).
          </p>
        </div>

        <div className="stack gap-6">
          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 01 — CORPORATE IDENTITY</span>
            <h2 className="card-title my-2">1. Operating Entity &amp; Sovereign Domains</h2>
            <p className="body-copy">
              All incubation support, training courses, experience letters, letters of recommendation (LOR), and startup co-development agreements are coordinated and issued under the registered corporate entity <strong>Digital Blinc Education Research And Technology</strong> (Active MSME Udyam: <code>UDYAM-UP-29-0109046</code>; headquartered in Delhi NCR — Noida, UP 201301 / Ghaziabad NCR, operating as a 100% remote digital studio).
            </p>
            <p className="body-copy mt-2">
              The sovereign active domains for the platform are <strong>https://dbert.in</strong> (public venture studio) and <strong>https://lms.dbert.in</strong> (learning management &amp; sprint portal). Legacy domain <code>dbert.online</code> is retired and permanently redirects to <code>dbert.in</code>.
            </p>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 02 — TRACK DEFINITIONS &amp; FEES</span>
            <h2 className="card-title my-2">2. Program Tracks, Fee Ledger &amp; Scope Boundaries</h2>
            <p className="body-copy mt-2">
              DBERT does <strong>not</strong> offer a free or ₹0 internship track. All cohort internships operate strictly under two distinct tracks:
            </p>
            <ul className="list-disc list-inside space-y-2 text-sm text-[var(--text-secondary)] mt-2">
              <li>
                <strong className="text-[var(--text-primary)]">Security Deposit Internship Track (₹499):</strong> LMS cohort track (<a href="https://lms.dbert.in" className="text-accent underline underline-offset-2">lms.dbert.in</a>) covering guided LMS portal tasks, milestone projects, and bounty/stipend gate eligibility, with Certificate of Completion &amp; performance-based LOR provided to everyone. Candidates who complete the 2-month tenure cleanly (10 hrs/week, assigned LMS tasks &amp; exit formalities) receive a <strong>100% ₹499 cash refund back to their verified UPI ID / bank account within 7–10 business days of audit clearance (max 30 days, zero deductions)</strong> — OR may credit it once toward the ₹1,999 Applied Fellowship (paying only the remaining balance; cannot also be refunded separately once credited). Standalone ₹499 seats do not automatically include live venture repo PR access, weekly 1:1 mentor reviews, or Live Production Repo Assignment &amp; Dedicated Placement Support available in the ₹1,999 Fellowship.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Applied Incubation Fellowship Program (₹1,999):</strong> 2-month intensive engineering track granting direct live client/venture repository access, real GitHub Pull Request submissions, weekly 1:1 mentor code reviews, Turnitin credentialing included at no extra cost, and Live Production Repo Assignment &amp; Dedicated Placement Support (distinct from an unconditional third-party corporate full-time job offer). The ₹1,999 fee carries a 7-day initial refund window before live sprint access, private venture repository permissions, and senior mentor allocation unlock; once unlocked or after 7 days, it is non-refundable.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">Project Verification &amp; Credential Authentication:</strong> Standalone ₹299 verification fees are discontinued (/verify/unlock permanently redirects to /enroll/1999). Turnitin originality audits, 9-dimension rubric verification, and 3-document credential issuance at <Link href="/verify" className="text-accent underline">/verify</Link> are included in full inside the ₹1,999 Applied Fellowship.
              </li>
              <li>
                <strong className="text-[var(--text-primary)]">4-Gate Internal Milestone Progression:</strong> DBERT does not make unconditional cash stipend promises on public pages. Any internal LMS performance incentives are governed strictly inside <a href="https://lms.dbert.in/stipend/tasks" className="text-accent underline underline-offset-2">lms.dbert.in</a> after meeting 2-month benchmarks (80 login hours at 10 hrs/week — or 120 login hours for academic verification — 75 LMS tasks, and 2 certifications) and clearing all 4 verification gates: Gate 1 (LinkedIn Credential Verification), Gate 2 (Technical Article / Case Study with Turnitin &lt;3%), Gate 3 (Merged Production PR on official DBERT GitHub org), and Gate 4 (Admin / Architect Audit).
              </li>
            </ul>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 03 — CREDENTIAL &amp; VERIFICATION STANDARDS</span>
            <h2 className="card-title my-2">3. Credential Authenticity &amp; Integrity</h2>
            <p className="body-copy">
              Credentials issued by DBERT are cryptographically verifiable by exact certificate ID at <Link href="/verify" className="text-accent underline underline-offset-2">dbert.in/verify</Link>. Public records adhere strictly to Privacy-by-Default: candidate contact details, phone numbers, and financial records remain strictly encrypted and confidential.
            </p>
            <p className="body-copy mt-2">
              DBERT credentials represent validated engineering capability evaluated against industry rubrics and do not represent UGC/AICTE degree accreditations.
            </p>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 04 — RECRUITER &amp; TALENT ENGAGEMENT</span>
            <h2 className="card-title my-2">4. Pre-Vetted Talent Directory &amp; Employer Terms</h2>
            <p className="body-copy">
              Recruiters accessing candidate dossiers via the Pre-Vetted Engineers Directory (<Link href="/verify/directory" className="text-accent underline underline-offset-2">/verify/directory</Link>) or hiring via <Link href="/hire/pre-vetted-engineers" className="text-accent underline underline-offset-2">/hire/pre-vetted-engineers</Link> agree to direct candidate communication rules, verified evaluation rubrics, and zero recruiter markup agreements.
            </p>
          </div>

          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 05 — STATUTORY CONTACT &amp; GRIEVANCE</span>
            <h2 className="card-title my-2">5. Grievance Redressal &amp; Support</h2>
            <p className="body-copy">
              For any questions, cash refund claims, terms clarifications, or grievance escalations, contact:
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Compliance Officer: Abhinav Sharma (<a href="mailto:support@dbert.in" className="text-accent underline underline-offset-2">support@dbert.in</a> / <a href="mailto:abhinav.sharma@dbert.in" className="text-accent underline underline-offset-2">abhinav.sharma@dbert.in</a>) &middot; Support: +91 89580 06294 &middot; Admissions WhatsApp: +91 81929 11360
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
