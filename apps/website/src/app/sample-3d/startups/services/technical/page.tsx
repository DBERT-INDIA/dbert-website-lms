import React from 'react';
import { pageMetadata } from '@/lib/seo';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  ProductPreviewFrame,
  TimelineRail,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/startups/services/technical');

const steps = [
  {
    num: '01',
    title: 'Codebase audit & diagnostics',
    description:
      'Inspect repositories, database schemas, API routes, and compute budgets to pinpoint latency bottlenecks.',
    meta: 'Days 1–5',
  },
  {
    num: '02',
    title: 'Pipeline architecture blueprint',
    description:
      'Draft engineering blueprints mapping deterministic state machines, pgvector indexes, and containerized endpoints.',
    meta: 'Blueprint',
  },
  {
    num: '03',
    title: 'Sprint execution & commits',
    description:
      'Our studio squad enters two-week sprints, committing tested production code directly to your main Git branch.',
    meta: '2-Wk Sprints',
  },
  {
    num: '04',
    title: 'Handoff & team mentorship',
    description:
      'Enforce ESLint/PEP8 CI gates and pair-program with your engineers so your internal team scales seamlessly.',
    meta: '100% IP',
  },
];

const faqs = [
  {
    question: 'Do your engineers act only as advisors or commit real code?',
    answer:
      'We are hands-on co-developers. Our senior software engineers and AI specialists commit tested production code directly into your GitHub or GitLab repository on daily sprint cycles.',
  },
  {
    question: 'How do you prevent vendor lock-in and cloud token cost escalation?',
    answer:
      'We deploy open-weights models (Llama-3, Mistral, Qwen) via vLLM/Ollama on private VPCs, insulating you from commercial API price spikes.',
  },
  {
    question: 'What is the timeline for a production RAG pipeline?',
    answer:
      'A hardened PostgreSQL pgvector RAG engine with semantic caching and hybrid re-ranking ships from blueprint to live deployment in 14–21 days.',
  },
  {
    question: 'Who owns the source code developed during incubation?',
    answer:
      '100% of authored source code, migrations, custom weights, and documentation assign exclusively to your corporate entity.',
  },
];

export default function SampleTechnicalServicePage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Venture Technical Service · Hands-On Co-Development"
        title="Engineer production-grade AI systems & MVP pipelines"
        description="Avoid technical debt and fragile API wrappers. Embed a senior DBERT venture engineering squad directly into your codebase to build deterministic agents, pgvector RAG, and streaming APIs."
        primaryAction={{ label: 'Apply for technical incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Inspect 5 portfolio builds', href: '/startups/portfolio' }}
        trustItems={['Direct Git Commits', '14–21 Day RAG Build', '100% IP Assigned']}
        visual={
          <ProductPreviewFrame
            headerLeft="technical-sprint · engineering scope"
            headerRight="Daily Commits"
            rows={[
              { label: 'Core Backend', value: 'FastAPI · Next.js 16 · Drizzle/Prisma', accent: true },
              { label: 'RAG & Memory', value: 'PostgreSQL pgvector + Hybrid Search' },
              { label: 'Agent Runtime', value: 'Pydantic Tool Schemas + MCP' },
              { label: 'Engagement Mode', value: '2–6% Equity or ₹45,000/mo Retainer' },
            ]}
            codeLine="CI gates: ESLint · PEP8 · integration tests on every PR"
          />
        }
      />

      <RuleColumns
        eyebrow="Engineering depth"
        title="Production architectures without agency bloat"
        items={[
          {
            tag: '01 · Deterministic Agents',
            title: 'Structured state machines',
            body: 'Replace brittle prompt chains with strict typed tool schemas, permission gates, and auditable retries.',
          },
          {
            tag: '02 · High-Throughput RAG',
            title: 'Sub-100ms pgvector pipelines',
            body: 'Semantic chunking, hybrid BM25 + vector ranking, and automated evaluation suites.',
          },
          {
            tag: '03 · Clean Codebase Handoff',
            title: 'Built for your future CTO',
            body: 'Zero proprietary lock-in: every repository ships with clean migrations, Dockerfiles, and ADRs.',
          },
        ]}
      />

      <TimelineRail
        eyebrow="Sprint rhythm"
        title="From diagnostic audit to daily main-branch commits"
        steps={steps}
      />

      <FaqLedger
        eyebrow="Technical FAQs"
        heading="Questions on engineering sprints & IP"
        items={faqs}
      />

      <CtaBand
        title="Need a technical co-building squad on your repository?"
        subtitle="Submit your architecture brief or schedule a direct codebase diagnostic."
        primaryAction={{ label: 'Apply for incubation', href: '/startups/register' }}
        secondaryAction={{ label: 'Explore equity terms', href: '/startups/services/equity' }}
      />
    </div>
  );
}
