import React from 'react';
import Link from '@/components/unslop/SampleLink';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import remoteDomainGuides from '@/data/remote_domain_guides.json';
import { GEO_CITIES, GEO_ROLES, PRIMARY_HUB_CITY_SLUGS } from '@/data/geo_domains.config';
import { getCityProgramContext, fetchLiveCityOpportunities } from '@/lib/cityIntelligence';
import { toOpportunityLedgerRows } from '@/components/unslop/opportunityUtils';
import { type RemoteProgramKind } from '@/lib/remoteProgramRoutes';
import styles from '@/components/unslop/unslop.module.css';

type RemoteGuide = {
  remoteWorkflow?: string;
  portfolioDeliverable?: string;
  collaborationPractices?: string;
  faqs?: { question: string; answer: string }[];
};

const guides = remoteDomainGuides as Record<string, RemoteGuide>;

export function UnslopRemoteDirectory({ kind }: { kind: RemoteProgramKind }) {
  const isIntern = kind === 'internships';
  const root = isIntern ? '/remote-internships' : '/remote-jobs';

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={isIntern ? 'Pan-India Remote Internships · 2027' : 'Pan-India Remote Tech Jobs · 2027'}
        title={isIntern ? 'Remote AI & engineering internships across India' : 'Remote engineering job pathways across India'}
        description={
          isIntern
            ? 'Async-first 2-month production internship sprints across 11 technical domains — ship real pull requests and unlock verified credentials from anywhere in India.'
            : 'Explore verified remote fresher and associate engineering pathways across 11 AI, Web, Cloud, and Data tracks backed by audited Git portfolios.'
        }
        primaryAction={{
          label: isIntern ? 'Enroll fellowship (₹1,999)' : 'Browse live LMS roles ->',
          href: isIntern ? '/enroll/1999' : 'https://lms.dbert.in/internships',
        }}
        secondaryAction={{
          label: isIntern ? 'View remote jobs' : 'View remote internships',
          href: isIntern ? '/remote-jobs' : '/remote-internships',
        }}
        trustItems={['100% Async Remote', '11 Canonical Domains', '222 Indian Cities']}
      />

      <RuleColumns
        eyebrow="Explore By Domain Track"
        title="Eleven specialized remote tracks"
        columns={3}
        items={Object.values(GEO_ROLES).map((r) => ({
          tag: 'Remote Track',
          title: r.title,
          body: `${r.desc} (${r.skills.slice(0, 3).join(', ')})`,
          action: { label: `Open remote ${r.title}`, href: `${root}/${r.slug}` },
        }))}
      />

      <CtaBand
        eyebrow="Verify First"
        title="Check candidate dossiers or score your resume before applying"
        subtitle="Audit live public proof records on /verify or run our free ATS scanner."
        primaryAction={{ label: 'Browse verified directory', href: '/verify/directory' }}
        secondaryAction={{ label: 'Run free ATS check', href: '/learners/resume-checker' }}
      />
    </div>
  );
}

