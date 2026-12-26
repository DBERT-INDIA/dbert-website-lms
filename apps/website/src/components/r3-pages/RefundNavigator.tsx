'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import s from './r3Pages.module.css';

const SCENARIOS = [
  {
    id: 'deposit-cash',
    label: '₹499 Deposit Cash Refund',
    rule: 'Eligible for 100% cash refund (₹499) back to your verified UPI ID / bank account within 7–10 business days of audit clearance (max 30 days) after completing 2 months, 10 hrs/week, assigned LMS tasks, and exit formalities without policy violations.',
    actionLabel: 'Email support@dbert.in with Completion ID',
    href: 'mailto:support@dbert.in',
  },
  {
    id: 'deposit-credit',
    label: '₹499 -> ₹1,999 Fellowship Credit',
    rule: 'Your verified ₹499 caution deposit is credited in full once toward the ₹1,999 Applied Fellowship, leaving only the remaining balance payable on /enroll/1999. Once credited toward ₹1,999, you cannot also claim a separate ₹499 cash refund.',
    actionLabel: 'Continue on /enroll/1999',
    href: '/enroll/1999',
  },
  {
    id: 'fellowship-window',
    label: '₹1,999 / ₹4,999 / ₹7,999 Window',
    rule: 'Paid training tracks include up to a 7-day initial refund window before live sprint access, private repository permissions, or senior mentor allocation begin. Once unlocked or after 7 days, the committed seat fee is non-refundable.',
    actionLabel: 'Raise a Grievance / Appeal',
    href: '/grievance',
  },
  {
    id: 'external-free',
    label: 'Free External Jobs (₹0)',
    rule: 'Applying to external employer internships and job openings via lms.dbert.in/internships costs ₹0. No training fee or deposit is required to apply to external companies.',
    actionLabel: 'Browse Free Internships',
    href: 'https://lms.dbert.in/internships',
  },
];

export default function RefundNavigator() {
  const [selected, setSelected] = useState(SCENARIOS[0].id);
  const current = SCENARIOS.find((x) => x.id === selected) || SCENARIOS[0];

  return (
    <section className={s.panel} aria-labelledby="refund-nav-title">
      <div className={s.panelHead}>
        <span className={s.eyebrow}>Interactive Policy Navigator</span>
        <span className={s.badge}>Check your exact scenario</span>
      </div>

      <h2 id="refund-nav-title" className={s.title}>
        Which refund rule applies to you?
      </h2>

      <div className={s.tabRow} role="group" aria-label="Select refund scenario">
        {SCENARIOS.map((sc) => (
          <button
            key={sc.id}
            type="button"
            className={s.tabBtn}
            aria-pressed={selected === sc.id}
            onClick={() => setSelected(sc.id)}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className={`${s.outcomeBox} ${s.outcomeOk}`} aria-live="polite">
        <strong style={{ display: 'block', marginBottom: '6px', color: 'var(--r3p-text)' }}>{current.label}</strong>
        <p style={{ margin: '0 0 12px 0' }}>{current.rule}</p>
        {current.href.startsWith('mailto:') || current.href.startsWith('http') ? (
          <a href={current.href} className="btn btn-primary btn-sm">
            {current.actionLabel}
          </a>
        ) : (
          <Link href={current.href} className="btn btn-primary btn-sm">
            {current.actionLabel} &rarr;
          </Link>
        )}
      </div>
    </section>
  );
}
