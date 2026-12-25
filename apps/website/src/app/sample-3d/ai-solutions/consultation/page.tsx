import React from 'react';
import type { Metadata } from 'next';
import ConsultationForm from '@/components/ui/ConsultationForm';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleColumns,
  TimelineRail,
  RuleStatStrip,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'AI System Architecture & Engineering Consultation | DBERT Labs',
  description:
    '10-day deterministic AI system architecture audit, RAG blueprint, local LLM hosting evaluation, and MLOps telemetry planning.',
  robots: { index: false, follow: false },
};

const STEPS = [
  {
    num: '01',
    title: 'Discovery & Bottleneck Audit',
    description:
      'Inspect active codebases, query latency logs, context window shapes, and cloud token invoices to pinpoint highest-ROI AI automation points.',
    meta: 'Days 1–3 · Repo & Cost Audit',
  },
  {
    num: '02',
    title: 'System Architecture Blueprinting',
    description:
      'Deliver deterministic blueprints detailing SQL/pgvector schemas, API gateways, and bare-metal GPU vs cloud serving economics.',
    meta: 'Days 4–7 · RAG & VPC Schematics',
  },
  {
    num: '03',
    title: 'Pipeline Implementation & MLOps Setup',
    description:
      'Implement working integrations, deploy quantized local weights, harden containers, and configure Prometheus/Grafana GPU telemetry.',
    meta: 'Days 8–10 · Production Handoff',
  },
];

const FAQS = [
  {
    question: 'How does an AI system architecture audit differ from high-level management consulting?',
    answer:
      'We inspect your actual Git codebases, database indexing structures, latency logs, and compute invoices to deliver deterministic engineering schematics, parameter calculations, and containerized proof-of-concept pull requests rather than theoretical slide decks.',
  },
  {
    question: 'What is the standard duration and commercial fee structure for a consultation sprint?',
    answer:
      'Our foundational Technical Architecture & Bottleneck Audit is a structured 10-day sprint priced at a flat fee of ₹35,000. End-to-end custom systems run ₹1,50,000+ or qualify for services-against-equity startup incubation.',
  },
  {
    question: 'How do you determine private local model hosting vs external public APIs?',
    answer:
      'We model daily concurrent query volume, tail latency thresholds, and DPDP compliance boundaries. Whenever monthly token spend exceeds fixed GPU instance lease cost or confidentiality is mandatory, we architect private vLLM/Ollama VPCs.',
  },
  {
    question: 'Who owns the code, blueprints, and fine-tuned weights produced?',
    answer:
      'Reciprocal bilateral NDAs execute prior to discovery. Upon completion, 100% of authored architecture diagrams, custom codebases, and weight adapters belong exclusively to your company.',
  },
];

export default function SampleConsultationPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="AI Engineering Consultation · 10-Day Sprint"
        title="Architect your AI production system deterministically"
        description="Move past guesswork and generic cloud bills. Active full-stack AI architects audit your workflows, design custom RAG + pgvector blueprints, size GPU memory precisely, and wire MLOps observability."
        primaryAction={{ label: 'Book ₹35,000 audit sprint', href: '#booking-form' }}
        secondaryAction={{ label: 'Inspect 5-stage fine-tuning', href: '/ai-solutions/llm-training/pipeline' }}
        trustItems={['10-Day Sprint · ₹35,000 Flat', 'Bilateral NDA Included', '100% Client IP Ownership']}
        visual={
          <ProductPreviewFrame
            headerLeft="consultation · deliverables ledger"
            headerRight="Deterministic audit"
            rows={[
              { label: 'Artifact 01', value: 'Git codebase & SQL latency bottleneck audit', accent: true },
              { label: 'Artifact 02', value: 'pgvector RAG & VPC isolation schematic' },
              { label: 'Artifact 03', value: 'vLLM / Ollama hardware sizing BOM (INR)' },
              { label: 'Artifact 04', value: 'Prometheus + Grafana GPU telemetry spec' },
            ]}
            codeLine="sla: 10 working days · lead systems architect assigned"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Audit sprint fee', value: '₹35,000', sub: 'flat 10-day codebase & architecture audit' },
          { label: 'Full implementation', value: '₹1.5L+', sub: 'end-to-end VPC containers & MLOps rollout' },
          { label: 'Venture studio option', value: 'Equity', sub: '0% upfront fees for admitted startups' },
          { label: 'Intellectual property', value: '100%', sub: 'full code & weight ownership retained' },
        ]}
      />

      <RuleColumns
        eyebrow="Commercial Engagement Models"
        title="Select consultation depth by operational stage"
        items={[
          {
            tag: 'Track 01 · High Demand · ₹35,000 Flat',
            title: 'Architecture Audit Sprint',
            body: '10-day sprint covering codebase review, cloud compute audit, RAG vector schema design, and actionable Docker deployment roadmap.',
            action: { label: 'Book audit sprint', href: '#booking-form' },
          },
          {
            tag: 'Track 02 · ₹1,50,000+ Custom',
            title: 'Full Implementation Suite',
            body: 'Multi-node AWS/RunPod GPU cluster standup, localized vLLM/Ollama serving containers, and live Prometheus MLOps alerting.',
            action: { label: 'Inquire full suite', href: '#booking-form' },
          },
          {
            tag: 'Track 03 · Equity Bundling',
            title: 'Venture Studio Track',
            body: '0% upfront consulting fees for admitted early-stage startups: 90-day MVP engineering sprint plus non-dilutive GPU micro-grants.',
            action: { label: 'Explore technical co-dev', href: '/startups/services/technical' },
          },
        ]}
      />

      <TimelineRail
        eyebrow="Strategy Execution Process"
        title="Three phases from repository discovery to live telemetry"
        steps={STEPS}
      />

      <FaqLedger
        eyebrow="Consultation Knowledge Base"
        heading="Questions engineering leads ask before engaging"
        items={FAQS}
      />

      <section id="booking-form" className={styles.section} aria-label="Book consultation">
        <h2 className={styles.headingLg}>Initiate Consultation Booking</h2>
        <p className={styles.subtitle}>
          Share your architecture context and target deployment timeline for a direct technical scoping call.
        </p>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <ConsultationForm />
        </div>
      </section>

      <CtaBand
        eyebrow="Related Capabilities"
        title="Already clear on scope? Explore custom model training & bare-metal hosting"
        subtitle="Jump straight into our 5-stage LoRA pipeline specs or Indian INR GPU infrastructure benchmarks."
        primaryAction={{ label: 'Explore custom LLM training', href: '/ai-solutions/llm-training' }}
        secondaryAction={{ label: 'Compare India hosting tiers', href: '/ai-solutions/llm-training/private-hosting' }}
      />
    </div>
  );
}
