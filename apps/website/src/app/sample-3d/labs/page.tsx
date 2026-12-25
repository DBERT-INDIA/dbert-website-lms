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
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'DBERT Labs — Open-Weights AI Research & Sovereign Benchmarks',
  description:
    'Peer-audited technical preprints, GGUF/AWQ quantization research, conformal prediction risk engines, and public Ollama open-weight releases.',
  robots: { index: false, follow: false },
};

const PREPRINTS = [
  {
    title: 'Deterministic Conformal Prediction for Low-Latency Time Series in Emerging Markets',
    meta: 'DBERT-TR-2026-04 · Aug 2026 · doi:10.5281/zenodo.dbert.2026.04',
    description:
      'Empirical evaluation of non-exchangeable conformal prediction bounds over high-volatility tick data streams shipped in production under Alkame Inc.',
    link: { label: 'Read publications ledger', href: '/labs/publications' },
  },
  {
    title: 'Parameter-Efficient LoRA Quantization for Offline-First Edge Classrooms',
    meta: 'DBERT-TR-2026-02 · Jun 2026 · doi:10.5281/zenodo.dbert.2026.02',
    description:
      'Compression benchmarks for 3B–8B parameter models running on commodity PCs without internet connectivity powering Gayatri AI classroom labs.',
    link: { label: 'Read research segments', href: '/labs/research' },
  },
];

export default function SampleLabsHubPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="DBERT Labs · Applied AI R&D Facility · Delhi NCR"
        title="Sovereign open-weights research backed by empirical benchmarks"
        description="We test conformal prediction bounds, offline edge quantization, and deterministic multi-agent topologies in real venture workloads — publishing reproducible codebases and Zenodo DOI preprints."
        primaryAction={{ label: 'Browse technical publications', href: '/labs/publications' }}
        secondaryAction={{ label: 'Explore open-source code', href: '/labs/opensource' }}
        trustItems={['Open-Weights on Ollama', 'Zenodo DOI Archive', 'Reproducible Benchmarks']}
        visual={
          <ProductPreviewFrame
            headerLeft="dbert-labs · telemetry stream"
            headerRight="8x RTX 4090 Cluster"
            rows={[
              { label: 'DBERT-TR-2026-04', value: '99.1% conformal tick coverage (Alkame)', accent: true },
              { label: 'Gayatri AI v1.4', value: '4-bit GGUF offline classroom weights' },
              { label: 'dbert-rag-eval', value: 'Automated citation & regression harness' },
              { label: 'Security Audit', value: '0 bytes external telemetry verified' },
            ]}
            codeLine="ollama run DBERT/DBERT_AI  ·  open weights registry"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Technical archive', value: 'Zenodo DOI', sub: 'open peer-style preprints & code' },
          { label: 'Quantization floor', value: '4-bit GGUF', sub: 'runs offline on consumer VRAM' },
          { label: 'External telemetry', value: '0 bytes', sub: 'sovereign VPC & air-gapped tested' },
          { label: 'Open repositories', value: 'Public', sub: 'MIT / forkable multi-agent harnesses' },
        ]}
      />

      <RuleColumns
        eyebrow="Lab Divisions"
        title="Four portals into DBERT open science"
        columns={2}
        items={[
          {
            tag: 'Track 01 · Investigations',
            title: 'Research Segments',
            body: 'Active R&D across stateful multi-agent routing topologies, QLoRA weight quantization, and hybrid BM25 + pgvector retrieval.',
            action: { label: 'Explore research segments', href: '/labs/research' },
          },
          {
            tag: 'Track 02 · Preprints',
            title: 'Technical Publications',
            body: 'Reproducible architecture briefs carrying exact LoRA hyperparameters, hardware VRAM traces, and Zenodo DOI citations.',
            action: { label: 'Browse publications', href: '/labs/publications' },
          },
          {
            tag: 'Track 03 · Open Repositories',
            title: 'Open Source & Ollama Weights',
            body: 'Pull DBERT_AI quantized GGUF builds on Ollama or inspect live GitHub codebases backing Gayatri AI and our evaluation harnesses.',
            action: { label: 'Inspect open-source repos', href: '/labs/opensource' },
          },
          {
            tag: 'Track 04 · Academic Grants',
            title: 'Collaborate With DBERT Labs',
            body: 'Universities, researchers, and independent contributors can propose joint validation studies or open-source fellowships.',
            action: { label: 'Submit research proposal', href: '/labs/collaborate' },
          },
        ]}
      />

      <EditorialLedger
        eyebrow="Featured Technical Preprints"
        title="Recent Zenodo DOI research briefings"
        rows={PREPRINTS}
      />

      <CtaBand
        eyebrow="Propose A Joint Study"
        title="Collaborate with DBERT Labs on sovereign AI evaluation"
        subtitle="Academic labs and systems researchers receive direct access to benchmark datasets, hardware runs, and engineering reviewers."
        primaryAction={{ label: 'Submit collaboration proposal', href: '/labs/collaborate' }}
        secondaryAction={{ label: 'Meet lab leadership', href: '/about/team' }}
      />
    </div>
  );
}
