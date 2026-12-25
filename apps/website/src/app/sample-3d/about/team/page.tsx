import React from 'react';
import Image from 'next/image';
import Link from '@/components/unslop/SampleLink';
import { pageMetadata } from '@/lib/seo';
import { TEAM_PROJECT_REFERENCES } from '@/data/team_project_references';
import {
  UnslopHero,
  RuleColumns,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/about/team');

export default function SampleTeamPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Engineering Leadership & Contributor Registry"
        title="The practitioners and architects behind DBERT"
        description="Active software developers, AI research engineers, and systems architects directing venture incubation, sovereign VPC infrastructure, and every fellow pull request review."
        primaryAction={{ label: 'Open-source codebases', href: '/labs/opensource' }}
        secondaryAction={{ label: 'View pre-vetted directory (465+)', href: '/verify/directory' }}
      />

      {/* Principal Architect Editorial Spread */}
      <section className={styles.editorialSpread} aria-label="Principal architect profile">
        <div className={styles.prose}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <div
              style={{
                position: 'relative',
                width: '96px',
                height: '96px',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid var(--border-strong)',
                flexShrink: 0,
              }}
            >
              <Image
                src="/images/abhinav-sharma-github.jpg"
                alt="Abhinav Sharma — Founder, CTO & Principal AI Architect"
                fill
                sizes="96px"
                priority
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div>
              <span className={styles.monoCode}>Principal Architect &amp; Founder</span>
              <h2 style={{ margin: '4px 0 0' }}>Abhinav Sharma</h2>
              <p className={styles.monoMeta}>Founder, CTO &amp; Principal AI Architect · DBERT</p>
            </div>
          </div>

          <p>
            Abhinav directs engineering sprints at <Link href="/labs">DBERT Labs</Link> and
            oversees system architecture across incubated ventures. His work focuses on production
            RAG systems, multi-agent orchestration, conformal prediction under covariate shift, and
            reproducible MLOps pipelines. Under his technical direction, DBERT has built and
            deployed mission-critical enterprise software and mentored 465+ pre-vetted engineers.
          </p>

          <p>
            Every fellow&apos;s pull requests across all 11 domains are reviewed and signed off by
            Principal Architect Abhinav Sharma (
            <a
              href="https://github.com/ainabhinavsharma"
              target="_blank"
              rel="noopener noreferrer"
            >
              @ainabhinavsharma
            </a>
            ) alongside specialized practice leads on live venture repositories.
          </p>
        </div>

        <aside className={styles.marginalia}>
          <div>
            <span className={styles.monoCode}>Active Repositories</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '12px' }}>
              <a
                href="https://github.com/ainabhinavsharma"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.quietLink}
              >
                github.com/ainabhinavsharma ↗
              </a>
              <a
                href="https://github.com/Gayatri-Education/Gayatri-Demo"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.quietLink}
              >
                Gayatri AI (RAG) ↗
              </a>
              <a
                href="https://github.com/Alkameinc/alkame-nifty-50-educational"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.quietLink}
              >
                Alkame Markets (Quant ML) ↗
              </a>
              <a
                href="https://github.com/DBERT-INDIA/dbert-agent"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.quietLink}
              >
                DBERT Agent Suite ↗
              </a>
            </div>
          </div>

          <div>
            <span className={styles.monoMeta}>Technical Reports &amp; Verification</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
              <Link href="/labs/publications" className={styles.quietLink}>
                Read technical publications
              </Link>
              <Link href="/about/credentials" className={styles.quietLink}>
                View lab MSME credentials
              </Link>
            </div>
          </div>
        </aside>
      </section>

      <RuleColumns
        eyebrow="Core practice leads"
        title="Specialized domain engineering reviews"
        items={[
          {
            tag: 'Practice 01 · AI Systems',
            title: 'Agent Architecture & RAG',
            body: 'Directs multi-agent workflows, deterministic tool routing, vector embeddings, and LangGraph production implementations.',
          },
          {
            tag: 'Practice 02 · Platform',
            title: 'Full Stack & Distributed APIs',
            body: 'Reviews Next.js App Router architectures, PostgreSQL schema migrations, REST/streaming endpoints, and CI/CD pipelines.',
          },
          {
            tag: 'Practice 03 · MLOps',
            title: 'Quantitative & Applied Data',
            body: 'Audits statistical pipelines, anomaly detection, model calibration, and reproducible Docker inference deployments.',
          },
        ]}
      />

      <EditorialLedger
        eyebrow="Flagship production codebases"
        title="Verified engineering repositories & squad output"
        rows={TEAM_PROJECT_REFERENCES.map((p) => ({
          title: p.title,
          meta: p.stack.slice(0, 4).join(' · '),
          description: p.description,
          link: p.portfolioUrl ? { label: 'Case Study', href: p.portfolioUrl } : undefined,
        }))}
      />

      <CtaBand
        title="Work directly with our engineering leads"
        subtitle="Join an active venture sprint cohort or bring your startup architecture for a technical review."
        primaryAction={{ label: 'Apply for fellowship', href: '/learners/fellowship' }}
        secondaryAction={{ label: 'Apply for startup incubation', href: '/startups/register' }}
      />
    </div>
  );
}
