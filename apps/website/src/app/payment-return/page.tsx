'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import s from './payment-return.module.css';

function PaymentReturnInner() {
  const searchParams = useSearchParams();
  const urlPaymentId = (
    searchParams.get('razorpay_payment_id') ||
    searchParams.get('payment_id') ||
    ''
  ).trim();
  const urlPaymentPageId = (
    searchParams.get('payment_page_id') ||
    searchParams.get('razorpay_payment_link_id') ||
    ''
  ).trim();
  const urlEmail = (searchParams.get('email') || '').trim().toLowerCase();
  const track: '499' | '1999' = searchParams.get('track') === '499' ? '499' : '1999';

  const [email, setEmail] = useState(urlEmail);
  const [refInput, setRefInput] = useState(urlPaymentId);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function submitReturn(targetEmail: string, detectionMethod: string) {
    const clean = targetEmail.trim().toLowerCase();
    if (!clean) return;
    setSubmitting(true);
    setIsError(false);
    setStatusMsg('Recording your payment return...');
    try {
      localStorage.setItem('dbert_checkout_email', clean);
      const res = await fetch('/api/payment-return', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: clean,
          paymentId: refInput.trim() || null,
          paymentPageId: urlPaymentPageId || null,
          detectionMethod,
          track,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsError(false);
        setStatusMsg(`${data.message} (Ref: ${data.recordedRef})`);
      } else {
        setIsError(true);
        setStatusMsg(data.error || 'Could not record payment return.');
      }
    } catch {
      setIsError(true);
      setStatusMsg('Network error. Please retry.');
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('dbert_checkout_email') || '' : '';
    const resolved = urlEmail || saved;
    if (!resolved) return;
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      setEmail(resolved);
      void submitReturn(resolved, urlEmail ? 'query_email' : 'local_session');
    });
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={s.wrap}>
      <div className={s.card}>
        <div className={s.head}>
          <h1 className={s.title}>DBERT Payment Return</h1>
          <span className={s.pill}>
            {track === '499' ? '₹499 LMS Deposit' : '₹1,999 Fellowship'}
          </span>
        </div>
        <p className={s.lead}>
          We are recording your payment return so our admissions team can verify it against bank or gateway records. Access activates after human verification.
        </p>

        {statusMsg && (
          <div className={`${s.status} ${isError ? s.statusErr : ''}`} role="status">
            {statusMsg}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submitReturn(email, 'manual_return');
          }}
          className={s.form}
        >
          <div>
            <label htmlFor="pr-email" className={s.label}>Registered Email</label>
            <input
              id="pr-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={s.input}
            />
          </div>
          <div>
            <label htmlFor="pr-ref" className={s.label}>
              Payment ID (<code className={s.mono}>pay_...</code>) or 12-digit UTR
            </label>
            <input
              id="pr-ref"
              type="text"
              value={refInput}
              onChange={(e) => setRefInput(e.target.value)}
              placeholder="e.g. pay_Pxyz1234567890 or 607750266163"
              className={`${s.input} ${s.mono}`}
            />
          </div>
          <button type="submit" disabled={submitting} className={s.submit}>
            {submitting ? 'Recording...' : 'Confirm & Queue for Verification'}
          </button>
        </form>

        <div className={s.footer}>
          <Link href="/enroll/1999" className={s.link}>
            &larr; Back to Enrollment
          </Link>
          <a href="https://lms.dbert.in/portal/offer" className={s.link}>
            Open ₹499 LMS Offer Portal &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PaymentReturnPage() {
  return (
    <Suspense fallback={<div className={s.wrap}>Loading payment return...</div>}>
      <PaymentReturnInner />
    </Suspense>
  );
}
