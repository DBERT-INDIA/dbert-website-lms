import React from 'react';
import Link from 'next/link';
import ContactForm from '@/components/ui/ContactForm';
import HandNote from '@/components/ui/HandNote';
import { pageMetadata } from '@/lib/seo';
import { ContactTopicRouter } from '@/components/r3-pages/WaveUtilities';
import styles from '../about.module.css';

export const metadata = pageMetadata('/about/contact');

export default function ContactPage() {
  return (
    <div className="container pad-block">
      <div className="mb-lg">
        <div className="doclabel">
          § 01 — CONTACT &amp; SUPPORT CHANNELS <span className="rev">rev: 2026.2</span>
        </div>
        <div className="stack-h justify-start align-baseline gap-3 flex-wrap mb-2">
          <h1>Let&apos;s Build Something Together</h1>
          <HandNote tone="amber">
            response within 24h ✍
          </HandNote>
        </div>
        <p>Get in touch with our incubation team, customer support, or academic advisors.</p>
      </div>

      {/* Student & AI-Referral Fast-Track Conversion Bar */}
      <div
        className="card mb-lg"
        style={{
          padding: '18px 20px',
          borderLeft: '3px solid var(--accent)',
          background: 'var(--surface-card)',
        }}
      >
        <div className="doclabel mb-2">STUDENT &amp; AI VISITOR FAST-TRACK (2–6 MONTHS · PLACEMENT ASSISTANCE)</div>
        <p style={{ fontSize: '0.9rem', marginBottom: '12px', color: 'var(--text-secondary)' }}>
          Comparing cohorts (<strong>₹1,999 Fellowship</strong> · <strong>₹4,999 Accelerate</strong> · <strong>₹7,999 Launchpad</strong>), checking final-year college verification (2 months extendable up to 6 months; onsite optional after 2 months), or verifying MSME <code>UDYAM-UP-29-0109046</code>? Jump straight to what you need:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Link href="/learners/track-finder" className="btn btn-primary btn-sm">
            Match Your Tier in 30s →
          </Link>
          <Link
            href="/blog/final-year-btech-bca-mca-2-month-verifiable-internship-certificate-india"
            className="btn btn-outline btn-sm"
          >
            College Submission Guide (2–6 Months)
          </Link>
          <Link href="/verify/CERT-DBERT-2026-DA-001" className="btn btn-outline btn-sm">
            Inspect Live Sample Certificate
          </Link>
          <Link href="/enroll/1999" className="btn btn-outline btn-sm">
            ₹1,999 Fellowship Checkout
          </Link>
        </div>
      </div>

      <ContactTopicRouter />

      <div className={styles.contactGrid}>
        
        {/* Contact Form Column */}
        <div>
          <div className="doclabel mb-2">§ 02 — INQUIRY SUBMISSION FORM</div>
          <ContactForm sourcePage="/about/contact" />
        </div>

        {/* Info Column */}
        <div className="stack">
          <div className="card card-lift">
            <h2 className={styles.cardTitleNudge}>Email</h2>
            <p>
              <a href="mailto:support@dbert.in" className={styles.accentLink}>support@dbert.in</a>{' '}
              <span className="text-xs text-muted">(Primary Support, Refunds &amp; Written Confirmations)</span>
            </p>
            <p className="mt-1">
              <a href="mailto:contactus@dbert.in" className={styles.accentLink}>contactus@dbert.in</a>{' '}
              <span className="text-xs text-muted">(General &amp; Enterprise Alias)</span>
            </p>
            <p className={styles.contactNote}>Submit incubation inquiries, learner program questions, pre-payment confirmations, or enterprise collaboration proposals.</p>
          </div>

          <div className="card card-lift">
            <h2 className={styles.cardTitleNudge}>Phone &amp; WhatsApp</h2>
            <p><a href="tel:+918958006294" className={styles.accentLink}>+91 89580 06294</a> <span className="text-xs text-muted">(General Support)</span></p>
            <p className="mt-1"><a href="https://wa.me/918192911360" target="_blank" rel="noopener noreferrer" className={styles.accentLink}>+91 81929 11360</a> <span className="text-xs text-muted">(Admissions &amp; Enrollment WhatsApp)</span></p>
            <p className={styles.contactNote}>Available Monday to Saturday, 10:00 AM to 7:00 PM IST. Direct WhatsApp connection available across the site.</p>
          </div>

          <div className="card card-lift">
            <h2 className={styles.cardTitleNudge}>Registered Entity &amp; Origin</h2>
            <address className={styles.address}>
              Digital Blinc Education Research And Technology (MSME: UDYAM-UP-29-0109046)<br />
              Delhi NCR (Noida, UP 201301 / Ghaziabad NCR), India<br /><br />
              <em>Operating as a 100% remote digital studio. All sprints, mentorship, and meetings are conducted online with no physical regional branches required.</em>
            </address>
          </div>
        </div>

      </div>
    </div>
  );
}
