import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  GEO_CITIES,
  GEO_ROLES,
  GEO_SHORT_DOMAIN_LABELS,
  PRIMARY_HUB_CITY_SLUGS,
  buildGeoInternshipDescription,
  buildGeoInternshipTitle,
  generateCityHeadline,
  isIndexableTierCity,
} from '@/data/geo_domains.config';
import TrackLeadCaptureForm from '@/components/forms/TrackLeadCaptureForm';
import DomainEcosystemMesh from '@/components/programs/DomainEcosystemMesh';
import { resolveDirectoryTarget } from '@/lib/domainCrossLinks';
import { MapPin, Briefcase, Award, ShieldCheck, CheckCircle2, ArrowRight, Building, GraduationCap, Banknote } from 'lucide-react';
import s from '../../learners/learners.module.css';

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

  // Case 1: City Slug
  if (GEO_CITIES[slug]) {
    const city = GEO_CITIES[slug];
    const indexable = isIndexableTierCity(slug);
    const canonical = slug === 'remote' ? 'https://dbert.in/remote-internships' : `https://dbert.in/internships/${slug}`;
    const title = `Tech & AI Internships in ${city.shortName} (2027)`;
    const description = `Apply for verified 2-month AI and software internships in ${city.shortName}. Ship client PRs with 1:1 mentor reviews, MSME credentials, and placement support.`;
    return {
      title,
      description,
      robots: indexable ? undefined : { index: false, follow: true },
      alternates: {
        canonical,
        types: { 'text/markdown': `https://dbert.in/md/internships/${slug}` },
      },
      openGraph: {
        title: `${title} | DBERT`,
        description,
        url: `https://dbert.in/internships/${slug}`,
        type: 'website'
      }
    };
  }

  // Case 2: Role Slug
  if (GEO_ROLES[slug]) {
    const roleShort = GEO_SHORT_DOMAIN_LABELS[slug] || GEO_ROLES[slug].title;
    const title = `${roleShort} Internships in India (2027)`;
    const description = `Apply for 2-month ${roleShort} production internships across 223 Indian cities and remote hubs. Ship live PRs with mentor reviews and verified MSME certs.`;
    return {
      title,
      description,
      alternates: {
        canonical: `https://dbert.in/internships/${slug}`,
        types: { 'text/markdown': `https://dbert.in/md/internships/${slug}` },
      },
      openGraph: {
        title: `${title} | DBERT`,
        description,
        url: `https://dbert.in/internships/${slug}`,
        type: 'website'
      }
    };
  }

  // Case 3: Combined slug format: [role]-internships-in-[city]
  const match = slug.match(/^([a-z-]+)-internships-in-([a-z-]+)$/);
  if (match) {
    const [, rSlug, cSlug] = match;
    const role = GEO_ROLES[rSlug];
    const city = GEO_CITIES[cSlug];
    if (role && city) {
      const indexable = isIndexableTierCity(cSlug);
      const title = buildGeoInternshipTitle(rSlug, cSlug);
      const description = buildGeoInternshipDescription(rSlug, cSlug);
      return {
        title,
        description,
        robots: indexable ? undefined : { index: false, follow: true },
        alternates: {
        canonical: `https://dbert.in/internships/${slug}`,
        types: { 'text/markdown': `https://dbert.in/md/internships/${slug}` },
      },
        openGraph: {
          title: `${title} | DBERT`,
          description,
          url: `https://dbert.in/internships/${slug}`,
          type: 'website'
        }
      };
    }
  }

  return {
    title: 'Internships',
    description: 'Explore verified engineering and AI production internships across India and global remote tech hubs with dedicated placement assistance.',
    alternates: { canonical: 'https://dbert.in/internships' },
    openGraph: {
      title: 'Internships | DBERT',
      description: 'Explore verified engineering and AI production internships across India and global remote tech hubs with dedicated placement assistance.',
      url: 'https://dbert.in/internships',
      type: 'website'
    }
  };
}

