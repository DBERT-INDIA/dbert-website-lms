import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import HandNote from '../ui/HandNote';
import ContributorCards from '../ui/ContributorCards';
import ContributorForm from '../ui/ContributorForm';
import VentureProjectTeamSection from '../ui/VentureProjectTeamSection';
import PortfolioInteractiveLab from '@/components/r3-pages/PortfolioInteractiveLab';
import f from '../ui/forms.module.css';
import s from './CaseStudyTemplate.module.css';

interface CaseStudyTemplateProps {
  logoText: string;
  logoSrc?: string;
  name: string;
  externalLink: string;
  challenge: string;
  contribution: string;
  outcome: string;
  metrics?: string;
  slug?: string;
}

export default function CaseStudyTemplate({
  logoText,
  logoSrc,
  name,
  externalLink,
  challenge,
  contribution,
  outcome,
  metrics,
  slug,
}: CaseStudyTemplateProps) {
  return (
    <div className="container pad-block">
      <div className={s.head}>
        {logoSrc && (
          <div className={s.logoFrame}>
            <Image src={logoSrc} alt={`${name} Logo`} fill className={s.logoImg} />
          </div>
        )}
        <div className="doclabel">
          § 01 — VENTURE CASE STUDY ANALYSIS <span className="rev">rev: 2026.2</span>
        </div>
        <div className="stack-h justify-center align-baseline gap-3 flex-wrap">
          <h1>{name}</h1>
          <HandNote tone="amber">
            audited production architecture ✍
          </HandNote>
        </div>
        <p>
          <a href={externalLink} target="_blank" rel="noopener noreferrer" className={s.siteLink}>
            Visit Website ({logoText}) ↗
          </a>
        </p>
      </div>

      <PortfolioInteractiveLab slug={slug} />

      <div className={s.body}>
        <section className="card">
          <h2 className="card-title">The Challenge</h2>
          <p className={f.cardCopy}>{challenge}</p>
        </section>

        <section className="card">
          <h2 className="card-title">What DBERT Provided</h2>
          <p className={f.cardCopy}>{contribution}</p>
        </section>

        <section className="card">
          <h2 className="card-title">The Outcome</h2>
          <p className={f.cardCopy}>{outcome}</p>
        </section>

        {metrics && (
          <section className={`card ${s.metricsCard}`}>
            <h2 className={s.metricsTitle}>Key Metrics</h2>
            <p className={s.metricsValue}>{metrics}</p>
          </section>
        )}

        {/* Live Venture Founding Team */}
        {slug && <VentureProjectTeamSection projectSlug={slug} projectName={name} />}

        {/* Contributing Research & Engineering Team */}
        {slug && (
          <section id="team" className="card" style={{ padding: '2rem' }}>
            <div className="doclabel mb-2">§ 05 — CONTRIBUTING RESEARCH TEAM</div>
            <h2 className="card-title" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
              Interns Currently Working on {name}
            </h2>
            <p className={f.cardCopy} style={{ marginBottom: '1.75rem' }}>
              Meet the DBERT interns actively contributing to this research and engineering track.
            </p>
            <ContributorCards projectSlug={slug} projectName={name} />
            <div style={{ marginTop: '2rem' }}>
              <ContributorForm projectSlug={slug} projectName={name} />
            </div>
          </section>
        )}

        <section className={s.section} style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid var(--border-accent)', borderRadius: '14px', background: 'var(--surface-card)' }}>
          <div className="doclabel mb-2">§ FOUNDER &amp; VENTURE STUDIO DEEP-DIVES</div>
          <h2 className={s.sectionTitle}>Read the Full Engineering &amp; Founder Story</h2>
          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', marginTop: '0.85rem' }}>
            <Link href={`/blog/${slug}-founder-story-problem-solution-dbert-2026`} className="btn btn-outline btn-sm">
              Founding Team Story: Problem, Ops &amp; Hiring &rarr;
            </Link>
            <Link href={`/blog/dbert-venture-studio-${slug}-engineering-architecture-2026`} className="btn btn-outline btn-sm">
              DBERT Venture Studio Architecture &amp; Solutions &rarr;
            </Link>
          </div>
        </section>

        <div className={s.foot}>
          <Link href="/startups/register" className="btn btn-primary">Get Similar Support for Your Startup</Link>
        </div>
      </div>
    </div>
  );
}
