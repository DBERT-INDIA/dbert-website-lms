import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  RuleColumns,
  EditorialLedger,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Sovereign Enterprise AI Solutions & Private LLM Infrastructure | DBERT',
  description:
    'Private VPC SaaS products, custom LoRA/QLoRA fine-tuning, and sovereign Indian GPU hosting with zero third-party API token leakage.',
  robots: { index: false, follow: false },
};

const SAAS_PRODUCTS = [
  {
    title: 'DBERT Chat',
    meta: '₹45,000/mo · Enterprise RAG',
    description:
      'Private conversational workspace over internal PostgreSQL pgvector indices with 128k context retrieval and department token rate budgets.',
    spec: '0 KB external egress',
    link: { label: 'Inspect DBERT Chat', href: '/ai-solutions/products/dbert-chat' },
  },
  {
    title: 'Document AI',
    meta: '₹35,000/mo · OCR & Schema JSON',
    description:
      'Ingests invoices, contracts, and MSME tax registers directly into Pydantic-validated JSON payloads with mathematical balance reconciliation.',
    spec: '800ms–1.5s / page',
    link: { label: 'Inspect Document AI', href: '/ai-solutions/products/document-ai' },
  },
  {
    title: 'Certificate Verification API',
    meta: '₹25,000/mo · Zero-Trust Security',
    description:
      'Cryptographic SHA-256 and UUID REST gateway enabling HR teams and universities to verify credentials and embed lookup widgets.',
    spec: 'Sub-25ms validation',
    link: { label: 'Inspect Verification API', href: '/ai-solutions/products/certificate-verification-api' },
  },
  {
    title: 'Hiring Automation Suite',
    meta: '₹40,000/mo · Git & CV Scoring',
    description:
      'Audits developer Git repositories, commit velocity, and semantic AST patterns alongside unstructured PDF resume scoring.',
    spec: 'AST plagiarism checks',
    link: { label: 'Inspect Hiring Suite', href: '/ai-solutions/products/hiring-automation-suite' },
  },
  {
    title: 'Intern Management System',
    meta: '₹30,000/mo · Workforce OS',
    description:
      'Coordinates student GitHub PR milestones, mentor review queues, stipend release gates, and automated SHA-256 LOR issuance.',
    spec: 'Powers lms.dbert.in',
    link: { label: 'Inspect Intern Portal', href: '/ai-solutions/products/intern-management-system' },
  },
];

const FAQS = [
  {
    question: 'Why run a sovereign private VPC cluster instead of commercial cloud LLM APIs?',
    answer:
      'Public vendor APIs incur escalating per-token billing, unpredictable tail latency, and third-party data egress risks under DPDP Act, RBI, and MeitY guidelines. A sovereign vLLM/Ollama GPU cluster keeps every prompt inside your firewall at fixed monthly compute pricing (₹0 per token).',
  },
  {
    question: 'Were these commercial platforms validated on real operational workloads first?',
    answer:
      'Yes. Every SaaS module in our catalog was first engineered to run DBERT’s own venture studio audits, invoice parsing, candidate vetting, and LMS cohorts before being packaged for enterprise customers.',
  },
  {
    question: 'Can we run DBERT_AI or custom LoRA adapters completely air-gapped on premises?',
    answer:
      'Yes. We compile custom fine-tuned checkpoints into 4-bit and 8-bit GGUF/AWQ containers so your engineering team can execute deterministic local inference on RTX 4090, RTX 6000 Ada, or H100 hardware.',
  },
];

