import React from 'react';
import { pageMetadata } from '@/lib/seo';
import Link from '@/components/unslop/SampleLink';
import FaqLedger from '@/components/unslop/FaqLedger';
import { PRE_PAYMENT_CHECKLIST_FAQS } from '@/config/policy.config';
import {
  UnslopHero,
  ManifestoSpread,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/refund');

export default function SampleRefundPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Statutory Policy · Rev 2026.5"
        title="Refund & Deposit Policy"
        description="Explicit rules governing the ₹499 conditional cash-refundable security deposit, discontinued standalone ₹299 verification fees, 7-day Launchpad/Accelerate window, and the ₹1,999 Applied Fellowship."
        primaryAction={{ label: 'Enroll in Fellowship (₹1,999)', href: '/enroll/1999' }}
        secondaryAction={{ label: 'Contact support@dbert.in', href: '/about/contact' }}
      />

      <DisclosureNote label="Plain-English Summary Before Paying:">
        <strong>₹499 Deposit:</strong> 100% cash refund to UPI/bank within 7–10 business days of
        clean 2-month LMS completion (max 30 days).{' '}
        <strong>Standalone ₹299 Fee:</strong> Discontinued (included inside ₹1,999 Fellowship).{' '}
        <strong>₹1,999 Applied Fellowship:</strong> Non-refundable once live sprint access and repo
        permissions unlock.{' '}
        <strong>Launchpad (₹7,999) &amp; Accelerate (₹4,999):</strong> Unconditional 7-day initial
        evaluation refund window.
      </DisclosureNote>

      <ManifestoSpread
        marginalia={
          <>
            <div>
              <span className={styles.monoCode}>Policy Sections</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                <a href="#deposit-499" className={styles.quietLink}>1 · ₹499 Security Deposit</a>
                <a href="#verification-299" className={styles.quietLink}>2 · Discontinued ₹299 Fee</a>
                <a href="#fellowship-1999" className={styles.quietLink}>3 · ₹1,999 Applied Fellowship</a>
                <a href="#courses-refund" className={styles.quietLink}>4 · 7-Day Course Refund</a>
              </div>
            </div>
            <div>
              <span className={styles.monoMeta}>Refund Claim Channel</span>
              <p className={styles.colBody} style={{ marginTop: '8px', fontSize: '13px' }}>
                Email LMS completion ID &amp; UPI/UTR details to{' '}
                <a href="mailto:support@dbert.in">support@dbert.in</a>.
              </p>
            </div>
          </>
        }
      >
        <h2 id="deposit-499" style={{ marginTop: 0 }}>
          1. Security Deposit Internship Track (₹499)
        </h2>
        <p>
          DBERT offers no free or ₹0 cohort track. Candidates entering via LMS cohort selection (
          <a href="https://lms.dbert.in" target="_blank" rel="noopener noreferrer">
            lms.dbert.in
          </a>
          ) confirm their seat under the <strong>₹499 Security Deposit Track</strong>.
        </p>
        <ul>
          <li>
            <strong>100% Bank/UPI Cash Refund Guarantee:</strong> Complete the 2-month track cleanly
            (10 hrs/week logged, assigned LMS tasks &amp; exit formalities with zero policy
            violations) to receive a full ₹499 refund within 7–10 business days of audit clearance
            (max 30 days, zero deductions).
          </li>
          <li>
            <strong>Non-Completion:</strong> Dropping out mid-cohort or breaching academic integrity
            forfeits the commitment deposit.
          </li>
        </ul>

        <h2 id="verification-299">2. Project Verification &amp; Official Credential Issuance</h2>
        <p>
          Standalone <strong>₹299 verification fees are discontinued</strong> (
          <Link href="/verify/unlock">/verify/unlock</Link> permanently redirects to{' '}
          <Link href="/enroll/1999">/enroll/1999</Link>). Turnitin originality scanning,
          9-dimension rubric verification, and 3-document credential packets are included inside the
          ₹1,999 Fellowship. Historical ₹299 submissions remain permanently valid on{' '}
          <Link href="/verify">/verify</Link>.
        </p>

        <h2 id="fellowship-1999">3. ₹1,999 Applied Fellowship Fee</h2>
        <p>
          The 2-month Applied Incubation Fellowship unlocks direct live venture repository
          permissions, real GitHub PR submissions, weekly 1:1 mentor reviews, Turnitin
          credentialing, and Live Production Repo Assignment &amp; Dedicated Placement Support. Once
          live sprint permissions unlock, the ₹1,999 seat allocation fee is non-refundable.
        </p>

        <h2 id="courses-refund">4. Launchpad (₹7,999) &amp; Accelerate (₹4,999) 7-Day Window</h2>
        <p>
          For Launchpad and Accelerate courses, students receive an unconditional 7-day initial
          evaluation refund window from cohort start to request a full 100% tuition refund via{' '}
          <a href="mailto:support@dbert.in">support@dbert.in</a>.
        </p>
      </ManifestoSpread>

      <FaqLedger
        eyebrow="Pre-payment clarity"
        heading="Pre-payment verification checklist"
        items={PRE_PAYMENT_CHECKLIST_FAQS}
      />

      <CtaBand
        title="Ready to proceed with full clarity?"
        subtitle="Verify existing records or complete your fellowship enrollment."
        primaryAction={{ label: 'Confirm fellowship seat (₹1,999)', href: '/enroll/1999' }}
        secondaryAction={{ label: 'Read full terms', href: '/terms' }}
      />
    </div>
  );
}
