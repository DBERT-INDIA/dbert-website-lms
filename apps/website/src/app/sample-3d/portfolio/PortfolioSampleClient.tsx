'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import VentureStack3D from '@/components/3d/VentureStack3D';
import PortfolioSquadCounter from '@/components/ui/PortfolioSquadCounter';
import { toSampleHref } from '@/components/unslop/sampleLinks';
import styles from '../page.module.css';

export interface StartupCaseStudy {
  name: string;
  linkText: string;
  url: string;
  slug: string;
  sector: string;
  challenge: string;
  contribution: string;
  outcome: string;
  metrics: string;
  stack: string;
}

export default function PortfolioSampleClient({
  startups,
}: {
  startups: StartupCaseStudy[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = startups[activeIndex] ?? startups[0];

  const blades = startups.map((st) => ({
    name: st.name,
    sector: st.sector,
    metrics: st.metrics,
    stack: st.stack,
  }));

  return (
    <div className={styles.page}>
      {/* Hero: Founder Proof + Unboxed 3D Venture Deck */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>Incubated Venture Portfolio · 2026</p>
          <h1 className={styles.headline}>Startups we helped build and launch</h1>
          <p className={styles.subhead}>
            Real teams. Real products. Real impact. See how DBERT-incubated startups transformed
            ideas into production-grade AI systems shipping to customers.
          </p>
          <div className={styles.actions}>
            <Link href={toSampleHref('/startups/register')} className={styles.primaryBtn}>
              <span>Build your startup with a squad</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
            <Link href={toSampleHref('/startups')} className={styles.quietLink}>
              See the incubation model
            </Link>
          </div>
          <div className={styles.trustLine}>
            <span>5 Ventures Shipped</span>
            <span aria-hidden="true">·</span>
            <span>2–6% Equity Co-Dev</span>
            <span aria-hidden="true">·</span>
            <span>Max 10 Engineers / Squad</span>
          </div>
        </div>

        <div className={styles.heroStage}>
          <VentureStack3D
            activeIndex={activeIndex}
            onSelect={setActiveIndex}
            blades={blades}
          />
          <div className={styles.stageControls}>
            <div className={styles.tabStrip} role="tablist" aria-label="Portfolio ventures">
              {startups.map((st, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={st.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(idx)}
                    className={`${styles.tabTextBtn} ${
                      isActive ? styles.tabTextBtnActive : ''
                    }`}
                  >
                    {st.name}
                  </button>
                );
              })}
            </div>
            <Link
              href={toSampleHref(`/startups/portfolio/${selected.slug}`)}
              className={styles.quietLink}
            >
              Read case study
              <ArrowRight size={14} strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Selected Venture Dossier Spotlight (3-Col Spread) */}
      <section className={styles.spotlightPanel} aria-labelledby="spotlight-heading">
        <div className={styles.spotlightHead}>
          <div>
            <span className={styles.monoCode}>
              0{activeIndex + 1} · {selected.sector}
            </span>
            <h2 id="spotlight-heading" className={styles.sectionTitle} style={{ marginTop: '4px' }}>
              {selected.name}
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
            <PortfolioSquadCounter projectSlug={selected.slug} />
            <a
              href={selected.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quietLink}
            >
              {selected.linkText}
              <ExternalLink size={14} strokeWidth={1.5} />
            </a>
          </div>
        </div>

        <div className={styles.spotlightGrid}>
          <div>
            <div className={styles.monoMeta} style={{ marginBottom: '6px' }}>
              The challenge
            </div>
            <p className={styles.colBody}>{selected.challenge}</p>
          </div>
          <div>
            <div className={styles.monoMeta} style={{ marginBottom: '6px' }}>
              DBERT architecture &amp; contribution
            </div>
            <p className={styles.colBody}>{selected.contribution}</p>
          </div>
          <div>
            <div className={styles.monoMeta} style={{ marginBottom: '6px' }}>
              Measured outcome
            </div>
            <p className={styles.colBody}>{selected.outcome}</p>
          </div>
        </div>

        <div className={styles.stageControls}>
          <span className={styles.monoMeta}>{selected.metrics}</span>
          <Link
            href={toSampleHref(`/startups/portfolio/${selected.slug}`)}
            className={styles.quietLink}
          >
            Full technical dossier for {selected.name}
            <ArrowRight size={14} strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* Complete 5-Venture Index Ledger (Zero Orphan 5th Card) */}
      <section className={styles.section} aria-labelledby="ledger-heading">
        <div className={styles.sectionHeader}>
          <span className={styles.monoCode}>Co-developed case studies</span>
          <h2 id="ledger-heading" className={styles.sectionTitle}>
            All five incubated ventures
          </h2>
          <p className={styles.sectionSub}>
            Select any row to bring its dossier to the front of the 3D deck and spotlight above.
          </p>
        </div>

        <div className={styles.ledger}>
          {startups.map((startup, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <div
                key={startup.slug}
                role="button"
                tabIndex={0}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`${styles.ledgerRowInteractive} ${
                  isSelected ? styles.ledgerRowActive : ''
                }`}
              >
                <div className={styles.ledgerPrimary}>
                  <span className={styles.ledgerTitle}>{startup.name}</span>
                  <span className={styles.monoMeta}>{startup.sector}</span>
                </div>
                <div className={styles.ledgerDesc}>
                  <div>{startup.outcome}</div>
                  <div className={styles.monoMeta} style={{ marginTop: '4px' }}>
                    Stack: {startup.stack}
                  </div>
                </div>
                <div className={styles.monoMeta}>{startup.metrics}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <Link
                    href={toSampleHref(`/startups/portfolio/${startup.slug}`)}
                    className={styles.quietLink}
                    onClick={(e) => e.stopPropagation()}
                  >
                    Dossier
                    <ArrowRight size={14} strokeWidth={1.5} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Join Incubation Band */}
      <section className={styles.ctaBand} aria-labelledby="join-incubation-heading">
        <span className={styles.monoCode}>Join incubation</span>
        <h2 id="join-incubation-heading" className={styles.sectionTitle}>
          Build your startup with a pre-vetted squad
        </h2>
        <p className={styles.sectionSub}>
          Partner with DBERT Venture Studio for dedicated pre-vetted engineering squads (max 10 per
          project team), verified production pull requests, server micro-grants, and equity
          co-development.
        </p>
        <div className={styles.actions}>
          <Link href={toSampleHref('/startups/register')} className={styles.primaryBtn}>
            <span>Build Your Startup With a Pre-Vetted Squad</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </Link>
        </div>
      </section>

      {/* Quiet Sample Footer Navigation */}
      <footer className={styles.sampleFooter} aria-label="Sample page navigation">
        <span>DBERT Editorial Sample Pages</span>
        <div className={styles.sampleFooterLinks}>
          <Link href="/sample-3d" className={styles.sampleFooterLink}>
            Studio Overview
          </Link>
          <Link
            href="/sample-3d/portfolio"
            className={`${styles.sampleFooterLink} ${styles.sampleFooterLinkActive}`}
          >
            Portfolio
          </Link>
          <Link href="/sample-3d/launchpad" className={styles.sampleFooterLink}>
            Launchpad
          </Link>
          <Link href="/sample-3d/fellowship" className={styles.sampleFooterLink}>
            Fellowship
          </Link>
        </div>
      </footer>
    </div>
  );
}
