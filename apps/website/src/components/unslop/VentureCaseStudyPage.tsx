import React from 'react';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import VentureSquadRoster from '@/components/unslop/VentureSquadRoster';
import styles from '@/components/unslop/unslop.module.css';

export interface VentureCaseStudySpec {
  slug: string;
  name: string;
  sector: string;
  tagline: string;
  externalUrl: string;
  externalLabel: string;
  stats: { label: string; value: string; sub: string }[];
  previewRows: { label: string; value: string; accent?: boolean }[];
  stackLine: string;
  challenge: string;
  contribution: string;
  outcome: string;
  metricsSummary: string;
}

export default function VentureCaseStudyPage({ spec }: { spec: VentureCaseStudySpec }) {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`Incubated Venture Case Study · ${spec.sector}`}
        title={spec.name}
        description={spec.tagline}
        primaryAction={{ label: 'Get studio support for your startup', href: '/startups/register' }}
        secondaryAction={{ label: `Visit ${spec.externalLabel} ->`, href: spec.externalUrl }}
        trustItems={['2–6% Equity Co-Dev', 'Audited Production Stack', 'Max 10 Engineers / Squad']}
        visual={
          <ProductPreviewFrame
            headerLeft={`${spec.slug} · venture telemetry`}
            headerRight={spec.externalLabel}
            rows={spec.previewRows}
            codeLine={`stack: ${spec.stackLine}`}
          />
        }
      />

      <RuleStatStrip
        stats={spec.stats}
        footnote={`Verified milestone ledger for ${spec.name} (${spec.metricsSummary}).`}
      />

      <EditorialLedger
        eyebrow="Engineering Execution Ledger"
        title="From architectural bottleneck to shipped production system"
        rows={[
          {
            title: '01 · The Challenge',
            meta: 'Problem scope',
            description: spec.challenge,
          },
          {
            title: '02 · What DBERT Provided',
            meta: 'Studio co-development',
            description: spec.contribution,
          },
          {
            title: '03 · Production Outcome',
            meta: spec.metricsSummary,
            description: spec.outcome,
          },
        ]}
      />

      <VentureSquadRoster projectSlug={spec.slug} projectName={spec.name} />

      <RuleColumns
        eyebrow="Founder & Venture Studio Deep-Dives"
        title={`Read full technical notes on ${spec.name}`}
        columns={2}
        items={[
          {
            tag: 'Essay 01 · Founding Story',
            title: `${spec.name}: Problem, Ops & Hiring`,
            body: `How the founding team structured engineering delivery, production releases, and talent onboarding alongside DBERT Venture Studio.`,
            action: {
              label: 'Read founding story',
              href: `/blog/${spec.slug}-founder-story-problem-solution-dbert-2026`,
            },
          },
          {
            tag: 'Essay 02 · System Architecture',
            title: `Venture Studio Architecture for ${spec.name}`,
            body: `Deep-dive into stack choices, deployment pipelines, and verified contributor workflows backing ${spec.name}.`,
            action: {
              label: 'Read architecture notes',
              href: `/blog/dbert-venture-studio-${spec.slug}-engineering-architecture-2026`,
            },
          },
        ]}
      />

      <CtaBand
        eyebrow="Build With DBERT"
        title={`Ship your product on the same studio architecture as ${spec.name}`}
        subtitle="Zero upfront agency retainers. Apply with your problem statement and team structure for an equity co-development review."
        primaryAction={{ label: 'Apply for startup incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Browse full portfolio', href: '/startups/portfolio' }}
      />
    </div>
  );
}
