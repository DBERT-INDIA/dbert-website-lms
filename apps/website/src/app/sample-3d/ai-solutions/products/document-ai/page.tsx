import React from 'react';
import type { Metadata } from 'next';
import EnterpriseProductPage from '@/components/unslop/EnterpriseProductPage';

export const metadata: Metadata = {
  title: 'Document AI — Structured JSON Extraction Suite | DBERT',
  description:
    'Convert invoices, corporate contracts, and scanned MSME documents into mathematically validated JSON schemas with volatile RAM privacy.',
  robots: { index: false, follow: false },
};

export default function SampleDocumentAiPage() {
  return (
    <EnterpriseProductPage
      spec={{
        slug: 'document-ai',
        title: 'Document AI',
        headline: 'Transform unstructured PDFs into validated JSON intelligence',
        description:
          'Ingest supplier invoices, scanned contracts, MSME tax filings, and multi-column forms directly into type-safe Pydantic JSON webhooks with automatic subtotal balance checks.',
        trustItems: ['Volatile RAM Purge', 'Mathematical Audit Layer', '800ms–1.5s / Invoice'],
        previewHeader: 'document-ai · schema extraction pipe',
        previewStatus: 'Pydantic verification OK',
        previewRows: [
          { label: 'Inputs Supported', value: 'PDF · PNG/JPG Scans · CSV · Handwritten', accent: true },
          { label: 'Arithmetic Guard', value: 'Subtotal + Tax === Total Billable Check' },
          { label: 'Single-Page Latency', value: '800ms – 1.5s (Multi-page legal: 3–5s)' },
          { label: 'Webhook Targets', value: 'PostgreSQL · SAP · Salesforce · REST' },
        ],
        stackLine: 'runtime: Volatile RAM Sandbox · DBERT_AI Weights · Webhooks',
        stats: [
          { label: 'Invoice latency', value: '0.8–1.5s', sub: 'single-page extraction + validation' },
          { label: 'Math integrity', value: 'Auto-Flag', sub: 'line-item totals verified programmatically' },
          { label: 'Growth tier', value: '₹35,000', sub: '15,000 document extractions per month' },
          { label: 'Retention policy', value: '0 sec', sub: 'RAM buffers purged post webhook ACK' },
        ],
        provenanceTitle: 'Born from auditing venture studio MSME financials',
        provenanceSummary:
          'Engineered internally while reconciling thousands of unstructured vendor bills, ledger sheets, and compliance filings across early-stage portfolio startups.',
        capabilities: [
          {
            title: '01 · Template-Free Multi-Layout Ingestion',
            meta: 'PDF, Rotated Scans & Tables',
            description:
              'Parses multi-column financial tables, rotated phone scans, and dense legal contracts without maintaining brittle bounding-box regex templates.',
            spec: 'DBERT_AI vision/JSON tuned',
          },
          {
            title: '02 · Bilateral Arithmetic Reconciliation',
            meta: 'Zero Silent Hallucinations',
            description:
              'Every parsed monetary quantity is verified mathematically against supporting sub-calculations; mismatches route straight to human review flags.',
            spec: 'Pydantic strict schema',
          },
          {
            title: '03 · Zero-Retention RAM Workers & Webhooks',
            meta: 'ERP & PostgreSQL Ready',
            description:
              'Files execute inside ephemeral memory containers, push signed JSON to SAP/PostgreSQL endpoints, and purge source payloads immediately.',
            spec: 'Sub-2s end-to-end',
          },
        ],
        tiers: [
          {
            tag: 'Growth API Tier · ₹35,000 / mo',
            title: 'Startup Document Pipeline',
            body: 'Up to 15,000 extractions/month, Pydantic JSON validation schemas, and authenticated webhook callback delivery.',
            action: { label: 'Select growth tier', href: '#demo-request' },
          },
          {
            tag: 'Enterprise Scale · ₹95,000 / mo',
            title: 'High-Throughput Compliance',
            body: 'Up to 75,000 extractions/month, custom tax/GST mathematical reconciliation logic, and 24/7 integration troubleshooting.',
            action: { label: 'Inquire enterprise tier', href: '#demo-request' },
          },
          {
            tag: 'On-Premise Container · Custom Scope',
            title: 'Air-Gapped Offline Docker',
            body: 'Unlimited on-premises extraction volume running completely offline inside regulated enterprise data centers.',
            action: { label: 'Discuss on-premise scope', href: '/about/contact' },
          },
        ],
        related: [
          {
            tag: 'Complement 01',
            title: 'DBERT Chat Console',
            body: 'Run conversational semantic search directly over extracted JSON & archived document collections.',
            href: '/ai-solutions/products/dbert-chat',
            cta: 'Inspect DBERT Chat',
          },
          {
            tag: 'Complement 02',
            title: 'Certificate Verification API',
            body: 'Authenticate official credential records and completion diplomas via cryptographic SHA-256 endpoints.',
            href: '/ai-solutions/products/certificate-verification-api',
            cta: 'Inspect Verification API',
          },
          {
            tag: 'Complement 03',
            title: 'Technical Startup Services',
            body: 'Audit startup software stacks and compliance automation prior to institutional seed rounds.',
            href: '/startups/services/technical',
            cta: 'Explore technical services',
          },
        ],
        faqs: [
          {
            question: 'What document types and scan conditions can Document AI ingest?',
            answer:
              'Unstructured PDFs, scanned multi-page invoices, MSME audit spreadsheets, rotated phone photos, and multi-column layouts without fragile template rules.',
          },
          {
            question: 'How do you stop hallucinated amounts or line items?',
            answer:
              'Bilateral mathematical checks verify extracted quantities against subtotal + tax = total balances and trigger review flags on any discrepancy.',
          },
          {
            question: 'Are customer documents retained for model retraining?',
            answer:
              'Never. Payloads execute strictly inside volatile RAM containers and purge immediately after webhook confirmation.',
          },
        ],
      }}
    />
  );
}
