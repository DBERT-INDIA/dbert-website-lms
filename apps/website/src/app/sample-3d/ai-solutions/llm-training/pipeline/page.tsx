import React from 'react';
import type { Metadata } from 'next';
import PipelineInteractiveConsole from '@/components/pipeline/PipelineInteractiveConsole';
import {
  UnslopHero,
  ProductPreviewFrame,
  TimelineRail,
  RuleColumns,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: '5-Stage LLM Fine-Tuning Pipeline & Industrial MLOps | DBERT',
  description:
    'Data decontamination, PII scrubbing, QLoRA hyperparameter optimization, regression benchmarking, and GGUF/AWQ compilation.',
  robots: { index: false, follow: false },
};

const PIPELINE_STEPS = [
  {
    num: '01',
    title: 'Data Collection & Sanitization Audit',
    description:
      'Extract source logs, SQL archives, and PR histories; strip HTML boilerplate, duplicate examples, and malformed tokens before training.',
    meta: 'Days 1–4 · Ingestion & Deduplication',
  },
  {
    num: '02',
    title: 'Instruction Formatting & PII Scrubbing',
    description:
      'Transform sanitized records into strict system/user/assistant schemas with automated PII redaction and 20% foundational replay interleaving.',
    meta: 'Days 5–6 · Schema & Privacy Gate',
  },
  {
    num: '03',
    title: 'Fine-Tuning Execution (LoRA / QLoRA)',
    description:
      'Run r=8/16, alpha=16, cosine-scheduled gradient loops (lr 2e-4) in NF4 precision across bare-metal NVIDIA GPU nodes.',
    meta: 'Days 7–10 · GPU Adapter Training',
  },
  {
    num: '04',
    title: 'Empirical Benchmark & Regression Eval',
    description:
      'Evaluate held-out sets on JSON validity, classification accuracy, and general logic retention to detect overfitting or forgetting early.',
    meta: 'Days 11–12 · Held-Out Verification',
  },
  {
    num: '05',
    title: 'Adapter Fusion & GGUF/AWQ Quantization',
    description:
      'Merge LoRA adapters back into base weights, quantize to 4-bit/8-bit GGUF or AWQ, and push Docker runtimes to private registries.',
    meta: 'Days 13–14 · Release Compilation',
  },
];

const HARDWARE_TIERS = [
  {
    tag: 'Workstation · 7B–8B Models',
    title: 'Single RTX 4090 (24GB VRAM)',
    body: 'NF4 base (5.8 GB) + Paged AdamW gradients (4.2 GB) + 4k KV cache (2.4 GB) leaving 11.6 GB safe headroom at ~48–55 tok/s.',
  },
  {
    tag: 'Studio Standard · 14B–32B Models',
    title: 'Dual RTX 4090 / A10G Array (48GB)',
    body: 'ZeRO-2 offloading across NF4 base (18.4 GB) + all-linear LoRA gradients (8.6 GB) + 8k KV cache (6.2 GB) yielding ~32–40 tok/s.',
  },
  {
    tag: 'High-Throughput Rack · 70B+ Frontier',
    title: 'RTX 6000 Ada / H100 Node (80–96GB)',
    body: 'High-bandwidth memory headroom for frontier parameter checkpoints, 32k context windows, and concurrent enterprise batches.',
  },
];

const FAQS = [
  {
    question: 'Why does data sanitization consume over 40% of the fine-tuning sprint?',
    answer:
      'Neural weights memorize duplicate rows and syntax noise faster than real abstractions. Pristine instruction hygiene and strict deduplication outperform brute-force GPU hours.',
  },
  {
    question: 'What exact LoRA hyperparameters do you configure?',
    answer:
      'Standard adapters target q_proj/v_proj at rank r=8 or 16, alpha=16, cosine learning rate 2e-4, scaling across all linear transformer projections under NF4 for complex structured JSON or multi-line code.',
  },
  {
    question: 'How long does end-to-end training run on hardware clusters?',
    answer:
      'A 10,000-record LoRA epoch on a 7B–14B checkpoint completes compute within 12–24 hours on AWS/RunPod nodes; the full 5-stage audit-to-GGUF delivery ships in 14 days.',
  },
];

export default function SamplePipelinePage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Fine-Tuning Methodology · Industrial MLOps"
        title="The 5-stage LLM fine-tuning pipeline"
        description="Transform raw, unstructured enterprise databases into specialized, quantized open-weights model checkpoints in a predictable 14-day bare-metal sprint."
        primaryAction={{ label: 'Book fine-tuning audit', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Compare hosting hardware', href: '/ai-solutions/llm-training/private-hosting' }}
        trustItems={['NF4 QLoRA Precision', 'Zero External API Leakage', 'GGUF & AWQ Export']}
        visual={
          <ProductPreviewFrame
            headerLeft="mlops-pipeline · hyperparameter profile"
            headerRight="Studio verified"
            rows={[
              { label: 'Adapter Config', value: 'LoRA r=16 · alpha=16 · cosine lr 2e-4', accent: true },
              { label: 'Replay Hygiene', value: '20% foundational mix vs forgetting' },
              { label: 'Single 4090 Safe Load', value: '12.4 GB active / 11.6 GB headroom' },
              { label: 'Output Formats', value: 'GGUF (Ollama) · AWQ/GPTQ (vLLM)' },
            ]}
            codeLine="delivery: 14 working days · bare-metal GPU execution"
          />
        }
      />

      <TimelineRail
        eyebrow="Stage-By-Stage Lifecycle"
        title="From noisy source logs to quantized production Docker images"
        steps={PIPELINE_STEPS}
      />

      <RuleColumns
        eyebrow="Audited Hardware Sizing"
        title="Dimensioned to real KV cache & VRAM headroom"
        subtitle="Zero cloud over-provisioning — matched directly to model scale."
        items={HARDWARE_TIERS}
      />

      <section className={styles.section} aria-label="Interactive pipeline console">
        <h2 className={styles.headingLg}>Interactive Pipeline Inspection Console</h2>
        <p className={styles.subtitle}>
          Step through dataset sanitization, LoRA hyperparameter tuning, and quantization outputs interactively.
        </p>
        <div style={{ marginTop: '20px' }}>
          <PipelineInteractiveConsole />
        </div>
      </section>

      <DisclosureNote label="Startup Equity Bundling">
        Admitted DBERT Venture Studio founders access this entire 5-stage fine-tuning workflow under services-against-equity co-development (2–8% equity).
      </DisclosureNote>

      <FaqLedger
        eyebrow="Pipeline Engineering FAQ"
        heading="Data sanitization, hyperparameter config & turnaround"
        items={FAQS}
      />

      <CtaBand
        eyebrow="Inspect Live Hosting Costs"
        title="See monthly INR hardware pricing for running your compiled model"
        subtitle="Audit T4, A10G, dual-4090, and RTX 6000 Ada tiers across Indian availability zones."
        primaryAction={{ label: 'View India hosting benchmarks', href: '/ai-solutions/llm-training/private-hosting' }}
        secondaryAction={{ label: 'Schedule scoping call', href: '/ai-solutions/consultation' }}
      />
    </div>
  );
}
