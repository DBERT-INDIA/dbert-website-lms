import React from 'react';
import type { Metadata } from 'next';
import EnterpriseProductPage from '@/components/unslop/EnterpriseProductPage';

export const metadata: Metadata = {
  title: 'Certificate Verification API — Zero-Trust Credential Gateway | DBERT',
  description:
    'Cryptographic SHA-256 & UUID REST verification gateway and embeddable HR widgets for authenticating technical credentials in milliseconds.',
  robots: { index: false, follow: false },
};

export default function SampleCertificateVerificationApiPage() {
  return (
    <EnterpriseProductPage
      spec={{
        slug: 'certificate-verification-api',
        title: 'Certificate Verification API',
        headline: 'Instant trust — cryptographic credential authentication API',
        description:
          'Stop forged PDF certificates at screening time. Verify candidate credentials, verified PR repositories, and Letters of Recommendation in milliseconds via authenticated REST APIs or drop-in HTML widgets.',
        trustItems: ['SHA-256 Signed Registers', 'Anti-Scraping JWT Gateway', 'Powers dbert.in/verify'],
        previewHeader: 'verify-api · GET /api/verify',
        previewStatus: 'SHA-256 parity check OK',
        previewRows: [
          { label: 'Cryptographic Proof', value: 'Immutable SHA-256 hash + UUID index', accent: true },
          { label: 'Embeddable UI', value: 'Zero-dependency HTML & React widgets' },
          { label: 'Abuse Defense', value: 'JWT Bearer auth + enumeration blocks' },
          { label: 'JSON Response', value: 'Legal name · Track · Repo URL · LOR state' },
        ],
        stackLine: 'rate guard: Redis IP throttling · Enumeration anomaly detection',
        stats: [
          { label: 'Verification latency', value: '<25ms', sub: 'cryptographic DB & hash lookup' },
          { label: 'HR tier volume', value: '5,000', sub: 'checks per month at ₹25,000/mo' },
          { label: 'Platform partner', value: '50,000', sub: 'batch CSV + REST checks at ₹65,000/mo' },
          { label: 'Security barrier', value: 'SHA-256', sub: 'tamper-proof against altered PDFs' },
        ],
        provenanceTitle: 'Built to eliminate fake Indian internship certificates',
        provenanceSummary:
          'Created originally to block forged internship letters and manipulated PDF credentials entering DBERT Venture Studio hiring pipelines.',
        capabilities: [
          {
            title: '01 · Immutable SHA-256 & UUID Ledger',
            meta: 'Zero Forged Diplomas',
            description:
              'Every issued credential carries a cryptographic digest validated directly against relational issuance records — doctored PDF files fail instantaneously.',
            spec: 'Live on /verify',
          },
          {
            title: '02 · Anti-Enumeration Firewall & JWT Auth',
            meta: 'Data Privacy Guard',
            description:
              'Mandates signed JWT tokens alongside sequential ID enumeration blockers so external scrapers cannot harvest candidate directories.',
            spec: 'Dynamic IP throttling',
          },
          {
            title: '03 · Zero-Dependency HR Portal Embeds',
            meta: 'REST + HTML Widget',
            description:
              'Staffing portals and university registrars verify completion IDs, Turnitin flags, and active LOR authorizations inside existing dashboards.',
            spec: 'JSON + Batch CSV',
          },
        ],
        tiers: [
          {
            tag: 'Corporate HR Tier · ₹25,000 / mo',
            title: 'Staffing & Recruiting Teams',
            body: 'Up to 5,000 API lookups/month, embeddable HTML lookup widgets, and business-hour integration SLA.',
            action: { label: 'Select HR tier', href: '#demo-request' },
          },
          {
            tag: 'Platform Partner · ₹65,000 / mo',
            title: 'Employment Portals',
            body: 'Up to 50,000 verification checks/month, bulk CSV batch verification endpoints, and 24/7 integration support.',
            action: { label: 'Inquire platform tier', href: '#demo-request' },
          },
          {
            tag: 'Institutional Issuer · Custom Scope',
            title: 'Universities & Academies',
            body: 'White-label issuer branding, dedicated PostgreSQL schema, and co-engineered certificate admin portals.',
            action: { label: 'Discuss institutional scope', href: '/about/contact' },
          },
        ],
        related: [
          {
            tag: 'Complement 01',
            title: 'Hiring Automation Suite',
            body: 'Pair credential authentication with live GitHub repository audits and semantic CV scoring.',
            href: '/ai-solutions/products/hiring-automation-suite',
            cta: 'Inspect Hiring Suite',
          },
          {
            tag: 'Complement 02',
            title: 'Intern Management System',
            body: 'Automate mentor PR grading and issue SHA-256 signed LORs directly from cohort tracking.',
            href: '/ai-solutions/products/intern-management-system',
            cta: 'Inspect Intern Portal',
          },
          {
            tag: 'Complement 03',
            title: 'Live Public Verifier',
            body: 'Test DBERT’s production verification engine directly on real certificate IDs.',
            href: '/verify',
            cta: 'Try live verifier',
          },
        ],
        faqs: [
          {
            question: 'How does the API defeat altered PDF diplomas?',
            answer:
              'Every credential carries a SHA-256 hash and UUID checked against server-side issuance logs; client-side PDF edits cannot fake a ledger match.',
          },
          {
            question: 'Can we prevent unauthorized sequential scraping of student records?',
            answer:
              'Yes — authenticated JWT bearer tokens, Redis IP throttling, and sequential enumeration blocks neutralize automated harvesting.',
          },
          {
            question: 'What JSON attributes are returned on valid verification?',
            answer:
              'Candidate full name, completed domain track, verified project repository hash, issuance timestamp, and active LOR authorization status.',
          },
        ],
      }}
    />
  );
}
