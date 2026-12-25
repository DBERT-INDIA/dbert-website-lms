'use client';

import React, { useState } from 'react';
import s from './r3Pages.module.css';

interface SimOption {
  label: string;
  code: string;
  result: string;
  ok?: boolean;
}

interface DomainLabSpec {
  briefId: string;
  question: string;
  lead: string;
  options: SimOption[];
}

const DOMAIN_LABS: Record<string, DomainLabSpec> = {
  'ai-agent-development': {
    briefId: 'P042',
    question: 'When should an AI agent ask for help?',
    lead: 'Branch through a synthetic tool request and see when deterministic human-in-the-loop approval prevents unsafe writes.',
    options: [
      {
        label: 'Read invoice PDF',
        code: '{"tool": "read_doc", "risk": "read_only"}',
        result: 'Allowed automatically. Read-only retrieval logs provenance without blocking the pipeline.',
        ok: true,
      },
      {
        label: 'Issue ₹50,000 refund',
        code: '{"tool": "refund_tx", "amount": 50000, "risk": "irreversible"}',
        result: 'Paused for human approval. Financial mutations require explicit operator confirmation and idempotency key.',
      },
      {
        label: 'Retry timed-out webhook',
        code: '{"tool": "webhook_retry", "attempt": 2, "idempotent": true}',
        result: 'Allowed with exponential backoff. Same idempotency key guarantees zero duplicate side effects.',
        ok: true,
      },
    ],
  },
  cybersecurity: {
    briefId: 'P043',
    question: 'Can you tell which alert needs attention?',
    lead: 'Sort synthetic SOC log alerts by exploitability rather than alert volume alone.',
    options: [
      {
        label: '404 scan on /wp-login.php',
        code: 'GET /wp-login.php -> 404 (Static Next.js app)',
        result: 'Low priority noise. Target stack does not run WordPress; block IP at edge rate limiter only.',
      },
      {
        label: '5x JWT signature errors on /api/admin',
        code: 'POST /api/admin/recruitment -> 401 InvalidSignature (same ASN)',
        result: 'High priority triage! Inspect token source, verify JWT_SECRET rotation, and rate-limit /api/admin.',
        ok: true,
      },
      {
        label: 'Bot crawl on /sitemap.xml',
        code: 'GET /sitemap.xml -> 200 Googlebot',
        result: 'Expected public traffic. Keep public indexing unobstructed.',
      },
    ],
  },
  'data-analytics': {
    briefId: 'P044',
    question: 'Why do two sales reports disagree?',
    lead: 'Toggle between raw line-item sums and deduplicated order totals to spot a classic SQL join bug.',
    options: [
      {
        label: 'SUM(orders.total) after JOIN items',
        code: 'SELECT SUM(o.total) FROM orders o JOIN order_items i ON i.order_id = o.id;\n-- Result: ₹18,000 (3x overcounted!)',
        result: 'Bug detected: joining 3 line items multiplied the ₹6,000 order header 3 times.',
      },
      {
        label: 'SUM(DISTINCT or CTE aggregate)',
        code: 'WITH item_sum AS (SELECT order_id, SUM(qty*price) amt FROM order_items GROUP BY 1)\nSELECT SUM(amt) FROM item_sum; -- Result: ₹6,000',
        result: 'Accurate ledger reconciliation: pre-aggregating line items before joining prevents fan-out inflation.',
        ok: true,
      },
    ],
  },
  'devops-cloud': {
    briefId: 'P045',
    question: 'What would you check after a release?',
    lead: 'Advance a simulated Next.js + PostgreSQL deployment step-by-step before routing live traffic.',
    options: [
      {
        label: '1. Health & /ready check',
        code: 'curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:3001/api/public/transparency -> 200',
        result: 'Process is up and database connectivity passed before swapping Nginx upstream.',
        ok: true,
      },
      {
        label: '2. Static asset & symlink check',
        code: 'ls -l .next/standalone/data && curl -I http://127.0.0.1:3001/favicon.svg -> 200',
        result: 'Standalone public/ and data/ symlinks verified so zero 404 assets occur post-restart.',
        ok: true,
      },
      {
        label: '3. Rollback trigger rehearsal',
        code: 'sudo systemctl restart dbert-website.service || git checkout prev-build',
        result: 'Always verify previous build artifact exists before cutting over.',
      },
    ],
  },
  'digital-marketing': {
    briefId: 'P046',
    question: 'Which campaign brought a useful enquiry?',
    lead: 'Switch between raw click volume and verified enrolled leads to evaluate true CAC.',
    options: [
      {
        label: 'Campaign A: Broad Clicks',
        code: 'Clicks: 4,200 | Bounce: 86% | Qualified Leads: 3 | Cost/Lead: ₹2,800',
        result: 'High click vanity, poor intent alignment. Broad keywords attracted non-technical traffic.',
      },
      {
        label: 'Campaign B: Syllabus Intent',
        code: 'Clicks: 410 | Bounce: 32% | Qualified Leads: 19 | Cost/Lead: ₹440',
        result: 'Strong funnel fit: explicit prerequisite and pricing copy pre-qualified serious applicants.',
        ok: true,
      },
    ],
  },
  'full-stack-development': {
    briefId: 'P047',
    question: 'What should happen after a double click?',
    lead: 'Trace UI button lock, API idempotency key, and PostgreSQL unique constraint on checkout submit.',
    options: [
      {
        label: '1. UI Submit Button',
        code: 'if (isSubmitting) return; setIsSubmitting(true);',
        result: 'First guard disables repeat clicks in the browser immediately.',
      },
      {
        label: '2. API Route Validation',
        code: 'const existing = await db.enrollment.findUnique({ where: { utr } });',
        result: 'Second guard catches duplicate network retries even if the user refreshes or uses two tabs.',
        ok: true,
      },
      {
        label: '3. PostgreSQL Partial Unique Index',
        code: 'CREATE UNIQUE INDEX uq_utr ON balance_enrollments (utr) WHERE utr IS NOT NULL;',
        result: 'Database guarantee: race conditions cannot create duplicate financial ledger rows.',
        ok: true,
      },
    ],
  },
  'generative-ai': {
    briefId: 'P048',
    question: 'Can you find the source of an AI answer?',
    lead: 'Compare an ungrounded hallucinated summary against a citation-backed RAG response.',
    options: [
      {
        label: 'Ungrounded answer',
        code: '"DBERT offers a guaranteed ₹25,000/mo stipend for all free students."',
        result: 'Rejected! Contradicts MASTER.md policy: no source chunk supports this claim.',
      },
      {
        label: 'Grounded citation answer',
        code: '"Applied Fellowship is ₹1,999 for 8 weeks [Source: pricing.config.ts#L18]; external jobs are free [Source: /internships]."',
        result: 'Verified RAG output: every fee and route claim links directly to an audited file.',
        ok: true,
      },
    ],
  },
  'machine-learning': {
    briefId: 'P049',
    question: 'What did the model get wrong?',
    lead: 'Adjust the classification threshold to inspect false positives vs false negatives on synthetic fraud alerts.',
    options: [
      {
        label: 'Threshold = 0.30 (Sensitive)',
        code: 'True Positives: 47/50 | False Positives: 19 | False Negatives: 3',
        result: 'Catches almost all fraud, but floods reviewers with 19 false alarms per batch.',
      },
      {
        label: 'Threshold = 0.65 (Balanced)',
        code: 'True Positives: 43/50 | False Positives: 4 | False Negatives: 7',
        result: 'Cuts reviewer noise by 79% while routing borderline 0.45–0.65 cases to human audit.',
        ok: true,
      },
    ],
  },
  'mobile-app-development': {
    briefId: 'P050',
    question: 'What happens when a phone loses signal?',
    lead: 'Switch a field-worker form between Online, Offline Queued, and Reconnected Synced states.',
    options: [
      {
        label: 'Offline (No signal)',
        code: 'status: "QUEUED_LOCALLY" | outbox_count: 1 | data_lost: false',
        result: 'Draft persisted in local SQLite/storage with clear badge — never silently discarded.',
      },
      {
        label: 'Signal Restored -> Synced',
        code: 'POST /api/sync (idempotency_key: uuid) -> 200 OK | outbox_count: 0',
        result: 'Background worker flushes queued record once with deterministic retry.',
        ok: true,
      },
    ],
  },
  'python-automation': {
    briefId: 'P051',
    question: 'Can your Python script run twice safely?',
    lead: 'Replay a failed CSV ingestion script with and without an idempotent upsert check.',
    options: [
      {
        label: 'Naive INSERT loop',
        code: 'Run 1: 50 rows -> crash at 51.\nRun 2: 50 DUPLICATE rows inserted!',
        result: 'Unsafe! Retrying after a partial network failure corrupts downstream CRM counts.',
      },
      {
        label: 'Idempotent UPSERT check',
        code: 'ON CONFLICT (email, domain) DO NOTHING;\nRun 2: 0 duplicates, resumes cleanly at row 51.',
        result: 'Production-safe automation: safe to re-run via cron or manual retry without side effects.',
        ok: true,
      },
    ],
  },
  'ui-ux-design': {
    briefId: 'P052',
    question: 'Where would you look for the refund terms?',
    lead: 'Test information architecture clarity before a user clicks Pay.',
    options: [
      {
        label: 'Buried in tiny footer link',
        code: '10px grey text below 5 columns -> 68% missed before checkout',
        result: 'Causes support disputes and refunds because buyers did not see sprint-unlock rules.',
      },
      {
        label: 'Adjacent to checkout CTA',
        code: 'Plain-English summary + /refund link directly above "Confirm Seat"',
        result: 'Accessible first-click clarity: builds trust and cuts pre-payment confusion.',
        ok: true,
      },
    ],
  },
};

