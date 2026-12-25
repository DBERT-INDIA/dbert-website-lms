import React from 'react';
import { pageMetadata } from '@/lib/seo';
import Link from '@/components/unslop/SampleLink';
import { UnslopHero, ManifestoSpread } from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/privacy');

export default function SamplePrivacyPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Statutory Compliance · Rev 2026.2"
        title="Privacy Policy"
        description="How Digital Blinc Education Research And Technology (DBERT) protects, isolates, and secures developer, student, and startup partner data."
      />

      <ManifestoSpread
        marginalia={
          <>
            <div>
              <span className={styles.monoCode}>Policy Sections</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                <a href="#identity" className={styles.quietLink}>01 · Registered Entity</a>
                <a href="#collect" className={styles.quietLink}>02 · Information Collected</a>
                <a href="#cookies" className={styles.quietLink}>03 · Cookies &amp; Analytics</a>
                <a href="#usage" className={styles.quietLink}>04 · Use of Information</a>
                <a href="#security" className={styles.quietLink}>05 · Data Sovereignty</a>
              </div>
            </div>
            <div>
              <span className={styles.monoMeta}>Related Policies</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
                <Link href="/terms" className={styles.quietLink}>Terms &amp; Conditions</Link>
                <Link href="/refund" className={styles.quietLink}>Refund &amp; Deposit Policy</Link>
              </div>
            </div>
          </>
        }
      >
        <h2 id="identity" style={{ marginTop: 0 }}>Registered entity overview</h2>
        <p>
          At DBERT (Digital Blinc Education Research And Technology, active MSME entity{' '}
          <code>UDYAM-UP-29-0109046</code>; any older cached reference to{' '}
          <code>UDYAM-UP-28-0105315</code> is retired and superseded), headquartered in Delhi NCR
          (Noida, UP 201301 / Ghaziabad NCR) as a 100% remote digital studio, we prioritize data
          privacy and operational security across our website (<code>dbert.in</code>), learning
          platforms (<code>lms.dbert.in</code>), and verification registries.
        </p>

        <h2 id="collect">1. Information we collect</h2>
        <p>
          We gather information strictly necessary to coordinate startup incubation tracks and
          engineering programs. This includes startup registration details (names, descriptions,
          stack outlines), learner applications (emails, names, GitHub repositories, and contact
          parameters), and details submitted via research collaboration forms.
        </p>

        <h2 id="cookies">2. Cookies, Google AdSense &amp; analytics disclosure</h2>
        <p>
          We and our trusted third-party partners (Google AdSense, Google Analytics 4) use cookies,
          web beacons, and similar tracking technologies to analyze site traffic, personalize
          content, and serve relevant advertisements based on prior visits.
        </p>
        <ul>
          <li>
            <strong>Google AdSense &amp; DoubleClick Cookie:</strong> Google, as a third-party
            vendor, uses cookies to serve ads on <code>dbert.in</code>.
          </li>
          <li>
            <strong>User Opt-Out:</strong> Users may opt out of personalized advertising by visiting{' '}
            <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
              Google Ads Settings
            </a>{' '}
            or{' '}
            <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer">
              aboutads.info
            </a>
            .
          </li>
          <li>
            <strong>Log Files &amp; Telemetry:</strong> We utilize server logs and anonymized
            telemetry (browser type, referring/exit pages, platform type, timestamps) to administer
            the portal and monitor health.
          </li>
        </ul>

        <h2 id="usage">3. How we use information</h2>
        <p>
          Your data is utilized solely to deliver services, evaluate startup registrations,
          coordinate mentor feedback, verify credentials, and process transaction milestones. We do
          not exchange, rent, or distribute candidate files or startup codebases to external
          commercial networks without explicit consent.
        </p>

        <h2 id="security">4. Data sovereignty &amp; security</h2>
        <p>
          We implement industry-standard encryption controls. Custom model weights, embeddings, or
          database queries run in private cloud virtual networks (VPCs) with zero-trust network
          boundaries, maintaining strict data isolation.
        </p>

        <h2>5. Changes to this policy</h2>
        <p>
          We periodically update our policies to align with evolving statutory guidelines. Any
          modifications are posted directly to this page with the active revision date.
        </p>
      </ManifestoSpread>
    </div>
  );
}
