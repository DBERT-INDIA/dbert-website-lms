'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { GEO_CITIES, GEO_ROLES, PRIMARY_HUB_CITY_SLUGS } from '@/data/geo_domains.config';
import TrackedLink from '@/components/ui/TrackedLink';

interface CityProgramsNavigatorProps {
  currentRoleSlug?: string;
  articleSlug?: string;
}

type ProgramTier = 'launchpad' | 'accelerate' | 'internship' | 'jobs' | 'lms-jobs';

interface TierMeta {
  id: ProgramTier;
  label: string;
  badge: string;
  tagline: string;
  fee: string;
  accentColor: string;
}

const TIERS: TierMeta[] = [
  {
    id: 'launchpad',
    label: 'DBERT Launchpad',
    badge: '₹7,999 · 2 Months',
    tagline: 'Beginner 0-to-1 Coding Labs & Git Workflows',
    fee: '₹7,999',
    accentColor: '#38BDF8',
  },
  {
    id: 'accelerate',
    label: 'DBERT Accelerate',
    badge: '₹4,999 · 2 Months',
    tagline: 'Applied Engineering Sprints & Senior PR Reviews',
    fee: '₹4,999',
    accentColor: '#A78BFA',
  },
  {
    id: 'internship',
    label: 'Technical Incubation',
    badge: '₹1,999 · Production PRs',
    tagline: 'Live Venture Repositories & Cryptographic Credentials',
    fee: '₹1,999 (or ₹1,500 after ₹499 credit)',
    accentColor: '#34D399',
  },
  {
    id: 'jobs',
    label: 'Tech Jobs & Placements',
    badge: 'Fresher & Associate Roles',
    tagline: 'Verified Portfolio Hiring Across 223 Cities',
    fee: '0% Markup · Direct Referrals',
    accentColor: '#38BDF8',
  },
  {
    id: 'lms-jobs',
    label: 'LMS Live Postings',
    badge: 'Current production roles',
    tagline: 'Direct Production Repos: Aivara, Alkame, Gayatri & LMS',
    fee: 'View role details on LMS',
    accentColor: '#E2B96F',
  },
];

