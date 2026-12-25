import React from 'react';
import { pageMetadata } from '@/lib/seo';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  ProductPreviewFrame,
  TimelineRail,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/startups/services/infrastructure');

const steps = [
  {
    num: '01',
    title: 'Compute audit & sizing',
    description:
      'Evaluate context window targets and query concurrency to size bare-metal GPU and VPC specs.',
    meta: 'Audit',
  },
  {
    num: '02',
    title: 'Private VPC & reverse proxy',
    description:
      'Configure isolated Virtual Private Clouds, Nginx reverse proxies, TLS termination, and zero-trust SSH.',
    meta: 'Hardening',
  },
  {
    num: '03',
    title: 'Containerized runtime setup',
    description:
      'Spin up Dockerized Ollama and vLLM runtimes, optimize HNSW pgvector indexes, and run burst load tests.',
    meta: 'Deploy',
  },
  {
    num: '04',
    title: 'Monitoring & snapshots',
    description:
      'Wire automated encrypted PostgreSQL backups and Prometheus/Grafana VRAM & latency alerts.',
    meta: '24/7 Ops',
  },
];

const faqs = [
  {
    question: 'Why deploy local open-weights serving instead of commercial cloud APIs?',
    answer:
      'Commercial APIs bring escalating per-token bills, arbitrary rate limits, and third-party data exposure. Local vLLM/Ollama serving inside your VPC ensures data sovereignty and predictable infrastructure cost.',
  },
  {
    question: 'Which cloud GPU platforms do you provision?',
    answer:
      'AWS EC2 (G4dn/G5/P4), GCP, RunPod bare-metal GPUs, and Lambda Labs—reducing compute spend by up to 60% via spot redundancy and right-sizing.',
  },
  {
    question: 'How do you tune vector databases for RAG retrieval?',
    answer:
      'Hardened PostgreSQL clusters with pgvector HNSW and IVFFlat indexes delivering sub-100ms semantic retrieval across millions of embeddings.',
  },
  {
    question: 'Is continuous monitoring and automated backup included?',
    answer:
      'Yes—daily encrypted PostgreSQL snapshots and Prometheus/Grafana dashboards tracking VRAM, throughput, and error rates.',
  },
];

export default function SampleInfrastructureServicePage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Venture Infrastructure Service · Sovereign VPC & GPUs"
        title="Deploy production AI at scale—reliably & securely"
        description="Eliminate commercial token dependencies. We engineer isolated VPC architectures, provision cost-optimized GPU clusters, and run local Ollama/vLLM weights with sub-100ms pgvector search."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Explore private hosting specs', href: '/ai-solutions/llm-training/private-hosting' }}
        trustItems={['AWS · GCP · RunPod', 'Ollama / vLLM', 'Sub-100ms pgvector']}
        visual={
          <ProductPreviewFrame
            headerLeft="vpc-infra · cluster blueprint"
            headerRight="Zero External Egress"
            rows={[
              { label: 'Inference Runtimes', value: 'vLLM · Ollama · Docker', accent: true },
              { label: 'Vector Index', value: 'PostgreSQL pgvector (HNSW)' },
              { label: 'Edge Security', value: 'Nginx TLS + Token-Bucket Limit' },
              { label: 'Cost Reduction', value: 'Up to 60% vs default APIs' },
            ]}
            codeLine="setup: bundled in equity incubation or ₹55,000 flat sprint"
          />
        }
      />

      <RuleColumns
        eyebrow="Infrastructure stack"
        title="Hardened cloud architecture from day one"
        items={[
          {
            tag: '01 · Local Runtimes',
            title: 'Private Ollama & vLLM clusters',
            body: 'Run quantized Llama-3, Qwen, or DBERT_AI weights inside dedicated VPC boundaries with zero external token leaks.',
          },
          {
            tag: '02 · Vector Persistence',
            title: 'HNSW pgvector clustering',
            body: 'Hybrid semantic + keyword retrieval engineered for sub-100ms queries over multi-million-row stores.',
          },
          {
            tag: '03 · Security Perimeter',
            title: 'Zero-trust Nginx & telemetry',
            body: 'Rate-limiting token buckets, automated encrypted snapshots, and real-time VRAM alerting.',
          },
        ]}
      />

      <TimelineRail
        eyebrow="Deployment sequence"
        title="From compute audit to hardened cluster"
        steps={steps}
      />

      <FaqLedger
        eyebrow="Infrastructure FAQs"
        heading="Cloud, GPU & security questions"
        items={faqs}
      />

      <CtaBand
        title="Ready to harden your AI server infrastructure?"
        subtitle="Bundle infrastructure setup into startup incubation or request a standalone VPC architecture audit."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Schedule consultation', href: '/ai-solutions/consultation' }}
      />
    </div>
  );
}
