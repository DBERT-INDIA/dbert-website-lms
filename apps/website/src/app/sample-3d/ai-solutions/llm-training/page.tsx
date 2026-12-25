import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  RuleColumns,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Custom LLM Fine-Tuning & Open-Weights Engineering | DBERT',
  description:
    'Curate enterprise domain datasets, run LoRA/QLoRA fine-tuning loops, quantize checkpoints into GGUF/AWQ formats, and own your intelligence.',
  robots: { index: false, follow: false },
};

const FAQS = [
  {
    question: 'Why invest in custom fine-tuning instead of prompt engineering with commercial APIs?',
    answer:
      'Fine-tuning open-weights checkpoints (Llama-3, Qwen, Mistral) bakes enterprise terminology and strict JSON output schemas directly into neural weights — cutting prompt length by up to 70%, lowering latency, and removing repeating per-token fees.',
  },
  {
    question: 'What is the operational difference between full fine-tuning and LoRA / QLoRA?',
    answer:
      'LoRA/QLoRA freezes base transformer weights and optimizes low-rank adapter matrices, reaching 99% of full fine-tuning quality with 75% lower GPU VRAM and clean multi-task adapter hot-swapping.',
  },
  {
    question: 'How do you prevent catastrophic forgetting during specialized training?',
    answer:
      'Our pipeline decontaminates datasets and mixes curated 20% general reasoning replay examples while monitoring multi-domain regression benchmarks across training epochs.',
  },
  {
    question: 'Which quantization formats are supported on completion?',
    answer:
      'We compile production adapters into 4-bit/8-bit GGUF for CPU/GPU Ollama deployments and AWQ/GPTQ for high-throughput vLLM VRAM inference clusters.',
  },
];

export default function SampleLlmTrainingPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Custom Model Engineering · Sovereign Open Weights"
        title="Own your intelligence with domain-tuned open models"
        description="Escape public API throttling and per-token markups. Curate clean enterprise instruction datasets, run disciplined LoRA/QLoRA training loops, quantize to GGUF/AWQ, and run directly on your own GPU servers."
        primaryAction={{ label: 'Inspect 5-stage pipeline', href: '/ai-solutions/llm-training/pipeline' }}
        secondaryAction={{ label: 'Pull DBERT_AI on Ollama', href: '/ai-solutions/llm-training/dbert-ai' }}
        trustItems={['75% Lower VRAM via QLoRA', '4-bit / 8-bit GGUF & AWQ', '100% Weight Ownership']}
        visual={
          <ProductPreviewFrame
            headerLeft="lora-sprint · model engineering specs"
            headerRight="14-day delivery"
            rows={[
              { label: 'Base Checkpoints', value: 'Llama-3 · Qwen · Mistral · DBERT_AI', accent: true },
              { label: 'Training Method', value: 'LoRA (r=8/16, a=16) & NF4 QLoRA' },
              { label: 'Prompt Overhead Cut', value: 'Up to 70% shorter system prompts' },
              { label: 'Export Targets', value: 'GGUF (Ollama) · AWQ/GPTQ (vLLM)' },
            ]}
            codeLine="sprint: ₹75,000 fixed (or equity-bundled for studio startups)"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Training sprint fee', value: '₹75,000', sub: '14-day dataset prep, LoRA & quantization' },
          { label: 'VRAM savings', value: '75%', sub: 'via NF4 QLoRA vs full weight updates' },
          { label: 'Prompt token drop', value: '-70%', sub: 'domain rules baked directly into weights' },
          { label: 'Per-token royalties', value: '₹0', sub: 'perpetual ownership on private hardware' },
        ]}
      />

      <EditorialLedger
        eyebrow="Three Dedicated Sub-Disciplines"
        title="Inspect weights, pipeline engineering, and bare-metal hosting"
        rows={[
          {
            title: '01 · DBERT_AI Flagship Open Model',
            meta: 'Ollama Registry · >= 8GB VRAM',
            description:
              'Our proprietary fine-tuned model tuned strictly for deterministic JSON schema generation, automated Python/Docker vetting, and CrewAI agent orchestration.',
            spec: '~45+ tok/s local',
            link: { label: 'Inspect DBERT_AI specs', href: '/ai-solutions/llm-training/dbert-ai' },
          },
          {
            title: '02 · The 5-Stage Fine-Tuning Pipeline',
            meta: 'Sanitization -> QLoRA -> Eval -> GGUF',
            description:
              'Complete engineering workflow spanning HTML decontamination, PII scrubbing, cosine-scheduled adapter training, regression evals, and weight fusion.',
            spec: '40%+ effort on data hygiene',
            link: { label: 'Inspect 5-stage pipeline', href: '/ai-solutions/llm-training/pipeline' },
          },
          {
            title: '03 · Sovereign Private Hosting India',
            meta: 'AWS Mumbai · On-Prem RTX / H100',
            description:
              'Transparent Indian INR infrastructure pricing tiers from ₹38,000/mo departmental pods to dedicated air-gapped datacenter GPU racks.',
            spec: 'DPDP Act compliant',
            link: { label: 'Inspect hosting tiers', href: '/ai-solutions/llm-training/private-hosting' },
          },
        ]}
      />

      <RuleColumns
        eyebrow="Built On Internal Studio Checkpoints"
        title="Tested in our physical lab before client rollouts"
        columns={2}
        items={[
          {
            tag: 'Provenance 01 · Document AI Weights',
            title: 'Validated on high-volume financial OCR',
            body: 'We mastered GGUF quantization and strict JSON tuning while engineering our own Document AI parser across supplier invoices and audit registers.',
            action: { label: 'View Document AI', href: '/ai-solutions/products/document-ai' },
          },
          {
            tag: 'Provenance 02 · Venture Equity Option',
            title: 'Equity-bundled for admitted founders',
            body: 'Startups accepted into DBERT Venture Studio receive data curation, fine-tuning sprints, and bare-metal GPU setup inside our 2–8% equity agreement.',
            action: { label: 'Explore equity co-dev', href: '/startups/services/technical' },
          },
        ]}
      />

      <FaqLedger
        eyebrow="Model Engineering FAQ"
        heading="Training data, VRAM requirements & licensing clarity"
        items={FAQS}
      />

      <CtaBand
        eyebrow="Ready To Train?"
        title="Scope a 14-day fine-tuning sprint for your proprietary dataset"
        subtitle="Audit data quality, pick base open weights, and benchmark latency inside a private VPC."
        primaryAction={{ label: 'Book consultation sprint', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Test pipeline console', href: '/ai-solutions/llm-training/pipeline' }}
      />
    </div>
  );
}