export default function CityProgramsNavigator({
  currentRoleSlug = 'ai-agent-development',
  articleSlug = '',
}: CityProgramsNavigatorProps) {
  const [activeTier, setActiveTier] = useState<ProgramTier>('internship');
  const [cityQuery, setCityQuery] = useState('');
  const [showAllCities, setShowAllCities] = useState(false);
  const roleMeta = GEO_ROLES[currentRoleSlug] || GEO_ROLES['ai-agent-development'] || Object.values(GEO_ROLES)[0];
  const allCities = useMemo(() => Object.values(GEO_CITIES), []);
  const cities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (q) {
      return allCities.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q) ||
          c.slug.includes(q)
      ).slice(0, 36);
    }
    if (showAllCities) return allCities;
    return PRIMARY_HUB_CITY_SLUGS.map((s) => GEO_CITIES[s]).filter(Boolean);
  }, [allCities, cityQuery, showAllCities]);

  const activeMeta = TIERS.find((t) => t.id === activeTier) || TIERS[2];

  const getHrefForCity = (citySlug: string): string => {
    switch (activeTier) {
      case 'launchpad':
        return `/learners/launchpad/${roleMeta.slug}/${citySlug}`;
      case 'accelerate':
        return `/learners/accelerate/${roleMeta.slug}/${citySlug}`;
      case 'internship':
        return `/internships/${roleMeta.slug}/${citySlug}`;
      case 'jobs':
        return `/learners/jobs/${roleMeta.slug}/${citySlug}`;
      case 'lms-jobs':
        if (citySlug === 'remote') {
          return `https://lms.dbert.in/internships/${roleMeta.slug}`;
        }
        return `https://lms.dbert.in/internships/${roleMeta.slug}/${citySlug}`;
      default:
        return `/internships/${roleMeta.slug}/${citySlug}`;
    }
  };

  return (
    <section
      aria-label="223 Indian Cities Navigator"
      style={{
        background: 'var(--surface-card)',
        border: `1px solid ${activeMeta.accentColor}33`,
        borderRadius: '16px',
        padding: '1.5rem',
        margin: '2rem 0',
        boxShadow: 'var(--elev-card)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
        <div>
          <div style={{ color: activeMeta.accentColor, fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.25rem' }}>
            Interactive Regional Navigator • {allCities.length} Indian Cities
          </div>
          <h3 style={{ color: 'var(--text-primary)', fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>
            {roleMeta.title} Courses, Internships &amp; Jobs Across India
          </h3>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'var(--surface-tint)', padding: '0.35rem 0.75rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: activeMeta.accentColor, display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600 }}>{activeMeta.badge}</span>
        </div>
      </div>

      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.5, margin: '0 0 1.25rem' }}>
        Select a pathway below to view program details, local college corridors, and active production cohorts tailored to your preferred city:
      </p>

      {/* Program Tiers Selector Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {TIERS.map((tier) => {
          const isActive = tier.id === activeTier;
          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => setActiveTier(tier.id)}
              style={{
                background: isActive ? `${tier.accentColor}1A` : 'rgba(255, 255, 255, 0.03)',
                border: isActive ? `1.5px solid ${tier.accentColor}` : '1px solid var(--border-subtle)',
                borderRadius: '10px',
                padding: '0.65rem 0.85rem',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.2rem' }}>
                <span style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)', fontSize: '0.825rem', fontWeight: 700 }}>
                  {tier.label}
                </span>
                <span style={{ fontSize: '0.7rem', color: tier.accentColor, fontWeight: 700 }}>
                  {tier.fee.split(' ')[0]}
                </span>
              </div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {tier.tagline}
              </div>
            </button>
          );
        })}
      </div>

      {/* City Links Grid (223 Cities Searchable) */}
      <div style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '1rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', fontWeight: 600 }}>
            Active Cohorts in {allCities.length} Cities &bull; {activeMeta.label}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="text"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              placeholder="Filter 223 cities or states..."
              style={{
                padding: '0.3rem 0.6rem',
                borderRadius: '6px',
                border: '1px solid rgba(255,255,255,0.14)',
                background: 'rgba(2,6,23,0.65)',
                color: '#fff',
                fontSize: '0.74rem',
              }}
            />
            {!cityQuery && (
              <button
                type="button"
                onClick={() => setShowAllCities((v) => !v)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--accent)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                {showAllCities ? 'Show Top 18' : `Show All ${allCities.length}`}
              </button>
            )}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '0.5rem' }}>
          {cities.map((city) => {
            const isRemote = city.slug === 'remote';
            const href = getHrefForCity(city.slug);
            const isExternal = href.startsWith('http');

            return (
              <TrackedLink
                key={city.slug}
                href={href}
                eventName="navigator_city_click"
                eventParams={{
                  articleSlug,
                  city: city.slug,
                  tier: activeTier,
                  domain: roleMeta.slug,
                }}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.45rem 0.65rem',
                  borderRadius: '8px',
                  background: isRemote ? 'rgba(56, 189, 248, 0.12)' : 'rgba(255, 255, 255, 0.02)',
                  border: isRemote ? '1px solid rgba(56, 189, 248, 0.35)' : '1px solid rgba(255, 255, 255, 0.06)',
                  color: isRemote ? 'var(--accent)' : 'var(--text-secondary)',
                  fontSize: '0.78rem',
                  fontWeight: isRemote ? 700 : 500,
                  textDecoration: 'none',
                  transition: 'background 0.15s, transform 0.15s',
                }}
              >
                <span>{city.shortName}</span>
                <span style={{ color: 'var(--text-faint)', fontSize: '0.7rem' }}>&rarr;</span>
              </TrackedLink>
            );
          })}
        </div>
      </div>

      {/* Pathway Callout Footer */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
          Already paid ₹499 caution deposit? Net remaining balance is strictly <strong style={{ color: 'var(--text-primary)' }}>₹1,500</strong> for technical incubation.
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link
            href="/enroll/1999"
            style={{
              color: 'var(--ok)',
              fontSize: '0.78rem',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Complete ₹1,500 Balance &rarr;
          </Link>
          <span style={{ color: 'var(--text-faint)' }}>|</span>
          <Link
            href="/verify/directory"
            style={{
              color: 'var(--accent)',
              fontSize: '0.78rem',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Pre-Vetted Directory &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
}
