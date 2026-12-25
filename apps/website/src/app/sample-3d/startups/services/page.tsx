import React from 'react';
import { pageMetadata } from '@/lib/seo';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  RuleStatStrip,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/startups/services');

const services = [
  {
    title: 'Technical Architecture & MVP Build',
    meta: 'Engineering Studio',
    description:
      'System design, PostgreSQL pgvector RAG indexes, localized Ollama serving, and the senior squad that commits production code to your repo.',
    spec: 'Retainer or 2–6% Equity',
    link: { label: 'Inspect technical', href: '/startups/services/technical' },
  },
  {
    title: 'Equity-Based Venture Incubation',
    meta: 'Core Incubation',
    description:
      'Exchange fair milestone-linked equity tranches (2–8%) for comprehensive 90-day software execution without burning seed cash.',
    spec: '₹0 Cash · 2–8% Equity',
    link: { label: 'Inspect equity', href: '/startups/services/equity' },
  },
  {
    title: 'Annotated Legal Term Sheets',
    meta: 'Legal Open Source',
    description:
      'Definitive Indian co-development term sheet templates modeled on YC SAFE & FAST with plain-language clause annotations.',
    spec: 'Companies Act 2013',
    link: { label: 'Read term sheets', href: '/startups/services/equity/term-sheets' },
  },
  {
    title: 'Funding Readiness & Micro-Grants',
    meta: 'Capital & Grants',
    description:
      'Non-dilutive milestone compute grants from ₹50,000 to ₹5,00,000, pitch formatting, and institutional technical data rooms.',
    spec: '₹50K – ₹5L Grants',
    link: { label: 'Inspect funding', href: '/startups/services/funding' },
  },
  {
    title: 'Venture Talent & Hiring Support',
    meta: 'Zero Commission',
    description:
      'Access 1,500+ pre-vetted AI developers and run zero-cost 15-day alignment sprints on your codebase with 0% recruiting commission.',
    spec: '0% Agency Fee',
    link: { label: 'Explore hiring', href: '/startups/services/hiring' },
  },
  {
    title: 'Cloud & AI Server Infrastructure',
    meta: 'Infrastructure',
    description:
      'Zero-trust VPC design, bare-metal GPU cluster provisioning, reverse-proxy rate limiting, and encrypted pgvector scaling.',
    spec: 'AWS · GCP · RunPod',
    link: { label: 'Explore infra', href: '/startups/services/infrastructure' },
  },
  {
    title: 'Legal & IP Compliance Advisory',
    meta: 'Statutory Defense',
    description:
      'SPICe+ Private Limited incorporations, founder equity vesting with 1-year cliffs, and DPIIT Startup India tax exemptions.',
    spec: 'SPICe+ & DPIIT',
    link: { label: 'Explore legal', href: '/startups/services/legal' },
  },
  {
    title: 'Venture Investor & Angel Network',
    meta: 'Capital Syndicate',
    description:
      'Warm direct introductions connecting validated portfolio founders with Indian angel investors and seed AI venture funds.',
    spec: 'Verified Deal Flow',
    link: { label: 'Investor network', href: '/startups/investor-network' },
  },
];

const faqs = [
  {
    question:
      'What differentiates DBERT Incubation Services from traditional startup accelerators or dev agencies?',
    answer:
      'Traditional accelerators offer advice and desk space; outsourcing agencies bill hourly for fragile prototypes. DBERT’s senior full-stack AI engineers write, test, and commit carrier-grade production code directly into your repository under aligned equity or fixed milestone retainers.',
  },
  {
    question:
      'Can founders engage individual technical or legal services without entering full equity incubation?',
    answer:
      'Yes. While active portfolio ventures receive the complete suite bundled into 2–8% equity co-development, independent founders can procure standalone architecture audits, SPICe+ incorporations, VPC deployments, or alignment sprints on fixed retainers.',
  },
  {
    question: 'How do non-dilutive micro-grants work alongside technical co-development?',
    answer:
      'Portfolio startups unlock ₹50,000 to ₹5,00,000 in milestone micro-grants taking zero extra equity, allocated directly to GPU compute, domains, and vector database hosting.',
  },
  {
    question: 'What is the timeline from application to first live code commits?',
    answer:
      'Once due diligence passes and bilateral term sheets execute, engineering commits begin within 7 working days toward a 90-day MVP launch.',
  },
];

export default function SampleStartupServicesHubPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Venture Studio Capabilities · Services Suite"
        title="Full-stack engineering, equity & legal infrastructure for AI founders"
        description="Everything an early-stage AI startup needs to go from napkin architecture to production deployment—bundled into equity incubation or procured as standalone sprints."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Inspect 2–8% equity model', href: '/startups/services/equity' }}
        trustItems={['8 Specialized Services', '7-Day Sprint Start', '100% Founder IP']}
      />

      <RuleStatStrip
        stats={[
          { label: 'Service modules', value: '8', sub: 'tech · equity · legal · cloud' },
          { label: 'Compute grant cap', value: '₹5L', sub: 'non-dilutive infrastructure' },
          { label: 'Recruiting fee', value: '0%', sub: '15-day alignment sprints' },
          { label: 'First commit', value: '7 days', sub: 'post term-sheet execution' },
        ]}
      />

      <EditorialLedger
        eyebrow="Complete capabilities index"
        title="Eight startup incubation services"
        rows={services}
      />

      <FaqLedger
        eyebrow="Services clarity"
        heading="Venture studio service questions"
        items={faqs}
      />

      <CtaBand
        title="Ready to scope your MVP or infrastructure sprint?"
        subtitle="Apply for incubation or request a direct technical architecture audit."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Contact studio', href: '/about/contact' }}
      />
    </div>
  );
}
