import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import remoteDomainGuides from '@/data/remote_domain_guides.json';
import { GEO_CITIES, GEO_ROLES } from '@/data/geo_domains.config';
import { getCityProfileData } from '@/lib/cityIntelligence';
import { getRemoteProgramPath, REMOTE_CITY_SLUGS, type RemoteProgramKind } from '@/lib/remoteProgramRoutes';

type RemoteGuide = {
  remoteWorkflow?: string;
  portfolioDeliverable?: string;
  collaborationPractices?: string;
  faqs?: { question: string; answer: string }[];
};

type Opportunity = {
  id: number;
  company: string;
  role: string;
  location: string;
  work_model: string;
  source: string;
  url: string;
};

type OpportunityPayload = {
  recent_internships?: Opportunity[];
  recent_jobs?: Opportunity[];
};

const guides = remoteDomainGuides as Record<string, RemoteGuide>;
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in';

function kindLabel(kind: RemoteProgramKind): string {
  return kind === 'internships' ? 'Remote Internship' : 'Remote Job';
}

function kindPlural(kind: RemoteProgramKind): string {
  return kind === 'internships' ? 'Remote Internships' : 'Remote Jobs';
}

function remoteCopy(kind: RemoteProgramKind, roleTitle: string, cityName: string, focus: string): string {
  const local = cityName === 'Remote / Work From Home'
    ? 'across India'
    : 'for candidates based in ' + cityName;
  return kind === 'internships'
    ? 'Explore the DBERT ' + roleTitle + ' remote internship track ' + local + '. Work on portfolio-ready deliverables through online collaboration, with the track tailored to ' + focus + '.'
    : 'Explore remote ' + roleTitle + ' job pathways ' + local + '. Review current remote openings when available and prepare a role-relevant portfolio around ' + focus + '.';
}

async function loadRemoteOpportunities(domain: string, city: string, kind: RemoteProgramKind): Promise<Opportunity[]> {
  const lmsDomain = domain === 'data-analytics' ? 'data-analyst' : domain;
  const url = 'https://lms.dbert.in/api/public/city-opportunities?domain=' + encodeURIComponent(lmsDomain) + '&city=' + encodeURIComponent(city);
  try {
    const response = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(1800) });
    if (!response.ok) return [];
    const payload = await response.json() as OpportunityPayload;
    const items = kind === 'internships' ? payload.recent_internships : payload.recent_jobs;
    return (items || []).filter((item) => /remote|work\s*from\s*home|telecommute|distributed/i.test(item.work_model || '') && /^https?:\/\//i.test(item.url || '')).slice(0, 6);
  } catch {
    return [];
  }
}

