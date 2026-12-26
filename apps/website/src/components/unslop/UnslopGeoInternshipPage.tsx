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
  generateCityHeadline,
  type GeoCityMeta,
  type GeoRoleMeta,
} from '@/data/geo_domains.config';
import { resolveDirectoryTarget } from '@/lib/domainCrossLinks';
import { getCityProgramContext, fetchLiveCityOpportunities } from '@/lib/cityIntelligence';
import { toOpportunityLedgerRows } from '@/components/unslop/opportunityUtils';
import styles from '@/components/unslop/unslop.module.css';

export default async function UnslopGeoInternshipPage({
  roleData,
  cityData,
}: {
  roleData?: GeoRoleMeta;
  cityData?: GeoCityMeta;
}) {
  const roleSlug = roleData?.slug || 'ai-agent-development';
  const citySlug = cityData?.slug || 'remote';
  const cityName = cityData?.name || 'India & Remote';
  const cityHeadline = generateCityHeadline(roleData?.title || 'AI & Software Engineering', cityName);
  const cityCtx = getCityProgramContext('internship', roleSlug, roleData?.title || 'Engineering', citySlug);
  const liveOpp = await fetchLiveCityOpportunities(roleSlug, citySlug);

  const pageTitle =
    roleData && cityData
      ? `${roleData.title} Internship in ${cityName}`
      : roleData
      ? `${roleData.title} Internships in India`
      : `Tech & AI Internships in ${cityName}`;

  const description =
    cityCtx.customCopy.internship_intro ||
    roleData?.desc ||
    `Apply for 2-month production AI and software internships in ${cityName}. Ship live client pull requests with 1:1 mentor reviews and MSME credentials.`;

  const directoryTarget = resolveDirectoryTarget(roleSlug);
  const liveItems = toOpportunityLedgerRows(liveOpp?.recent_internships, cityName, 6);

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`Applied Engineering Internships · ${cityName}`}
        title={pageTitle}
        description={`${description} ${cityHeadline}`}
        primaryAction={{ label: 'Apply via LMS portal ->', href: `https://lms.dbert.in/internships/${roleSlug === 'data-analytics' ? 'data-analyst' : roleSlug}` }}
        secondaryAction={{ label: 'Enroll fellowship seat (₹1,999)', href: `/enroll/1999?domain=${encodeURIComponent(roleData?.title || 'AI Agents')}` }}
        trustItems={[
          `Intern Stipend Bench: ${cityCtx.market.internStipendRange}`,
          'UDYAM-UP-29-0109046',
          '100% Remote Mode',
        ]}
        visual={
          <ProductPreviewFrame
            headerLeft={`internships · ${roleSlug} · ${citySlug}`}
            headerRight={cityName}
            rows={[
              { label: 'Core Sectors', value: cityCtx.market.dominantSectors.join(' · '), accent: true },
              { label: 'Internship Range', value: cityCtx.market.internStipendRange },
              { label: 'Stack Reviewed', value: (roleData?.skills || ['Python', 'Next.js', 'SQL', 'Git']).slice(0, 4).join(' · ') },
              { label: 'Grad Deliverables', value: 'Merged PRs · Offer Letter · Signed LOR' },
            ]}
            codeLine={`campus ecosystem: ${cityData?.locality || 'Pan-India Remote'}`}
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Cohort duration', value: '2 Months', sub: 'extendable up to 6 mo campus credit' },
          { label: 'Fellowship fee', value: '₹1,999', sub: 'All-inclusive · 7-day pre-unlock window' },
          { label: 'Stipend benchmark', value: cityCtx.market.internStipendRange, sub: `${cityName} market reference` },
          { label: 'Alumni dossiers', value: '465+', sub: 'public SHA-256 verification' },
        ]}
      />

      {liveItems.length > 0 ? (
        <EditorialLedger
          eyebrow="Synced Live Openings"
          title={`Active openings matching ${cityName}`}
          rows={liveItems}
        />
      ) : null}

      <EditorialLedger
        eyebrow="Cohort Execution & Proof"
        title="How DBERT production sprints are structured"
        subtitle={cityCtx.capstoneScenario}
        rows={[
          {
            title: 'Production Stack Covered',
            meta: roleData?.title || 'Engineering Core',
            description: (roleData?.skills || ['Python', 'TypeScript', 'PostgreSQL', 'Docker']).join(' · '),
            link: { label: directoryTarget.label || 'Browse domain directory', href: directoryTarget.url },
          },
          {
            title: 'Verified Track Syllabus',
            meta: '8-Week Guided Roadmap',
            description: 'Weekly mentor PR reviews, Turnitin plagiarism checks, and cryptographically signed completion credentials.',
            link: { label: 'Inspect fellowship syllabus', href: `/learners/courses/${roleSlug}` },
          },
        ]}
      />

      <section className={styles.section} aria-label="Primary tech hub filter">
        <h2 className={styles.headingLg}>Inspect By Indian Tech Corridor</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
          {PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c])).map((cSlug) => {
            const c = GEO_CITIES[cSlug];
            return (
              <Link
                key={cSlug}
                href={`/internships/${roleSlug}/${cSlug}`}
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
          eyebrow="Regional Career Briefs"
          title={`Research guides for ${cityName}`}
          columns={3}
          items={cityCtx.recentBlogs.map((post) => ({
            tag: `${post.readTime} · ${post.date}`,
            title: post.title,
            body: `Compensation bands, repository interview benchmarks, and skill guides for ${cityName}.`,
            action: { label: 'Read briefing', href: `/blog/${post.slug}` },
          }))}
        />
      ) : null}

      <section className={styles.section} aria-label="Internship application form">
        <h2 className={styles.headingLg}>Apply or Request Syllabus For {cityName}</h2>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <TrackLeadCaptureForm
            initialDomain={roleSlug}
            initialCity={citySlug}
            initialProgram="fellowship"
            title={`${roleData?.title || 'AI & Software'} Internship Inquiry`}
          />
        </div>
      </section>

      <FaqLedger
        eyebrow="Regional FAQ"
        heading={`Stipend expectations & sprint logistics in ${cityName}`}
        items={cityCtx.extraFaqs}
      />

      <CtaBand
        eyebrow="Ready To Ship Production Code?"
        title="Confirm your Applied Fellowship seat or browse zero-fee LMS openings"
        subtitle="100% remote mode across India with optional onsite alignment after month two."
        primaryAction={{ label: 'Confirm enrollment (₹1,999)', href: '/enroll/1999' }}
        secondaryAction={{ label: 'View all internships', href: '/internships' }}
      />
    </div>
  );
}