export default async function InternshipSlugDispatcher({ params }: PageProps) {
  const { role: slug } = await params;

  let cityData = GEO_CITIES[slug];
  let roleData = GEO_ROLES[slug];
  let isCombined = false;

  if (!cityData && !roleData) {
    const match = slug.match(/^([a-z-]+)-internships-in-([a-z-]+)$/);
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

  const pageTitle = isCombined && roleData && cityData
    ? `${roleData.title} Internships in ${cityData.name}`
    : cityData
    ? `Software & AI Internships in ${cityData.name}`
    : `${roleData?.title} Internships`;

  const pageSubtitle = cityData
    ? `Verified venture squad internships across ${cityData.locality}, ${cityData.region}. Build production features, pass Turnitin evaluations, and secure Live Production Repo Assignment & Dedicated Placement Support.`
    : `Verified engineering sprint internships across 223 Indian cities. Build production codebases with senior code reviews and Live Production Repo Assignment & Dedicated Placement Support.`;

  const headline = isCombined && roleData && cityData
    ? generateCityHeadline(roleData.title, cityData.name)
    : cityData
    ? generateCityHeadline('Engineering & AI Internships', cityData.name)
    : roleData
    ? generateCityHeadline(roleData.title, 'Pan-India')
    : 'Engineering & AI Internships — Live Production Repo Assignment & Dedicated Placement Support';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOccupationalProgram', 'Course'],
        '@id': `https://dbert.in/internships/${slug}#program`,
        name: pageTitle,
        description: `${pageSubtitle} ${headline}.`,
        educationalProgramMode: 'online',
        timeToComplete: 'P8W',
        provider: {
          '@type': 'EducationalOrganization',
          '@id': 'https://dbert.in/#organization',
          name: 'DBERT Technical Council & Venture Studio',
          url: 'https://dbert.in'
        },
        offers: {
          '@type': 'Offer',
          name: 'DBERT Applied Incubation Fellowship (2 Months)',
          price: 1999,
          priceCurrency: 'INR',
          url: 'https://dbert.in/enroll/1999',
        },
      }
    ]
  };

  return (
    <div className={s.pageWrapper} style={{ background: 'var(--surface-base)', minHeight: '100vh', color: 'var(--text-primary)' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 20px 80px' }}>
        {/* Breadcrumb Navigation */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: 24 }}>
          <Link href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</Link>
          <span>/</span>
          <Link href="/internships" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Internships</Link>
          <span>/</span>
          <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{pageTitle}</span>
        </div>

        {/* Hero Section */}
        <div style={{ marginBottom: 40, borderBottom: '1px solid var(--border-subtle)', paddingBottom: 32 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 12px', background: 'var(--accent-soft)', border: '1px solid var(--border-accent)', borderRadius: 20, color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 600, marginBottom: 16 }}>
            <ShieldCheck size={14} /> Official DBERT Venture Studio Internship Track
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 12, color: 'var(--text-primary)' }}>
            {pageTitle}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', maxWidth: 800, lineHeight: 1.6 }}>
            {pageSubtitle}
          </p>

          {cityData && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 20, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={16} style={{ color: 'var(--accent)' }} /> 100% Remote Cohort · Serving {cityData.locality}, {cityData.region}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Building size={16} style={{ color: 'var(--ok)' }} /> HQ: Delhi NCR (No physical {cityData.shortName} office)
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Briefcase size={16} style={{ color: 'var(--ok)' }} /> {headline}
              </span>
            </div>
          )}
        </div>

        {/* Responsive 2-Column Split: Detailed Info + Lead Capture Form */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 36, alignItems: 'start' }}>
          
          {/* Left Column: Curricular & Sprint Details */}
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }}>
              <div style={{ padding: 16, background: 'var(--surface-tint)', border: '1px solid var(--border-subtle)', borderRadius: 8 }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700, textTransform: 'uppercase' }}>Program Duration</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>2 Months (8 Weeks)</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>10.0 hrs/week logged with senior architect code reviews</div>
              </div>
              <div style={{ padding: 16, background: 'var(--surface-tint)', border: '1px solid var(--border-subtle)', borderRadius: 8 }}>
                <div style={{ fontSize: '0.75rem', color: '#a855f7', fontWeight: 700, textTransform: 'uppercase' }}>Verifiable Credentials</div>
                <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginTop: 2 }}>3-Doc Packet</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>Cryptographic UUID verifiable on dbert.in/verify</div>
              </div>
            </div>

            {/* Role Technical Highlights & Multi-City Hubs if Role is selected */}
            {roleData && (
              <>
                <div style={{ padding: 20, background: 'var(--surface-tint)', border: '1px solid var(--border-subtle)', borderRadius: 10, marginBottom: 24 }}>
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Briefcase size={16} style={{ color: 'var(--ok)' }} /> Role Competencies &amp; Skills Required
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

                {/* ₹1,999 Tiered Value Ladder Fast-Track Card */}
                <div style={{ padding: 20, background: 'linear-gradient(135deg, var(--signal-soft), var(--surface-card))', border: '1.5px solid rgba(245,158,11,0.35)', borderRadius: 10, marginBottom: 24 }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--signal)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                    ₹1,999 Incubation Fast-Track · 2027 Cohort
                  </div>
                  <h2 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
                    Verified Certificate &rarr; Live Venture PRs &rarr; Live Production Repo Assignment
                  </h2>
                  <ul style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: '0 0 14px 18px', padding: 0 }}>
                    <li>Verified Certificate, Scorecard &amp; Recommendation Letter on <code>/verify</code> (included in ₹1,999)</li>
                    <li>Performance-indexed internal LMS milestone bounties across 4 verification gates on <code>lms.dbert.in</code></li>
                    <li>Direct Round-1 screening waiver + Verified Graduate Directory listing</li>
                  </ul>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                    <Link
                      href={`/enroll/1999?domain=${encodeURIComponent(roleData.title)}`}
                      className="btn btn-primary btn-sm"
                    >
                      Enroll Now — ₹1,999 &rarr;
                    </Link>
                    <Link
                      href={`/learners/courses/${roleData.slug}`}
                      className="btn btn-outline btn-sm"
                    >
                      Inspect Full {roleData.title} Syllabus
                    </Link>
                  </div>
                </div>

                {/* Regional Hub City Pills + Expandable 223-City Directory */}
                <div style={{ padding: 20, background: 'var(--surface-tint)', border: '1px solid var(--border-subtle)', borderRadius: 10, marginBottom: 24 }}>
                  <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
                    <MapPin size={16} style={{ color: 'var(--accent)' }} /> {roleData.title} Across All 223 Indian Cities
                  </h2>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                    Select your preferred regional sprint corridor or expand all 223 Tier-1, Tier-2 &amp; Tier-3 Indian cities:
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                    {PRIMARY_HUB_CITY_SLUGS.filter((s) => Boolean(GEO_CITIES[s])).map((cSlug) => {
                      const c = GEO_CITIES[cSlug];
                      return (
                        <Link
                          key={c.slug}
                          href={`/internships/${roleData.slug}/${c.slug}`}
                          style={{
                            fontSize: '0.76rem',
                            fontFamily: 'monospace',
                            padding: '5px 10px',
                            borderRadius: 999,
                            background: c.slug === cityData?.slug ? 'rgba(56,189,248,0.22)' : 'rgba(255,255,255,0.04)',
                            border: c.slug === cityData?.slug ? '1px solid var(--accent)' : '1px solid var(--border-strong)',
                            color: c.slug === cityData?.slug ? 'var(--accent)' : 'var(--text-secondary)',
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
                            href={`/internships/${roleData.slug}/${c.slug}`}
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

            {/* Available Technical Tracks Grid if City is selected */}
            {cityData && !roleData && (
              <div style={{ marginBottom: 28 }}>
                <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 12 }}>
                  Active Engineering Tracks in {cityData.name}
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
                        gap: 8
                      }}
                    >
                      <Link
                        href={`/internships/${rKey}/${cityData.slug}`}
                        style={{
                          textDecoration: 'none',
                          color: 'var(--text-primary)',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}
                      >
                        <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{rVal.title}</span>
                        <ArrowRight size={14} style={{ color: 'var(--ok)' }} />
                      </Link>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, fontSize: '0.72rem', fontFamily: 'monospace' }}>
                        <Link href={`/learners/jobs/${rKey}/${cityData.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>Jobs</Link>
                        <span style={{ color: 'var(--text-faint)' }}>&middot;</span>
                        <Link href={`/learners/courses/${rKey}/${cityData.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>Course</Link>
                        <span style={{ color: 'var(--text-faint)' }}>&middot;</span>
                        <Link href={`/learners/accelerate/${rKey}/${cityData.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>Accelerate</Link>
                        <span style={{ color: 'var(--text-faint)' }}>&middot;</span>
                        <Link href={`/learners/launchpad/${rKey}/${cityData.slug}`} style={{ color: 'var(--accent)', textDecoration: 'none' }}>Launchpad</Link>
                        <span style={{ color: 'var(--text-faint)' }}>&middot;</span>
                        <Link href={resolveDirectoryTarget(rKey).url} style={{ color: 'var(--ok)', textDecoration: 'none' }}>Directory</Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Upstream Repository Gating Notice */}
            <div style={{ padding: 16, background: 'var(--surface-tint)', border: '1px solid var(--border-subtle)', borderRadius: 8 }}>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 4 }}>
                Upstream PR Gating Architecture
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: 1.5, margin: 0 }}>
                Fellows contribute code directly to official DBERT partner repositories (Alkame, Gayatri AI, Aivara Insight Lite, and DBERT Systems). Capstones require Turnitin originality scores &lt; 3% and senior architect approval.
              </p>
            </div>
          </div>

          {/* Right Column: Sticky Lead Capture Form */}
          <div style={{ position: 'sticky', top: 24 }}>
            <TrackLeadCaptureForm
              initialCity={cityData ? cityData.name : ''}
              initialDomain={roleData ? roleData.slug : 'ai-agent-development'}
              title={`Apply for ${pageTitle}`}
              subtitle="Submit details to connect with our admissions squad and access the complete syllabus & interview preparation guide."
            />
          </div>

        </div>
      </div>

      {roleData && (
        <DomainEcosystemMesh
          domainSlug={roleData.slug}
          currentSurface="internships"
          citySlug={cityData?.slug}
        />
      )}
    </div>
  );
}
