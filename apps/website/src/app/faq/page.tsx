import type { Metadata } from 'next';
import Link from 'next/link';
import { DBERT_FAQ_ITEMS, DBERT_TRACK_MATRIX } from '@/data/dbert-faq';

export const metadata: Metadata = {
  title: 'Written Transparency Matrix & FAQ — DBERT (₹0 External · ₹499 LMS · ₹1,999 Fellowship)',
  description:
    'Side-by-side written clarity on DBERT tracks: free external openings on lms.dbert.in/internships, §01 ₹499 Guided LMS Cohort, §03 ₹1,999 Applied Fellowship, MSME UDYAM-UP-29-0109046 verification, and 120h NEP-2020 OJT credit.',
  alternates: { canonical: 'https://dbert.in/faq' },
};

export default function FaqPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: DBERT_FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <main style={{ maxWidth: 1080, margin: '0 auto', padding: '48px 20px 80px' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div style={{ marginBottom: 32 }}>
        <span
          style={{
            display: 'inline-block',
            padding: '6px 14px',
            borderRadius: 999,
            background: 'rgba(37, 99, 235, 0.12)',
            border: '1px solid rgba(37, 99, 235, 0.35)',
            color: '#60a5fa',
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          Written Policy &amp; Transparency Matrix · MSME UDYAM-UP-29-0109046
        </span>
        <h1 style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', fontWeight: 800, margin: '0 0 12px', lineHeight: 1.2 }}>
          Clear Answers Before You Confirm Your Seat
        </h1>
        <p style={{ fontSize: 16, opacity: 0.85, maxWidth: 780, lineHeight: 1.65, margin: 0 }}>
          Compare every DBERT pathway in writing — zero hidden fees, explicit distinction between our{' '}
          <strong>§01 ₹499 Guided LMS Cohort</strong> and <strong>§03 ₹1,999 Applied Fellowship (live venture PRs)</strong>,
          plus direct verification links. Need personalized offer status? Open <strong>Ask DBERT</strong> in the bottom-right corner.
        </p>
      </div>

      <section style={{ overflowX: 'auto', marginBottom: 42, borderRadius: 16, border: '1px solid rgba(148, 163, 184, 0.25)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 680, textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'rgba(15, 23, 42, 0.85)', color: '#f8fafc' }}>
              <th style={{ padding: '14px 16px', fontSize: 13 }}>Program Dimension</th>
              <th style={{ padding: '14px 16px', fontSize: 13 }}>External Openings (₹0)</th>
              <th style={{ padding: '14px 16px', fontSize: 13 }}>Guided LMS Cohort (₹499 §01)</th>
              <th style={{ padding: '14px 16px', fontSize: 13, color: '#93c5fd' }}>Applied Fellowship (₹1,999 §03)</th>
            </tr>
          </thead>
          <tbody>
            {DBERT_TRACK_MATRIX.map((row) => (
              <tr key={row.feature} style={{ borderTop: '1px solid rgba(148, 163, 184, 0.18)' }}>
                <td style={{ padding: '13px 16px', fontWeight: 700, fontSize: 13.5 }}>{row.feature}</td>
                <td style={{ padding: '13px 16px', fontSize: 13.5, opacity: 0.88 }}>{row.externalFree}</td>
                <td style={{ padding: '13px 16px', fontSize: 13.5, opacity: 0.92 }}>{row.lmsDeposit499}</td>
                <td style={{ padding: '13px 16px', fontSize: 13.5, fontWeight: 600 }}>{row.fellowship1999}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 42 }}>
        <Link href="/enroll/1999" className="btn btn-primary" style={{ padding: '12px 20px', borderRadius: 10, fontWeight: 700 }}>
          Enroll in ₹1,999 Applied Fellowship →
        </Link>
        <a
          href="https://lms.dbert.in/portal/offer"
          className="btn btn-secondary"
          style={{ padding: '12px 20px', borderRadius: 10, fontWeight: 700 }}
        >
          Open Selected Offer Portal (₹499) →
        </a>
        <Link href="/ojt" className="btn btn-secondary" style={{ padding: '12px 18px', borderRadius: 10, fontWeight: 600 }}>
          120h College OJT Guide
        </Link>
        <Link href="/refund" className="btn btn-secondary" style={{ padding: '12px 18px', borderRadius: 10, fontWeight: 600 }}>
          Full Refund Policy (§01–§03)
        </Link>
        <a
          href="https://udyamregistration.gov.in/Udyam_Verify.aspx"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
          style={{ padding: '12px 18px', borderRadius: 10, fontWeight: 600 }}
        >
          Verify MSME UDYAM-UP-29-0109046 ↗
        </a>
      </div>

      <section style={{ display: 'grid', gap: 16 }}>
        {DBERT_FAQ_ITEMS.map((item) => (
          <details
            key={item.id}
            open
            style={{
              padding: '18px 20px',
              borderRadius: 14,
              border: '1px solid rgba(148, 163, 184, 0.24)',
              background: 'rgba(15, 23, 42, 0.35)',
            }}
          >
            <summary style={{ cursor: 'pointer', fontWeight: 700, fontSize: 15.5, lineHeight: 1.45 }}>
              {item.question}
            </summary>
            <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.65, opacity: 0.9 }}>{item.answer}</p>
          </details>
        ))}
      </section>
    </main>
  );
}