export default function SampleAiSolutionsPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="03 / Inside Sovereign Enterprise AI"
        title="Zero third-party API wrappers. 100% private infrastructure."
        description="Deploy battle-tested enterprise SaaS, custom fine-tuned LoRA weights, and private GPU inference clusters directly inside Indian cloud VPCs or on-premises hardware."
        primaryAction={{ label: 'Book technical consultation', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Explore 5 enterprise products', href: '/ai-solutions/products' }}
        trustItems={['0.00 KB External Egress', 'DPDP Act Compliant', 'Open-Weights First']}
        visual={
          <ProductPreviewFrame
            headerLeft="sovereign-vpc · inference topology"
            headerRight="0 KB external leakage"
            rows={[
              { label: '01 · Ingestion & PII Scrub', value: 'PDFs & SQL records sanitized pre-embedding', accent: true },
              { label: '02 · HNSW Vector Index', value: 'PostgreSQL pgvector sub-10ms internal query' },
              { label: '03 · Local Weight Inference', value: 'DBERT_AI / vLLM on private Indian GPUs' },
              { label: 'Commercial Token Cost', value: '₹0 / token (vs ~₹12.4L/mo cloud APIs)' },
            ]}
            codeLine="ollama run DBERT/DBERT_AI  ·  >= 8GB Unified VRAM"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Cloud API alternative', value: '₹12.4L+', sub: 'est/mo at 10M tokens/day third-party SaaS' },
          { label: 'Sovereign cluster', value: '₹0/tok', sub: 'fixed compute cost, unlimited internal queries' },
          { label: 'External data egress', value: '0.00 KB', sub: 'RBI / MeitY / DPDP compliant isolation' },
          { label: 'Inference speed', value: '<50ms', sub: 'deterministic local runtime latency' },
        ]}
        footnote="Economics calculated on 10M tokens/day comparing commercial proprietary API billing vs fixed Mumbai VPC / on-premises GPU reservations."
      />

      <EditorialLedger
        eyebrow="Products We Run Internally First"
        title="Five sovereign enterprise SaaS platforms"
        action={{ label: 'Full product catalog', href: '/ai-solutions/products' }}
        rows={SAAS_PRODUCTS}
      />

      <RuleColumns
        eyebrow="How We Partner With Engineering Teams"
        title="Three engagement tracks from audit to sovereign hosting"
        columns={3}
        items={[
          {
            tag: 'Track 01 · Advisory Sprint',
            title: 'Strategic AI Consultation',
            body: '10-day codebase, RAG retrieval, and GPU economics blueprint sprint (₹35,000 flat fee) led directly by systems architects.',
            action: { label: 'Book consultation', href: '/ai-solutions/consultation' },
          },
          {
            tag: 'Track 02 · Fine-Tuning',
            title: 'Custom LLM Training',
            body: '5-stage data sanitization, LoRA/QLoRA training loops, regression benchmarking, and 4-bit GGUF/AWQ compilation.',
            action: { label: 'Inspect 5-stage pipeline', href: '/ai-solutions/llm-training/pipeline' },
          },
          {
            tag: 'Track 03 · Open Model',
            title: 'DBERT_AI & Private Hosting',
            body: 'Pull our quantized open-weights model on Ollama or deploy dedicated Mumbai AWS / air-gapped server racks.',
            action: { label: 'Inspect hosting benchmarks', href: '/ai-solutions/llm-training/private-hosting' },
          },
        ]}
      />

      <DisclosureNote label="Open Model Specification · DBERT_AI on Ollama">
        Pull quantized open weights engineered for deterministic JSON schema adherence and multi-agent routing at ollama.com/DBERT/DBERT_AI — zero commercial inference royalties.
      </DisclosureNote>

      <FaqLedger
        eyebrow="Answers for Security & Engineering Teams"
        heading="Sovereign VPC, compliance & deployment answers"
        items={FAQS}
      />

      <CtaBand
        eyebrow="Move Beyond Prototypes"
        title="Audit your AI workloads with an active systems architect"
        subtitle="Scope your latency targets, hardware memory footprint, and DPDP data boundaries before committing GPU spend."
        primaryAction={{ label: 'Book technical consultation', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'View startup incubation track', href: '/startups' }}
      />
    </div>
  );
}
