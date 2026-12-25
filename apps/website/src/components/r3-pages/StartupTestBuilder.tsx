'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import s from './r3Pages.module.css';

export default function StartupTestBuilder() {
  const [who, setWho] = useState('College attendance coordinator');
  const [today, setToday] = useState('Cross-checks 3 CSV attendance sheets manually every Friday');
  const [test, setTest] = useState('Flag mismatched student rows in one report so the coordinator approves edits');
  const [need, setNeed] = useState('Parser script, mismatch diff view, and audit log');
  const [copied, setCopied] = useState('');

  const summary = [
    `First user: ${who.trim() || '—'}`,
    `Today: ${today.trim() || '—'}`,
    `Smallest useful test: ${test.trim() || '—'}`,
    `Engineering needed: ${need.trim() || '—'}`,
  ].join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied('Draft copied to clipboard. Leave passwords and private customer data out.');
    } catch {
      setCopied('Copy the formatted summary above before opening your application.');
    }
  };

  return (
    <section className={s.panel} aria-labelledby="startup-test-title">
      <div className={s.panelHead}>
        <span className={s.eyebrow}>P071 · Founder Worksheet</span>
        <span className={s.badge}>Local-only · Optional</span>
      </div>

      <h2 id="startup-test-title" className={s.title}>
        What is the smallest version worth building?
      </h2>
      <p className={s.lead}>
        Before preparing a pitch deck, describe one person with the problem, what they do today, and the smallest
        change you could test together. Leave passwords, private customer files, and confidential data out.
      </p>

      <div className={s.split}>
        <div>
          <div className={s.fieldGrid}>
            <label className={s.fieldLabel}>
              <span>1. Who has the problem?</span>
              <input
                className={s.input}
                value={who}
                maxLength={140}
                onChange={(e) => {
                  setWho(e.target.value);
                  setCopied('');
                }}
              />
            </label>
            <label className={s.fieldLabel}>
              <span>2. What have you seen them do today?</span>
              <input
                className={s.input}
                value={today}
                maxLength={180}
                onChange={(e) => {
                  setToday(e.target.value);
                  setCopied('');
                }}
              />
            </label>
            <label className={s.fieldLabel}>
              <span>3. What is the smallest useful test?</span>
              <input
                className={s.input}
                value={test}
                maxLength={180}
                onChange={(e) => {
                  setTest(e.target.value);
                  setCopied('');
                }}
              />
            </label>
            <label className={s.fieldLabel}>
              <span>4. Which part needs engineering support?</span>
              <input
                className={s.input}
                value={need}
                maxLength={180}
                onChange={(e) => {
                  setNeed(e.target.value);
                  setCopied('');
                }}
              />
            </label>
          </div>

          <div className={s.tabRow}>
            <button type="button" className="btn btn-primary" onClick={handleCopy}>
              Review &amp; copy brief
            </button>
            <Link href="/startups/services/equity" className="btn btn-outline">
              See the equity questions &rarr;
            </Link>
            <Link href="/startups/register" className="btn btn-outline">
              Start an application &rarr;
            </Link>
          </div>
          {copied && (
            <p className={s.disclosure} role="status">
              {copied}
            </p>
          )}
        </div>

        <div className={s.blueprintSheet}>
          <div className={s.eyebrow} style={{ marginBottom: '10px' }}>
            Example Scope · What each side brings
          </div>
          <svg viewBox="0 0 420 120" className={s.svgDraw} style={{ width: '100%', marginBottom: '14px' }} aria-label="Attendance record reconciliation blueprint">
            <rect x="14" y="20" width="100" height="76" rx="6" fill="none" stroke="#526265" strokeWidth="1.5" />
            <text x="26" y="46" fill="#c3cdca" fontSize="11" fontFamily="monospace">Sheet A/B/C</text>
            <text x="26" y="68" fill="#9fb3af" fontSize="10" fontFamily="monospace">3 CSV exports</text>
            <path d="M116 58 H162" stroke="#ff694b" strokeWidth="2" />
            <rect x="164" y="20" width="110" height="76" rx="6" fill="rgba(255,105,75,0.08)" stroke="#ff694b" strokeWidth="1.8" />
            <text x="176" y="46" fill="#f0f7eb" fontSize="11" fontFamily="monospace">Flag Diffs</text>
            <text x="176" y="68" fill="#ff8a6c" fontSize="10" fontFamily="monospace">DBERT MVP</text>
            <path d="M276 58 H312" stroke="#4cc38a" strokeWidth="2" />
            <rect x="314" y="20" width="92" height="76" rx="6" fill="rgba(76,195,138,0.08)" stroke="#4cc38a" strokeWidth="1.5" />
            <text x="324" y="46" fill="#f0f7eb" fontSize="11" fontFamily="monospace">Human</text>
            <text x="324" y="68" fill="#4cc38a" fontSize="10" fontFamily="monospace">Decides</text>
          </svg>
          <pre className={s.codeBox}>{summary}</pre>
          <p className={s.disclosure}>
            You bring user access, test validation, and a decision maker. Ownership, expenses, ongoing support, and exit
            terms are put in writing before sprint 0. Local drafts are not saved after closing unless submitted via{' '}
            <Link href="/startups/register" style={{ color: '#ff8a6c', textDecoration: 'underline' }}>
              /startups/register
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
