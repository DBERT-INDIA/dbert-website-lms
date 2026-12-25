import React from 'react';
import { pageMetadata } from '@/lib/seo';
import InvestorForm from '@/components/ui/InvestorForm';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleColumns,
  ManifestoSpread,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/startups/investor-network');

const faqs = [
  {
    question:
      'How does DBERT Labs technical due diligence differ from traditional angel venture screening?',
    answer:
      'Instead of evaluating pitch decks alone, our engineers code-audit every portfolio founder’s Git repository, benchmark RAG indexing speeds, verify Docker container scalability, and inspect compute unit economics before sharing deal flow.',
  },
  {
    question: 'What is the fee structure for accredited investors and VCs to access deal flow?',
    answer:
      'Joining the DBERT Investor Network is completely fee-free for verified angel investors, seed syndicates, and VC funds. Zero subscription retainers or introductory broker surcharges.',
  },
  {
    question:
      'How does studio co-development eliminate early execution failure risk for seed investors?',
    answer:
      'Pre-seed startups fail when cash burns on fragile outsourcing agencies. DBERT deploys senior in-house squads under milestone-linked services-against-equity (2–8%), shipping carrier-grade MVPs within 90 days.',
  },
  {
    question: 'At what funding milestones do investors receive portfolio introductions?',
    answer:
      'At verified production MVP launch (Pre-Seed/Angel ₹25L–₹1Cr rounds) and post-revenue scaling milestones (Seed/Series A).',
  },
];

export default function SampleInvestorNetworkPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Investor Deal Flow Network · Zero Syndicate Fees"
        title="Vetted AI startup deal flow, code-audited before introduction"
        description="Join our syndicate of angel investors, seed funds, and venture partners for proprietary introductions to AI startups architected, code-audited, and shipped inside DBERT."
        primaryAction={{ label: 'Request syndicate access', href: '#investor-form' }}
        secondaryAction={{ label: 'Browse incubated portfolio', href: '/startups/portfolio' }}
        trustItems={['0% Syndicate Fee', 'Code-Audited Deal Flow', 'Pre-Seed to Seed']}
        visual={
          <ProductPreviewFrame
            headerLeft="investor-syndicate · diligence ledger"
            headerRight="Code-Audited"
            rows={[
              { label: 'Git & Architecture Audit', value: 'Passed in-house sprint review', accent: true },
              { label: 'Unit Economics Check', value: 'Self-hosted / quantized inference' },
              { label: 'Syndicate Access Fee', value: '₹0 (Equity aligned 2–8%)' },
              { label: 'Target Allocation', value: 'Pre-Seed ₹25L – ₹1Cr+' },
            ]}
            codeLine="active benchmarks: Alkame (₹1.2Cr Seed) · Cognitive · Dhanvee"
          />
        }
      />

      <RuleColumns
        eyebrow="Why source from DBERT"
        title="Eliminating technical blindness in early-stage investing"
        items={[
          {
            tag: '01 · Technical diligence',
            title: 'Exhaustive codebase validation',
            body: 'Every portfolio startup has its RAG pipeline, Docker setup, and PostgreSQL pgvector schema audited by our senior engineers.',
          },
          {
            tag: '02 · Execution resilience',
            title: 'Zero dev agency collapse',
            body: 'In-house DBERT squads and verified fellows build alongside founders, eliminating outsourcing delays and hiring friction.',
          },
          {
            tag: '03 · Economic alignment',
            title: 'Shared cap-table conviction',
            body: 'DBERT holds 2–8% equity alongside incoming angels—we never charge brokerage retainers to pass along deal flow.',
          },
        ]}
      />

      <ManifestoSpread
        marginalia={
          <div>
            <span className={styles.monoCode}>Operational Provenance</span>
            <p className={styles.colBody} style={{ marginTop: '10px', fontSize: '13px' }}>
              We only present startup deal flow after our engineers have physically architected and
              shipped the company&apos;s production codebase. Inspect our{' '}
              <a href="/sample-3d/startups/services/equity">2–8% equity model</a> or{' '}
              <a href="/sample-3d/startups/portfolio">5 shipped ventures</a>.
            </p>
          </div>
        }
      >
        <h2 id="investor-form" style={{ marginTop: 0 }}>
          Apply to join the DBERT Investor Network
        </h2>
        <p>
          Accredited angel investors, syndicate leads, and institutional venture partners can request
          curated deal flow briefings below.
        </p>
        <InvestorForm />
      </ManifestoSpread>

      <FaqLedger
        eyebrow="Investor FAQs"
        heading="Deal flow & diligence questions"
        items={faqs}
      />
    </div>
  );
}
