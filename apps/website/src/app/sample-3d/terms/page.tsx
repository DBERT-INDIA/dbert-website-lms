import React from 'react';
import { pageMetadata } from '@/lib/seo';
import Link from '@/components/unslop/SampleLink';
import { UnslopHero, ManifestoSpread } from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/terms');

export default function SampleTermsPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Statutory Terms · Rev 2026.4"
        title="Terms & Conditions"
        description="Operating agreements, track boundaries, conditional deposit refund rules, stipend gate criteria, and governance policies for dbert.in and lms.dbert.in."
      />

      <ManifestoSpread
        marginalia={
          <>
            <div>
              <span className={styles.monoCode}>Terms Index</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                <a href="#entity" className={styles.quietLink}>1 · Operating Entity</a>
                <a href="#tracks" className={styles.quietLink}>2 · Track Fee Boundaries</a>
                <a href="#authenticity" className={styles.quietLink}>3 · Credential Integrity</a>
                <a href="#employers" className={styles.quietLink}>4 · Employer Terms</a>
                <a href="#grievance" className={styles.quietLink}>5 · Grievance Redressal</a>
              </div>
            </div>
            <div>
              <span className={styles.monoMeta}>Compliance Officer</span>
              <p className={styles.colBody} style={{ marginTop: '8px', fontSize: '13px' }}>
                Abhinav Sharma · support@dbert.in · +91 89580 06294
              </p>
            </div>
          </>
        }
      >
        <h2 id="entity" style={{ marginTop: 0 }}>1. Operating entity &amp; sovereign domains</h2>
        <p>
          All incubation support, training courses, experience letters, letters of recommendation
          (LOR), and startup co-development agreements are coordinated and issued under{' '}
          <strong>Digital Blinc Education Research And Technology</strong> (Active MSME Udyam:{' '}
          <code>UDYAM-UP-29-0109046</code>; headquartered in Delhi NCR, operating as a 100% remote
          digital studio).
        </p>
        <p>
          Active sovereign domains are <strong>https://dbert.in</strong> and{' '}
          <strong>https://lms.dbert.in</strong>. Legacy domain <code>dbert.online</code> is retired
          and permanently redirects to <code>dbert.in</code>.
        </p>

        <h2 id="tracks">2. Program tracks, fee ledger &amp; scope boundaries</h2>
        <p>
          DBERT does <strong>not</strong> offer a free or ₹0 internship track. All cohort
          internships operate strictly under two distinct tracks:
        </p>
        <ul>
          <li>
            <strong>Security Deposit Internship Track (₹499):</strong> LMS cohort track covering
            guided portal tasks and milestone projects with Certificate of Completion &amp;
            performance-based LOR. Candidates who complete the 2-month tenure cleanly (10 hrs/week,
            assigned tasks &amp; exit formalities) receive a{' '}
            <strong>100% ₹499 cash refund within 7–10 business days of audit clearance</strong>.
          </li>
          <li>
            <strong>Applied Incubation Fellowship (₹1,999):</strong> 2-month intensive engineering
            track granting live client/venture repository access, GitHub PR submissions, weekly 1:1
            mentor code reviews, Turnitin credentialing included, and Live Production Repo
            Assignment &amp; Dedicated Placement Support. Non-refundable once live sprint access
            unlocks.
          </li>
          <li>
            <strong>Project Verification:</strong> Standalone ₹299 verification fees are
            discontinued (<code>/verify/unlock</code> redirects to <code>/enroll/1999</code>).
            Turnitin checks and 3-document credentials are included in the ₹1,999 Fellowship.
          </li>
          <li>
            <strong>4-Gate Internal Milestone Progression:</strong> Internal LMS milestone bounties
            are performance-indexed inside <code>lms.dbert.in</code> across Gate 1
            (Verification/Turnitin), Gate 2 (Published Technical Case Study), Gate 3 (GitHub PR
            Senior Audit), and Gate 4 (LinkedIn Credential Verification).
          </li>
        </ul>

        <h2 id="authenticity">3. Credential authenticity &amp; integrity</h2>
        <p>
          Credentials issued by DBERT are cryptographically verifiable at{' '}
          <Link href="/verify">dbert.in/verify</Link>. Candidate phone numbers and financial records
          remain strictly confidential. DBERT credentials validate industry software engineering
          capability and do not represent UGC/AICTE degree accreditations.
        </p>

        <h2 id="employers">4. Pre-vetted talent directory &amp; employer terms</h2>
        <p>
          Recruiters accessing candidate dossiers via{' '}
          <Link href="/verify/directory">/verify/directory</Link> or hiring via{' '}
          <Link href="/hire/pre-vetted-engineers">/hire/pre-vetted-engineers</Link> agree to direct
          candidate communication rules and zero recruiter markup terms.
        </p>

        <h2 id="grievance">5. Grievance redressal &amp; support</h2>
        <p>
          For cash refund claims, terms clarifications, or grievance escalations, contact Compliance
          Officer Abhinav Sharma at{' '}
          <a href="mailto:support@dbert.in">support@dbert.in</a> / +91 89580 06294.
        </p>
      </ManifestoSpread>
    </div>
  );
}
