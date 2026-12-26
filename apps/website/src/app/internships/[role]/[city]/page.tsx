import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  GEO_CITIES,
  GEO_ROLES,
  PRIMARY_HUB_CITY_SLUGS,
  buildGeoInternshipDescription,
  buildGeoInternshipTitle,
  generateCityHeadline,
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
      title: 'Internship Not Found',
      description: 'The requested internship category was not found.'
    };
  }

  const title = buildGeoInternshipTitle(role, city);
  const description = buildGeoInternshipDescription(role, city);
  const indexable = isIndexableTierCity(city);
  const canonicalUrl =
    city === 'remote'
      ? `https://dbert.in/remote-internships/${role}`
      : `https://dbert.in/internships/${role}/${city}`;

  return {
    title,
    description,
    robots: indexable ? undefined : { index: false, follow: true },
    alternates: {
      canonical: canonicalUrl,
      types: {
        'text/markdown': `https://dbert.in/md/internships/${role}/${city}`,
      },
    },
    openGraph: {
      title: `${title} | DBERT`,
      description,
      url: `https://dbert.in/internships/${role}/${city}`,
      type: 'website'
    }
  };
}

export default async function ProgrammaticInternshipPage({ params }: PageProps) {
  const { role, city } = await params;
  const roleData = GEO_ROLES[role];
  const cityData = GEO_CITIES[city];

  if (!roleData || !cityData) {
    notFound();
  }

  const cityName = cityData.name;
  const isRemote = city.toLowerCase() === 'remote';
  const cityHeadline = generateCityHeadline(roleData.title, cityName);
  const cityCtx = getCityProgramContext('internship', role, roleData.title, city);
  const liveOpp = await fetchLiveCityOpportunities(role, city);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['EducationalOccupationalProgram', 'Course'],
        name: `${roleData.title} Applied Fellowship & Track (${cityName})`,
        description: `${roleData.desc} Required Skills: ${roleData.skills.join(', ')}. ${cityHeadline} Delivered 100% remotely across India for learners in ${cityName}.`,
        educationalProgramMode: 'online',
        timeToComplete: 'P8W',
        teaches: roleData.skills,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'DBERT Technical Council',
          sameAs: 'https://dbert.in',
          logo: 'https://dbert.in/logo.svg',
        },
        offers: [
          {
            '@type': 'Offer',
            name: 'DBERT Applied Incubation Fellowship (2 Months)',
            price: 1999,
            priceCurrency: 'INR',
            url: `https://dbert.in/enroll/1999?domain=${encodeURIComponent(roleData.title)}&city=${encodeURIComponent(cityData.shortName)}`,
          },
          {
            '@type': 'Offer',
            name: 'LMS Security Deposit Cohort Track (Refundable)',
            price: 499,
            priceCurrency: 'INR',
            url: `https://lms.dbert.in/internships/${role === 'data-analytics' ? 'data-analyst' : role}`,
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://dbert.in'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Internships',
            item: 'https://dbert.in/internships'
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${roleData.title} in ${cityName}`,
            item: `https://dbert.in/internships/${role}/${city}`
          }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `What are the eligibility requirements for ${roleData.title} internships in ${cityName}?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Applicants should have basic competence in ${roleData.skills.slice(0, 3).join(', ')}. Students across all engineering colleges in India (B.Tech, BCA, MCA, B.Sc) are eligible. DBERT offers no free internship track; candidates join via either the ₹499 Security Deposit Track on lms.dbert.in or the ₹1,999 Applied Fellowship Program.`
            }
          },
          {
            '@type': 'Question',
            name: `What career outcome is included for the ${cityName} cohort?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Fellows receive live production repository assignments across internal DBERT portfolio ventures (Gayatri AI, Alkame, Aivara), weekly 1:1 mentor reviews, verifiable MSME credentials, and structured placement support with hiring partners upon completing sprint milestones.`
            }
          },
          {
            '@type': 'Question',
            name: `How do I apply for the next ${cityName} cohort?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Applications are processed directly on our LMS portal at lms.dbert.in. Choose your track during signup to auto-fill your application.`
            }
          },
          ...cityCtx.extraFaqs.map((f) => ({
            '@type': 'Question',
            name: f.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.answer
            }
          }))
        ]
      }
    ]
  };

  return (
    <div className="glow-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="glow-spot"></div>
      <div className="hero-glow" aria-hidden="true" />

      {/* 1. Breadcrumb */}
      <div className="container" style={{ paddingTop: '2rem', position: 'relative', zIndex: 1 }}>
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-muted mb-6 flex items-center gap-2 flex-wrap">
          <Link href="/" className="hover:text-accent">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/internships" className="hover:text-accent">Internships</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/internships/${role}`} className="hover:text-accent">{roleData.title}</Link>
          <span aria-hidden="true">/</span>
          <span className="text-[var(--text-primary)]">{cityName}</span>
        </nav>
      </div>

      {/* 2. Hero — Left-aligned, consistent with course & city pages */}
      <div className="container" style={{ paddingBottom: '3.5rem', position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: '820px' }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-xs font-mono text-accent mb-5">
            <span>{cityName} Regional Sprint &middot; 2026/2027 Cohort</span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4.2vw, 3.25rem)', fontWeight: 800, lineHeight: 1.1, color: 'var(--text-primary)', marginBottom: '1rem', letterSpacing: '-0.025em' }}>
            {roleData.title} Internships
            <br />
            <span style={{ background: 'var(--stat-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
              in {cityName}
            </span>
          </h1>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '58ch', marginBottom: '1.5rem' }}>
            {cityCtx.customCopy.internship_intro || `${roleData.desc} Join our embedded venture squads, receive senior pull-request reviews, secure Live Production Repo Assignment & Dedicated Placement Support, and graduate with cryptographic MSME credentials.`}
          </p>

          <div className="flex gap-2.5 flex-wrap mb-7 text-xs font-mono">
            <span className="proof-mark proof-mark-signal">
              <span>⚡ {cityHeadline}</span>
            </span>
            <span className="proof-mark">
              <span>✓ Plagiarism-Checked Portfolio</span>
            </span>
            <span className="proof-mark">
              <span>✓ {isRemote ? '100% Remote Program (Delhi NCR HQ)' : `100% Remote Cohort · Serving ${cityName} Online`}</span>
            </span>
            <span className="proof-mark">
              <span>✓ MSME: UDYAM-UP-29-0109046</span>
            </span>
          </div>

          <div className="stack-h gap-3 flex-wrap">
            <a href="#apply-lead-form" className="btn btn-primary btn-lg">
              Apply &amp; Request Syllabus &rarr;
            </a>
            <Link
              href={`/enroll/1999?domain=${encodeURIComponent(roleData.title)}`}
              className="btn btn-outline btn-lg"
            >
              Confirm Fellowship Seat — ₹1,999
            </Link>
            <Link
              href={`/learners/courses/${role}`}
              className="btn btn-outline btn-lg"
            >
              Inspect Course Curriculum
            </Link>
            <Link href={`/remote-internships/${role}/${city}`} className="btn btn-outline btn-lg">
              Explore Remote Track for {cityData.shortName}
            </Link>
          </div>

          {/* Transparent Fee & Verified Proof Strip (CRO + First-Screen Clarity) */}
          <div
            style={{
              marginTop: '1.25rem',
              padding: '14px 16px',
              borderRadius: '12px',
              border: '1px solid var(--border-subtle)',
              background: 'var(--surface-card)',
              fontSize: '0.84rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.55,
            }}
          >
            <strong style={{ color: 'var(--text-primary)' }}>Two Transparent Paths:</strong>{' '}
            <span>
              <strong>₹499 LMS Deposit Track</strong> (selected applicants on{' '}
              <a href="https://lms.dbert.in/apply" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                lms.dbert.in/apply
              </a>
              , refundable per <Link href="/refund" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>/refund</Link> or credited toward Fellowship) ·{' '}
              <strong>₹1,999 Direct Fellowship</strong> (live GitHub PRs + 1:1 senior reviews).{' '}
              Inspect real proof:{' '}
              <Link href="/labs/opensource" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}>
                Merged PRs
              </Link>{' '}
              &amp;{' '}
              <Link href="/verify/CERT-DBERT-2026-DA-001" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}>
                Sample Verified Dossier
              </Link>.
            </span>
          </div>

          {/* Responsive Hero Metrics */}
          <div className="hero-metrics">
            <div className="hero-metric">
              <div className="hero-metric-value">₹1,999</div>
              <div className="hero-metric-label">Fellowship Seat</div>
            </div>
            <div className="hero-metric">
              <div className="hero-metric-value">1:1</div>
              <div className="hero-metric-label">Mentor PR Reviews</div>
            </div>
            <div className="hero-metric">
              <div className="hero-metric-value">2 Mo</div>
              <div className="hero-metric-label">Sprint Duration</div>
            </div>
            <div className="hero-metric">
              <div className="hero-metric-value">MSME</div>
              <div className="hero-metric-label">3-Doc Credential</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Fast-Track Application & Tiered Value Ladder */}
      <section className="section-alt">
        <div className="container">
          <h2 className="section-heading">Join {roleData.title} in {cityName}</h2>
          <p className="section-subheading">
            Apply directly to our venture squad. Your profile will be automatically tagged with the {roleData.title} domain track and linked to the {cityName} regional engineering corridor.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6 bg-card border border-accent/30">
              <div className="font-mono text-sm font-bold text-[var(--signal)] mb-2">
                ★ Tiered Value Ladder (Certificate → Venture PRs → Placement)
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">
                1. Verified 3-Doc Credential &rarr; 2. Performance-indexed internal LMS milestone progression across 4 verification gates (10 hrs/wk, 75 tasks, 1 merged GitHub PR &amp; 2 certifications) &rarr; 3. Direct Round-1 Screening Waiver &amp; Live Production Repo Assignment & Dedicated Placement Support.
              </p>
              <p className="text-xs text-muted leading-relaxed mb-4">
                <strong>Scope Clarification:</strong> Mentored fellowship cohorts assign participants to a live production project with DBERT or verified hiring/channel partners upon successful milestone completion — distinct from an unconditional third-party corporate job offer. Sprints run <strong>100% remotely</strong> from our Delhi NCR digital studio (no physical {isRemote ? 'branch' : `${cityName} office`} required).
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={`/enroll/1999?domain=${encodeURIComponent(roleData.title)}&city=${encodeURIComponent(cityData.shortName)}`}
                  className="btn btn-primary btn-sm"
                >
                  Confirm Seat — ₹1,999 &rarr;
                </Link>
                <a
                  href={`https://lms.dbert.in/#signup?domain=${role}&next=/internships/${role}/${city}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Apply on LMS (₹499 Track) ↗
                </a>
              </div>
            </div>

            <div className="card p-6 bg-card border border-line">
              <div className="font-mono text-sm font-bold text-[var(--ok)] mb-2">
                ✓ Named Mentorship &amp; Written Deliverables
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-3">
                Every pull request is reviewed by Lead Architect <strong>Abhinav Sharma</strong> (Founder &amp; CTO, <a href="https://github.com/ainabhinavsharma" target="_blank" rel="noopener noreferrer" className="text-accent underline">@ainabhinavsharma</a>) and DBERT domain mentors. Enrollees receive a written Offer Letter, 9-dimension Evaluation Rubric, Turnitin Originality Seal, and LOR verifiable on <Link href="/verify" className="text-accent underline">dbert.in/verify</Link>.
              </p>
              {role === 'cybersecurity' && (
                <p className="text-xs text-[var(--signal)] leading-relaxed mb-3 p-2.5 rounded border border-[var(--signal-border)] bg-[var(--signal-soft)]">
                  <strong>Cybersecurity Track Scope:</strong> Focused strictly on <strong>AppSec, OWASP Top 10 remediation PRs</strong> (e.g., <code>DBERT-INDIA/Internshipportal</code> &amp; <code>Gayatri-Demo</code>), <strong>Wazuh SIEM sandbox log correlation</strong>, Burp Suite Community, and Wireshark. Does not include proprietary Splunk/Microsoft Sentinel licenses or external Tier-1 corporate SOC job guarantees.
                </p>
              )}
              <div className="flex flex-wrap gap-3 text-xs font-mono">
                <Link href={`/learners/courses/${role}`} className="text-accent hover:underline">
                  View {roleData.title} Syllabus &rarr;
                </Link>
                <Link href="/about/team" className="text-accent hover:underline">
                  Inspect Mentor &amp; PR Proof &rarr;
                </Link>
                <Link href="/refund" className="text-accent hover:underline">
                  Refund &amp; Deposit Rules &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Lead Capture Form — Placed directly below Fast-Track / Trust section */}
      <section className="section-band-clear">
        <div className="container">
          <h2 className="section-heading">Register for {roleData.title} ({cityName})</h2>
          <p className="section-subheading">
            Submit your details for priority screening, direct curriculum syllabus download, and admissions squad consultation.
          </p>
          <div className="max-w-xl mx-auto">
            <TrackLeadCaptureForm
              initialCity={cityName}
              initialDomain={role}
              title={`Register for ${roleData.title} (${cityName})`}
              subtitle="Submit your details for priority screening, direct curriculum syllabus download, and admissions squad consultation."
            />
          </div>
        </div>
      </section>

      {/* 5. Tech Stack & Core Competencies */}
      <section className="section-alt">
        <div className="container">
          <h2 className="section-heading">Technical Stack &amp; Deliverables</h2>
          <p className="section-subheading">
            Core production tools you will use daily and the verified engineering artifacts you will ship.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6 bg-card border border-line">
              <h3 className="font-mono text-lg font-bold text-[var(--text-primary)] mb-3">Target Stack &amp; Tools</h3>
              <p className="text-xs text-muted mb-4">
                Fellows use these production tools daily to write clean, modular, and maintainable software:
              </p>
              <div className="flex flex-wrap gap-2">
                {roleData.skills.map((skill, idx) => (
                  <span key={idx} className="tag-chip text-xs font-mono">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="card p-6 bg-card border border-line">
              <h3 className="font-mono text-lg font-bold text-[var(--text-primary)] mb-3">What You Will Achieve</h3>
              <ul className="text-xs text-[var(--text-secondary)] space-y-2 list-disc list-inside">
                <li>Real-world projects reviewed and graded by senior industry mentors.</li>
                <li>Originality-verified portfolio proving authentic hands-on work.</li>
                <li>Official verified certificate, evaluation scorecard, and recommendation letter.</li>
                <li>Direct referral visibility to partner companies across India.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5B. Local Market Benchmarks, Live Partner Roles & Verified Alumni */}
      <section className="section-alt">
        <div className="container">
          <h2 className="section-heading">{cityName} Stipend Benchmarks, Live Partner Roles &amp; Alumni Proof</h2>
          <p className="section-subheading">
            City-specific hiring data, live partner openings on DBERT LMS, and verified {roleData.title} alumni credentials.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6 bg-card border border-line space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded border border-line/60 bg-[var(--surface-raised)]">
                  <div className="text-muted">City Intern Stipend</div>
                  <div className="text-[var(--text-primary)] font-bold mt-1">{cityCtx.market.internStipendRange}</div>
                </div>
                <div className="p-3 rounded border border-line/60 bg-[var(--surface-raised)]">
                  <div className="text-muted">Fresher CTC Range</div>
                  <div className="text-[var(--text-primary)] font-bold mt-1">{cityCtx.market.fresherCtcRange}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {cityCtx.market.dominantSectors.map((sec) => (
                  <span key={sec} className="tag-chip text-xs font-mono">{sec}</span>
                ))}
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {cityCtx.capstoneScenario}
              </p>
              <div className="pt-2 border-t border-line/50 space-y-2">
                <div className="text-xs font-mono text-muted">Live Partner &amp; Recently Added LMS Openings ({cityName}):</div>
                {liveOpp && [...liveOpp.recent_internships.slice(0, 2), ...liveOpp.recent_jobs.slice(0, 2)].map((op) => (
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
                Verified {roleData.title} Alumni Dossiers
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

          {/* 4-Program Interconnect + Recent Blogs */}
          <div className="grid gap-6 md:grid-cols-2 mt-6">
            <div className="card p-6 bg-card border border-line space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-accent">
                4-Program &amp; Alumni Interconnect ({cityName})
              </div>
              <div className="flex flex-wrap gap-2">
                <Link href={`/learners/jobs/${role}/${city}`} className="tag-chip text-xs font-mono hover:border-accent">
                  Tech Jobs ({cityData.shortName}) →
                </Link>
                <Link href={`/learners/courses/${role}/${city}`} className="tag-chip text-xs font-mono hover:border-accent">
                  Fellowship ₹1,999 →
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
                  Verified Alumni Directory ({resolveDirectoryTarget(role).label}) →
                </Link>
              </div>
            </div>

            <div className="card p-6 bg-card border border-line space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-accent">
                Recent {roleData.title} Guides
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

      {/* 6. Mid-Page CTA Conversion Banner */}
      <section className="section-band-clear">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-inline-band">
              <div>
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                  Ready to start your {roleData.title} sprint in {cityName}?
                </h2>
                <p className="text-sm text-[var(--text-secondary)]">
                  Choose your track: Confirm the ₹1,999 Fellowship seat directly or apply for the ₹499 Security Deposit Track on the DBERT LMS.
                </p>
              </div>
              <div className="stack-h gap-3 flex-wrap" style={{ minWidth: 'max-content' }}>
                <Link
                  href={`/enroll/1999?domain=${encodeURIComponent(roleData.title)}`}
                  className="btn btn-primary btn-lg"
                >
                  Confirm Fellowship Seat — ₹1,999 &rarr;
                </Link>
                <a
                  href={`https://lms.dbert.in/#signup?domain=${role}&next=/internships/${role}/${city}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-lg"
                >
                  Apply on LMS (₹499 Track) ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Regional Internship Hubs */}
      <section className="section-alt">
        <div className="container">
          <h2 className="section-heading">Explore {roleData.title} in Other Cities</h2>
          <p className="section-subheading">
            Browse {roleData.title} internship cohorts across other major Indian tech corridors.
          </p>
          <div className="card p-6 bg-card border border-line">
            <div className="flex flex-wrap gap-2 mb-6">
              {Object.values(GEO_CITIES)
                .filter((cMeta) => cMeta.slug !== city && (cMeta.state === cityData.state || PRIMARY_HUB_CITY_SLUGS.includes(cMeta.slug)))
                .slice(0, 20)
                .map((cMeta) => (
                  <Link
                    key={cMeta.slug}
                    href={`/internships/${role}/${cMeta.slug}`}
                    className="tag-chip text-xs font-mono"
                  >
                    {cMeta.name}
                  </Link>
                ))}
            </div>

            <div className="text-xs font-mono uppercase tracking-wider text-accent mb-3 pt-4 border-t border-line">
              Switch Engineering Tracks in {cityName}
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {Object.entries(GEO_ROLES).map(([rSlug, rMeta]) => (
                <Link
                  key={rSlug}
                  href={`/internships/${rSlug}/${city}`}
                  className={`tag-chip text-xs font-mono ${rSlug === role ? 'border-accent text-accent' : ''}`}
                >
                  {rMeta.title}
                </Link>
              ))}
            </div>

            <div className="text-center pt-4 border-t border-line">
              <Link href="/internships" className="btn btn-outline btn-sm">
                &larr; Return to All Internship Domains
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
