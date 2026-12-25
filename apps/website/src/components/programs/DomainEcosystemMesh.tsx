import React from 'react';
import Link from 'next/link';
import { GEO_CITIES, PRIMARY_HUB_CITY_SLUGS, GEO_SHORT_DOMAIN_LABELS } from '@/data/geo_domains.config';
import { ACTIVE_DOMAIN_SLUGS, getDomainCrossLinks } from '@/lib/domainCrossLinks';

export type EcosystemSurface =
  | 'courses'
  | 'launchpad'
  | 'accelerate'
  | 'internships'
  | 'jobs'
  | 'directory';

interface DomainEcosystemMeshProps {
  domainSlug: string;
  currentSurface: EcosystemSurface;
  citySlug?: string;
  headingLevel?: 'h2' | 'h3';
}

/**
 * Shared 5-way interconnected ecosystem navigator connecting Courses/Fellowship,
 * Launchpad, Accelerate, Internships, Verified Directory, all 18 Indian tech hubs,
 * and all 11 active technical domains.
 */
export default function DomainEcosystemMesh({
  domainSlug,
  currentSurface,
  citySlug,
  headingLevel = 'h2',
}: DomainEcosystemMeshProps) {
  const links = getDomainCrossLinks(domainSlug, citySlug);
  const HeadingTag = headingLevel;
  const cityBasePrefix =
    currentSurface === 'launchpad'
      ? `/learners/launchpad/${domainSlug}`
      : currentSurface === 'accelerate'
      ? `/learners/accelerate/${domainSlug}`
      : currentSurface === 'internships'
      ? `/internships/${domainSlug}`
      : currentSurface === 'jobs'
      ? `/learners/jobs/${domainSlug}`
      : `/learners/courses/${domainSlug}`;

  const tierCards: {
    key: EcosystemSurface;
    title: string;
    price: string;
    desc: string;
    href: string;
  }[] = [
    {
      key: 'courses',
      title: 'Fellowship Course',
      price: '₹1,999 · 2 Months',
      desc: 'Live client venture PRs, Turnitin evaluation, 1:1 mentor reviews & placement assistance.',
      href: links.fellowshipCourseUrl,
    },
    {
      key: 'accelerate',
      title: 'Accelerate Sprints',
      price: '₹4,999 · 2 Months',
      desc: 'Applied industrial engineering sprints with architecture audits & readiness qualification.',
      href: links.accelerateUrl,
    },
    {
      key: 'launchpad',
      title: 'Launchpad Foundations',
      price: '₹7,999 · 2 Months',
      desc: '0-to-1 beginner track with mentored modules and portfolio capstone.',
      href: links.launchpadUrl,
    },
    {
      key: 'internships',
      title: links.cityName ? `Internships in ${links.cityName}` : 'Remote & City Internships',
      price: '₹499 Deposit Track',
      desc: `Apply to 2026/2027 ${links.label} sprint openings across 223 cities.`,
      href: links.internshipUrl,
    },
    {
      key: 'jobs',
      title: links.cityName ? `Tech Jobs in ${links.cityName}` : 'Fresher & Associate Jobs',
      price: 'Full-Time & Startup Roles',
      desc: `Explore ${links.label} fresher CTC benchmarks and live job openings.`,
      href: links.jobsUrl,
    },
    {
      key: 'directory',
      title: `Verified ${links.directoryLabel} Roster`,
      price: 'Employer Proof Dossiers',
      desc: 'Inspect audited graduate scorecards, Turnitin seals, and employer hiring links.',
      href: links.directoryUrl,
    },
  ];

  return (
    <section
      className="section-alt"
      style={{
        borderTop: '1px solid var(--border-subtle)',
        paddingTop: '2.5rem',
        paddingBottom: '2.5rem',
      }}
    >
      <div className="container">
        <div className="mb-6">
          <div className="doclabel text-xs mb-1">§ ECOSYSTEM PATHWAYS &amp; 223-CITY CORRIDOR</div>
          <HeadingTag className="text-xl md:text-2xl font-bold text-white">
            Explore {links.label} Across Programs &amp; 223 Indian Cities
          </HeadingTag>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Compare beginner, intermediate, live-sprint internship, and full-time job tracks for {links.label}, or inspect verified graduate dossiers.
          </p>
        </div>

        {/* 6-Way Program, Jobs & Talent Directory Matrix */}
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 mb-6">
          {tierCards.map((card) => {
            const isCurrent = card.key === currentSurface;
            return (
              <Link
                key={card.key}
                href={card.href}
                className="card p-4 bg-card border transition-colors flex flex-col justify-between"
                style={{
                  borderColor: isCurrent ? 'var(--accent)' : 'var(--border-subtle)',
                  textDecoration: 'none',
                }}
              >
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-accent mb-1">
                    {card.price}
                  </div>
                  <div className="text-sm font-bold text-white mb-1">{card.title}</div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-3 text-xs font-mono text-accent">
                  {isCurrent ? 'Current Track' : 'Open Pathway →'}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Primary Hubs + Expandable 223 Cities for Active Surface */}
        <div className="card p-5 bg-card border border-line mb-4">
          <div className="text-xs font-mono uppercase tracking-wider text-accent mb-3">
            {links.label} Across Primary Hubs &amp; All {Object.keys(GEO_CITIES).length} Indian Cities
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {PRIMARY_HUB_CITY_SLUGS.filter((s) => Boolean(GEO_CITIES[s])).map((cSlug) => {
              const c = GEO_CITIES[cSlug];
              const activeCity = c.slug === links.citySlug;
              return (
                <Link
                  key={c.slug}
                  href={`${cityBasePrefix}/${c.slug}`}
                  className={`tag-chip text-xs font-mono ${activeCity ? 'border-accent text-accent' : ''}`}
                >
                  {c.name}
                </Link>
              );
            })}
          </div>
          <details>
            <summary className="cursor-pointer text-xs font-mono text-accent font-semibold">
              Browse All {Object.keys(GEO_CITIES).length} Tier-2 &amp; Tier-3 Cities &rarr;
            </summary>
            <div className="flex flex-wrap gap-2 mt-3" style={{ maxHeight: '240px', overflowY: 'auto' }}>
              {Object.values(GEO_CITIES)
                .filter((c) => !PRIMARY_HUB_CITY_SLUGS.includes(c.slug))
                .map((c) => {
                  const activeCity = c.slug === links.citySlug;
                  return (
                    <Link
                      key={c.slug}
                      href={`${cityBasePrefix}/${c.slug}`}
                      className={`tag-chip text-[11px] font-mono ${activeCity ? 'border-accent text-accent' : ''}`}
                    >
                      {c.name}
                    </Link>
                  );
                })}
            </div>
          </details>
        </div>

        {/* All 11 Technical Domains Cross-Navigation */}
        <div className="card p-5 bg-card border border-line">
          <div className="text-xs font-mono uppercase tracking-wider text-accent mb-3">
            Switch Across All 11 DBERT Technical Domains
          </div>
          <div className="flex flex-wrap gap-2">
            {ACTIVE_DOMAIN_SLUGS.map((slug) => {
              const target =
                currentSurface === 'launchpad'
                  ? `/learners/launchpad/${slug}`
                  : currentSurface === 'accelerate'
                  ? `/learners/accelerate/${slug}`
                  : currentSurface === 'internships'
                  ? `/internships/${slug}`
                  : currentSurface === 'jobs'
                  ? `/learners/jobs/${slug}`
                  : `/learners/courses/${slug}`;
              const isSelected = slug === domainSlug;
              return (
                <Link
                  key={slug}
                  href={target}
                  className={`tag-chip text-xs font-mono ${isSelected ? 'border-accent text-accent' : ''}`}
                >
                  {GEO_SHORT_DOMAIN_LABELS[slug]}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
