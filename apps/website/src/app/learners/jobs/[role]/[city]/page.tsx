import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  GEO_CITIES,
  GEO_ROLES,
  PRIMARY_HUB_CITY_SLUGS,
  buildGeoJobDescription,
  buildGeoJobTitle,
  isIndexableTierCity,
} from '@/data/geo_domains.config';
import TrackLeadCaptureForm from '@/components/forms/TrackLeadCaptureForm';
import { getCityProgramContext, fetchLiveCityOpportunities } from '@/lib/cityIntelligence';
import { resolveDirectoryTarget } from '@/lib/domainCrossLinks';

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  const roles = Object.keys(GEO_ROLES);
  const cities = PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c]));
  const params: { role: string; city: string }[] = [];
  for (const role of roles) {
    for (const city of cities) {
      params.push({ role, city });
    }
  }
  return params;
}

interface PageProps {
  params: Promise<{
    role: string;
    city: string;
  }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { role, city } = await params;
  const roleData = GEO_ROLES[role];
  const cityData = GEO_CITIES[city];

  if (!roleData || !cityData) {
    return {
      title: 'Jobs Not Found',
      description: 'The requested city job category was not found.',
    };
  }

  const title = buildGeoJobTitle(role, city);
  const description = buildGeoJobDescription(role, city);
  const indexable = isIndexableTierCity(city);
  const canonicalUrl =
    city === 'remote'
      ? `https://dbert.in/remote-jobs/${role}`
      : `https://dbert.in/learners/jobs/${role}/${city}`;

  return {
    title,
    description,
    robots: indexable ? undefined : { index: false, follow: true },
    alternates: {
      canonical: canonicalUrl,
      types: {
        'text/markdown': `https://dbert.in/md/learners/jobs/${role}/${city}`,
      },
    },
    openGraph: {
      title: `${title} | DBERT`,
      description,
      url: `https://dbert.in/learners/jobs/${role}/${city}`,
      type: 'website',
    },
  };
}

