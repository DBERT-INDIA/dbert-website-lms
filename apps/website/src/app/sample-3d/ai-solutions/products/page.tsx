import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Commercial AI Products Suite & Sovereign SaaS Systems | DBERT',
  description:
    'Five production-hardened sovereign AI platforms — DBERT Chat, Document AI, Certificate Verification API, Hiring Automation, and Intern Management System.',
  robots: { index: false, follow: false },
};

const PRODUCTS = [
  {
    title: '01 · DBERT Chat',
    meta: 'Enterprise NLP · From ₹45,000/mo',
    description:
      'Conversational agent gateway with PostgreSQL pgvector RAG matching, 128k context retrieval, department token rate limits, and 100% localized VPC weight execution.',
    spec: '0 KB external egress',
    link: { label: 'Inspect DBERT Chat', href: '/ai-solutions/products/dbert-chat' },
  },
  {
    title: '02 · Document AI',
    meta: 'OCR & Vision RAG · From ₹35,000/mo',
    description:
      'Extracts invoices, PDF contracts, and MSME audit sheets into Pydantic-validated JSON payloads with mathematical balance checks and webhook delivery.',
    spec: '800ms–1.5s / page',
    link: { label: 'Inspect Document AI', href: '/ai-solutions/products/document-ai' },
  },
  {
    title: '03 · Certificate Verification API',
    meta: 'Zero-Trust Security · From ₹25,000/mo',
    description:
      'Cryptographic SHA-256 & UUID REST API + HTML widgets enabling staffing portals and institutions to authenticate credentials and LORs in milliseconds.',
    spec: 'Sub-25ms response',
    link: { label: 'Inspect Verification API', href: '/ai-solutions/products/certificate-verification-api' },
  },
  {
    title: '04 · Hiring Automation Suite',
    meta: 'Talent & HR Tech · From ₹40,000/mo',
    description:
      'Audits developer Git repositories, commit hygiene, and AST plagiarism indicators alongside semantic PDF CV parsing and HRIS/Slack webhooks.',
    spec: 'Up to 1,500 audits/mo',
    link: { label: 'Inspect Hiring Suite', href: '/ai-solutions/products/hiring-automation-suite' },
  },
  {
    title: '05 · Intern Management System',
    meta: 'Workforce OS · From ₹30,000/mo',
    description:
      'Industrial training platform tracking student PR commits, mentor review queues, stipend release gates, and automated verifiable completion certificates.',
    spec: 'Runs lms.dbert.in',
    link: { label: 'Inspect Intern Portal', href: '/ai-solutions/products/intern-management-system' },
  },
];

const FAQS = [
  {
    question: 'Are DBERT AI products deployed on public clouds or private local servers?',
    answer:
      'All five systems ship as Dockerized container bundles deployable into your private AWS Mumbai VPC, bare-metal GPU rack, or air-gapped on-premises network behind Nginx reverse proxies.',
  },
  {
    question: 'How do these differ from API wrappers around OpenAI or Anthropic?',
    answer:
      'Wrappers transmit unencrypted corporate prompts externally and expose clients to token billing escalation. Our suite executes open-weights models internally via vLLM and Ollama with zero third-party telemetry.',
  },
  {
    question: 'Do admitted Venture Studio startups get access to these SaaS platforms?',
    answer:
      'Yes. Admitted founders integrate modules like Document AI, DBERT Chat, and Certificate Verification directly into incubated repositories under our bilateral equity agreement.',
  },
];

export default function SampleProductsCatalogPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Commercial Sovereign SaaS Catalog · Zero Third-Party Wrappers"
        title="Five production AI systems built internally, ready for your VPC"
        description="Every platform in our catalog solved operational bottlenecks inside DBERT Venture Studio and DBERT LMS before opening for enterprise licensing."
        primaryAction={{ label: 'Book deployment consultation', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Inspect sovereign hosting', href: '/ai-solutions/llm-training/private-hosting' }}
        trustItems={['5 Production Modules', 'Docker / Private VPC', '99.9% Enterprise SLA']}
        visual={
          <ProductPreviewFrame
            headerLeft="dbert-saas · production catalog"
            headerRight="5 Active Platforms"
            rows={[
              { label: 'DBERT Chat', value: 'Private 128k pgvector RAG workspace', accent: true },
              { label: 'Document AI', value: 'Validated invoice & contract JSON extraction' },
              { label: 'Verification API', value: 'SHA-256 credential authentication gateway' },
              { label: 'Hiring & Intern OS', value: 'Git repo audits & cohort workflow automation' },
            ]}
            codeLine="license: Docker VPC · Bare-Metal GGUF/vLLM · Zero token fees"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Enterprise uptime', value: '99.9%', sub: 'SLA across managed India VPC rollouts' },
          { label: 'Token billing leakage', value: '0%', sub: 'executed locally via Ollama & vLLM' },
          { label: 'External training egress', value: '0.00 KB', sub: 'DPDP Act compliant VPC isolation' },
          { label: 'Customization', value: 'Full LoRA', sub: 'white-label UI, SAML/SSO & pgvector' },
        ]}
      />

      <EditorialLedger
        eyebrow="Full Enterprise Suite"
        title="Inspect architecture, SLAs & pricing tiers by platform"
        rows={PRODUCTS}
      />

      <RuleColumns
        eyebrow="Deployment & Ownership Guarantees"
        title="What every commercial tier includes"
        columns={3}
        items={[
          {
            tag: 'Security · 01',
            title: 'Encrypted at Rest & Transit',
            body: 'Isolated PostgreSQL pgvector clusters, encrypted daily snapshots, RBAC firewalling, and bilateral Indian MSME data agreements.',
          },
          {
            tag: 'Telemetry · 02',
            title: 'Prometheus & Grafana MLOps',
            body: 'Live dashboards exposing VRAM consumption, token queue depth, inference speeds, and extraction schema pass rates.',
          },
          {
            tag: 'Customization · 03',
            title: 'Domain LoRA Fine-Tuning',
            body: 'Connect any SaaS deployment to our 5-stage fine-tuning pipeline to encode specialized domain rules directly into model weights.',
            action: { label: 'Inspect pipeline', href: '/ai-solutions/llm-training/pipeline' },
          },
        ]}
      />

      <FaqLedger
        eyebrow="Commercial Licensing FAQ"
        heading="Deployment options, white-labeling & SLA coverage"
        items={FAQS}
      />

      <CtaBand
        eyebrow="Ready For Live Demo?"
        title="Walk through any module on private infrastructure with an architect"
        subtitle="Compare startup managed cloud vs air-gapped on-premises licensing for your team size."
        primaryAction={{ label: 'Book technical consultation', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Run DBERT_AI locally', href: '/ai-solutions/llm-training/dbert-ai' }}
      />
    </div>
  );
}