export async function RemoteProgramLanding({ kind, domainSlug, citySlug }: { kind: RemoteProgramKind; domainSlug: string; citySlug?: string }) {
  const role = GEO_ROLES[domainSlug];
  const city = citySlug ? GEO_CITIES[citySlug] : GEO_CITIES.remote;
  if (!role || !city || (citySlug && citySlug === 'remote')) notFound();

  const profile = getCityProfileData(citySlug || 'remote');
  const cityName = citySlug ? city.name : 'Remote / Work From Home';
  const localFocus = profile?.techCorridorFocus || city.techCorridorFocus;
  const campus = profile?.campusEcosystem || city.campusEcosystem;
  const sectors = profile?.dominantSectors?.slice(0, 3) || [];
  const guide = guides[domainSlug] || {};
  const copy = remoteCopy(kind, role.title, cityName, role.skills.slice(0, 3).join(', '));
  const opportunities = await loadRemoteOpportunities(domainSlug, citySlug || 'remote', kind);
  const relatedCitySlugs = citySlug
    ? Array.from(new Set([city.nearbyHub, 'bengaluru', 'delhi-ncr']))
        .filter((slug): slug is string => Boolean(slug && slug !== citySlug && slug !== 'remote' && GEO_CITIES[slug]))
        .slice(0, 3)
    : REMOTE_CITY_SLUGS;
  const faqs = guide.faqs?.length ? guide.faqs.slice(0, 3) : [
    { question: 'How does the remote ' + kindLabel(kind).toLowerCase() + ' track work?', answer: guide.remoteWorkflow || 'The track is delivered online and focuses on domain-specific work, documented progress, and portfolio-ready outcomes.' },
    { question: 'What should applicants prepare for ' + role.title + '?', answer: guide.portfolioDeliverable || 'Review the required skills on this page and prepare examples that show how you apply them to practical work.' },
  ];
  const siblingKind: RemoteProgramKind = kind === 'internships' ? 'jobs' : 'internships';
  const localPath = citySlug
    ? (kind === 'internships' ? '/internships/' : '/learners/jobs/') + domainSlug + '/' + citySlug
    : (kind === 'internships' ? '/internships/' : '/learners/jobs/') + domainSlug + '/remote';
  const pageUrl = BASE_URL + getRemoteProgramPath(kind, domainSlug, citySlug);
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
          { '@type': 'ListItem', position: 2, name: kindPlural(kind), item: BASE_URL + (kind === 'internships' ? '/remote-internships' : '/remote-jobs') },
          { '@type': 'ListItem', position: 3, name: role.title, item: BASE_URL + getRemoteProgramPath(kind, domainSlug) },
          ...(citySlug ? [{ '@type': 'ListItem', position: 4, name: city.shortName, item: pageUrl }] : []),
        ],
      },
      {
        '@type': ['EducationalOccupationalProgram', 'Course'],
        name: `${role.title} — ${kind === 'internships' ? 'Remote Applied Fellowship & Sprint' : 'Remote Career Readiness Track'} (${citySlug ? city.shortName : 'Pan-India'})`,
        description: `${copy} Core Stack: ${role.skills.join(', ')}. Delivered 100% remotely across India.`,
        educationalProgramMode: 'online',
        timeToComplete: 'P8W',
        teaches: role.skills,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'DBERT Technical Council',
          sameAs: 'https://dbert.in',
          logo: 'https://dbert.in/logo.svg',
        },
        offers: {
          '@type': 'Offer',
          price: 1999,
          priceCurrency: 'INR',
          url: `https://dbert.in/enroll/1999?domain=${encodeURIComponent(role.title)}`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
      },
    ],
  };

  return (
    <main className="glow-wrapper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
        <nav aria-label="Breadcrumb" className="text-xs font-mono text-muted mb-6 flex flex-wrap gap-2">
          <Link href="/">Home</Link><span>/</span>
          <Link href={kind === 'internships' ? '/remote-internships' : '/remote-jobs'}>{kindPlural(kind)}</Link><span>/</span>
          <Link href={getRemoteProgramPath(kind, domainSlug)}>{role.title}</Link>
          {citySlug ? <><span>/</span><span>{city.shortName}</span></> : null}
        </nav>

        <div className="doclabel mb-3">REMOTE {kind === 'internships' ? 'INTERNSHIP' : 'JOB'} DISCOVERY · INDIA</div>
        <h1 className="page-title">{kind === 'internships' ? role.title + ' Remote Internship' : 'Remote ' + role.title + ' Jobs'}<br /><span>{citySlug ? 'for ' + city.name : 'Across India'}</span></h1>
        <p className="lede-wide">{copy}</p>

        <div className="flex flex-wrap gap-2 my-5">
          {role.skills.map((skill) => <span className="tag-chip text-xs font-mono" key={skill}>{skill}</span>)}
        </div>

        <section className="grid gap-5 md:grid-cols-2 my-8">
          <article className="bento-card p-6">
            <h2 className="card-title">Remote workflow for {role.title}</h2>
            <p className="body-copy">{guide.remoteWorkflow || role.desc + ' Work through online planning, version-controlled deliverables, and documented reviews.'}</p>
            <h3 className="font-semibold mt-5">Portfolio focus</h3>
            <p className="body-copy">{guide.portfolioDeliverable || 'Prepare a clear project brief, explain your technical decisions, and show working examples using ' + role.skills.slice(0, 3).join(', ') + '.'}</p>
          </article>
          <article className="bento-card p-6">
            <h2 className="card-title">{citySlug ? 'Remote access from ' + city.name : 'Work from anywhere in India'}</h2>
            <p className="body-copy">{localFocus}</p>
            <p className="body-copy mt-3">{campus}</p>
            {sectors.length ? <div className="flex flex-wrap gap-2 mt-4">{sectors.map((sector) => <span className="tag-chip text-xs" key={sector}>{sector}</span>)}</div> : null}
          </article>
        </section>

        <section className="bento-card p-6 my-8">
          <h2 className="section-heading">Remote {role.title} questions</h2>
          <div className="grid gap-4 md:grid-cols-2 mt-4">
            {faqs.map((faq) => <article key={faq.question}>
              <h3 className="font-semibold">{faq.question}</h3>
              <p className="body-copy mt-1">{faq.answer}</p>
            </article>)}
          </div>
        </section>

        <section className="section-alt rounded-xl p-6 my-8">
          <h2 className="section-heading">{kind === 'internships' ? 'Current remote internship openings' : 'Current remote job openings'}</h2>
          {opportunities.length ? (
            <div className="grid gap-3 md:grid-cols-2 mt-4">
              {opportunities.map((item) => <article className="card p-4" key={item.source + '-' + item.id}>
                <h3 className="font-semibold">{item.role}</h3><p className="text-sm text-muted">{item.company} · {item.location} · {item.work_model}</p>
                <a className="btn btn-primary btn-sm mt-3" href={item.url} target="_blank" rel="noopener noreferrer">View opening ↗</a>
              </article>)}
            </div>
          ) : <p className="body-copy mt-3">No matching live remote openings are available in the current feed. You can still review the role pathway and check the LMS for updated listings.</p>}
          <a className="btn btn-outline btn-sm mt-4" href={kind === 'internships' ? 'https://lms.dbert.in/internships/' + (domainSlug === 'data-analytics' ? 'data-analyst' : domainSlug) : 'https://lms.dbert.in/jobs/' + (domainSlug === 'data-analytics' ? 'data-analyst' : domainSlug)} target="_blank" rel="noopener noreferrer">Check the LMS for current openings ↗</a>
        </section>

        <section className="grid gap-5 md:grid-cols-2 my-8">
          <article className="bento-card p-6">
            <h2 className="card-title">Remote collaboration practices</h2>
            <p className="body-copy">{guide.collaborationPractices || 'Share progress in writing, keep project work in version control, document decisions, and request feedback with a focused review checklist.'}</p>
            <p className="body-copy mt-3">{role.desc}</p>
          </article>
          <article className="bento-card p-6">
            <h2 className="card-title">Explore related pathways</h2>
            <div className="flex flex-col gap-3 mt-4">
              <Link className="text-accent" href={getRemoteProgramPath(siblingKind, domainSlug, citySlug)}>Explore matching remote {siblingKind === 'jobs' ? 'jobs' : 'internships'} →</Link>
              <Link className="text-accent" href={localPath}>View the {citySlug ? city.shortName + ' ' : ''}domain page →</Link>
              <Link className="text-accent" href={'/learners/courses/' + domainSlug + (citySlug ? '/' + citySlug : '')}>Explore the {role.title} curriculum →</Link>
              <Link className="text-accent" href="/learners/resume-checker">Prepare your portfolio and resume →</Link>
            </div>
          </article>
        </section>

        <section className="my-10">
          <h2 className="section-heading">{citySlug ? 'Related city pages for ' + role.title : 'Browse remote opportunities by city'}</h2>
          <p className="body-copy mb-4">{citySlug ? 'Explore nearby or major hiring hubs for this remote track.' : 'Select a city to see local context for this remote track.'}</p>
          <details>
            <summary className="cursor-pointer text-accent font-semibold">{citySlug ? 'Explore related city pages' : 'Browse all ' + REMOTE_CITY_SLUGS.length + ' cities'}</summary>
            <div className="flex flex-wrap gap-2 mt-4 max-h-80 overflow-auto">
              {relatedCitySlugs.map((slug) => <Link className="tag-chip text-xs" key={slug} href={getRemoteProgramPath(kind, domainSlug, slug)}>{GEO_CITIES[slug].shortName}</Link>)}
            </div>
          </details>
        </section>

        <section className="my-10">
          <h2 className="section-heading">Explore all 11 remote domains</h2>
          <div className="flex flex-wrap gap-2 mt-4">
            {Object.values(GEO_ROLES).filter((item) => item.slug !== domainSlug).map((item) => <Link className="tag-chip text-xs" key={item.slug} href={getRemoteProgramPath(kind, item.slug, citySlug)}>{item.title}</Link>)}
          </div>
        </section>

        <section className="bento-card p-6 text-center my-10">
          <h2 className="card-title">Explore the {role.title} track</h2>
          <p className="body-copy mt-2">Review the curriculum and decide whether this remote pathway matches your goals.</p>
          <div className="flex justify-center gap-3 flex-wrap mt-5">
            <Link className="btn btn-primary" href={'/learners/courses/' + domainSlug}>View curriculum</Link>
            <Link className="btn btn-outline" href={getRemoteProgramPath(siblingKind, domainSlug, citySlug)}>View related {siblingKind}</Link>
          </div>
        </section>
      </div>
    </main>
  );
}

