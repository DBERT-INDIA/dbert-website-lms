'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import s from './r3Pages.module.css';

interface DemoState {
  label: string;
  payload: string;
  note: string;
  ok?: boolean;
}

interface ProductDemoSpec {
  briefId: string;
  title: string;
  lead: string;
  states: DemoState[];
}

const PRODUCT_DEMOS: Record<string, ProductDemoSpec> = {
  'dbert-chat': {
    briefId: 'P017',
    title: 'Ask a question about an internal policy',
    lead: 'Select a canned enterprise query to see how DBERT Chat retrieves grounded internal clauses inside your VPC without external training leaks.',
    states: [
      {
        label: 'Refund approval threshold',
        payload: 'Query: "Who approves refunds above ₹10,000?"\nSource: [policy_ledger_v4.pdf · Page 3, §2.1]\nAnswer: Finance Lead + Operations co-sign required; logged to admin_audit_log.',
        note: 'Exact source paragraph highlighted inside VPC; external LLM providers never see the internal PDF.',
        ok: true,
      },
      {
        label: 'External vendor PII check',
        payload: 'Query: "Export raw candidate phone numbers to external Slack?"\nPolicy Gate: BLOCKED (PII Redaction Rule #4)',
        note: 'Role-based egress policy blocks raw PII dumps automatically while answering aggregate counts.',
      },
    ],
  },
  'certificate-verification-api': {
    briefId: 'P016',
    title: 'Check a certificate from your application',
    lead: 'Switch between synthetic valid, unknown, and revoked API responses before integrating our REST webhook.',
    states: [
      {
        label: '200 · Valid Credential',
        payload: 'GET /api/verify?certid=CERT-DBERT-2026-FSD-117\n{\n  "verified": true,\n  "status": "verified",\n  "holderName": "Aman Garg",\n  "score": 88,\n  "prs": 12\n}',
        note: 'Verified status confirms SHA-256 registry match, rubric score, and live GitHub PR proof.',
        ok: true,
      },
      {
        label: '404 · Unknown ID',
        payload: 'GET /api/verify?certid=CERT-FAKE-9999\n{\n  "verified": false,\n  "error": "Certificate ID not found in registry"\n}',
        note: 'Deterministic fail-closed response prevents forged or mistyped certificate numbers from passing.',
      },
      {
        label: '200 · Provisional / Revoked',
        payload: 'GET /api/verify?certid=CERT-PROV-EXAMPLE\n{\n  "verified": false,\n  "status": "provisional",\n  "message": "Final rubric verification pending"\n}',
        note: 'Distinguishes provisional cohort participants from fully audited Tab 1 engineers.',
      },
    ],
  },
  'hiring-automation-suite': {
    briefId: 'P019',
    title: 'How a hiring team reviews applications',
    lead: 'Toggle between the applicant submission view and the structured engineering reviewer scorecard using synthetic data.',
    states: [
      {
        label: 'Candidate View',
        payload: 'Applicant: Priya N. (Synthetic)\nSubmitted: GitHub PR link + 3-min pitch + city availability\nStatus: Received -> Under Review',
        note: 'Zero binary bloat stored; candidates see transparent stage updates without black-box rejections.',
      },
      {
        label: 'Reviewer Scorecard View',
        payload: 'PR Complexity: 86/100 | Test Coverage: Pass | Red Flags: None\nRecommendation: Shortlist for 15-min technical mock call',
        note: 'Structured rubric highlights verifiable repository evidence ahead of keyword stuffing.',
        ok: true,
      },
    ],
  },
  'intern-management-system': {
    briefId: 'P020',
    title: 'Follow a project from assignment to feedback',
    lead: 'Switch between an intern sprint view and a senior mentor audit view on a sample task.',
    states: [
      {
        label: 'Intern Sprint View',
        payload: 'Sprint 03 Task #42: Add idempotent CSV retry guard\nHours Logged: 14.5h this week | PR #16: Changes Requested',
        note: 'Intern sees exact line-level mentor feedback, attendance pacing, and Gate 1–4 progress.',
      },
      {
        label: 'Mentor Audit View',
        payload: 'Checks: Lint PASS | Tests PASS | Seek(0) missing on upload stream\nAction: Request revision -> Re-audit on next push',
        note: 'Enforces 100-point rubric gates and audit logs before releasing completion credentials.',
        ok: true,
      },
    ],
  },
};

export default function ProductInteractiveDemo({ slug }: { slug: string }) {
  const spec = PRODUCT_DEMOS[slug];
  const [idx, setIdx] = useState(0);
  if (!spec) return null;
  const current = spec.states[idx] || spec.states[0];

  return (
    <section className={s.panel} aria-labelledby={`prod-demo-${slug}`}>
      <div className={s.panelHead}>
        <span className={s.eyebrow}>{spec.briefId} · Interactive Product Demonstration</span>
        <span className={s.badge}>Synthetic demo data</span>
      </div>

      <h2 id={`prod-demo-${slug}`} className={s.title}>
        {spec.title}
      </h2>
      <p className={s.lead}>{spec.lead}</p>

      <div className={s.tabRow} role="group" aria-label="Select product view">
        {spec.states.map((st, i) => (
          <button
            key={st.label}
            type="button"
            className={s.tabBtn}
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
          >
            {st.label}
          </button>
        ))}
      </div>

      <div className={s.split}>
        <pre className={s.codeBox}>
          <code>{current.payload}</code>
        </pre>
        <div className={`${s.outcomeBox} ${current.ok ? s.outcomeOk : ''}`} aria-live="polite">
          <strong style={{ display: 'block', marginBottom: '6px', color: '#f0f7eb' }}>{current.label}</strong>
          <p style={{ margin: '0 0 12px 0' }}>{current.note}</p>
          <Link href="/ai-solutions/consultation" className="btn btn-primary btn-sm">
            Discuss VPC Deployment &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
