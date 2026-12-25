'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import s from './r3Pages.module.css';

const STEPS = [
  {
    id: 'attempt',
    label: '1. First attempt',
    code: `def check_pdf(file):\n    head = file.read(4)\n    return head == b"%PDF"`,
    note: 'The file type check passes because the first four bytes match %PDF. Next, the upload handler calls save(file).',
  },
  {
    id: 'question',
    label: '2. Mentor review question',
    code: `# Where is the file cursor after check_pdf(file)?\n# Cursor is at byte 4 — not byte 0!\nsaved = file.read()  # Missing "%PDF" header!`,
    note: 'Illustrative review question: If the file type is valid but the reader is already past byte 4, will your test catch the truncated file?',
  },
  {
    id: 'revision',
    label: '3. Revised PR + test',
    code: `def check_pdf(file):\n    head = file.read(4)\n    file.seek(0)\n    return head == b"%PDF"\n\nassert check_pdf(sample) and sample.tell() == 0`,
    note: 'Revision resets the stream cursor to byte 0 and adds an explicit regression test so future edits cannot silently corrupt uploads.',
  },
];

export default function FellowshipReviewWalkthrough() {
  const [active, setActive] = useState(0);
  const current = STEPS[active];

  return (
    <section className={s.panel} aria-labelledby="fellowship-pr-walkthrough-title">
      <div className={s.panelHead}>
        <span className={s.eyebrow}>P053 · Inside a Fellowship PR Review</span>
        <span className={s.badge}>Adapted from Internshipportal PR #16</span>
      </div>

      <h2 id="fellowship-pr-walkthrough-title" className={s.title}>
        What would you do with this task?
      </h2>
      <p className={s.lead}>
        Eight weeks of mentored project work means bringing code you can explain, responding to senior review questions,
        and backing your fix with a test.
      </p>

      <div className={s.tabRow} role="group" aria-label="Fellowship review stages">
        {STEPS.map((step, idx) => (
          <button
            key={step.id}
            type="button"
            className={s.tabBtn}
            aria-pressed={active === idx}
            onClick={() => setActive(idx)}
          >
            {step.label}
          </button>
        ))}
      </div>

      <div className={s.split}>
        <pre className={s.codeBox}>
          <code>{current.code}</code>
        </pre>

        <div className={`${s.outcomeBox} ${active === 2 ? s.outcomeOk : ''}`}>
          <strong style={{ display: 'block', marginBottom: '8px', color: '#f0f7eb' }}>{current.label}</strong>
          <p style={{ margin: 0 }}>{current.note}</p>
          <div style={{ marginTop: '14px', display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '13px' }}>
            <a
              href="https://github.com/DBERT-INDIA/Internshipportal/pull/16"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#ff8a6c', textDecoration: 'underline' }}
            >
              Read merged PR #16 on GitHub ↗
            </a>
            <Link href="/ojt" style={{ color: '#4cc38a', textDecoration: 'underline' }}>
              Check 120h College OJT Guide &rarr;
            </Link>
          </div>
        </div>
      </div>

      <p className={s.disclosure}>
        Illustrative engineering example (not a mentor transcript). This is paid training (₹1,999 · 8 weeks · remote)
        with dedicated placement support; a job or stipend is not guaranteed. Program fees are non-refundable once sprint
        access, repository permissions, or mentor allocation begin.{' '}
        <Link href="/refund" style={{ color: '#ff8a6c', textDecoration: 'underline' }}>
          Read refund policy
        </Link>
        .
      </p>
    </section>
  );
}
