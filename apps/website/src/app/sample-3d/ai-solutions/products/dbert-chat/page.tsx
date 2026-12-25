import React from 'react';
import type { Metadata } from 'next';
import EnterpriseProductPage from '@/components/unslop/EnterpriseProductPage';

export const metadata: Metadata = {
  title: 'DBERT Chat — Enterprise Private RAG Gateway | DBERT',
  description:
    'Deploy localized conversational agent interfaces running over PostgreSQL pgvector inside private VPCs with zero external training leaks.',
  robots: { index: false, follow: false },
};

export default function SampleDbertChatPage() {
  return (
    <EnterpriseProductPage
      spec={{
        slug: 'dbert-chat',
        title: 'DBERT Chat',
        headline: 'Enterprise conversations — private, intelligent, isolated',
        description:
          'Deploy localized conversational AI running directly over enterprise databases and document archives. Enforce department token rate budgets with cryptographic data isolation and zero external model training leaks.',
        trustItems: ['100% DPDP Act 2023 Compliant', 'Customer VPC or Air-Gapped', '128K pgvector RAG'],
        previewHeader: 'dbert-chat · private rag gateway',
        previewStatus: 'SSE streaming active',
        previewRows: [
          { label: 'Vector Backend', value: 'PostgreSQL pgvector HNSW (<100ms)', accent: true },
          { label: 'Context Ceiling', value: '128,000 tokens recursive chunking' },
          { label: 'Rate Limiting', value: 'Distributed Redis token buckets / dept' },
          { label: 'Weights Runtime', value: 'Ollama / vLLM local containers' },
        ],
        stackLine: 'stack: Next.js SSE · Redis Token Buckets · pgvector · vLLM',
        stats: [
          { label: 'Context window', value: '128K', sub: 'hybrid chunking & semantic reranking' },
          { label: 'Retrieval speed', value: '<100ms', sub: 'pgvector similarity lookup' },
          { label: 'Startup tier', value: '₹45,000', sub: 'monthly Indian VPC + 50 seats' },
          { label: 'Enterprise SLA', value: '99.9%', sub: 'dedicated Slack/WhatsApp support' },
        ],
        provenanceTitle: 'Hardened inside studio operations before licensing',
        provenanceSummary:
          'Built to let DBERT engineering squads query monorepos, security rules, and architectural specs internally without leaking proprietary context to external chatbots.',
        capabilities: [
          {
            title: '01 · Zero-Leak Private Container Deployment',
            meta: 'DPDP Act & Financial Governance',
            description:
              'Runs inside your isolated cloud VPC or on-premises GPU workstations — zero prompts touch third-party commercial SaaS training servers.',
            spec: '0 bytes egress',
          },
          {
            title: '02 · PostgreSQL pgvector Hybrid RAG',
            meta: '128K Context Retrieval',
            description:
              'Combines recursive document chunking, pgvector cosine indexing, and score reranking for cited sub-100ms factual enterprise answers.',
            spec: '<100ms query latency',
          },
          {
            title: '03 · Bilateral Redis Token Budgeting',
            meta: 'Quota Protection',
            description:
              'Per-department and per-seat Redis rate buckets eliminate surprise compute bursts and keep GPU VRAM memory balanced across teams.',
            spec: 'Predictable OPEX',
          },
        ],
        tiers: [
          {
            tag: 'Startup Managed Cloud · ₹45,000 / mo',
            title: 'Indian VPC Hosting',
            body: '50 seat licenses, up to 500,000 embedding queries/mo, managed PostgreSQL pgvector, encrypted daily snapshots, business-hour SLA.',
            action: { label: 'Request startup tier', href: '#demo-request' },
          },
          {
            tag: 'Enterprise Air-Gapped · ₹1,20,000 / mo',
            title: 'Zero-Telemetry Bare Metal',
            body: 'Unlimited local inference & embeddings via Ollama/vLLM directly on corporate servers or private cloud hardware with 24/7 engineering SLA.',
            action: { label: 'Request enterprise tier', href: '#demo-request' },
          },
          {
            tag: 'Venture Studio Custom · Custom Scope',
            title: 'Domain LoRA + Equity Option',
            body: 'Fine-tuned corporate weights, SAML/SSO adapters, SQL connectors, or integrated venture studio co-development.',
            action: { label: 'Discuss custom scope', href: '/about/contact' },
          },
        ],
        ventureTeamSlug: 'dbert-chat',
        related: [
          {
            tag: 'Complement 01',
            title: 'Document AI Extraction',
            body: 'Parse invoices, scanned contracts, and PDFs cleanly into validated JSON before indexing into pgvector.',
            href: '/ai-solutions/products/document-ai',
            cta: 'Inspect Document AI',
          },
          {
            tag: 'Complement 02',
            title: 'Private LLM Hosting India',
            body: 'Inspect INR hardware costs for dedicated T4, A10G, RTX 4090, and RTX 6000 Ada clusters.',
            href: '/ai-solutions/llm-training/private-hosting',
            cta: 'Inspect hosting tiers',
          },
          {
            tag: 'Complement 03',
            title: 'Hiring Automation Suite',
            body: 'Automate developer Git code reviews and unstructured PDF portfolio scoring.',
            href: '/ai-solutions/products/hiring-automation-suite',
            cta: 'Inspect Hiring Suite',
          },
        ],
        faqs: [
          {
            question: 'How does DBERT Chat prevent third-party training leaks?',
            answer:
              'DBERT Chat runs exclusively inside your private container network or VPC; zero customer prompts reach OpenAI, Anthropic, or external telemetry APIs.',
          },
          {
            question: 'What is the maximum retrieval context supported?',
            answer:
              'Hybrid recursive chunking + pgvector reranking supports configurable threads up to 128,000 tokens with sub-100ms vector lookup.',
          },
          {
            question: 'Can we self-host on local corporate GPU hardware?',
            answer:
              'Yes. We ship pre-configured Docker bundles tuned for localized vLLM and Ollama weights execution on NVIDIA RTX workstations or datacenter racks.',
          },
        ],
      }}
    />
  );
}
