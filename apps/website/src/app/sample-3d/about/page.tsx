import React from 'react';
import { pageMetadata } from '@/lib/seo';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  RuleColumns,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/about');

export default function SampleAboutPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Digital Blinc Education Research And Technology · Delhi NCR"
        title="Applied AI incubation, sovereign software & engineering fellowships"
        description="DBERT is an MSME-registered technical venture studio engineering live AI products, co-developing early-stage startups for equity, and training engineers on production repositories."
        primaryAction={{ label: 'Meet technical leadership', href: '/about/team' }}
        secondaryAction={{ label: 'Audit MSME credentials', href: '/about/credentials' }}
        trustItems={['UDYAM-UP-29-0109046', '100% Remote Studio', 'Delhi NCR']}
        visual={
          <ProductPreviewFrame
            headerLeft="dbert-studio · operations telemetry"
            headerRight="Studio active"
            rows={[
              { label: '09:35 · Studio Monorepo', value: '14 PRs merged across 4 ventures', accent: true },
              { label: '09:40 · Architecture Audit', value: '2 pre-seed founder teams aligned' },
              { label: '09:44 · Custom vLLM Engine', value: 'Hindi & Tamil weights quantized' },
              { label: '09:48 · Credential Registry', value: '1,204 UUIDs verified on /verify' },
            ]}
            codeLine="stack: Next.js 16 · PostgreSQL · PyTorch · pgvector"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Legal status', value: 'MSME', sub: 'Govt. of India recognized' },
          { label: 'Codebase ownership', value: '100%', sub: 'retained by founders' },
          { label: 'Verified fellows', value: '465+', sub: 'public UUID directory' },
          { label: 'Response policy', value: '100%', sub: 'human reply on every app' },
        ]}
      />

      <RuleColumns
        eyebrow="The DBERT technical flywheel"
        title="Three integrated studio pillars"
        subtitle="Each division strengthens the next: fellows ship real startup code, and startup problems harden our commercial SaaS."
        items={[
          {
            tag: 'Pillar 01 · Venture Studio',
            title: 'Incubate startups',
            body: 'We partner with technical founders, architect and write core production code, and share equity risk (2–8%) instead of charging agency retainers.',
            action: { label: 'See incubation model', href: '/startups' },
          },
          {
            tag: 'Pillar 02 · Sovereign AI',
            title: 'Enterprise SaaS',
            body: 'Battle-tested software tools born out of our own operational scale challenges—ready for private VPC deployment.',
            action: { label: 'Browse products', href: '/ai-solutions' },
          },
          {
            tag: 'Pillar 03 · Engineering Ladder',
            title: 'Train engineers',
            body: 'A four-stage progression turning learners into verified production builders contributing pull requests to active venture repos.',
            action: { label: 'Explore ladder', href: '/learners' },
          },
        ]}
      />

      <EditorialLedger
        eyebrow="Core divisions"
        title="How DBERT operates across four specialized teams"
        rows={[
          {
            title: '1. For Startups',
            meta: '2–8% Equity Co-Dev',
            description:
              'Product architecture consultation, developer matching, compute seed grants (₹50K–₹5L), and containerized AI setups.',
            link: { label: 'Startups hub', href: '/startups' },
          },
          {
            title: '2. For Learners',
            meta: 'Launchpad · Accelerate · Fellowship',
            description:
              'Structured engineering ladders, 11 domain tracks, mock interview boards, resume audits, and live repo placements.',
            link: { label: 'Learners hub', href: '/learners' },
          },
          {
            title: '3. AI Solutions & SaaS',
            meta: 'Self-hosted VPC',
            description:
              'Custom fine-tuned model weights, document OCR pipelines, validator APIs, and our local open-weights LLM (DBERT_AI).',
            link: { label: 'AI solutions', href: '/ai-solutions' },
          },
          {
            title: '4. DBERT Labs Research',
            meta: 'Open Source',
            description:
              'Multi-agent orchestration libraries, edge model weight quantization, technical publications, and academic collaborations.',
            link: { label: 'Explore labs', href: '/labs' },
          },
        ]}
      />

      <CtaBand
        title="Verify our entity or work with our engineers"
        subtitle="Inspect statutory MSME registration UDYAM-UP-29-0109046, meet the engineering team, or reach out directly."
        primaryAction={{ label: 'Contact DBERT', href: '/about/contact' }}
        secondaryAction={{ label: 'Inspect verified facts', href: '/facts' }}
      />
    </div>
  );
}
