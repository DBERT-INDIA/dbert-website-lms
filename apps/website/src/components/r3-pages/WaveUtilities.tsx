'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import s from './r3Pages.module.css';

/* ─────────────────────────────────────────────────────────────
 * 1. P082 — /startups/services/equity/term-sheets
 * ───────────────────────────────────────────────────────────── */
const EQUITY_TIERS = [
  {
    id: 'advisory',
    label: 'Tier 1 · 2%–3% FAST Advisory',
    equity: '2% – 3%',
    vesting: '24 Months (6-Month Cliff)',
    cashFee: '₹0 Cash Retainer',
    sprintCadence: 'Weekly PR & Architecture Audits',
    deliverables: [
      'Weekly architecture & vector DB schema PR reviews',
      'Direct access to pre-vetted DBERT engineer pool',
      'Udyam/MSME corporate technical diligence pack',
    ],
  },
  {
    id: 'codev',
    label: 'Tier 2 · 4%–5% MVP Sprint Co-Dev',
    equity: '4% – 5%',
    vesting: 'Milestone-Gated Tranches (90 Days)',
    cashFee: '₹0 Agency Fee (Cloud billed at cost)',
    sprintCadence: '4–8 Week Production Build Sprints',
    deliverables: [
      'Full-stack Next.js + FastAPI / RAG production MVP',
      'Containerized MLOps deployment & CI/CD pipeline',
      'IP transferred clean at every verified Git milestone',
    ],
  },
  {
    id: 'venture',
    label: 'Tier 3 · 6%–8% Venture Partner',
    equity: '6% – 8%',
    vesting: 'Milestone + 3-Month Post-Launch SLA',
    cashFee: '₹0 Cash · Co-Builder Equity',
    sprintCadence: 'Embedded Applied AI Engineering Squad',
    deliverables: [
      'Dedicated Applied AI Fellowship squad & senior tech lead',
      'Custom open-weights LoRA fine-tuning on domain data',
      'Seed angel warm intros & live investor demo room',
    ],
  },
] as const;

