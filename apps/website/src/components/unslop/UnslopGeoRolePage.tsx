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
import TrackLeadCaptureForm from '@/components/forms/TrackLeadCaptureForm';
import {
  GEO_CITIES,
  GEO_ROLES,
  PRIMARY_HUB_CITY_SLUGS,
  type GeoRoleMeta,
  type GeoCityMeta,
} from '@/data/geo_domains.config';
import { resolveDirectoryTarget } from '@/lib/domainCrossLinks';
import { getCityProgramContext, fetchLiveCityOpportunities } from '@/lib/cityIntelligence';
import { toOpportunityLedgerRows } from '@/components/unslop/opportunityUtils';
import styles from '@/components/unslop/unslop.module.css';

export default async function UnslopGeoRolePage({
  roleData,
  cityData,
}: {
  roleData?: GeoRoleMeta;
  cityData?: GeoCityMeta;
}) {
  const roleSlug = roleData?.slug || 'ai-agent-development';
  const citySlug = cityData?.slug || 'remote';
  const cityName = cityData?.name || 'India & Remote';
  const cityCtx = getCityProgramContext('job', roleSlug, roleData?.title || 'AI & Software Engineering', citySlug);
  const liveOpp = await fetchLiveCityOpportunities(roleSlug, citySlug);

  const pageTitle =
    roleData && cityData
      ? `${roleData.title} Jobs in ${cityName}`
      : roleData
      ? `${roleData.title} Jobs Across India`
      : `AI & Engineering Jobs in ${cityName}`;

  const pageSubtitle =
    cityCtx.customCopy.job_intro ||
    roleData?.desc ||
    `Fresher and associate AI, Full Stack, Data & Cloud opportunities in ${cityName} backed by verified GitHub proof and ATS dossiers.`;

  const directoryHref = resolveDirectoryTarget(roleSlug);
  const liveRoles = toOpportunityLedgerRows(
    liveOpp?.recent_jobs?.length ? liveOpp.recent_jobs : liveOpp?.recent_internships,
    cityName,
    6
  );

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`Verified Builder Jobs · ${cityName}`}
        title={pageTitle}
        description={pageSubtitle}
        primaryAction={{ label: 'Browse live LMS roles ->', href: `https://lms.dbert.in/internships/${roleSlug === 'data-analytics' ? 'data-analyst' : roleSlug}` }}
        secondaryAction={{ label: 'Check ATS resume score', href: '/learners/resume-checker' }}
        trustItems={[
          `Fresher CTC: ${cityCtx.market.fresherCtcRange}`,
          `Intern Bench: ${cityCtx.market.internStipendRange}`,
          'Turnitin + SHA-256 Proof',
        ]}
        visual={
          <ProductPreviewFrame
            headerLeft={`jobs · ${roleSlug} · ${citySlug}`}
            headerRight={cityName}
            rows={[
              { label: 'Core Tech Sectors', value: cityCtx.market.dominantSectors.join(' · '), accent: true },
              { label: 'Fresher CTC Range', value: cityCtx.market.fresherCtcRange },
              { label: 'Verified Stack', value: (roleData?.skills || ['Python', 'Next.js', 'SQL']).slice(0, 4).join(' · ') },
              { label: 'Partner Match', value: 'Direct startups + curated LMS openings' },
            ]}
            codeLine={`qualification: merged PRs + cryptographically signed dossier`}
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Fresher CTC band', value: cityCtx.market.fresherCtcRange, sub: `${cityName} full-time target` },
          { label: 'Internship range', value: cityCtx.market.internStipendRange, sub: 'performance & partner stipends' },
          { label: 'Verified directory', value: '465+', sub: 'searchable candidate dossiers' },
          { label: 'Hub coverage', value: '223 Cities', sub: '18 metros + Pan-India remote' },
        ]}
      />

      {liveRoles.length > 0 ? (
        <EditorialLedger
          eyebrow="Synced Live From lms.dbert.in"
          title="Current openings matching this role and hub"
          rows={liveRoles}
        />
      ) : null}

      <EditorialLedger
        eyebrow="Screening & Competency Profile"
        title="How employers evaluate applicants on this track"
        subtitle={cityCtx.capstoneScenario}
        rows={[
          {
            title: 'Production Skills Assessed',
            meta: roleData?.title || 'Cross-Domain Engineering',
            description: (roleData?.skills || Object.values(GEO_ROLES).slice(0, 4).map((r) => r.title)).join(' · '),
            link: { label: directoryHref.label || 'Inspect pre-vetted pool', href: directoryHref.url },
          },
          {
            title: 'Fast-Track Via 2-Month Fellowship',
            meta: '₹1,999 Total Fee',
            description: 'Ship pull requests inside real venture repositories and unlock Round-1 hiring waivers with verified partner startups.',
            link: { label: 'Explore course syllabus', href: `/learners/courses/${roleSlug}` },
          },
        ]}
      />

      <section className={styles.section} aria-label="Hub city switcher">
        <h2 className={styles.headingLg}>Browse By Primary Indian Tech Hub</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
          {PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c])).map((cSlug) => {
            const c = GEO_CITIES[cSlug];
            return (
              <Link
                key={cSlug}
                href={`/learners/jobs/${roleSlug}/${cSlug}`}
                className={cSlug === citySlug ? styles.primaryBtn : styles.secondaryBtn}
              >
                {c.name}
              </Link>
            );
          })}
        </div>
      </section>

      {cityCtx.recentBlogs.length > 0 ? (
        <RuleColumns
          eyebrow="Salary & Hiring Guides"
          title={`Guides matching ${cityName}`}
          columns={3}
          items={cityCtx.recentBlogs.map((post) => ({
            tag: `${post.readTime} · ${post.date}`,
            title: post.title,
            body: `Compensation bands, repository interview benchmarks, and skill prioritization in ${cityName}.`,
            action: { label: 'Read guide', href: `/blog/${post.slug}` },
          }))}
        />
      ) : null}

      <section className={styles.section} aria-label="Candidate registration form">
        <h2 className={styles.headingLg}>Register For Verified Job & Fellowship Matching</h2>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <TrackLeadCaptureForm
            initialDomain={roleSlug}
            initialCity={citySlug}
            initialProgram="fellowship"
            title={`${roleData?.title || 'Engineering'} Placement & Cohort Application`}
          />
        </div>
      </section>

      <FaqLedger
        eyebrow="Market & Salary FAQ"
        heading={`Hiring expectations in ${cityName}`}
        items={cityCtx.extraFaqs}
      />

      <CtaBand
        eyebrow="Verify Before You Apply"
        title="Audit your resume against partner ATS benchmarks first"
        subtitle="Run your CV through our free AI ATS scanner or inspect pre-vetted fellowship alumni dossiers."
        primaryAction={{ label: 'Run free ATS check', href: '/learners/resume-checker' }}
        secondaryAction={{ label: 'All learners jobs', href: '/learners/jobs' }}
      />
    </div>
  );
}
