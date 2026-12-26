import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  GEO_CITIES,
  GEO_ROLES,
  GEO_SHORT_DOMAIN_LABELS,
  PRIMARY_HUB_CITY_SLUGS,
  buildGeoJobDescription,
  buildGeoJobTitle,
  isIndexableTierCity,
} from '@/data/geo_domains.config';
import TrackLeadCaptureForm from '@/components/forms/TrackLeadCaptureForm';
import DomainEcosystemMesh from '@/components/programs/DomainEcosystemMesh';
import { resolveDirectoryTarget } from '@/lib/domainCrossLinks';
import { getCityProfileData } from '@/lib/cityIntelligence';
import { MapPin, Briefcase, ShieldCheck, ArrowRight, Building } from 'lucide-react';
import s from '../../learners.module.css';

export const dynamicParams = true;
export const revalidate = 86400;

interface PageProps {
  params: Promise<{ role: string }>;
}

export async function generateStaticParams() {
  const cityParams = PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c])).map((role) => ({ role }));
  const roleParams = Object.keys(GEO_ROLES).map((role) => ({ role }));
  return [...cityParams, ...roleParams];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { role: slug } = await params;

  if (GEO_CITIES[slug]) {
    const city = GEO_CITIES[slug];
    const indexable = isIndexableTierCity(slug);
    const canonical = slug === 'remote' ? 'https://dbert.in/remote-jobs' : `https://dbert.in/learners/jobs/${slug}`;
    const title = `Tech & AI Jobs in ${city.shortName} (2027)`;
    const description = `Explore fresher and associate AI, Full Stack, Data & Cloud tech jobs in ${city.shortName}. Verified GitHub portfolios and startup referrals via DBERT.`;
    return {
      title,
      description,
      robots: indexable ? undefined : { index: false, follow: true },
      alternates: {
        canonical,
        types: { 'text/markdown': `https://dbert.in/md/learners/jobs/${slug}` },
      },
      openGraph: {
        title: `${title} | DBERT`,
        description,
        url: `https://dbert.in/learners/jobs/${slug}`,
        type: 'website',
      },
    };
  }

  if (GEO_ROLES[slug]) {
    const roleShort = GEO_SHORT_DOMAIN_LABELS[slug] || GEO_ROLES[slug].title;
    const title = `${roleShort} Jobs in India — 223 Cities (2027)`;
    const description = `Browse ${roleShort} fresher and associate jobs across 223 Indian cities and remote hubs. Verified rubrics, ATS resume check, and direct startup referrals.`;
    return {
      title,
      description,
      alternates: {
        canonical: `https://dbert.in/learners/jobs/${slug}`,
        types: { 'text/markdown': `https://dbert.in/md/learners/jobs/${slug}` },
      },
      openGraph: {
        title: `${title} | DBERT`,
        description,
        url: `https://dbert.in/learners/jobs/${slug}`,
        type: 'website',
      },
    };
  }

  const match = slug.match(/^([a-z-]+)-jobs-in-([a-z-]+)$/);
  if (match) {
    const [, rSlug, cSlug] = match;
    if (GEO_ROLES[rSlug] && GEO_CITIES[cSlug]) {
      const indexable = isIndexableTierCity(cSlug);
      const title = buildGeoJobTitle(rSlug, cSlug);
      const description = buildGeoJobDescription(rSlug, cSlug);
      return {
        title,
        description,
        robots: indexable ? undefined : { index: false, follow: true },
        alternates: {
          canonical: `https://dbert.in/learners/jobs/${slug}`,
          types: { 'text/markdown': `https://dbert.in/md/learners/jobs/${slug}` },
        },
        openGraph: {
          title: `${title} | DBERT`,
          description,
          url: `https://dbert.in/learners/jobs/${slug}`,
          type: 'website',
        },
      };
    }
  }

  return {
    title: 'Tech Jobs Across India | DBERT',
    description: 'Explore verified engineering and AI jobs across 223 Indian cities and remote tech hubs.',
    alternates: { canonical: 'https://dbert.in/learners/jobs' },
  };
}

