import React from 'react';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { ShieldCheck, CheckCircle2, Info } from 'lucide-react';
import RefundNavigator from '@/components/r3-pages/RefundNavigator';
import { PRE_PAYMENT_CHECKLIST_FAQS } from '@/config/policy.config';

export const metadata = pageMetadata('/refund');

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      name: 'DBERT Refund & Security Deposit Policy',
      url: 'https://dbert.in/refund',
      description:
        'Official conditional cash-refund rules for the ₹499 Security Deposit Track, discontinued standalone ₹299 verification fees, and non-refundable ₹1,999 Applied Fellowship seat commitments.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: PRE_PAYMENT_CHECKLIST_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

export default function RefundPage() {
  return (
    <div className="container pad-block">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="measure-lg">
        <div className="mb-lg">
          <div className="doclabel">
            § 01 — STATUTORY POLICY <span className="rev">rev: 2026.5</span>
          </div>
          <div className="stack-h justify-start align-baseline gap-3 flex-wrap mb-2">
            <h1 className="mb-0">Refund &amp; Deposit Policy</h1>
          </div>
          <p className="page-intro">
            Explicit, unambiguous rules governing the ₹499 conditional cash-refundable security deposit, discontinued standalone ₹299 verification fees, and the ₹1,999 Applied Incubation Fellowship.
          </p>
        </div>

        <RefundNavigator />

        {/* Plain-English Summary Card */}
        <div className="card p-6 bg-card border border-accent/40 mb-6">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent mb-2">
            <Info size={15} aria-hidden="true" />
            <span>Plain-English Summary Before Paying</span>
          </div>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)] list-disc list-inside m-0">
            <li>
              <strong className="text-[var(--text-primary)]">Education vs. Employment Separation:</strong>{' '}
              The ₹499, ₹1,999, ₹4,999, and ₹7,999 offerings are <strong>paid educational &amp; mentored project training cohorts</strong> (not employment contracts). Zero-fee external company internships &amp; jobs are listed separately on <a href="https://lms.dbert.in/internships" className="text-accent underline">lms.dbert.in/internships</a> and DBERT staff openings on <Link href="/about/careers" className="text-accent underline">/about/careers</Link>.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">₹499 Deposit Cash Refund Guarantee:</strong>{' '}
              Candidates who complete the 2-month ₹499 LMS Security Deposit Track cleanly (10 hrs/week, assigned LMS tasks &amp; exit formalities) receive a <strong>100% ₹499 cash refund back to their verified UPI ID / bank account within 7–10 business days of audit clearance (max 30 days, zero deductions)</strong>.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">Standalone ₹299 Verification Fee Discontinued:</strong>{' '}
              Separate ₹299 verification checkouts are <strong>retired</strong> (/verify/unlock redirects to /enroll/1999). Turnitin originality audits, 9-dimension rubric verification, and 3-document credential packets are <strong>included</strong> inside the ₹1,999 Applied Fellowship.
            </li>
            <li>
              <strong className="text-[var(--text-primary)]">₹1,999 Applied Fellowship Rule:</strong>{' '}
              Includes a <strong>7-day initial refund window</strong> before live sprint access, private venture repo permissions, and senior mentor allocation unlock; becomes <strong>non-refundable</strong> once unlocked or after 7 days.
            </li>
          </ul>
        </div>

        <div className="stack gap-6">
          {/* 1. ₹499 Guided LMS Training Cohort */}
          <div className="card card-lift">
            <div className="stack-h justify-between align-center mb-2 flex-wrap gap-2">
              <span className="doclabel text-xs">§ 01 — EDUCATIONAL TRAINING COHORT</span>
              <span className="badge badge-accent">₹499 Conditional Cash-Refundable Deposit</span>
            </div>
            <h2 className="card-title my-2">1. Guided LMS Training Cohort (₹499 Refundable Deposit)</h2>
            <p className="body-copy">
              DBERT does <strong>not</strong> offer a free or ₹0 self-paced training cohort track. Candidates entering through the LMS cohort selection pipeline (<a href="https://lms.dbert.in" className="text-accent underline underline-offset-2">lms.dbert.in</a>) confirm their educational seat under the <strong>₹499 Guided LMS Training Cohort Deposit</strong>, which covers guided LMS portal tasks, milestone projects, and performance-gated internal bounty eligibility. It is an educational training cohort and is strictly separate from zero-fee external employer internships listed on <a href="https://lms.dbert.in/internships" className="text-accent underline underline-offset-2">lms.dbert.in/internships</a>.
            </p>
            <div className="p-3 bg-[var(--surface-panel)] border border-line rounded-lg my-3 text-sm text-[var(--text-secondary)]">
              <div className="font-semibold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-ok inline" /> Exact ₹499 Settlement &amp; Cash Refund Conditions:
              </div>
              <ul className="list-disc list-inside space-y-1 mt-1">
                <li><strong>100% Bank/UPI Cash Refund Guarantee:</strong> When you complete the 2-month ₹499 LMS track cleanly (10 hrs/week logged, all assigned LMS tasks &amp; exit formalities with zero policy violations), your full ₹499 is refunded back to your verified UPI ID / bank account within 7–10 business days of audit clearance (max 30 days). Submit your LMS completion ID &amp; UTR via <a href="mailto:support@dbert.in" className="text-accent underline">support@dbert.in</a> (zero hidden deductions).</li>
                <li><strong>One-Time Credit Option:</strong> A verified ₹499 deposit may instead be credited once toward the ₹1,999 Applied Fellowship (paying only the remaining balance); once credited toward ₹1,999, it cannot also be refunded separately.</li>
                <li><strong>Non-Completion Note:</strong> If a candidate drops out mid-cohort without completing required milestones, or breaches academic integrity rules, the commitment deposit is forfeited.</li>
              </ul>
            </div>
          </div>

          {/* 2. Discontinued Standalone ₹299 Project Verification */}
          <div className="card card-lift">
            <div className="stack-h justify-between align-center mb-2 flex-wrap gap-2">
              <span className="doclabel text-xs">§ 02 — CREDENTIAL AUTHENTICATION</span>
              <span className="badge badge-accent">Discontinued · Included in ₹1,999</span>
            </div>
            <h2 className="card-title my-2">2. Project Verification &amp; Official Credential Issuance</h2>
            <p className="body-copy">
              Standalone <strong>₹299 verification fees have been discontinued</strong> (/verify/unlock permanently redirects to <Link href="/enroll/1999" className="text-accent underline">/enroll/1999</Link>). Turnitin originality scanning, 9-dimension rubric authentication, and official 3-document verified credential packets (<Link href="/verify" className="text-accent underline">/verify</Link>) are <strong>included at zero extra surcharge</strong> inside the ₹1,999 Applied Fellowship.
            </p>
            <div className="p-3 bg-[var(--surface-panel)] border border-line rounded-lg my-3 text-sm text-[var(--text-secondary)]">
              <div className="font-semibold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-ok inline" /> Legacy ₹299 Records:
              </div>
              Historically completed ₹299 verification submissions remain permanently valid and verifiable on <Link href="/verify" className="text-accent underline">/verify</Link>, and are non-refundable once Turnitin evaluation processing was executed.
            </div>
          </div>

          {/* 3. Paid Incubation Program */}
          <div className="card card-lift">
            <div className="stack-h justify-between align-center mb-2 flex-wrap gap-2">
              <span className="doclabel text-xs">§ 03 — APPLIED INCUBATION FELLOWSHIP</span>
              <span className="badge badge-neutral">Committed Seat Allocation</span>
            </div>
            <h2 className="card-title my-2">3. ₹1,999 Applied Fellowship Fee</h2>
            <p className="body-copy">
              The 2-month Applied Incubation Fellowship unlocks direct live venture repository permissions, real GitHub Pull Request submissions, weekly 1:1 mentor code reviews, Turnitin credentialing included, and Live Production Repo Assignment & Dedicated Placement Support.
            </p>
            <div className="p-3 bg-[var(--surface-panel)] border border-line rounded-lg my-3 text-sm text-[var(--text-secondary)]">
              <div className="font-semibold text-[var(--text-primary)] mb-1 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-accent inline" /> Fee Reconciliation:
              </div>
              <ul className="list-disc list-inside space-y-1 mt-1">
                <li><strong>Total Program Fee:</strong> ₹1,999 all-inclusive direct enrollment on <Link href="/enroll/1999" className="text-accent underline">dbert.in/enroll/1999</Link>.</li>
                <li><strong>7-Day Initial Refund Window:</strong> ₹1,999 Fellowship carries a 7-day initial refund window before live sprint access, private venture GitHub permissions, and senior mentor allocation unlock; once unlocked or after 7 days, it is non-refundable.</li>
                <li><strong>Upskilling Training Tracks:</strong> Beginner Launchpad (₹7,999) and Intermediate Accelerate (₹4,999) also carry a 7-day initial refund window stated on <Link href="/pricing" className="text-accent underline">/pricing</Link>.</li>
              </ul>
            </div>
          </div>

          {/* 4. Startup Retainers */}
          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 04 — STARTUP INCUBATION RETAINERS</span>
            <h2 className="card-title my-2">4. Venture Co-Development &amp; Retainers</h2>
            <p className="body-copy">
              Startup co-development retainers, equity sweat agreements (2%–8%), and dedicated GPU allocations are managed under signed bilateral Service Level Agreements (SLAs). Milestone refunds are governed strictly by the delivery criteria set forth in the individual partnership contract.
            </p>
          </div>

          {/* 5. Admissions Support */}
          <div className="card card-lift">
            <span className="doclabel text-xs mb-1">§ 05 — STATUTORY CONTACT</span>
            <h2 className="card-title my-2">5. Support, Cash Refunds &amp; Dispute Reconciliation</h2>
            <p className="body-copy">
              For ₹499 completion refund claims, UTR transaction reconciliations, or pre-payment written confirmations, candidates and partners may contact Admissions directly:
            </p>
            <div className="mt-3 text-sm text-[var(--text-secondary)] space-y-1">
              <p>Email: <a href="mailto:support@dbert.in" className="text-accent underline underline-offset-2">support@dbert.in</a> / <a href="mailto:abhinav.sharma@dbert.in" className="text-accent underline underline-offset-2">abhinav.sharma@dbert.in</a></p>
              <p>WhatsApp Admissions Concierge: <a href="https://wa.me/918192911360" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">+91 81929 11360</a></p>
              <p>Online Balance Portal: <Link href="/enroll/1999" className="text-accent underline underline-offset-2">dbert.in/enroll/1999</Link></p>
              <p>Independent Grievance Redressal (48h SLA): <Link href="/grievance" className="text-accent underline underline-offset-2">dbert.in/grievance</Link> · Support Phone: +91 89580 06294</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