export async function UnslopRemoteDetail({
  kind,
  domainSlug,
  citySlug,
}: {
  kind: RemoteProgramKind;
  domainSlug: string;
  citySlug?: string;
}) {
  const role = GEO_ROLES[domainSlug];
  const city = citySlug ? GEO_CITIES[citySlug] : GEO_CITIES.remote;
  if (!role || !city) return null;

  const isIntern = kind === 'internships';
  const root = isIntern ? '/remote-internships' : '/remote-jobs';
  const cityName = citySlug ? city.name : 'Remote Pan-India';
  const guide = guides[domainSlug] || {};
  const ctx = getCityProgramContext(isIntern ? 'internship' : 'job', domainSlug, role.title, citySlug || 'remote');
  const liveOpp = await fetchLiveCityOpportunities(domainSlug, citySlug || 'remote');
  const liveRows = toOpportunityLedgerRows(
    isIntern ? liveOpp?.recent_internships : liveOpp?.recent_jobs,
    cityName,
    5
  );

  const faqs = guide.faqs?.length ? guide.faqs.slice(0, 3) : ctx.extraFaqs;

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`Async Remote ${isIntern ? 'Internship' : 'Jobs'} · ${cityName}`}
        title={isIntern ? `${role.title} Remote Internship (${cityName})` : `Remote ${role.title} Jobs (${cityName})`}
        description={
          guide.remoteWorkflow ||
          `${role.desc} Delivered asynchronously with weekly mentor code reviews, structured Git pull requests, and Turnitin-checked credentials.`
        }
        primaryAction={{
          label: isIntern ? 'Confirm remote fellowship (₹1,999)' : 'Apply on LMS portal ->',
          href: isIntern ? `/enroll/1999?domain=${encodeURIComponent(role.title)}` : `https://lms.dbert.in/internships/${domainSlug === 'data-analytics' ? 'data-analyst' : domainSlug}`,
        }}
        secondaryAction={{ label: 'Inspect syllabus & projects', href: `/learners/courses/${domainSlug}` }}
        trustItems={[
          `Intern Stipend Bench: ${ctx.market.internStipendRange}`,
          `Fresher CTC Bench: ${ctx.market.fresherCtcRange}`,
          '100% Remote Async Workflow',
        ]}
        visual={
          <ProductPreviewFrame
            headerLeft={`remote · ${domainSlug}`}
            headerRight={cityName}
            rows={[
              { label: 'Core Skills', value: role.skills.slice(0, 4).join(' · '), accent: true },
              { label: 'Deliverable', value: (guide.portfolioDeliverable || ctx.capstoneScenario).slice(0, 72) + '...' },
              { label: 'Collaboration', value: (guide.collaborationPractices || 'GitHub PRs & weekly syncs').slice(0, 72) },
              { label: 'Regional Parity', value: city.techCorridorFocus.slice(0, 72) },
            ]}
            codeLine={`canonical syllabus: /learners/courses/${domainSlug}`}
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Work mode', value: 'Remote', sub: 'pan-India async PR workflows' },
          { label: 'Intern range', value: ctx.market.internStipendRange, sub: `${cityName} market reference` },
          { label: 'Fresher CTC', value: ctx.market.fresherCtcRange, sub: 'full-time associate targets' },
          { label: 'Credential ID', value: 'SHA-256', sub: 'publicly verifiable on /verify' },
        ]}
      />

      {liveRows.length > 0 ? (
        <EditorialLedger
          eyebrow="Synced Remote Openings"
          title="Live remote postings from lms.dbert.in"
          rows={liveRows}
        />
      ) : null}

      <section className={styles.section} aria-label="Hub city switcher">
        <h2 className={styles.headingLg}>Remote Pathways Paired With Primary Hubs</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
          {PRIMARY_HUB_CITY_SLUGS.filter((c) => c !== 'remote' && Boolean(GEO_CITIES[c]))
            .slice(0, 12)
            .map((cSlug) => (
              <Link
                key={cSlug}
                href={`${root}/${domainSlug}/${cSlug}`}
                className={cSlug === citySlug ? styles.primaryBtn : styles.secondaryBtn}
              >
                {GEO_CITIES[cSlug].name}
              </Link>
            ))}
        </div>
      </section>

      <FaqLedger
        eyebrow="Remote Track FAQ"
        heading="Async PR workflow, deliverables & evaluation criteria"
        items={faqs}
      />

      <CtaBand
        eyebrow="Switch Pathways"
        title={`Explore ${isIntern ? 'remote jobs' : 'remote internships'} or view full course curriculum`}
        subtitle="Compare verified pre-vetted cohorts before enrolling."
        primaryAction={{
          label: isIntern ? `View remote ${role.title} jobs` : `View remote ${role.title} internships`,
          href: `${isIntern ? '/remote-jobs' : '/remote-internships'}/${domainSlug}`,
        }}
        secondaryAction={{ label: 'Full course syllabus', href: `/learners/courses/${domainSlug}` }}
      />
    </div>
  );
}
