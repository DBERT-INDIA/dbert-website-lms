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
  title: 'Sovereign Private LLM Hosting & On-Prem GPU Infrastructure India | DBERT',
  description:
    'Deploy private fine-tuned LLMs across AWS Mumbai VPCs or air-gapped on-premises GPU racks with transparent INR hardware benchmarks.',
  robots: { index: false, follow: false },
};

const HOSTING_TIERS = [
  {
    title: 'Tier 1 · Departmental Pilot (4–15 Concurrent Users)',
    meta: '₹38,000 – ₹55,000 / mo · ₹0 Token Cost',
    description:
      'AWS AP-South-1 (Mumbai) g4dn.xlarge (NVIDIA T4) or local workstation with single RTX 4090 24GB for internal RAG & document parsing.',
    spec: 'Unlimited queries',
  },
  {
    title: 'Tier 2 · Sovereign Enterprise Production (50–250 Users)',
    meta: '₹1,45,000 – ₹2,80,000 / mo · ₹0 Token Cost',
    description:
      'Multi-GPU AWS g5.2xlarge / g5.4xlarge cluster (A10G Tensor Core) running automated vLLM container inference behind hardened Nginx gateways.',
    spec: 'HA cluster scaling',
  },
  {
    title: 'Tier 3 · Dedicated On-Premises Rack (Air-Gapped)',
    meta: '₹6,50,000+ One-Time CapEx · ₹0 Token Cost',
    description:
      'Dual NVIDIA RTX 6000 Ada (96GB VRAM) or H100 PCIe local enclosures with internal pgvector/Milvus array for defense, fintech, and legal data.',
    spec: '0 KB WAN exposure',
  },
];

const FAQS = [
  {
    question: 'Why is fixed private GPU hosting cheaper than third-party APIs at scale?',
    answer:
      'Metered external APIs scale linearly with every document token and multi-turn system prompt. Once daily query volume reaches production workflows, dedicated AWS Mumbai GPU instances or local RTX servers flatten spend permanently to ₹0 per token.',
  },
  {
    question: 'How does sovereign hosting enforce DPDP Act compliance?',
    answer:
      'All parsing, vector embeddings, and inference execution remain strictly inside your VPC subnet or air-gapped datacenter under Indian MSME agreements — zero user data touches external vendor servers.',
  },
  {
    question: 'Do venture studio startups receive GPU infrastructure subsidies?',
    answer:
      'Yes. Admitted incubated startups qualify for non-dilutive compute grants (₹50,000 to ₹5,00,000) specifically earmarked for early GPU and vector cluster infrastructure.',
  },
];

export default function SamplePrivateHostingPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Sovereign LLM Infrastructure · India Regions & On-Premises"
        title="Private LLM hosting with zero external dependencies"
        description="Deploy fine-tuned open-weights models inside isolated Indian cloud availability zones (AWS Mumbai / GCP Delhi) or air-gapped on-premises GPU racks."
        primaryAction={{ label: 'Book infrastructure scoping', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Inspect DBERT_AI model', href: '/ai-solutions/llm-training/dbert-ai' }}
        trustItems={['AWS Mumbai / GCP Delhi', 'Air-Gapped On-Prem Option', 'DPDP Act Compliant']}
        visual={
          <ProductPreviewFrame
            headerLeft="infra-india · sovereign cluster tiers"
            headerRight="₹0.00 per token"
            rows={[
              { label: 'Tier 1 · Dept Pilot', value: '₹38K–₹55K/mo (T4 / Single RTX 4090)', accent: true },
              { label: 'Tier 2 · Prod VPC', value: '₹1.45L–₹2.8L/mo (A10G vLLM cluster)' },
              { label: 'Tier 3 · On-Prem Rack', value: '₹6.5L+ CapEx (Dual RTX 6000 Ada)' },
              { label: 'Prometheus Telemetry', value: 'VRAM · TTFT · Queue & Drift alerts' },
            ]}
            codeLine="policy: 0 bytes external egress · Nginx mutual-TLS gateway"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Pilot monthly cost', value: '₹38K+', sub: 'AWS Mumbai T4 or local RTX 4090 pod' },
          { label: 'Production cluster', value: '₹1.45L+', sub: '50–250 concurrent users via vLLM' },
          { label: 'Recurring token fee', value: '₹0.00', sub: 'unlimited internal inference volume' },
          { label: 'Startup seed grant', value: '₹50K–₹5L', sub: 'non-dilutive compute for studio ventures' },
        ]}
      />

      <EditorialLedger
        eyebrow="Transparent India Infrastructure Benchmarks"
        title="Sovereign cloud vs dedicated bare-metal rack breakdowns"
        subtitle="Published operational estimates calibrated to Indian availability zone pricing and local server hardware."
        rows={HOSTING_TIERS}
      />

      <RuleColumns
        eyebrow="Three Deployment Topologies"
        title="Matched to governance and latency ceilings"
        items={[
          {
            tag: 'Topology 01 · Indian Cloud VPC',
            title: 'AWS Mumbai & GCP Delhi',
            body: 'Harden G4dn/G5 GPU instance groups inside strict VPC security rules with encrypted EBS stores and automated fallback triggers.',
          },
          {
            tag: 'Topology 02 · On-Premises Hardware',
            title: 'Air-Gapped Office Enclosures',
            body: 'Ship pre-hardened Docker runtime images running GGUF/vLLM over local RTX 4090 or RTX 6000 Ada nodes with zero WAN egress.',
          },
          {
            tag: 'Topology 03 · MLOps Telemetry',
            title: 'Live Prometheus & Grafana',
            body: 'Monitor VRAM utilization, thermal headroom, time-to-first-token (TTFT), and semantic drift dashboards from day one.',
          },
        ]}
      />

      <DisclosureNote label="Pricing Assumption Note">
        INR infrastructure figures reflect standard Q3 2026 Indian cloud reservation rates and hardware import estimates and are finalized during technical architecture scoping.
      </DisclosureNote>

      <FaqLedger
        eyebrow="Infrastructure FAQ"
        heading="Unit economics, DPDP compliance & hardware specs"
        items={FAQS}
      />

      <CtaBand
        eyebrow="Ready To Isolate Your AI Stack?"
        title="Get an exact hardware BOM and VPC migration blueprint"
        subtitle="Compare current monthly commercial API spend against a fixed sovereign GPU deployment."
        primaryAction={{ label: 'Book technical consultation', href: '/ai-solutions/consultation' }}
        secondaryAction={{ label: 'Explore enterprise SaaS suite', href: '/ai-solutions/products' }}
      />
    </div>
  );
}