export default async function JobsSlugDispatcher({ params }: PageProps) {
  const { role: slug } = await params;

  let cityData = GEO_CITIES[slug];
  let roleData = GEO_ROLES[slug];
  let isCombined = false;

  if (!cityData && !roleData) {
    const match = slug.match(/^([a-z-]+)-jobs-in-([a-z-]+)$/);
    if (match) {
      const [, rSlug, cSlug] = match;
      roleData = GEO_ROLES[rSlug];
      cityData = GEO_CITIES[cSlug];
      isCombined = true;
    }
  }

  if (!cityData && !roleData) {
    notFound();
  }

  const cityProfile = cityData ? getCityProfileData(cityData.slug) : undefined;
  const pageTitle = isCombined && roleData && cityData
    ? `${roleData.title} Jobs in ${cityData.name}`
    : cityData
    ? `Software & AI Jobs in ${cityData.name}`
    : `${roleData?.title} Jobs in India`;

  const pageSubtitle = cityData
    ? `Verified fresher, associate, and remote engineering roles accessible from ${cityData.locality}, ${cityData.region}. ${cityProfile?.techCorridorFocus || cityData.techCorridorFocus}`
    : `Explore ${roleData?.title} fresher and associate opportunities across 223 Indian cities. Pair verified production GitHub PRs with direct LMS job applications.`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: pageTitle,
        description: pageSubtitle,
        url: `https://dbert.in/learners/jobs/${slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dbert.in' },
          { '@type': 'ListItem', position: 2, name: 'Tech Jobs', item: 'https://dbert.in/learners/jobs' },
          { '@type': 'ListItem', position: 3, name: pageTitle, item: `https://dbert.in/learners/jobs/${slug}` },
        ],
      },
    ],
  };

  return (
    <div className={s.pageWrapper} style={{ background: 'var(--surface-base)', minHeight: '100vh', color: 'var(--text-primary)' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 20px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 24, flexWrap: 'wrap' }}>
          <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <Link href="/learners/jobs" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Jobs</Link>
          <span>/</span>
          <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{pageTitle}</span>
        </div>

        <div style={{ marginBottom: 40, borderBottom: '1px solid var(--border-subtle)', paddingBottom: 32 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: 'var(--accent-soft)', border: '1px solid var(--border-accent)', borderRadius: 20, color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600, marginBottom: 16 }}>
            <ShieldCheck size={14} /> Verified Builder Job &amp; Placement Network
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 12, color: 'var(--text-primary)' }}>
            {pageTitle}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: 820, lineHeight: 1.6 }}>
            {pageSubtitle}
          </p>

          {cityData && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 20, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={16} style={{ color: 'var(--accent)' }} /> {cityData.locality}, {cityData.region}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Building size={16} style={{ color: 'var(--ok)' }} /> Fresher CTC: {cityProfile?.fresherCtcRange || '₹3.8 – ₹9.5 LPA'}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Briefcase size={16} style={{ color: 'var(--ok)' }} /> Remote + Metro Hiring Access
              </span>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 36, alignItems: 'start' }}>
          <div>
            {roleData && (
              <>
                <div style={{ padding: 20, background: 'var(--surface-tint)', border: '1px solid var(--border-subtle)', borderRadius: 10, marginBottom: 24 }}>
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Briefcase size={16} style={{ color: 'var(--ok)' }} /> Core Competencies Employers Screen For
                  </h2>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>
                    {roleData.desc}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {roleData.skills.map((skill) => (
                      <span key={skill} style={{ fontSize: '0.75rem', fontFamily: 'monospace', background: 'var(--accent-soft)', border: '1px solid var(--border-accent)', padding: '3px 8px', borderRadius: 4, color: 'var(--accent)', fontWeight: 600 }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ padding: 20, background: 'var(--surface-tint)', border: '1px solid var(--border-subtle)', borderRadius: 10, marginBottom: 24 }}>
                  <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <MapPin size={16} style={{ color: 'var(--accent)' }} /> {roleData.title} Jobs Across 223 Indian Cities
                  </h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                    Choose a metro hub or expand all 223 Tier-1, Tier-2 &amp; Tier-3 Indian cities:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                    {PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c])).map((cSlug) => {
                      const c = GEO_CITIES[cSlug];
                      return (
                        <Link
                          key={c.slug}
                          href={`/learners/jobs/${roleData.slug}/${c.slug}`}
                          style={{
                            fontSize: '0.76rem',
                            fontFamily: 'monospace',
                            padding: '5px 10px',
                            borderRadius: 999,
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid var(--border-strong)',
                            color: 'var(--text-secondary)',
                            textDecoration: 'none',
                          }}
                        >
                          {c.name}
                        </Link>
                      );
                    })}
                  </div>
                  <details>
                    <summary style={{ cursor: 'pointer', fontSize: '0.78rem', fontFamily: 'monospace', color: 'var(--accent)', fontWeight: 600 }}>
                      View All {Object.keys(GEO_CITIES).length} Tier-2 &amp; Tier-3 Cities &rarr;
                    </summary>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10, maxHeight: 260, overflowY: 'auto' }}>
                      {Object.values(GEO_CITIES)
                        .filter((c) => !PRIMARY_HUB_CITY_SLUGS.includes(c.slug))
                        .map((c) => (
                          <Link
                            key={c.slug}
                            href={`/learners/jobs/${roleData.slug}/${c.slug}`}
                            style={{
                              fontSize: '0.72rem',
                              fontFamily: 'monospace',
                              padding: '4px 8px',
                              borderRadius: 999,
                              background: 'rgba(255,255,255,0.03)',
                              border: '1px solid var(--border-subtle)',
                              color: 'var(--text-secondary)',
                              textDecoration: 'none',
                            }}
                          >
                            {c.name}
                          </Link>
                        ))}
                    </div>
                  </details>
                </div>
              </>
            )}

            {cityData && !roleData && (
              <div style={{ marginBottom: 28 }}>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>
                  Tech Job Tracks &amp; Career Pathways in {cityData.name}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
                  {Object.entries(GEO_ROLES).map(([rKey, rVal]) => (
                    <div
                      key={rKey}
                      style={{
                        padding: 12,
                        background: 'var(--surface-tint)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: 8,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                      }}
                    >
                      <Link
                        href={`/learners/jobs/${rKey}/${cityData.slug}`}
                        style={{
                          textDecoration: 'none',
                          color: 'var(--text-primary)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                        }}
                      >
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{rVal.title}</span>
                        <ArrowRight size={14} style={{ color: 'var(--ok)' }} />
                      </Link>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, fontSize: '0.72rem', fontFamily: 'monospace' }}>
                        <Link href={`/internships/${rKey}/${cityData.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>Internships</Link>
                        <span style={{ color: 'var(--text-faint)' }}>&middot;</span>
                        <Link href={`/learners/courses/${rKey}/${cityData.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>Course</Link>
                        <span style={{ color: 'var(--text-faint)' }}>&middot;</span>
                        <Link href={resolveDirectoryTarget(rKey).url} style={{ color: 'var(--ok)', textDecoration: 'none' }}>Directory</Link>
                      </div>
                    </div>
                  ))}
                </div>
                {cityData.slug !== 'remote' && (
                  <div style={{ marginTop: 16 }}>
                    <Link href={`/partners/educational/${cityData.slug}`} className="btn btn-outline btn-sm">
                      Colleges &amp; Institutes in {cityData.name}: Partner With DBERT &rarr;
                    </Link>
                  </div>
                )}
              </div>
            )}

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={`https://lms.dbert.in/jobs${roleData ? `/${roleData.slug === 'data-analytics' ? 'data-analyst' : roleData.slug}` : ''}${cityData ? `/${cityData.slug}` : ''}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Browse Live Job Board on LMS ↗
              </a>
              <Link href="/learners/resume-checker" className="btn btn-outline btn-sm">
                Free AI ATS Resume Checker &rarr;
              </Link>
              <Link href="/enroll/1999" className="btn btn-outline btn-sm">
                Fast-Track via ₹1,999 Fellowship &rarr;
              </Link>
            </div>
          </div>

          <div style={{ position: 'sticky', top: 24 }}>
            <TrackLeadCaptureForm
              initialCity={cityData ? cityData.name : ''}
              initialDomain={roleData ? roleData.slug : 'ai-agent-development'}
              title={`Job Placement Support: ${pageTitle}`}
              subtitle="Get matched with verified DBERT portfolio startups & partner openings, plus a syllabus & ATS readiness review."
            />
          </div>
        </div>
      </div>

      {roleData && (
        <DomainEcosystemMesh
          domainSlug={roleData.slug}
          currentSurface="jobs"
          citySlug={cityData?.slug}
        />
      )}
    </div>
  );
}