export function buildRemoteDomainParams() {
  return Object.keys(GEO_ROLES).map((domain) => ({ domain }));
}

export function buildRemoteCityParams() {
  return Object.keys(GEO_ROLES).flatMap((domain) => REMOTE_CITY_SLUGS.map((city) => ({ domain, city })));
}

export function RemoteProgramDirectory({ kind }: { kind: RemoteProgramKind }) {
  return (
    <main className="glow-wrapper">
      <div className="container page-head">
        <div className="doclabel mb-3">DBERT REMOTE OPPORTUNITY DIRECTORY</div>
        <h1 className="page-title">{kindPlural(kind)} Across India</h1>
        <p className="lede-wide">Browse remote pathways by technical domain, then choose a city for relevant local context. Live openings are shown when present in the LMS feed.</p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 mt-8">
          {Object.values(GEO_ROLES).map((role) => <Link className="bento-card p-5" key={role.slug} href={getRemoteProgramPath(kind, role.slug)}>
            <h2 className="font-semibold text-accent">{role.title} {kind === 'internships' ? 'Internships' : 'Jobs'} →</h2>
            <p className="text-sm text-muted mt-2">{role.desc}</p>
            <p className="text-xs font-mono mt-3">{role.skills.slice(0, 4).join(' · ')}</p>
          </Link>)}
        </div>
      </div>
    </main>
  );
}
