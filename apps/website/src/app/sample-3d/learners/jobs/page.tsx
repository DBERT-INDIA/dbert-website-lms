import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import { fetchLmsOpportunities } from '@/lib/lmsOpportunities';
import { GEO_CITIES, GEO_ROLES, PRIMARY_HUB_CITY_SLUGS } from '@/data/geo_domains.config';
import styles from '@/components/unslop/unslop.module.css';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'AI & Verified Engineering Jobs Board | DBERT',
  description:
    'Live partner internships, associate engineering roles, and fellowship placements synced directly with lms.dbert.in.',
  robots: { index: false, follow: false },
};

const FALLBACK_ROLES = [
  {
    title: 'RAG Pipeline Engineering Intern',
    company: 'DBERT Labs',
    type: 'Remote / Internship · AI Agent Development',
    compensation: 'Live Production Repo Assignment & Dedicated Placement Support',
    desc: 'Architect Retrieval-Augmented Generation pipelines over enterprise corpora using Python 3.11+, LangChain, and pgvector.',
    applyUrl: 'https://lms.dbert.in/internships/ai-agent-development',
  },
  {
    title: 'LLM Tool-Calling Agent Intern',
    company: 'Gayatri AI',
    type: 'Remote / Internship · Multi-Agent Systems',
    compensation: 'Live Production Repo Assignment & Dedicated Placement Support',
    desc: 'Build multi-agent state graphs with FastAPI, CrewAI/LangGraph, schema validation, and Playwright automation.',
    applyUrl: 'https://lms.dbert.in/internships/ai-agent-development',
  },
  {
    title: 'AI Agent Developer (Junior / Associate)',
    company: 'Gayatri AI',
    type: 'Remote / Full-Time',
    compensation: '₹4,80,000 – ₹7,50,000 LPA',
    desc: 'Engineer production autonomous agent runtimes on async Python, vLLM/Ollama quantization, and Redis queues.',
    applyUrl: 'https://lms.dbert.in/internships/ai-agent-development',
  },
  {
    title: 'Full Stack AI Systems Engineer',
    company: 'DBERT Systems',
    type: 'Remote / Full-Time',
    compensation: '₹5,20,000 – ₹8,40,000 LPA',
    desc: 'Develop Next.js App Router dashboards, PostgreSQL pgvector indices, and SSE token streaming gateways.',
    applyUrl: 'https://lms.dbert.in/internships/full-stack-development',
  },
  {
    title: 'Cybersecurity & SOC Analyst',
    company: 'DBERT Security',
    type: 'Remote / Full-Time',
    compensation: '₹4,50,000 – ₹9,00,000 LPA',
    desc: 'Audit OWASP Top 10 endpoints, analyze Wireshark packet captures, and harden container API gateways.',
    applyUrl: 'https://lms.dbert.in/internships/cybersecurity',
  },
  {
    title: 'AI Agent Developer — Dhanvee (Fintech Beta)',
    company: 'Dhanvee (dhanvee.info)',
    type: 'Hybrid / Remote · 7 Hub Cities',
    compensation: 'Performance-Based Incubation Track (3 Months)',
    desc: 'Ship grounded, citation-enforced LLM agents for borrower onboarding and document triage.',
    applyUrl: 'https://lms.dbert.in/internships/ai-agent-development',
  },
];

export default async function SampleJobsBoardPage() {
  const live = await fetchLmsOpportunities({ type: 'all', source: 'post', limit: 12 });
  const liveRows =
    live?.items && live.items.length > 0
      ? live.items.map((item) => ({
          title: item.title,
          meta: `${item.company_name} · ${item.work_mode || item.post_type} · ${item.stipend_display || 'Verified'}`,
          description: `${item.domain} (${item.location || 'Remote'}) — ${item.description?.slice(0, 150) || item.skills}`,
          link: { label: 'Apply on LMS ->', href: item.apply_url },
        }))
      : FALLBACK_ROLES.map((r) => ({
          title: r.title,
          meta: `${r.company} · ${r.type} · ${r.compensation}`,
          description: r.desc,
          link: { label: 'Apply on LMS ->', href: r.applyUrl },
        }));

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Verified Builder Job & Internship Network"
        title="AI & software roles backed by verified PR proof"
        description="Opportunities across DBERT partner startups, incubated ventures (Alkame, Dhanvee, Gayatri AI), and hiring engineering teams — synced continuously from lms.dbert.in."
        primaryAction={{ label: 'Browse live LMS openings ->', href: 'https://lms.dbert.in/internships' }}
        secondaryAction={{ label: 'Score resume with ATS check', href: '/learners/resume-checker' }}
        trustItems={['Zero Application Spam', '4.5–9.0 LPA Associate Bands', '223 Indian Cities + Remote']}
        visual={
          <ProductPreviewFrame
            headerLeft="jobs-board · live feed sync"
            headerRight={live?.total ? `${live.total}+ Live Posts` : 'Partner Roles Open'}
            rows={[
              { label: 'Associate CTC Band', value: '₹4.5L – ₹9.0L LPA starting packages', accent: true },
              { label: 'Incubation Squads', value: 'Dhanvee · Gayatri AI · Alkame · DBERT' },
              { label: 'Proof Standard', value: 'Merged GitHub PRs + SHA-256 dossier' },
              { label: 'City Coverage', value: '18 primary hubs + Pan-India remote' },
            ]}
            codeLine="portal: https://lms.dbert.in/internships"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Live portal openings', value: live?.total ? `${live.total}+` : '250+', sub: 'synced from lms.dbert.in' },
          { label: 'Associate CTC range', value: '₹4.5–9L', sub: 'junior & full-time verified roles' },
          { label: 'Role specializations', value: `${Object.keys(GEO_ROLES).length}`, sub: 'domain-specific filters & hubs' },
          { label: 'Geography', value: '223 Cities', sub: 'plus asynchronous remote India' },
        ]}
      />

      <EditorialLedger
        eyebrow="Active Openings Feed"
        title="Apply directly with your verified credential ID or GitHub portfolio"
        action={{ label: 'Open full LMS board ->', href: 'https://lms.dbert.in/internships' }}
        rows={liveRows}
      />

      <RuleColumns
        eyebrow="Browse By Role Specialization"
        title="Target your exact engineering discipline"
        columns={3}
        items={Object.values(GEO_ROLES)
          .slice(0, 9)
          .map((role) => ({
            tag: 'Role Hub · 223 Cities',
            title: role.title,
            body: `${role.desc} Core skills: ${role.skills.slice(0, 4).join(', ')}.`,
            action: { label: 'Inspect role openings', href: `/learners/jobs/${role.slug}` },
          }))}
      />

      <section className={styles.section} aria-label="City job hubs">
        <h2 className={styles.headingLg}>Explore Hiring Corridors Across India</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
          {PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c])).map((slug) => {
            const city = GEO_CITIES[slug];
            return (
              <Link key={slug} href={`/learners/jobs/${slug}`} className={styles.secondaryBtn}>
                {city.name}
              </Link>
            );
          })}
        </div>
      </section>

      <CtaBand
        eyebrow="Need Verified Proof Before Applying?"
        title="Ship real pull requests first inside a 2-month Applied Fellowship"
        subtitle="Inspect our 11 course tracks or run your existing resume through our free ATS gap scanner."
        primaryAction={{ label: 'Explore 11 fellowship courses', href: '/learners/courses' }}
        secondaryAction={{ label: 'Run free ATS scanner', href: '/learners/resume-checker' }}
      />
    </div>
  );
}
