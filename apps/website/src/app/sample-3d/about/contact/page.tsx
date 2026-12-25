import React from 'react';
import Link from '@/components/unslop/SampleLink';
import { pageMetadata } from '@/lib/seo';
import ContactForm from '@/components/ui/ContactForm';
import {
  UnslopHero,
  ManifestoSpread,
  DisclosureNote,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/about/contact');

export default function SampleContactPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Contact & Support Channels · Response within 24h"
        title="Let's build something together"
        description="Reach our incubation partners, technical support, or admissions advisors directly—whether for startup equity incubation, enterprise AI architecture, or learner cohorts."
      />

      <DisclosureNote label="Student & Visitor Fast-Track (2–6 Months · Placement Assistance):">
        Comparing cohorts (₹1,999 Fellowship · ₹4,999 Accelerate · ₹7,999 Launchpad) or verifying
        MSME <code>UDYAM-UP-29-0109046</code>? Jump straight to{' '}
        <Link href="/learners/track-finder">Track Finder</Link>,{' '}
        <Link href="/verify/CERT-DBERT-2026-DA-001">Live Sample Certificate</Link>, or{' '}
        <Link href="/enroll/1999">₹1,999 Fellowship Checkout</Link>.
      </DisclosureNote>

      <ManifestoSpread
        marginalia={
          <>
            <div>
              <span className={styles.monoCode}>Email</span>
              <p className={styles.colBody} style={{ marginTop: '8px' }}>
                <a href="mailto:support@dbert.in" className={styles.quietLink}>
                  support@dbert.in
                </a>
                <br />
                <span className={styles.monoMeta}>Primary support, refunds &amp; confirmations</span>
              </p>
              <p className={styles.colBody} style={{ marginTop: '8px' }}>
                <a href="mailto:contactus@dbert.in" className={styles.quietLink}>
                  contactus@dbert.in
                </a>
                <br />
                <span className={styles.monoMeta}>General &amp; enterprise inquiries</span>
              </p>
            </div>

            <div>
              <span className={styles.monoCode}>Phone &amp; WhatsApp</span>
              <p className={styles.colBody} style={{ marginTop: '8px' }}>
                <a href="tel:+918958006294" className={styles.quietLink}>
                  +91 89580 06294
                </a>
                <br />
                <span className={styles.monoMeta}>General support (Mon–Sat, 10am–7pm IST)</span>
              </p>
              <p className={styles.colBody} style={{ marginTop: '8px' }}>
                <a
                  href="https://wa.me/918192911360"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.quietLink}
                >
                  +91 81929 11360 ↗
                </a>
                <br />
                <span className={styles.monoMeta}>Admissions &amp; enrollment WhatsApp</span>
              </p>
            </div>

            <div>
              <span className={styles.monoCode}>Registered Entity</span>
              <p className={styles.colBody} style={{ marginTop: '8px' }}>
                Digital Blinc Education Research And Technology (UDYAM-UP-29-0109046)
                <br />
                Delhi NCR (Noida, UP 201301), India
                <br />
                <span className={styles.monoMeta}>
                  100% remote digital studio; all sprints and mentorship run online.
                </span>
              </p>
            </div>
          </>
        }
      >
        <h2 style={{ marginTop: 0 }}>Send a direct inquiry</h2>
        <p>
          Submit startup incubation proposals, learner program questions, pre-payment confirmation
          requests, or enterprise AI deployment inquiries below.
        </p>
        <ContactForm sourcePage="/about/contact" />
      </ManifestoSpread>
    </div>
  );
}