export default async function ProgrammaticJobCityPage({ params }: PageProps) {
  const { role, city } = await params;
  const roleData = GEO_ROLES[role];
  const cityData = GEO_CITIES[city];

  if (!roleData || !cityData) {
    notFound();
  }

  const cityName = cityData.name;
  const isRemote = city.toLowerCase() === 'remote';
  const lmsDomainSlug = role === 'data-analytics' ? 'data-analyst' : role;
  const cityCtx = getCityProgramContext('job', role, roleData.title, city);
  const liveOpp = await fetchLiveCityOpportunities(role, city);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: `${roleData.title} Career Pathways & Curated Roles (${cityName})`,
        url: `https://dbert.in/learners/jobs/${role}/${city}`,
        description: `${cityCtx.customCopy.job_intro || roleData.desc} Prepare via DBERT's 2-month Applied Fellowship or browse curated zero-fee employer openings on lms.dbert.in.`,
        mainEntity: {
          '@type': ['EducationalOccupationalProgram', 'Course'],
          name: `${roleData.title} Career Readiness Fellowship (${cityName})`,
          educationalProgramMode: 'online',
          timeToComplete: 'P8W',
          teaches: roleData.skills,
          provider: {
            '@type': 'EducationalOrganization',
            name: 'DBERT Technical Council',
            sameAs: 'https://dbert.in',
          },
          offers: {
            '@type': 'Offer',
            price: 1999,
            priceCurrency: 'INR',
            url: `https://dbert.in/enroll/1999?domain=${encodeURIComponent(roleData.title)}`,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dbert.in' },
          { '@type': 'ListItem', position: 2, name: 'Tech Jobs', item: 'https://dbert.in/learners/jobs' },
          { '@type': 'ListItem', position: 3, name: roleData.title, item: `https://dbert.in/learners/jobs/${role}` },
          { '@type': 'ListItem', position: 4, name: cityName, item: `https://dbert.in/learners/jobs/${role}/${city}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `How do freshers in ${cityName} qualify for ${roleData.title} jobs via DBERT?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Candidates build audited production repositories through DBERT's 2-month Applied Fellowship (₹1,999), pass Turnitin & senior PR reviews, and earn verified dossiers on dbert.in/verify/directory for direct startup & partner screening.`,
            },
          },
          ...cityCtx.extraFaqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer,
            },
          })),
        ],
      },
    ],
  };

  return (
    <div className="glow-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="glow-spot" />
      <div className="hero-glow" aria-hidden="true" />

      {/* 1. Breadcrumb */}
      <div className="container" style={{ paddingTop: '2rem', position: 'relative', zIndex: 1 }}>
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-muted mb-6 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/learners/jobs" className="hover:text-accent">Jobs</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/learners/jobs/${role}`} className="hover:text-accent">{roleData.title}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text-primary)]">{cityName}</span>
        </nav>
      </div>

      {/* 2. Hero */}
      <div className="container" style={{ paddingBottom: '3.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '820px' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-xs font-mono text-accent mb-5">
            <span>{cityName} Tech Hiring · 2026/2027 Job Market</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)', fontWeight: 800, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '-0.025em' }}>
            {roleData.title} Jobs
            <br />
            <span style={{ background: 'var(--stat-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
              in {cityName}
            </span>
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '58ch', marginBottom: '1.5rem' }}>
            {cityCtx.customCopy.job_intro || `Explore fresher, associate, and remote ${roleData.title} engineering roles accessible from ${cityName}. Pair audited GitHub pull requests with direct portfolio referrals across DBERT venture startups and hiring partners.`}
          </p>

          <div className="flex gap-2.5 flex-wrap mb-7 text-xs font-mono">
            <span className="proof-mark proof-mark-signal">
              <span>💼 Fresher CTC: {cityCtx.market.fresherCtcRange}</span>
            </span>
            <span className="proof-mark">
              <span>✓ Verified Proof-of-Work Dossiers</span>
            </span>
            <span className="proof-mark">
              <span>✓ {isRemote ? '100% Remote Roles Pan-India' : `Remote + ${cityName} Hiring Access`}</span>
            </span>
          </div>

          <div className="stack-h gap-3 flex-wrap">
            <a
              href={`https://lms.dbert.in/jobs/${lmsDomainSlug}/${city}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              Browse Live {cityData.shortName} Jobs on LMS ↗
            </a>
            <Link
              href={`/internships/${role}/${city}`}
              className="btn btn-outline btn-lg"
            >
              Start With {cityData.shortName} Internship &rarr;
            </Link>
            <Link
              href="/learners/resume-checker"
              className="btn btn-outline btn-lg"
            >
              Free AI ATS Resume Audit
            </Link>
          </div>

          <div className="hero-metrics">
            <div className="hero-metric">
              <div className="hero-metric-value">{cityCtx.market.fresherCtcRange.split(' ')[0]}</div>
              <div className="hero-metric-label">Starting CTC</div>
            </div>
            <div className="hero-metric">
              <div className="hero-metric-value">{liveOpp ? `${liveOpp.job_count}+` : '3,400+'}</div>
              <div className="hero-metric-label">Active Openings</div>
            </div>
            <div className="hero-metric">
              <div className="hero-metric-value">0%</div>
              <div className="hero-metric-label">Recruiter Markup</div>
            </div>
            <div className="hero-metric">
              <div className="hero-metric-value">MSME</div>
              <div className="hero-metric-label">Verified Proof</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Market Benchmarks, Live Roles & Alumni */}
      <section className="section-alt">
        <div className="container">
          <h2 className="section-heading">{cityName} {roleData.title} Hiring Landscape</h2>
          <p className="section-subheading">
            {cityCtx.capstoneScenario}
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6 bg-card border border-line space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded border border-line/60 bg-[var(--surface-raised)]">
                  <div className="text-muted">Fresher / Associate CTC</div>
                  <div className="text-[var(--text-primary)] font-bold mt-1">{cityCtx.market.fresherCtcRange}</div>
                </div>
                <div className="p-3 rounded border border-line/60 bg-[var(--surface-raised)]">
                  <div className="text-muted">Pre-Hire Internship Stipend</div>
                  <div className="text-[var(--text-primary)] font-bold mt-1">{cityCtx.market.internStipendRange}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {cityCtx.market.dominantSectors.map((sec) => (
                  <span key={sec} className="tag-chip text-xs font-mono">{sec}</span>
                ))}
              </div>
              <div className="pt-2 border-t border-line/50 space-y-2">
                <div className="text-xs font-mono text-muted">Live Partner &amp; LMS Job Openings ({cityName}):</div>
                {liveOpp && [...liveOpp.recent_jobs.slice(0, 3), ...liveOpp.recent_internships.slice(0, 2)].map((op) => (
                  <a
                    key={`${op.source}-${op.id}`}
                    href={op.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-xs text-accent hover:underline"
                  >
                    <span>{op.company}: {op.role}</span>
                    <span className="font-mono text-[11px]">{op.source} ↗</span>
                  </a>
                ))}
                {cityCtx.partnerRoles.map((pr) => (
                  <a
                    key={pr.title}
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-xs text-accent hover:underline"
                  >
                    <span>{pr.company}: {pr.title}</span>
                    <span className="font-mono text-[11px]">{pr.badge} ↗</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="card p-6 bg-card border border-line space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-ok">
                Verified {roleData.title} Talent Hired / Evaluated
              </div>
              {cityCtx.verifiedAlumni.map((al) => (
                <Link
                  key={al.certId}
                  href={al.verifyUrl}
                  className="flex items-center justify-between p-2.5 rounded border border-line/60 hover:border-accent transition-colors text-xs"
                >
                  <div>
                    <div className="text-[var(--text-primary)] font-semibold">{al.holderName}</div>
                    <div className="text-muted font-mono text-[11px]">{al.certId} · {al.domain}</div>
                  </div>
                  <span className="tag-chip text-[11px] font-mono text-ok">Score {al.score}/100 →</span>
                </Link>
              ))}
              <div className="pt-2 border-t border-line/50 space-y-2">
                {cityCtx.extraFaqs.map((f) => (
                  <div key={f.question} className="text-xs">
                    <div className="text-[var(--text-primary)] font-semibold">{f.question}</div>
                    <div className="text-[var(--text-secondary)] mt-0.5">{f.answer}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 mt-6">
            <div className="card p-6 bg-card border border-line space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-accent">
                Complete Course-to-Job Ecosystem ({cityName})
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/internships/${role}/${city}`} className="tag-chip text-xs font-mono hover:border-accent">
                  Internships ({cityData.shortName}) →
                </Link>
                <Link href={`/remote-jobs/${role}/${city}`} className="tag-chip text-xs font-mono hover:border-accent">
                  Remote jobs for {cityData.shortName} →
                </Link>
                <Link href={`/learners/courses/${role}/${city}`} className="tag-chip text-xs font-mono hover:border-accent">
                  Fellowship Course ₹1,999 →
                </Link>
                <Link href={`/learners/accelerate/${role}/${city}`} className="tag-chip text-xs font-mono hover:border-accent">
                  Accelerate ₹4,999 →
                </Link>
                <Link href={`/learners/launchpad/${role}/${city}`} className="tag-chip text-xs font-mono hover:border-accent">
                  Launchpad ₹7,999 →
                </Link>
                <Link href={isRemote ? '/partners/educational' : `/partners/educational/${city}`} className="tag-chip text-xs font-mono hover:border-accent">
                  Campus Partner ({cityData.shortName}) →
                </Link>
                <Link href={resolveDirectoryTarget(role).url} className="tag-chip text-xs font-mono hover:border-accent text-ok">
                  Pre-Vetted Directory →
                </Link>
              </div>
            </div>

            <div className="card p-6 bg-card border border-line space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-accent">
                {cityName} Career &amp; Salary Guides
              </div>
              {cityCtx.recentBlogs.map((b) => (
                <Link
                  key={b.slug}
                  href={`/blog/${b.slug}`}
                  className="flex items-center justify-between text-xs text-[var(--text-secondary)] hover:text-accent transition-colors"
                >
                  <span className="truncate pr-3">{b.title}</span>
                  <span className="font-mono text-[11px] text-muted shrink-0">{b.readTime} →</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Lead Form */}
      <section className="section-band-clear">
        <div className="container">
          <h2 className="section-heading">Get Shortlisted for {roleData.title} Roles ({cityName})</h2>
          <p className="section-subheading">
            Submit your details for ATS readiness review, verified fellowship onboarding, and startup placement matching.
          </p>
          <div className="max-w-xl mx-auto">
            <TrackLeadCaptureForm
              initialCity={cityName}
              initialDomain={role}
              title={`Job Placement Support: ${roleData.title} (${cityName})`}
              subtitle="Connect with DBERT Admissions & Placement Desk for portfolio screening."
            />
          </div>
        </div>
      </section>

      {/* 5. Cross-City & Track Mesh */}
      <section className="section-alt">
        <div className="container">
          <h2 className="section-heading">Explore {roleData.title} Jobs in Other Cities</h2>
          <div className="card p-6 bg-card border border-line">
            <div className="flex flex-wrap gap-2 mb-6">
              {Object.values(GEO_CITIES)
                .filter((cMeta) => cMeta.slug !== city && (cMeta.state === cityData.state || PRIMARY_HUB_CITY_SLUGS.includes(cMeta.slug)))
                .slice(0, 20)
                .map((cMeta) => (
                  <Link
                    key={cMeta.slug}
                    href={`/learners/jobs/${role}/${cMeta.slug}`}
                    className="tag-chip text-xs font-mono"
                  >
                    {cMeta.name}
                  </Link>
                ))}
            </div>

            <div className="text-xs font-mono uppercase tracking-wider text-accent mb-3 pt-4 border-t border-line">
              Switch Engineering Job Tracks in {cityName}
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {Object.entries(GEO_ROLES).map(([rSlug, rMeta]) => (
                <Link
                  key={rSlug}
                  href={`/learners/jobs/${rSlug}/${city}`}
                  className={`tag-chip text-xs font-mono ${rSlug === role ? 'border-accent text-accent' : ''}`}
                >
                  {rMeta.title}
                </Link>
              ))}
            </div>

            <div className="text-center pt-4 border-t border-line">
              <Link href="/learners/jobs" className="btn btn-outline btn-sm">
                &larr; Return to All Tech Job Domains &amp; 223 Cities
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
