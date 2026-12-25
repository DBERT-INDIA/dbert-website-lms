import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  RuleColumns,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'DBERT_AI — Open-Weights Sovereign Model on Ollama | DBERT',
  description:
    'Run quantized DBERT_AI open weights locally for strict JSON schema generation, automated code auditing, and low-latency multi-agent orchestration.',
  robots: { index: false, follow: false },
};

const FAQS = [
  {
    question: 'How does DBERT_AI differ from base open-weights model checkpoints?',
    answer:
      'DBERT_AI undergoes instruction fine-tuning over structured engineering datasets so its outputs adhere to strict JSON schemas, code audit diffs, and multi-agent tool calls without conversational filler.',
  },
  {
    question: 'What GPU hardware and VRAM footprint is required locally?',
    answer:
      '4-bit GGUF quantized weights operate smoothly within ~8GB GPU VRAM (NVIDIA RTX 3060/4060 or Apple M-series unified memory), delivering over 45 tokens/sec locally.',
  },
  {
    question: 'Can enterprises layer custom LoRA adapters on top of DBERT_AI?',
    answer:
      'Yes. We fine-tune lightweight LoRA adapters on your proprietary legal, compliance, or ERP schemas while keeping base DBERT_AI reasoning weights frozen.',
  },
  {
    question: 'Is commercial local deployment free of per-token royalties?',
    answer:
      'Yes. DBERT_AI runs under a developer-friendly commercial license with ₹0 recurring API fees inside your private server network.',
  },
];

export default function SampleDbertAiModelPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Ollama Registry Model · Open Commercial Weights"
        title="DBERT_AI — structured intelligence you run locally"
        description="Execute deterministic JSON extraction, run automated Python/Docker syntax audits, and drive CrewAI workflows directly on private GPUs with zero external API telemetry."
        primaryAction={{ label: 'Explore bare-metal hosting', href: '/ai-solutions/llm-training/private-hosting' }}
        secondaryAction={{ label: 'View on Ollama Registry ->', href: 'https://ollama.com/DBERT/DBERT_AI' }}
        trustItems={['>= 8GB Unified VRAM', '4-bit / 8-bit GGUF', '₹0 Per-Token Royalties']}
        visual={
          <ProductPreviewFrame
            headerLeft="ollama runtime · DBERT/DBERT_AI"
            headerRight="Local inference active"
            rows={[
              { label: 'Launch Command', value: 'ollama run DBERT/DBERT_AI', accent: true },
              { label: 'Quantized Footprint', value: '~8GB VRAM · RTX 3060 / Apple M1+' },
              { label: 'Generation Throughput', value: '45+ tokens/sec bare-metal GGUF' },
              { label: 'External Telemetry', value: '0 bytes · Strict namespace isolation' },
            ]}
            codeLine="primary workloads: Document AI OCR · Code Vetting · Agent Routing"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'VRAM requirement', value: '8 GB', sub: 'runs comfortably on 4-bit GGUF workstations' },
          { label: 'Token throughput', value: '45+/s', sub: 'deterministic local generation speed' },
          { label: 'Commercial fees', value: '₹0', sub: 'zero external royalties inside VPC' },
          { label: 'Agent response', value: '<1.5s', sub: 'CrewAI / LangGraph state turnaround' },
        ]}
      />

      <EditorialLedger
        eyebrow="Architectural Specializations"
        title="Three workloads DBERT_AI was explicitly fine-tuned to master"
        rows={[
          {
            title: '01 · Deterministic JSON Schema Output',
            meta: 'Zero Markdown Filler',
            description:
              'Heavily penalized during training against chatty preambles — produces strict, parseable nested JSON objects ready for REST webhook ingestion.',
            spec: 'Powers Document AI',
          },
          {
            title: '02 · Code Vetting & SQL/Docker Audits',
            meta: 'Repository Verification',
            description:
              'Trained on reviewed production pull requests to isolate syntax defects, missing indices, N+1 queries, and insecure Dockerfile patterns line by line.',
            spec: 'Powers Digital Blaize audits',
          },
          {
            title: '03 · Stateful Multi-Agent Workflows',
            meta: 'CrewAI & Function Routing',
            description:
              'Maintains crisp adherence to custom system roles and tool call budgets with sub-1.5s bare-metal step turnaround.',
            spec: 'Powers Gayatri AI labs',
          },
        ]}
      />

      <RuleColumns
        eyebrow="Security Rigor & Runtime Defense"
        title="Hardening local model execution against injection & memory spikes"
        columns={2}
        items={[
          {
            tag: 'Isolation 01 · Linux Namespaces',
            title: 'Containerized memory sandboxing',
            body: 'Ollama and vLLM run inside strict Linux namespace boundaries so high concurrent query bursts cannot bleed into host registers.',
          },
          {
            tag: 'Isolation 02 · Zero Pingbacks',
            title: 'Air-gapped telemetry hygiene',
            body: 'Weights resolve offline without phone-home telemetry or cloud license verification checks inside regulated enterprise networks.',
          },
        ]}
      />

      <DisclosureNote label="Live Studio Proof">
        See DBERT_AI driving live invoice extraction in Document AI or learn to compose stateful agents using DBERT_AI in the AI Agent Development track.
      </DisclosureNote>

      <FaqLedger
        eyebrow="Model Specifications FAQ"
        heading="Hardware sizing, custom LoRA adapters & licensing"
        items={FAQS}
      />

      <CtaBand
        eyebrow="Customize For Your Domain"
        title="Layer a proprietary LoRA adapter directly on DBERT_AI"
        subtitle="Fine-tune DBERT_AI on internal compliance manuals, code conventions, or domain schemas in a 14-day sprint."
        primaryAction={{ label: 'Book technical consultation', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Inspect 5-stage pipeline', href: '/ai-solutions/llm-training/pipeline' }}
      />
    </div>
  );
}
