import React from 'react';
import type { Metadata } from 'next';
import {
  UnslopHero,
  ProductPreviewFrame,
  EditorialLedger,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Technical Publications & Zenodo DOI Citations | DBERT Labs',
  description:
    'Reproducible engineering briefs detailing local LLM VRAM compression telemetry, multi-agent communication schemas, and Zenodo DOI citations.',
  robots: { index: false, follow: false },
};

const BRIEFS = [
  {
    title: 'TR-2026-04 · Optimizing Local LLM Performance on Edge Devices & Consumer VRAM',
    meta: 'Rank (r=8, a=16) · 4/5/8-bit GGUF · DOI: 10.5281/zenodo.dbert.2026.004',
    description:
      'Details LoRA tuning mechanics, dynamic KV caching, and token-per-second memory metrics across Apple Silicon M1/M2 Max and NVIDIA RTX 4090 targets powering DBERT_AI.',
    spec: 'Abhinav Sharma · PI',
    link: { label: 'Verify team credentials', href: '/about/team' },
  },
  {
    title: 'TR-2026-05 · Deterministic Multi-Agent Communication Schemas inside Sandboxes',
    meta: 'LangGraph · Linux cgroups · JSON Enforcers',
    description:
      'Compares sequential pipelines against directed cyclic graphs, analyzes context degradation under nested calls, and specifies container cgroup memory guardrails.',
    spec: 'Verified Lab Brief',
    link: { label: 'Explore open source repos', href: '/labs/opensource' },
  },
  {
    title: 'DBERT-TR-2026-02 · LoRA Quantization for Offline-First Edge Classrooms',
    meta: '3B–8B Edge Weights · doi:10.5281/zenodo.dbert.2026.02',
    description:
      'Benchmarks zero-connectivity deployment parameters enabling classroom desktop simulation of pedagogical agent graphs in Gayatri AI schools.',
    spec: 'Deployed in 10+ schools',
    link: { label: 'Inspect Gayatri AI study', href: '/startups/portfolio/gayatri-ai' },
  },
];

export default function SampleLabsPublicationsPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="§ 04 — Research Briefings · Reproducible Archive"
        title="Ideas worth publishing, systems worth auditing"
        description="Engineering briefs and Zenodo DOI preprints documenting complete LoRA hyperparameters, VRAM telemetry, container hardening rules, and open-weights configurations."
        primaryAction={{ label: 'Explore open-source code', href: '/labs/opensource' }}
        secondaryAction={{ label: 'Inspect research tracks', href: '/labs/research' }}
        trustItems={['Complete Hyperparameters', 'Zenodo DOI Archive', 'Zero Secret Telemetry']}
        visual={
          <ProductPreviewFrame
            headerLeft="publications · TR-2026 archive"
            headerRight="DOI indexed"
            rows={[
              { label: 'TR-2026-04', value: 'Consumer VRAM quantization heuristics', accent: true },
              { label: 'TR-2026-05', value: 'Sandboxed cyclic multi-agent schemas' },
              { label: 'TR-2026-02', value: 'Offline 3B–8B classroom quantization' },
              { label: 'Investigator', value: 'Abhinav Sharma (Founder & CTO)' },
            ]}
            codeLine="citation: Sharma, A., & DBERT Labs Research Staff (2026)"
          />
        }
      />

      <EditorialLedger
        eyebrow="Published Technical Briefs & Citations"
        title="Full citation register with experimental specs"
        rows={BRIEFS}
      />

      <DisclosureNote label="Academic Citation (DOI / Scholar)">
        Sharma, A., &amp; DBERT Labs Research Staff (2026). &ldquo;Optimizing Local LLM Performance and Quantization Heuristics on Edge Compute Architectures.&rdquo; DBERT AI Systems Technical Archive, TR-2026-04. DOI: 10.5281/zenodo.dbert.2026.004
      </DisclosureNote>

      <CtaBand
        eyebrow="Replicate Or Extend A Study"
        title="Pull open weights or propose a peer validation study"
        subtitle="Inspect public code repositories or collaborate directly with our engineering staff."
        primaryAction={{ label: 'Collaborate with labs', href: '/labs/collaborate' }}
        secondaryAction={{ label: 'Open engineering blog', href: '/blog' }}
      />
    </div>
  );
}
