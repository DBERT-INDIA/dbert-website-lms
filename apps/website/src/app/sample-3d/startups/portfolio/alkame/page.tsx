import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  RuleColumns,
  EditorialLedger,
  TimelineRail,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import VentureSquadRoster from '@/components/unslop/VentureSquadRoster';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Alkame Inc. — Fintech & Market Intelligence Case Study | DBERT',
  description:
    'Calibrated conformal-prediction market intelligence across the NIFTY 500 — pre-registered applied research program incubated by DBERT.',
  robots: { index: false, follow: false },
};

const ARCHITECTURE_PILLARS = [
  {
    tag: 'Layer 01 · Model Layer',
    title: 'Multi-Factor Signal Ensemble',
    body: 'Combines cross-sectional tabular gradients and price/volume regime features evaluated against Microsoft Qlib and a naive rule baseline on identical NIFTY 500 splits.',
  },
  {
    tag: 'Layer 02 · Calibration Layer',
    title: 'Split Conformal Prediction Gate',
    body: 'Enforces distribution-free coverage bounds so model confidence intervals are explicitly calibrated before any signal clears the display threshold.',
  },
  {
    tag: 'Layer 03 · Drift Detection',
    title: 'Online Regime & Cost Tracking',
    body: 'Monitors feature covariate shift, rolling calibration error, and Indian equities slippage/STT transaction drag to flag stale parameter sets automatically.',
  },
  {
    tag: 'Layer 04 · Validation Gate',
    title: 'Walk-Forward Promotion Protocol',
    body: 'Zero look-ahead leakage: every candidate model passes purged walk-forward splits and compliance checks blocking personalized advisory phrasing.',
  },
];

const TECHNICAL_DIFFICULTIES = [
  {
    title: '01 · Sub-100ms Multi-Ticker Ingestion',
    meta: 'Redis Streams · Kafka · pgvector',
    description:
      'Problem: Streaming 6,300+ listed equities without backpressure spikes during NSE market open. Approach: Partitioned Kafka topics feeding Redis Streams and indexed pgvector similarity windows.',
    spec: 'Sub-100ms ingestion',
  },
  {
    title: '02 · Overconfident Point Predictions',
    meta: 'Split Conformal Prediction',
    description:
      'Problem: Raw ensemble probabilities collapse under volatility regime shifts, misleading retail observers. Approach: Split conformal prediction sets hard coverage bounds as an explicit display gate.',
    spec: 'Vovk et al. / Conformal',
  },
  {
    title: '03 · Backtest Overfitting & Multiple Testing',
    meta: 'Bailey et al. 2014',
    description:
      'Problem: Uncorrected parameter sweeps manufacture illusory Sharpe ratios on historical data. Approach: Deflated Sharpe and Combinatorially Symmetric Cross-Validation reject fragile configurations.',
    spec: 'CSCV Audit',
  },
  {
    title: '04 · Concept Drift Across Market Cycles',
    meta: 'Gama et al. 2014',
    description:
      'Problem: Static weights decay sharply when macro liquidity or sectoral leadership rotates. Approach: Rolling error detectors schedule retraining triggers with strict out-of-sample verification.',
    spec: 'Online Drift Guard',
  },
  {
    title: '05 · Benchmark Comparability Against Qlib',
    meta: 'Kaya & Nguyen 2025',
    description:
      'Problem: Custom pipelines rarely compare against open quantitative standards on equal footing. Approach: Pre-registered side-by-side protocol measuring calibration error and net risk-adjusted edge vs Qlib.',
    spec: 'Pre-registered Protocol',
  },
];

const TIMELINE_STEPS = [
  {
    num: 'MAY 2026',
    title: 'Infrastructure & Conformal Calibration Baseline',
    description: 'Stand up NIFTY 500 ingestion bus, purged walk-forward data splits, and initial split conformal prediction gate.',
    meta: 'Phase 01 · Ingestion & Data Splits',
  },
  {
    num: 'JUN 2026',
    title: 'Ensemble Training vs Qlib Benchmark',
    description: 'Train multi-factor pipeline and evaluate side-by-side calibration error against Microsoft Qlib and naive rule baseline.',
    meta: 'Phase 02 · Model Benchmarks',
  },
  {
    num: 'JUL 2026',
    title: 'Drift Monitoring & Cost-Aware Promotion Gate',
    description: 'Wire SEBI circular compliance guardrails, transaction-cost drag filters, and automated retraining triggers.',
    meta: 'Phase 03 · Compliance & Drift',
  },
  {
    num: 'AUG 2026',
    title: 'Pre-Registered Empirical Audit Release',
    description: 'Publish reproducible calibration outcomes and engineering postmortem regardless of hypothesis direction.',
    meta: 'Phase 04 · Reproducible Release',
  },
];

export default function SampleAlkamePortfolioPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Fintech Case Study · Pre-Registered Research · 2026"
        title="Alkame Inc."
        description="Calibrated, conformal-prediction market intelligence across the NIFTY 500 — an applied research program DBERT incubates in exchange for equity."
        primaryAction={{ label: 'Get studio support for your startup', href: '/startups/register' }}
        secondaryAction={{ label: 'Visit alkameinc.info ->', href: 'https://alkameinc.info/' }}
        trustItems={['₹1.2Cr Research Contribution', 'May–Aug 2026', 'SEBI Circular Aligned']}
        visual={
          <ProductPreviewFrame
            headerLeft="alkame-nifty50 · study protocol"
            headerRight="Pre-registered"
            rows={[
              { label: 'Universe', value: '6,300+ Equities · NIFTY 500 Core', accent: true },
              { label: 'Display Gate', value: 'Split Conformal Prediction Sets' },
              { label: 'Promotion Gate', value: 'Walk-Forward + Transaction Cost' },
              { label: 'Regulatory Posture', value: 'SEBI Feb 2025 Research Layer' },
            ]}
            codeLine="repo: github.com/Alkameinc/alkame-nifty-50-educational"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Retail loss spike', value: '+41%', sub: 'YoY derivatives loss (₹1,05,603cr FY25)' },
          { label: 'Traders in net loss', value: '~91%', sub: 'Avg ~₹1.1L loss per trader (SEBI Jul 2025)' },
          { label: 'Registered finfluencers', value: '~2%', sub: '82% of retail investors still act on advice' },
          { label: 'Ingestion latency', value: '<100ms', sub: '6,300+ stocks across Redis · Kafka · pgvector' },
        ]}
        footnote="Macro sources: SEBI Derivatives Study (Jul 2025) & CFA Institute (2025). Pre-registered study design; empirical outcomes committed in advance."
      />

      <EditorialLedger
        eyebrow="01 · The Research Question & Grounding"
        title="Why calibrated confidence matters before execution"
        subtitle="Alkame-Nifty50 tests whether conformal confidence display gates and walk-forward validation beat Microsoft Qlib and rule baselines on calibration error and risk-adjusted edge."
        rows={[
          {
            title: 'Kaya & Nguyen (2025)',
            meta: 'Benchmarking ML pipelines',
            description:
              'Demonstrates calibrated feature pipelines fail silently in live regimes without standardized walk-forward baselines. Gap addressed: strict head-to-head parity against Microsoft Qlib.',
          },
          {
            title: 'Bailey et al. (2014)',
            meta: 'Pseudo-mathematics & backtest overfitting',
            description:
              'Establishes probability of backtest overfitting when selecting hyperparameters repeatedly. Gap addressed: purged cross-validation and deflated Sharpe promotion gates.',
          },
          {
            title: 'Gama et al. (2014)',
            meta: 'Survey on concept drift adaptation',
            description:
              'Reviews drift detectors in non-stationary streams that stop short of equity execution policies. Gap addressed: online regime drift detectors integrated directly into model promotion.',
          },
        ]}
      />

      <RuleColumns
        eyebrow="02 · System Architecture"
        title="How Alkame-Nifty50 is engineered"
        subtitle="Four decoupled layers built to resist documented failure modes in retail quantitative tooling."
        columns={2}
        items={ARCHITECTURE_PILLARS}
      />

      <EditorialLedger
        eyebrow="03 · Engineering Challenges"
        title="Five failure modes and concrete design responses"
        rows={TECHNICAL_DIFFICULTIES}
      />

      <TimelineRail
        eyebrow="04 · Research & Compliance"
        title="May – August 2026 applied research cadence"
        subtitle="Moving cleanly from ingestion infrastructure through live walk-forward validation and drift auditing."
        steps={TIMELINE_STEPS}
        disclosure={{
          label: 'SEBI Circular Feb 2025 Compliance Boundary',
          text: 'Under SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/0000013, brokers act as principal and algo providers act as agent across disclosed vs black-box ML ensembles. Alkame strictly enforces a research/signal boundary and hard-blocks outputs resembling personalized advice or automated order placement.',
        }}
      />

      <VentureSquadRoster projectSlug="alkame" projectName="Alkame Inc." />

      <DisclosureNote label="Open-Source Repository & Pre-Registration">
        View the open research harness at github.com/Alkameinc/alkame-nifty-50-educational/ or apply on lms.dbert.in to join funded engineering milestones.
      </DisclosureNote>

      <RuleColumns
        eyebrow="05 · Deep-Dives"
        title="Alkame Inc. Founder & Venture Studio Notes"
        columns={2}
        items={[
          {
            tag: 'Founding Team Story',
            title: 'Problem, Operations & Hiring at Alkame Inc.',
            body: 'Inside the founding research thesis, sub-100ms ingestion architecture, and how engineering fellows joined the live codebase.',
            action: {
              label: 'Read founding story',
              href: '/blog/alkame-founder-story-problem-solution-dbert-2026',
            },
          },
          {
            tag: 'Venture Studio Architecture',
            title: 'DBERT Venture Studio Architecture Notes',
            body: 'Conformal calibration engineering, pgvector signal storage, and continuous milestone verification.',
            action: {
              label: 'Read studio architecture',
              href: '/blog/dbert-venture-studio-alkame-engineering-architecture-2026',
            },
          },
        ]}
      />

      <CtaBand
        eyebrow="Next Step"
        title="Want to build on live research programs like Alkame?"
        subtitle="Engineers gain hands-on placement on funded production codebases; startup founders receive zero-retainer technical co-development."
        primaryAction={{ label: 'Apply on lms.dbert.in', href: 'https://lms.dbert.in' }}
        secondaryAction={{ label: 'Get similar support for your startup', href: '/startups/register' }}
      />
    </div>
  );
}
