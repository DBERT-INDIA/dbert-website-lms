'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import s from './r3Pages.module.css';

export default function OjtCalculatorWidget() {
  const [targetHours, setTargetHours] = useState<80 | 120>(120);
  const [weeks, setWeeks] = useState<6 | 8>(8);

  const weeklyHours = Math.ceil(targetHours / weeks);
  const dailyHours = (weeklyHours / 5).toFixed(1);

  return (
    <section className={s.panel} aria-labelledby="ojt-calc-title">
      <div className={s.panelHead}>
        <span className={s.eyebrow}>P059 · On-the-Job Training (OJT) Planner</span>
        <span className={s.badge}>Workload Illustration</span>
      </div>

      <h2 id="ojt-calc-title" className={s.title}>
        Will this project meet your college’s OJT rules?
      </h2>
      <p className={s.lead}>
        College On-the-Job Training (OJT) credits depend on your academic department’s hour rules, supervisor sign-off,
        and submission deadlines. Calculate your weekly sprint pace below before applying.
      </p>

      <div className={s.split}>
        <div>
          <div className={s.tabRow} role="group" aria-label="Target OJT hours">
            <button
              type="button"
              className={s.tabBtn}
              aria-pressed={targetHours === 120}
              onClick={() => setTargetHours(120)}
            >
              120-Hour University OJT
            </button>
            <button
              type="button"
              className={s.tabBtn}
              aria-pressed={targetHours === 80}
              onClick={() => setTargetHours(80)}
            >
              80-Hour Standard Benchmark
            </button>
          </div>

          <div className={s.tabRow} role="group" aria-label="Cohort duration">
            <button
              type="button"
              className={s.tabBtn}
              aria-pressed={weeks === 8}
              onClick={() => setWeeks(8)}
            >
              8 Weeks (Standard 2 Months)
            </button>
            <button
              type="button"
              className={s.tabBtn}
              aria-pressed={weeks === 6}
              onClick={() => setWeeks(6)}
            >
              6 Weeks (Accelerated)
            </button>
          </div>

          <div className={s.statRow} style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div className={s.statBox}>
              <span className={s.statNum}>{weeklyHours} hrs/wk</span>
              <span className={s.statLbl}>Weekly Sprint Commitment</span>
            </div>
            <div className={s.statBox}>
              <span className={s.statNum}>{dailyHours} hrs/day</span>
              <span className={s.statLbl}>5-Day Pace</span>
            </div>
            <div className={s.statBox}>
              <span className={s.statNum}>{targetHours} hrs</span>
              <span className={s.statLbl}>Total Logged Effort</span>
            </div>
          </div>
        </div>

        <div className={s.outcomeBox}>
          <strong style={{ display: 'block', marginBottom: '8px', color: '#f0f7eb' }}>
            HOD / TPO Confirmation Checklist (Print-Ready)
          </strong>
          <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#c3cdca', lineHeight: 1.7 }}>
            <li>Confirm required total hours ({targetHours} hrs) and format with your college department.</li>
            <li>Request official joining confirmation email to your HOD via <code>support@dbert.in</code>.</li>
            <li>Complete 2 LMS modules, 1 merged production Pull Request, and &lt;3% Turnitin report.</li>
            <li>Verify final 3-document QR credential packet at <code>dbert.in/verify</code>.</li>
          </ul>
          <div style={{ marginTop: '14px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/enroll/1999" className="btn btn-primary btn-sm">
              Enroll in ₹1,999 Fellowship &rarr;
            </Link>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>
              Print Checklist
            </button>
          </div>
        </div>
      </div>

      <p className={s.disclosure}>
        This arithmetic illustrates weekly workload and does not guarantee academic credit approval by your university.
        Confirm eligibility, supervision, and deadlines with your department before enrolling.
      </p>
    </section>
  );
}
