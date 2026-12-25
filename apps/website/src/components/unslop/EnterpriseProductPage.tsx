import React from 'react';
import DemoRequestForm from '@/components/ui/DemoRequestForm';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import VentureSquadRoster from '@/components/unslop/VentureSquadRoster';
import styles from '@/components/unslop/unslop.module.css';

export interface ProductTierSpec {
  tag: string;
  title: string;
  body: string;
  action: { label: string; href: string };
}

export interface EnterpriseProductSpec {
  slug: string;
  title: string;
  headline: string;
  description: string;
  trustItems: string[];
  previewHeader: string;
  previewStatus: string;
  previewRows: { label: string; value: string; accent?: boolean }[];
  stackLine: string;
  stats: { label: string; value: string; sub: string }[];
  provenanceTitle: string;
  provenanceSummary: string;
  capabilities: {
    title: string;
    meta: string;
    description: string;
    spec?: string;
  }[];
  tiers: ProductTierSpec[];
  related: {
    tag: string;
    title: string;
    body: string;
    href: string;
    cta: string;
  }[];
  faqs: { question: string; answer: string }[];
  ventureTeamSlug?: string;
}

export default function EnterpriseProductPage({ spec }: { spec: EnterpriseProductSpec }) {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Enterprise Sovereign SaaS Product · Private VPC & On-Prem"
        title={spec.headline}
        description={spec.description}
        primaryAction={{ label: 'Schedule enterprise deployment', href: '#demo-request' }}
        secondaryAction={{ label: 'View full SaaS catalog', href: '/ai-solutions/products' }}
        trustItems={spec.trustItems}
        visual={
          <ProductPreviewFrame
            headerLeft={spec.previewHeader}
            headerRight={spec.previewStatus}
            rows={spec.previewRows}
            codeLine={spec.stackLine}
          />
        }
      />

      <RuleStatStrip
        stats={spec.stats}
        footnote="Hardened in live DBERT Studio operations prior to enterprise VPC or on-premises licensing."
      />

      <EditorialLedger
        eyebrow="Operational Provenance & Capabilities"
        title={spec.provenanceTitle}
        subtitle={spec.provenanceSummary}
        rows={spec.capabilities}
      />

      <RuleColumns
        eyebrow="Commercial Licensing & Deployment Tiers"
        title="Transparent Indian INR monthly licensing"
        subtitle="Fixed deployment bands without unpredictable third-party token markup."
        items={spec.tiers}
      />

      {spec.ventureTeamSlug ? (
        <VentureSquadRoster projectSlug={spec.ventureTeamSlug} projectName={spec.title} />
      ) : null}

      <FaqLedger
        eyebrow="Product Technical Knowledge Base"
        heading="Architecture, compliance & deployment answers"
        items={spec.faqs}
      />

      <RuleColumns
        eyebrow="Complementary DBERT Platforms"
        title="Connect across our sovereign AI stack"
        items={spec.related.map((r) => ({
          tag: r.tag,
          title: r.title,
          body: r.body,
          action: { label: r.cta, href: r.href },
        }))}
      />

      <section id="demo-request" className={styles.section} aria-label={`Request ${spec.title} deployment`}>
        <h2 className={styles.headingLg}>Schedule {spec.title} Deployment</h2>
        <p className={styles.subtitle}>
          All monthly tiers include container orchestration bundles and SLA backing. Request an architecture demo below.
        </p>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <DemoRequestForm productName={spec.title} />
        </div>
      </section>

      <CtaBand
        eyebrow="Need Custom Adapter Weights?"
        title="Train a domain-specific LoRA checkpoint on top of open weights"
        subtitle="Pair any sovereign SaaS product with our 5-stage custom LLM fine-tuning pipeline or AI system consultation."
        primaryAction={{ label: 'Explore custom LLM training', href: '/ai-solutions/llm-training' }}
        secondaryAction={{ label: 'Book technical consultation', href: '/ai-solutions/consultation' }}
      />
    </div>
  );
}
