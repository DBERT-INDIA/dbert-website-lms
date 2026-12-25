import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  ProductPreviewFrame,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Research Segments — Multi-Agent Systems & Quantization | DBERT Labs',
  description:
    'Inspect DBERT Labs research streams across multi-agent state topologies, LLM quantization (LoRA/QLoRA/GGUF), and deterministic RAG evaluation.',
  robots: { index: false, follow: false },
};

const RESEARCH_SEGMENTS = [
  {
    title: '01 · Multi-Agent System Topologies & Governance',
    meta: 'LangGraph · Tool Schema Validation',
    description:
      'Analyzes message-passing graphs, cyclic error recovery, strict Pydantic JSON tool validation guardrails, and bounded context-token budgeting under iterative loops.',
    spec: '2026 Agent Systems Benchmark',
    link: { label: 'Read salary & market brief', href: '/blog/ai-agent-developer-salary-2026' },
  },
  {
    title: '02 · LLM Compression, Quantization & Edge Execution',
    meta: 'LoRA · QLoRA · DoRA · GGUF / AWQ',
    description:
      'Formulates pruning and 4-bit/5-bit/8-bit quantization calibrations enabling specialized weights to achieve high tok/s throughput on Apple Silicon and NVIDIA workstation VRAM.',
    spec: 'ollama run DBERT/DBERT_AI',
    link: { label: 'Inspect private hosting', href: '/ai-solutions/llm-training/private-hosting' },
  },
  {
    title: '03 · Deterministic RAG & Containerized Code Audits',
    meta: 'BM25 + pgvector · Cross-Encoders',
    description:
      'Constructs hallucination-resistant retrieval architectures, document layout parsers, and isolated Linux cgroup sandboxes that grade real student PR submissions safely.',
    spec: 'Verified in Fellowship grading',
    link: { label: 'Read publications', href: '/labs/publications' },
  },
];

export default function SampleLabsResearchPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="§ 04 — Research Segments"
        title="Pioneering inspectable, local sovereign AI architectures"
        description="Relying strictly on proprietary closed APIs sacrifices auditability and unit economics. DBERT Labs builds quantized open-weights systems and deterministic agent protocols across private clusters and edge PCs."
        primaryAction={{ label: 'Browse technical publications', href: '/labs/publications' }}
        secondaryAction={{ label: 'Collaborate on research', href: '/labs/collaborate' }}
        trustItems={['Stateful Agent Graphs', 'GGUF / AWQ Compression', 'Hybrid BM25 + pgvector']}
        visual={
          <ProductPreviewFrame
            headerLeft="research-tracks · active studies"
            headerRight="3 Core Tracks"
            rows={[
              { label: 'Track 01', value: 'Deterministic agent graphs & JSON guards', accent: true },
              { label: 'Track 02', value: '4-bit/8-bit LoRA & edge VRAM compression' },
              { label: 'Track 03', value: 'Hybrid retrieval & sandboxed evaluation' },
              { label: 'Oversight', value: 'Principal Investigator: Abhinav Sharma' },
            ]}
            codeLine="downstream integration: Venture Studio & Fellowship repos"
          />
        }
      />

      <EditorialLedger
        eyebrow="Active Technical Investigations"
        title="Three research divisions translating directly into studio software"
        rows={RESEARCH_SEGMENTS}
      />

      <CtaBand
        eyebrow="Joint Academic Inquiry"
        title="Propose a benchmark collaboration with our engineering leads"
        subtitle="Audit methodology notebooks, hardware traces, and Zenodo archives openly."
        primaryAction={{ label: 'Submit collaboration proposal', href: '/labs/collaborate' }}
        secondaryAction={{ label: 'Inspect open-source repos', href: '/labs/opensource' }}
      />
    </div>
  );
}
