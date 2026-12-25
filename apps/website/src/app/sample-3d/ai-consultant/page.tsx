import React from 'react';
import type { Metadata } from 'next';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Sample Enterprise AI Strategy & Consultant Services',
  description:
    'Enterprise AI consulting and custom LLM integration services. Architect production RAG systems, multi-provider AI workflows, and fine-tuned domain models.',
  alternates: { canonical: 'https://dbert.in/sample-3d/ai-consultant' },
};

const faqs = [
  {
    question: 'How do DBERT AI consulting services differ from traditional IT consultancies?',
    answer:
      'We do not just deliver PowerPoint slide decks. Our AI engineering consultants build, benchmark, and deploy custom production software models directly into your secure cloud infrastructure.',
  },
  {
    question:
      'What security measures guarantee our corporate data remains private during AI integration?',
    answer:
      'We enforce zero-data-retention policies, establish localized private vector stores, and deploy air-gapped or VPC-isolated open-weights LLMs (Llama 3 / Qwen / Mistral) so corporate IP never leaves your VPC.',
  },
  {
    question:
      'How do you determine whether a business process should use commercial APIs or fine-tuned local models?',
    answer:
      'We execute a structured AI Readiness Audit comparing query latency, cost per 1M tokens, security governance, and domain accuracy before locking an architecture.',
  },
  {
    question: 'What is the typical timeframe for an enterprise AI proof-of-concept deployment?',
    answer:
      'Our sprint-based delivery model delivers functional MVP prototypes within 2 to 4 weeks, followed by iterative scaling and automated MLOps monitoring.',
  },
];

export default function SampleAIConsultantPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Enterprise Consulting · Senior Architect Review"
        title="Enterprise AI consulting & custom LLM systems"
        description="From AI Readiness Audit to production RAG pipelines and private LLM deployment. Transform operational bottlenecks with deterministic, low-latency AI infrastructure."
        primaryAction={{ label: 'Schedule VPC architecture audit', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Browse enterprise SaaS', href: '/ai-solutions/products' }}
        trustItems={['Zero-Leakage VPC', '2–4 Week PoC Sprints', 'Fixed Retainers']}
        visual={
          <ProductPreviewFrame
            headerLeft="ai-readiness-audit · enterprise spec"
            headerRight="VPC Isolated"
            rows={[
              { label: 'Retrieval Engine', value: 'Hybrid pgvector + BM25', accent: true },
              { label: 'Model Weights', value: 'LoRA / QLoRA Private GGUF' },
              { label: 'Latency SLA', value: '< 50ms TTFT in private VPC' },
              { label: 'Compliance', value: 'Zero external data retention' },
            ]}
            codeLine="delivery: 2–4 week sprint -> MLOps cluster handoff"
          />
        }
      />

      <RuleColumns
        eyebrow="Specialized architecture tracks"
        title="Core engineering capabilities"
        items={[
          {
            tag: '01 · Retrieval',
            title: 'Production RAG architecture',
            body: 'Enterprise retrieval-augmented generation using hybrid vector-keyword search, semantic document chunking, and persistent storage.',
          },
          {
            tag: '02 · Orchestration',
            title: 'Autonomous AI agents',
            body: 'Multi-step reasoning loops, strict Pydantic tool-calling (MCP), and automated background execution with full audit logs.',
          },
          {
            tag: '03 · Sovereignty',
            title: 'Private LLM hosting',
            body: 'Domain-specific model fine-tuning (LoRA/QLoRA), air-gapped deployment, and low-latency token streaming inside your cloud.',
          },
        ]}
      />

      <FaqLedger
        eyebrow="Advisory FAQs"
        heading="Enterprise engagement questions"
        items={faqs}
      />

      <CtaBand
        title="Request an AI readiness audit for your engineering org"
        subtitle="Speak directly with our principal systems architects about VPC sizing, model weights, and integration timelines."
        primaryAction={{ label: 'Book technical consultation', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Explore LLM training pipeline', href: '/ai-solutions/llm-training' }}
      />
    </div>
  );
}