export default function DomainSimulatorWidget({ slug }: { slug: string }) {
  const lab = DOMAIN_LABS[slug] || DOMAIN_LABS['ai-agent-development'];
  const [selected, setSelected] = useState(0);
  const current = lab.options[selected] || lab.options[0];

  return (
    <section className={s.panel} aria-labelledby={`sim-title-${slug}`}>
      <div className={s.panelHead}>
        <span className={s.eyebrow}>{lab.briefId} · Interactive Track Exercise</span>
        <span className={s.badge}>Synthetic scenario · Try it</span>
      </div>

      <h3 id={`sim-title-${slug}`} className={s.title}>
        {lab.question}
      </h3>
      <p className={s.lead}>{lab.lead}</p>

      <div className={s.tabRow} role="group" aria-label="Choose simulation state">
        {lab.options.map((opt, idx) => (
          <button
            key={opt.label}
            type="button"
            className={s.tabBtn}
            aria-pressed={selected === idx}
            onClick={() => setSelected(idx)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className={s.split}>
        <pre className={s.codeBox}>
          <code>{current.code}</code>
        </pre>
        <div className={`${s.outcomeBox} ${current.ok ? s.outcomeOk : ''}`} aria-live="polite">
          <strong style={{ display: 'block', marginBottom: '6px', color: '#f0f7eb' }}>{current.label}</strong>
          <p style={{ margin: 0 }}>{current.result}</p>
        </div>
      </div>
    </section>
  );
}
