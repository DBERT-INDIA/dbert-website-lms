import React from 'react';
import type { Metadata } from 'next';
import VerifiedPRShowcase from '@/components/programs/VerifiedPRShowcase';
import {
  UnslopHero,
  ProductPreviewFrame,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Open Source Repositories & Public Model Weights | DBERT Labs',
  description:
    'Explore open-weights releases on Ollama (DBERT_AI), Gayatri AI offline classroom modules, and verified intern pull requests.',
  robots: { index: false, follow: false },
};

const OPEN_REPOS = [
  {
    title: 'DBERT_AI Custom Open-Weights Model',
    meta: 'Ollama Registry · 4-bit / 5-bit GGUF',
    description:
      'Quantized weights tuned strictly for deterministic JSON schema formatting, code audits, and low-VRAM edge servers with zero recurring API charges.',
    spec: 'ollama run DBERT/DBERT_AI',
    link: { label: 'Pull on Ollama ->', href: 'https://ollama.com/DBERT/DBERT_AI' },
  },
  {
    title: 'Gayatri AI Offline Classroom Framework',
    meta: 'GitHub Open Source · Multi-Agent EdTech',
    description:
      'Modular Python agents, concept graphs, and offline simulation runtimes built for local classrooms running without commercial cloud token spend.',
    spec: '10+ schools deployed',
    link: { label: 'View Gayatri-Demo ->', href: 'https://github.com/Gayatri-Education/Gayatri-Demo' },
  },
  {
    title: 'Alkame NIFTY-50 Educational Conformal Harness',
    meta: 'GitHub Open Research · Split Conformal',
    description:
      'Pre-registered walk-forward validation harness testing calibrated market intelligence confidence intervals vs Microsoft Qlib baselines.',
    spec: 'Walk-forward open code',
    link: { label: 'View Alkame repo ->', href: 'https://github.com/Alkameinc/alkame-nifty-50-educational/' },
  },
];

export default function SampleLabsOpensourcePage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="§ 01 — Open Source Repositories · Public Weights"
        title="Building in the open, shipping inspectable code"
        description="Developer ecosystems advance fastest when architectures, fine-tuned weights, and container setups remain inspectable. Explore public DBERT checkpoints and verified student pull requests."
        primaryAction={{ label: 'Pull DBERT_AI on Ollama ->', href: 'https://ollama.com/DBERT/DBERT_AI' }}
        secondaryAction={{ label: 'Read Zenodo preprints', href: '/labs/publications' }}
        trustItems={['GGUF Open Checkpoints', 'Audit-Ready Pull Requests', 'Zero Telemetry Weights']}
        visual={
          <ProductPreviewFrame
            headerLeft="opensource · public weights & repos"
            headerRight="MIT / Open Access"
            rows={[
              { label: 'Ollama Model', value: 'DBERT/DBERT_AI (4-bit/5-bit GGUF)', accent: true },
              { label: 'EdTech Suite', value: 'Gayatri-Education/Gayatri-Demo' },
              { label: 'Quant Research', value: 'Alkameinc/alkame-nifty-50-educational' },
              { label: 'Proof Standard', value: 'Live merged Fellowship PR showcase below' },
            ]}
            codeLine="github mentor: https://github.com/ainabhinavsharma"
          />
        }
      />

      <EditorialLedger
        eyebrow="Public Code & Open-Weights Releases"
        title="Fork, evaluate, and run locally"
        rows={OPEN_REPOS}
      />

      <section className={styles.section} aria-label="Verified pull request showcase">
        <h2 className={styles.headingLg}>Verified Production Pull Requests</h2>
        <p className={styles.subtitle}>
          Sample audited engineering PRs merged into real open-source and portfolio venture codebases.
        </p>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <VerifiedPRShowcase limit={4} heading="Merged Intern & Fellow Pull Requests" />
        </div>
      </section>

      <CtaBand
        eyebrow="Contribute Code"
        title="Ship pull requests directly onto open DBERT venture repos"
        subtitle="Apply for the 2-month Applied Fellowship or propose a joint open-source study."
        primaryAction={{ label: 'Explore Fellowship tracks', href: '/learners/courses' }}
        secondaryAction={{ label: 'Submit collaboration inquiry', href: '/labs/collaborate' }}
      />
    </div>
  );
}
