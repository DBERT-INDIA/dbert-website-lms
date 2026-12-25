import React from 'react';
import Link from '@/components/unslop/SampleLink';
import { pageMetadata } from '@/lib/seo';
import {
  UnslopHero,
  RuleStatStrip,
  EditorialLedger,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/about/credentials');

export default function SampleCredentialsPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Institutional Verification · MSME UDYAM-UP-29-0109046"
        title="Proven engineering credibility and audited compliance"
        description="The statutory Government of India MSME registration, candidate protection standards, open-weights AI releases, and cryptographic certificate registries anchoring DBERT."
        primaryAction={{ label: 'Verify a credential ID', href: '/verify' }}
        secondaryAction={{ label: 'Browse 465+ certified directory', href: '/verify/directory' }}
        trustItems={['UDYAM-UP-29-0109046', 'Domain: dbert.in', '100% Verifiable']}
      />

      <RuleStatStrip
        stats={[
          { label: 'Evaluated learners', value: '1,500+', sub: 'technical workshops & audits' },
          { label: 'Certified fellows', value: '465+', sub: 'UUID-verifiable dossiers' },
          { label: 'Venture fellows', value: '120+', sub: 'shipped on live startup repos' },
          { label: 'MSME Entity', value: 'Active', sub: 'UDYAM-UP-29-0109046' },
        ]}
      />

      <EditorialLedger
        eyebrow="Compliance & engineering ledger"
        title="Statutory registrations, open weights & domain authority"
        rows={[
          {
            title: 'MSME Registered Corporate Entity',
            meta: 'UDYAM-UP-29-0109046 · Micro Enterprise',
            description:
              'Registered under Digital Blinc Education Research And Technology (Delhi NCR). Superseded older cached references cleanly; active registration verified on udyamregistration.gov.in.',
            spec: 'Statutory India MSME',
            link: { label: 'Verify online', href: '/verify' },
          },
          {
            title: 'Transparent Official Track Boundaries',
            meta: 'No free / ₹0 track · Official VPAs only',
            description:
              'DBERT operates exclusively the ₹499 Security Deposit Track on lms.dbert.in, ₹1,999 Applied Fellowship, ₹4,999 Accelerate, and ₹7,999 Launchpad. Official correspondence uses @dbert.in.',
            spec: 'support@dbert.in',
            link: { label: 'Fee policy', href: '/refund' },
          },
          {
            title: 'Open-Source & Sovereign AI Contributions',
            meta: 'Alkame · Gayatri AI · Aivara · DBERT Systems',
            description:
              'Fellows ship production modules on live open-source and venture repositories reviewed by senior engineering staff.',
            spec: 'Public GitHub repos',
            link: { label: 'Open source', href: '/labs/opensource' },
          },
          {
            title: 'DBERT_AI Open-Weights Model',
            meta: 'GGUF Quantized · Ollama Registry',
            description:
              'Custom fine-tuned weights for document parsing, automation, and tool-calling loops: ollama run DBERT/DBERT_AI.',
            spec: 'Local open weights',
            link: { label: 'Model details', href: '/ai-solutions/llm-training/dbert-ai' },
          },
          {
            title: 'Official Domain Migration: DBERT.online → DBERT.in',
            meta: 'dbert.online is retired & 301-redirected',
            description:
              'All active operations, LMS dashboards, and cryptographic credential registries operate strictly under dbert.in.',
            spec: 'Active: dbert.in',
            link: { label: 'Migration advisory', href: '/dbert-online' },
          },
        ]}
      />

      <DisclosureNote label="Statutory Clarification:">
        MSME Udyam registration validates legal commercial status under Indian law and does not
        constitute UGC or AICTE degree accreditation. DBERT credentials validate production
        software engineering experience, senior pull-request code reviews, and verifiable commits. For
        grievances or unauthorized solicitation reports, write to{' '}
        <a href="mailto:support@dbert.in">support@dbert.in</a> or inspect{' '}
        <Link href="/facts">/facts</Link>.
      </DisclosureNote>

      <CtaBand
        title="Verify any DBERT graduate or inspect live facts"
        subtitle="Check a certificate UUID in real time or explore our public pre-vetted engineering directory."
        primaryAction={{ label: 'Open verification engine', href: '/verify' }}
        secondaryAction={{ label: 'Browse candidate directory', href: '/verify/directory' }}
      />
    </div>
  );
}