export function TermSheetClauseExplorer() {
  const [selected, setSelected] = useState<(typeof EQUITY_TIERS)[number]['id']>('codev');
  const tier = EQUITY_TIERS.find((t) => t.id === selected) ?? EQUITY_TIERS[1];

  return (
    <section className={s.panel} aria-label="Interactive equity clause explorer">
      <div className={s.panelHeader}>
        <div>
          <div className={s.eyebrow}>INTERACTIVE FAST &amp; MILESTONE CLAUSE EXPLORER</div>
          <h2 className={s.panelTitle}>Compare Vesting &amp; IP Tranches Before Legal Review</h2>
        </div>
        <span className={s.badge}>MCA 2013 Aligned · ₹0 Hidden Cash</span>
      </div>

      <div className={s.filterBar}>
        {EQUITY_TIERS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`${s.chip} ${selected === t.id ? s.chipActive : ''}`}
            onClick={() => setSelected(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={s.split}>
        <div className={s.card}>
          <div className={s.statRow}>
            <div className={s.stat}>
              <div className={s.statNum}>{tier.equity}</div>
              <div className={s.statLbl}>Equity Grant Band</div>
            </div>
            <div className={s.stat}>
              <div className={s.statNum}>{tier.cashFee}</div>
              <div className={s.statLbl}>Upfront Cash Retainer</div>
            </div>
          </div>
          <p className={s.muted} style={{ marginTop: 14, fontSize: '0.86rem' }}>
            <strong>Vesting Rule:</strong> {tier.vesting}
          </p>
          <p className={s.muted} style={{ marginTop: 6, fontSize: '0.86rem' }}>
            <strong>Execution Cadence:</strong> {tier.sprintCadence}
          </p>
        </div>

        <div className={s.codeBox}>
          <div>{`// CLAUSE SNAPSHOT :: ${tier.id.toUpperCase()}`}</div>
          {tier.deliverables.map((d, idx) => (
            <div key={d} style={{ marginTop: 6 }}>
              <span className={s.badgeOk}>{`TRANCHE 0${idx + 1}`}</span> {d}
            </div>
          ))}
          <div style={{ marginTop: 12, color: '#9aaea8' }}>
            IP Clawback Protection: Unfulfilled milestones vest 0% equity; startup retains all committed repo code.
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * 2. P061 — /partnerships
 * ───────────────────────────────────────────────────────────── */
const CITY_TIERS = {
  tier1: { label: 'Tier-1 Metro Campus', syncHours: '120h NEP Credit', reviewerRatio: '1:15 Mentor Ratio' },
  tier2: { label: 'Tier-2 State Hub (223 Cities)', syncHours: '120h NEP + Lab Kit', reviewerRatio: '1:12 Mentor Ratio' },
  tier3: { label: 'Tier-3 Regional Institute', syncHours: '120h Hybrid Guided', reviewerRatio: '1:10 Mentor Ratio' },
} as const;

export function PartnershipCitySimulator() {
  const [cityTier, setCityTier] = useState<keyof typeof CITY_TIERS>('tier2');
  const [batchSize, setBatchSize] = useState<number>(60);
  const info = CITY_TIERS[cityTier];
  const squads = Math.max(2, Math.ceil(batchSize / 15));

  return (
    <section className={s.panel} style={{ marginBottom: 24 }} aria-label="223-city campus cohort planner">
      <div className={s.panelHeader}>
        <div>
          <div className={s.eyebrow}>223-CITY CAMPUS CAPACITY SIMULATOR</div>
          <h2 className={s.panelTitle}>Model Your Authorized Study Center Batch</h2>
        </div>
        <span className={s.badge}>Zero Custom Software Needed</span>
      </div>

      <div className={s.filterBar}>
        {(Object.keys(CITY_TIERS) as Array<keyof typeof CITY_TIERS>).map((k) => (
          <button
            key={k}
            type="button"
            className={`${s.chip} ${cityTier === k ? s.chipActive : ''}`}
            onClick={() => setCityTier(k)}
          >
            {CITY_TIERS[k].label}
          </button>
        ))}
        {[30, 60, 120].map((size) => (
          <button
            key={size}
            type="button"
            className={`${s.chip} ${batchSize === size ? s.chipActive : ''}`}
            onClick={() => setBatchSize(size)}
          >
            {size} Students
          </button>
        ))}
      </div>

      <div className={s.statRow}>
        <div className={s.stat}>
          <div className={s.statNum}>{batchSize}</div>
          <div className={s.statLbl}>Managed lms.dbert.in Seats</div>
        </div>
        <div className={s.stat}>
          <div className={s.statNum}>{squads} Squads</div>
          <div className={s.statLbl}>{info.reviewerRatio}</div>
        </div>
        <div className={s.stat}>
          <div className={s.statNum}>{info.syncHours}</div>
          <div className={s.statLbl}>Academic Alignment</div>
        </div>
        <div className={s.stat}>
          <div className={s.statNum}>SHA-256</div>
          <div className={s.statLbl}>dbert.in/verify Credentials</div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * 3. P004 — /about/contact
 * ───────────────────────────────────────────────────────────── */
const CONTACT_TOPICS = [
  {
    id: 'enrollment',
    label: 'Cohort & ₹1,999 Enrollment',
    route: '/enroll/1999',
    routeLabel: 'Open ₹1,999 Balance Portal →',
    channel: 'Admissions WhatsApp +91 81929 11360 · Mon–Sat 10 AM–7 PM IST',
    note: 'Keep your CERT ID or 12-digit UPI UTR ready for instant ledger reconciliation.',
  },
  {
    id: 'refund',
    label: 'Refund / UTR Grievance',
    route: '/grievance',
    routeLabel: 'File Tracked Grievance Ticket →',
    channel: 'support@dbert.in · 48h Acknowledgement / 7-Business-Day Resolution',
    note: '₹499 conditional caution deposit & 7-day refund claims include an immutable DBERT-GRV ticket.',
  },
  {
    id: 'verify',
    label: 'Certificate / HR Verification',
    route: '/verify',
    routeLabel: 'Verify Credential Serial →',
    channel: 'Public cryptographic check 24/7 on dbert.in/verify',
    note: 'Includes Turnitin rubric, GitHub PR audit history, and MSME registration UDYAM-UP-29-0109046.',
  },
  {
    id: 'startup',
    label: 'Startup Equity / Enterprise AI',
    route: '/startups',
    routeLabel: 'Inspect Equity Venture Track →',
    channel: 'contactus@dbert.in · 24h Technical Lead Response',
    note: 'Attach your problem statement or VPC security requirement for a zero-cash architectural review.',
  },
] as const;

export function ContactTopicRouter() {
  const [topicId, setTopicId] = useState<(typeof CONTACT_TOPICS)[number]['id']>('enrollment');
  const current = CONTACT_TOPICS.find((t) => t.id === topicId) ?? CONTACT_TOPICS[0];

  return (
    <section className={s.panel} style={{ marginBottom: 24 }} aria-label="Interactive support desk router">
      <div className={s.panelHeader}>
        <div>
          <div className={s.eyebrow}>FAST INTERACTIVE DESK ROUTER</div>
          <h2 className={s.panelTitle}>Route Your Query to the Fastest Desk</h2>
        </div>
        <span className={s.badge}>24h Written SLA</span>
      </div>

      <div className={s.filterBar}>
        {CONTACT_TOPICS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`${s.chip} ${topicId === t.id ? s.chipActive : ''}`}
            onClick={() => setTopicId(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={s.card}>
        <div className={s.cardTitle}>{current.channel}</div>
        <p className={s.muted} style={{ marginTop: 6, fontSize: '0.88rem' }}>{current.note}</p>
        <div className={s.rowActions} style={{ marginTop: 12 }}>
          <Link href={current.route} className="btn btn-primary btn-sm">
            {current.routeLabel}
          </Link>
          <a href="mailto:support@dbert.in" className="btn btn-outline btn-sm">
            Email support@dbert.in
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * 4. P036 — /labs
 * ───────────────────────────────────────────────────────────── */
const LABS_PROFILES = {
  cpu: { label: 'Edge CPU (4-bit GGUF)', tokSec: 34, latencyMs: 42, memGb: 3.8, evalPct: 91 },
  rtx4090: { label: 'Single RTX 4090 Cluster', tokSec: 118, latencyMs: 14, memGb: 18.2, evalPct: 97 },
  vpc: { label: 'Air-Gapped Enterprise VPC', tokSec: 164, latencyMs: 9, memGb: 32.0, evalPct: 99 },
} as const;

export function LabsBenchmarkExplorer() {
  const [profile, setProfile] = useState<keyof typeof LABS_PROFILES>('rtx4090');
  const p = LABS_PROFILES[profile];

  return (
    <section className={s.panel} style={{ marginBottom: 24 }} aria-label="Interactive R&D quantization benchmark">
      <div className={s.panelHeader}>
        <div>
          <div className={s.eyebrow}>DBERT LABS · INFERENCE BENCHMARK SIMULATOR</div>
          <h2 className={s.panelTitle}>Inspect Quantized Model Latency Across Hardware Tiers</h2>
        </div>
        <span className={s.badge}>Illustrative Simulation · Zero External API Calls</span>
      </div>

      <div className={s.filterBar}>
        {(Object.keys(LABS_PROFILES) as Array<keyof typeof LABS_PROFILES>).map((k) => (
          <button
            key={k}
            type="button"
            className={`${s.chip} ${profile === k ? s.chipActive : ''}`}
            onClick={() => setProfile(k)}
          >
            {LABS_PROFILES[k].label}
          </button>
        ))}
      </div>

      <div className={s.split}>
        <div className={s.statRow}>
          <div className={s.stat}>
            <div className={s.statNum}>{p.tokSec} tok/s</div>
            <div className={s.statLbl}>Sustained Decode Speed</div>
          </div>
          <div className={s.stat}>
            <div className={s.statNum}>{p.latencyMs}ms</div>
            <div className={s.statLbl}>First-Token RAG Latency</div>
          </div>
          <div className={s.stat}>
            <div className={s.statNum}>{p.memGb} GB</div>
            <div className={s.statLbl}>VRAM / RAM Footprint</div>
          </div>
        </div>

        <div className={s.blueprintBox}>
          <svg viewBox="0 0 360 115" width="100%" role="img" aria-label="Telemetry benchmark bars">
            <text x="8" y="20" fill="#c3cdca" fontSize="11" fontFamily="monospace">Throughput ({p.tokSec} tok/s)</text>
            <rect x="8" y="28" width="340" height="12" rx="4" fill="#132229" />
            <rect x="8" y="28" width={Math.min(340, Math.round((p.tokSec / 170) * 340))} height="12" rx="4" fill="#ff694b" />
            <text x="8" y="64" fill="#c3cdca" fontSize="11" fontFamily="monospace">Conformal Coverage ({p.evalPct}%)</text>
            <rect x="8" y="72" width="340" height="12" rx="4" fill="#132229" />
            <rect x="8" y="72" width={Math.round((p.evalPct / 100) * 340)} height="12" rx="4" fill="#32d583" />
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * 5. P030 — /dbert-online
 * ───────────────────────────────────────────────────────────── */
const LEGACY_REDIRECTS = [
  { oldPath: 'https://dbert.online/', canonical: 'https://dbert.in/', status: '301 Moved Permanently' },
  { oldPath: 'https://dbert.online/verify', canonical: 'https://dbert.in/verify', status: '301 Credential Portal Active' },
  { oldPath: 'https://dbert.online/enroll/1999', canonical: 'https://dbert.in/enroll/1999', status: '301 UPI Ledger Preserved' },
  { oldPath: 'https://dbert.online/internships', canonical: 'https://lms.dbert.in/internships', status: 'External Employer Board' },
] as const;

export function DomainMigrationChecker() {
  const [idx, setIdx] = useState(0);
  const item = LEGACY_REDIRECTS[idx];

  return (
    <section className={s.panel} style={{ marginTop: 24 }} aria-label="Interactive legacy URL resolver">
      <div className={s.panelHeader}>
        <div>
          <div className={s.eyebrow}>CANONICAL DOMAIN VERIFIER</div>
          <h2 className={s.panelTitle}>Check Any Legacy dbert.online Bookmark</h2>
        </div>
        <span className={s.badgeOk}>Sovereign Origin: dbert.in</span>
      </div>

      <div className={s.filterBar}>
        {LEGACY_REDIRECTS.map((r, i) => (
          <button
            key={r.oldPath}
            type="button"
            className={`${s.chip} ${idx === i ? s.chipActive : ''}`}
            onClick={() => setIdx(i)}
          >
            {r.oldPath.replace('https://', '')}
          </button>
        ))}
      </div>

      <div className={s.codeBox}>
        <div>LEGACY BOOKMARK : {item.oldPath}</div>
        <div style={{ color: '#ff967d', marginTop: 4 }}>CANONICAL TARGET : {item.canonical}</div>
        <div style={{ color: '#86efac', marginTop: 4 }}>STATUS CHECK     : {item.status}</div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * 6. P040 — /learners/interview-prep
 * ───────────────────────────────────────────────────────────── */
const INTERVIEW_DRILLS = [
  {
    id: 'rag',
    label: 'RAG & Vector Indexing',
    prompt: 'How do you prevent chunk boundary hallucinations when querying policy PDFs?',
    rubric: 'Demonstrate semantic overlap chunking, hybrid BM25 + dense vector re-ranking, and citation span return.',
  },
  {
    id: 'fastapi',
    label: 'FastAPI Async & Queues',
    prompt: 'When should background LLM inference move from HTTP request handlers to async workers?',
    rubric: 'Benchmark P95 latency > 500ms, decouple with Redis/Celery workers, and stream status updates cleanly.',
  },
  {
    id: 'sql',
    label: 'PostgreSQL Indexing',
    prompt: 'Audit a slow intern task query joining 50k pull requests against cohort tables.',
    rubric: 'Inspect EXPLAIN ANALYZE, eliminate N+1 loops, and add composite partial indexes on (cohort_id, status).',
  },
] as const;

export function InterviewMockRubric() {
  const [drillId, setDrillId] = useState<(typeof INTERVIEW_DRILLS)[number]['id']>('rag');
  const drill = INTERVIEW_DRILLS.find((d) => d.id === drillId) ?? INTERVIEW_DRILLS[0];

  return (
    <section className={s.panel} style={{ marginBottom: 24 }} aria-label="Interactive mock interview rubric">
      <div className={s.panelHeader}>
        <div>
          <div className={s.eyebrow}>TECHNICAL PANEL SIMULATOR</div>
          <h2 className={s.panelTitle}>Preview Live Code &amp; System Design Questions</h2>
        </div>
        <span className={s.badge}>Production Rubric</span>
      </div>
      <div className={s.filterBar}>
        {INTERVIEW_DRILLS.map((d) => (
          <button
            key={d.id}
            type="button"
            className={`${s.chip} ${drillId === d.id ? s.chipActive : ''}`}
            onClick={() => setDrillId(d.id)}
          >
            {d.label}
          </button>
        ))}
      </div>
      <div className={s.card}>
        <div className={s.cardTitle}>{drill.prompt}</div>
        <p className={s.muted} style={{ marginTop: 8, fontSize: '0.88rem' }}>
          <strong>Passing Bar:</strong> {drill.rubric}
        </p>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
 * 7. P032 — /facts
 * ───────────────────────────────────────────────────────────── */
const FACTS_VIEWS = [
  {
    id: 'entity',
    label: 'Entity & MSME',
    json: '{\n  "entity": "Digital Blinc Education Research And Technology",\n  "msme_udyam": "UDYAM-UP-29-0109046",\n  "domain": "https://dbert.in"\n}',
  },
  {
    id: 'cohorts',
    label: 'Cohort Fees',
    json: '{\n  "fellowship_inr": 1999,\n  "accelerate_inr": 4999,\n  "launchpad_inr": 7999,\n  "duration": "2 months core (extendable up to 6 months)"\n}',
  },
  {
    id: 'jobs',
    label: 'External Jobs Rule',
    json: '{\n  "external_postings_fee_inr": 0,\n  "portal": "https://lms.dbert.in/internships",\n  "paid_cohorts_separate": true\n}',
  },
] as const;

export function FactsVerificationLedger() {
  const [viewId, setViewId] = useState<(typeof FACTS_VIEWS)[number]['id']>('entity');
  const view = FACTS_VIEWS.find((v) => v.id === viewId) ?? FACTS_VIEWS[0];

  return (
    <section className={s.panel} style={{ marginTop: 24 }} aria-label="Interactive machine-readable facts inspector">
      <div className={s.panelHeader}>
        <div>
          <div className={s.eyebrow}>MACHINE-READABLE AUDIT SWITCHER</div>
          <h2 className={s.panelTitle}>Inspect Canonical Record Schemas</h2>
        </div>
        <Link href="/md/facts" className="btn btn-outline btn-sm">Open /md/facts →</Link>
      </div>
      <div className={s.filterBar}>
        {FACTS_VIEWS.map((v) => (
          <button
            key={v.id}
            type="button"
            className={`${s.chip} ${viewId === v.id ? s.chipActive : ''}`}
            onClick={() => setViewId(v.id)}
          >
            {v.label}
          </button>
        ))}
      </div>
      <pre className={s.codeBox} style={{ whiteSpace: 'pre-wrap' }}>{view.json}</pre>
    </section>
  );
}
