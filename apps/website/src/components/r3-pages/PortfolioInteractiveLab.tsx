'use client';

import React, { useState } from 'react';
import s from './r3Pages.module.css';

interface VentureState {
  label: string;
  visual: string;
  explanation: string;
  ok?: boolean;
}

const VENTURE_LABS: Record<
  string,
  {
    briefId: string;
    title: string;
    lead: string;
    states: VentureState[];
  }
> = {
  alkame: {
    briefId: 'P074',
    title: 'Which day does a trade belong to?',
    lead: 'Compare the same UTC market event in India (IST) vs US Exchange (EST) to see why Alkame’s calendar normalization prevented off-by-one signal drift.',
    states: [
      {
        label: 'Naive UTC Timestamp',
        visual: 'Event: 2026-11-18 20:30 EST -> UTC 2026-11-19 01:30\nDB Bucket: 2026-11-19 (WRONG TRADING SESSION!)',
        explanation: 'Without exchange timezone normalization, late US session ticks spilled into the next day’s feature window.',
      },
      {
        label: 'Exchange-TZ Normalized (PR #35)',
        visual: 'Event: 2026-11-18 20:30 EST -> Exchange Session: 2026-11-18\nNo-Lookahead Gate: PASS',
        explanation: 'Pinning candles to exchange local date eliminated subtle lookahead leakage across multi-market runs.',
        ok: true,
      },
    ],
  },
  'gayatri-ai': {
    briefId: 'P078',
    title: 'What if a classroom loses its connection?',
    lead: 'Toggle between cloud-dependent failure and Gayatri AI’s quantized local inference node.',
    states: [
      {
        label: 'Connected School Lab',
        visual: 'Local Ollama Node: Active | Sync Queue: Online\nResponse Latency: 1.1s | API Token Cost: ₹0',
        explanation: 'Students query curriculum-aligned exercises on standard school hardware with zero external API billing.',
        ok: true,
      },
      {
        label: 'ISP Outage (Offline)',
        visual: 'Internet: Disconnected | Local Quantized Model: RUNNING\nLesson Continuity: 100% Uninterrupted',
        explanation: 'Weights run locally on lab hardware so dropped rural/school connectivity never stalls a class.',
        ok: true,
      },
    ],
  },
  dhanvee: {
    briefId: 'P076',
    title: 'What would a borrower pay each month?',
    lead: 'Switch between two annotated fictional repayment journeys in Dhanvee’s lending simulator.',
    states: [
      {
        label: 'Journey A: 6-Month Micro-Loan',
        visual: 'Principal: ₹30,000 | Tenure: 6 mo | Est. Monthly EMI: ₹5,250\nPre-Apply Clarity: Transparent schedule shown before consent',
        explanation: 'Borrowers inspect total repayment cost upfront before submitting any KYC documents.',
        ok: true,
      },
      {
        label: 'Journey B: 12-Month Working Capital',
        visual: 'Principal: ₹60,000 | Tenure: 12 mo | Est. Monthly EMI: ₹5,420\nEarly-Payoff Penalty: ₹0 simulated',
        explanation: 'Illustrative fictional journey showing how tenure adjustments affect monthly cash flow.',
      },
    ],
  },
  'cognitive-solutions': {
    briefId: 'P075',
    title: 'How Cognitive Solutions prepared new joiners',
    lead: 'Step through a sample robotics engineering onboarding handoff between studio mentors and site operators.',
    states: [
      {
        label: 'Week 1: Edge Calibration Sandbox',
        visual: 'Task: Verify PyTorch ONNX frame inference on sample camera loop\nSafety Gate: Read-only stream',
        explanation: 'New joiners test computer vision pipelines on recorded factory frames before touching live hardware.',
      },
      {
        label: 'Week 2: Production PR & Handoff',
        visual: 'Check: Latency < 40ms | False Defect Rate < 1.6%\nSign-off: Lead Architect + Ops Lead',
        explanation: 'Automated regression checks verify precision thresholds before deploying weights on-prem.',
        ok: true,
      },
    ],
  },
  'digital-blaize': {
    briefId: 'P077',
    title: 'How Digital Blaize organised project roles',
    lead: 'Compare a sample squad role brief with the supervisor PR review checklist.',
    states: [
      {
        label: 'Sample Squad Role Brief',
        visual: 'Role: Container Sandbox Engineer\nDeliverable: Isolated Python execution runner with 10s timeout',
        explanation: 'Clear scoped deliverables let fellows ship meaningful modules within 2-week sprints.',
      },
      {
        label: 'Supervisor Review Gate',
        visual: 'Audit: Memory cap 512MB enforced | Network egress disabled\nStatus: Merged to Staging',
        explanation: 'Every contribution undergoes security and resource-isolation review before launch.',
        ok: true,
      },
    ],
  },
};

export default function PortfolioInteractiveLab({ slug }: { slug?: string }) {
  const lab = slug ? VENTURE_LABS[slug] : undefined;
  const [idx, setIdx] = useState(0);
  if (!lab) return null;
  const current = lab.states[idx] || lab.states[0];

  return (
    <section className={s.panel} aria-labelledby={`venture-lab-${slug}`}>
      <div className={s.panelHead}>
        <span className={s.eyebrow}>{lab.briefId} · Interactive Venture Walkthrough</span>
        <span className={s.badge}>Annotated build illustration</span>
      </div>

      <h2 id={`venture-lab-${slug}`} className={s.title}>
        {lab.title}
      </h2>
      <p className={s.lead}>{lab.lead}</p>

      <div className={s.tabRow} role="group" aria-label="Switch scenario state">
        {lab.states.map((st, i) => (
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
          <code>{current.visual}</code>
        </pre>
        <div className={`${s.outcomeBox} ${current.ok ? s.outcomeOk : ''}`} aria-live="polite">
          <strong style={{ display: 'block', marginBottom: '6px', color: '#f0f7eb' }}>{current.label}</strong>
          <p style={{ margin: 0 }}>{current.explanation}</p>
        </div>
      </div>
    </section>
  );
}
