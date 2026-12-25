import React from 'react';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { GEO_CITIES, GEO_ROLES, PRIMARY_HUB_CITY_SLUGS } from '@/data/geo_domains.config';
import { fetchLmsOpportunities } from '@/lib/lmsOpportunities';
import s from '../learners.module.css';

export const revalidate = 300;
export const metadata = pageMetadata('/learners/jobs');

export default async function JobBoardPage() {
  const liveFeed = await fetchLmsOpportunities({ type: 'all', source: 'post', limit: 12 });
  const jobs = (liveFeed?.items || []).map((item) => ({
    id: item.id,
    title: item.title,
    company: item.company_name,
    type: `${item.work_mode} / ${item.post_type === 'job' ? 'Full-time' : 'Internship'}`,
    domain: item.domain,
    domainSlug: item.domain_slug || 'ai-agent-development',
    salary: item.stipend_display || 'See employer listing',
    requirements: item.skills || 'See employer requirements',
    desc: item.description || `${item.domain} role at ${item.company_name} (${item.location}).`,
    slug: item.path.replace(/^\/(internships|jobs)\//, ''),
    externalUrl: item.url,
    applyUrl: item.apply_url,
    isVerified: item.is_verified,
    applicationsCount: item.applications_count,
  }));



  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Curated Tech Jobs & Applied Fellowship Pathways — DBERT',
        url: 'https://dbert.in/learners/jobs',
        description: 'Browse curated partner tech openings hosted on lms.dbert.in or qualify via DBERT applied engineering programs.',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: jobs.length,
          itemListElement: jobs.map((job, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: job.title,
            url: job.externalUrl || 'https://lms.dbert.in/internships',
          })),
        },
      },
      {
        '@type': 'EducationalOccupationalProgram',
        name: 'DBERT Applied Incubation & Career Readiness Programs',
        educationalProgramMode: 'online',
        timeToComplete: 'P8W',
        provider: {
          '@type': 'EducationalOrganization',
          name: 'DBERT Technical Council',
          sameAs: 'https://dbert.in',
        },
        offers: {
          '@type': 'Offer',
          price: 1999,
          priceCurrency: 'INR',
          url: 'https://dbert.in/enroll/1999',
        },
      },
    ],
  };

  return (
    <div className="glow-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <div className="glow-spot"></div>

      {/* Hero Header Section */}
      <div className="container page-head">
        <div className="doclabel">
          § 01 — CAREER &amp; INTERNSHIP HIRING PORTAL <span className="rev">rev: 2026.2</span>
        </div>
        <h1 className="page-title">
          Curated Tech Jobs &amp; Remote Internships
        </h1>
        <p className="lede-wide">
          Access curated India-eligible engineering roles and internship pathways posted by venture portfolio startups, partner companies, and live vetted boards.
        </p>
        <div className="flex justify-center gap-3 flex-wrap mt-4">
          <a href="https://lms.dbert.in/internships" target="_blank" rel="noopener noreferrer" className="proof-mark proof-mark-signal">
            <span>⚡ Curated India Internships Board</span>
          </a>
          <a href="https://lms.dbert.in/jobs" target="_blank" rel="noopener noreferrer" className="proof-mark">
            <span>💼 Curated Fresher &amp; Associate Tech Roles</span>
          </a>
          <a href="https://lms.dbert.in/#signup" target="_blank" rel="noopener noreferrer" className="proof-mark">
            <span>✓ Live Repo Sprints &amp; Verified Placement Support</span>
          </a>
        </div>
        <div style={{ marginTop: '20px' }}>
          <a
            href="/learners/resume-checker"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 18px',
              borderRadius: '20px',
              background: 'rgba(217, 119, 6, 0.12)',
              border: '1px solid rgba(217, 119, 6, 0.35)',
              color: '#F59E0B',
              fontSize: '0.85rem',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            <span>🎯 Want to check if your resume clears ATS filters for these jobs?</span>
            <span style={{ textDecoration: 'underline' }}>Run Free AI ATS Audit →</span>
          </a>
        </div>
      </div>

      {/* Live Discovery Gateway (Secondary BG) */}
      <div className="section-band">
        <div className="container center">
          <div className="doclabel mb-2">§ 02 — EXPLORE LIVE DOMAIN CHANNELS ON LMS</div>
          <p className="band-lede mb-6">
            Explore live opportunities curated by technical domain. Each employer sets its application requirements. Applying to these listings is free.
          </p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto text-left">
            <a
              href="https://lms.dbert.in/internships/full-stack-development"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--surface-base)] border border-line rounded hover:border-accent transition-colors block"
            >
              <div className="text-xs font-mono text-accent font-semibold mb-1">Full Stack Development ↗</div>
              <div className="text-[11px] text-muted">React, Next.js, Node.js, Remote Sprints</div>
            </a>
            <a
              href="https://lms.dbert.in/internships/data-analyst"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--surface-base)] border border-line rounded hover:border-accent transition-colors block"
            >
              <div className="text-xs font-mono text-accent font-semibold mb-1">Data Analytics ↗</div>
              <div className="text-[11px] text-muted">Python Pandas, SQL, Dashboard Engineering</div>
            </a>
            <a
              href="https://lms.dbert.in/internships/ai-agent-development"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--surface-base)] border border-line rounded hover:border-accent transition-colors block"
            >
              <div className="text-xs font-mono text-accent font-semibold mb-1">AI Agent Development ↗</div>
              <div className="text-[11px] text-muted">LangGraph, RAG, Swarms, vLLM Systems</div>
            </a>
            <a
              href="https://lms.dbert.in/internships/python-automation"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-[var(--surface-base)] border border-line rounded hover:border-accent transition-colors block"
            >
              <div className="text-xs font-mono text-accent font-semibold mb-1">Python Automation ↗</div>
              <div className="text-[11px] text-muted">Playwright, Scraping, Task Pipelines</div>
            </a>
          </div>

          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <a
              href="https://lms.dbert.in/internships"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Browse Curated Internships on LMS ↗
            </a>
            <a
              href="https://lms.dbert.in/jobs"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm"
            >
              Browse All 3,100+ Jobs on LMS ↗
            </a>
          </div>
        </div>
      </div>

      {/* Featured Production Openings (Primary BG) */}
      <div className="container pad-block">
        <div className="doclabel mb-2">§ 03 — FEATURED VENTURE SPRINT ROLES</div>
        <h2 className="section-title">
          Current openings
        </h2>
        {jobs.length === 0 && <p role="status">{liveFeed ? "No current openings were returned." : "The vacancy feed is temporarily unavailable."} <a href="https://lms.dbert.in/jobs">Check the job board</a></p>}
        <div className={s.jobList}>
          {jobs.map((job) => (
            <div key={job.id} className={`bento-card ${s.jobCard}`}>
              <div className={s.jobTop}>
                <span className={s.companyTag}>{job.company}</span>
                <span className={s.jobSalary}>{job.salary}</span>
              </div>
              <h3 className={s.jobTitle}>{job.title}</h3>
              <p className={s.jobDesc}>{job.desc}</p>
              <div className={s.reqBlock}>
                <strong className={s.reqLabel}>Role Requirements:</strong>
                <p className={s.reqBody}>{job.requirements}</p>
              </div>
              <div className={s.jobFoot}>
                <span className={s.jobType}>{job.type}</span>
                <div className="flex gap-2">
                  <a
                    href={(job as { applyUrl?: string; externalUrl?: string }).applyUrl || (job as { externalUrl?: string }).externalUrl || `https://lms.dbert.in/apply/${job.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Apply Now on LMS ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Domain & 223-City SEO Discovery Directory */}
      <div className="container pad-block" style={{ paddingTop: 0 }}>
        <div className="doclabel mb-2">§ 03B — EXPLORE TECH JOBS BY 11 DOMAINS &amp; 223 INDIAN CITIES</div>
        <h2 className="section-title">Browse Jobs by Domain &amp; City</h2>
        <div className="flex flex-wrap gap-3 my-4">
          <Link href="/remote-jobs" className="btn btn-primary btn-sm">Browse Remote Jobs by Domain &amp; City →</Link>
          <Link href="/remote-internships" className="btn btn-outline btn-sm">Explore Remote Internships →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 my-6">
          {Object.values(GEO_ROLES).map((role) => (
            <Link
              key={role.slug}
              href={`/learners/jobs/${role.slug}`}
              className="bento-card p-5 hover:border-accent transition-colors block"
              style={{ textDecoration: 'none' }}
            >
              <div className="text-xs font-mono text-accent font-semibold mb-1">{role.title} Jobs &rarr;</div>
              <p className="text-xs text-muted mb-2">{role.desc}</p>
              <div className="text-[11px] font-mono text-[var(--text-secondary)]">
                {role.skills.slice(0, 4).join(' · ')}
              </div>
            </Link>
          ))}
        </div>

        <div className="bento-card p-6 mt-4">
          <div className="text-xs font-mono uppercase tracking-wider text-accent mb-3">
            Primary Tech Hubs &amp; 223 Indian Cities
          </div>
          <div className="flex flex-wrap gap-2 mb-4">
            {PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c])).map((cSlug) => (
              <Link
                key={cSlug}
                href={`/learners/jobs/${cSlug}`}
                className="tag-chip text-xs font-mono"
              >
                {GEO_CITIES[cSlug].name}
              </Link>
            ))}
          </div>
          <details>
            <summary className="cursor-pointer text-xs font-mono text-accent font-semibold">
              Explore All {Object.keys(GEO_CITIES).length} Tier-1, Tier-2 &amp; Tier-3 City Job Hubs &rarr;
            </summary>
            <div className="flex flex-wrap gap-2 mt-3" style={{ maxHeight: 280, overflowY: 'auto' }}>
              {Object.values(GEO_CITIES)
                .filter((c) => !PRIMARY_HUB_CITY_SLUGS.includes(c.slug))
                .map((c) => (
                  <Link
                    key={c.slug}
                    href={`/learners/jobs/${c.slug}`}
                    className="tag-chip text-[11px] font-mono"
                  >
                    {c.name}
                  </Link>
                ))}
            </div>
          </details>
        </div>
      </div>

      {/* Action Call (Secondary BG) */}
      <div className="band-top">
        <div className="container">
          <div className="doclabel mb-2">§ 04 — PLACEMENT ACCELERATION &amp; FELLOWSHIP</div>
          <div className="bento-card cta-panel">
            <h2 className="card-title">Fast-Track Your Technical Placement</h2>
            <p className="page-lede">
              For optional mentored practice, compare the paid learning programs. External vacancies remain open to applicants independently of enrollment.
            </p>
            <div className="flex justify-center gap-3 flex-wrap mt-4">
              <a
                href="https://lms.dbert.in/#signup"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                Apply for Remote Internship (Track Auto-Selected) ↗
              </a>
              <Link href="/enroll/1999" className="btn btn-outline btn-lg">
                Confirm Fellowship Seat (₹1,999) →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
