import React from 'react';
import Link from '@/components/unslop/SampleLink';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  TimelineRail,
  EditorialLedger,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import TrackLeadCaptureForm from '@/components/forms/TrackLeadCaptureForm';
import { getTrackBySlug } from '@/data/courses.config';
import { LAUNCHPAD_DOMAINS } from '@/data/launchpadDomains';
import { ACCELERATE_DOMAINS } from '@/data/accelerateDomains';
import { GEO_CITIES, GEO_SHORT_DOMAIN_LABELS } from '@/data/geo_domains.config';
import { getCityProgramContext, fetchLiveCityOpportunities } from '@/lib/cityIntelligence';
import { resolveDirectoryTarget } from '@/lib/domainCrossLinks';
import { toOpportunityLedgerRows } from '@/components/unslop/opportunityUtils';
import styles from '@/components/unslop/unslop.module.css';

export type ProgramTierKey = 'fellowship' | 'launchpad' | 'accelerate';

export default async function UnslopCityProgramPage({
  tier,
  slug,
  city,
}: {
  tier: ProgramTierKey;
  slug: string;
  city: string;
}) {
  const cityData = GEO_CITIES[city];
  const fellowshipTrack = getTrackBySlug(slug);
  const launchpadTrack = LAUNCHPAD_DOMAINS[slug];
  const accelerateTrack = ACCELERATE_DOMAINS[slug];

  if (!cityData || !fellowshipTrack || !launchpadTrack || !accelerateTrack) {
    return null;
  }

  const cityName = cityData.name;
  const cityShort = cityData.shortName;
  const domainShort = GEO_SHORT_DOMAIN_LABELS[slug] || fellowshipTrack.name;
  const cityCtx = getCityProgramContext(tier, slug, domainShort, city);
  const liveOpp = await fetchLiveCityOpportunities(slug, city);

  const isFellowship = tier === 'fellowship';
  const isLaunchpad = tier === 'launchpad';

  const fee = isLaunchpad ? '₹7,999' : tier === 'accelerate' ? '₹4,999' : '₹1,999';
  const programLabel = isLaunchpad
    ? 'DBERT Launchpad (Beginner 0-to-1)'
    : tier === 'accelerate'
    ? 'DBERT Accelerate (Applied Sprints)'
    : 'DBERT Fellowship (Production Internship)';

  const baseRoutePrefix = isLaunchpad
    ? '/learners/launchpad'
    : tier === 'accelerate'
    ? '/learners/accelerate'
    : '/learners/courses';

  const parentUrl = `${baseRoutePrefix}/${slug}`;
  const directoryTarget = resolveDirectoryTarget(slug);

  const primaryHref = isFellowship
    ? `/enroll/1999?domain=${encodeURIComponent(fellowshipTrack.name)}&city=${encodeURIComponent(cityShort)}`
    : isLaunchpad
    ? `/learners/launchpad/${slug}`
    : `/learners/accelerate/${slug}`;

  const curriculumBlocks = isLaunchpad
    ? launchpadTrack.curriculum
    : tier === 'accelerate'
    ? accelerateTrack.curriculum
    : fellowshipTrack.curriculum;

  const trackTitle = isLaunchpad
    ? `${domainShort} Launchpad in ${cityName}`
    : tier === 'accelerate'
    ? `${domainShort} Accelerate in ${cityName}`
    : `${domainShort} Fellowship & Course in ${cityName}`;

  const headlineSummary = isLaunchpad
    ? launchpadTrack.outcome
    : tier === 'accelerate'
    ? accelerateTrack.outcome
    : fellowshipTrack.heroOutcome;

  const liveRows = toOpportunityLedgerRows(liveOpp?.recent_internships, cityName, 4);

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`${programLabel} · ${cityName} · ${cityData.region}`}
        title={trackTitle}
        description={
          cityCtx.customCopy.course_intro ||
          `${headlineSummary} Delivered 100% remotely with weekly mentor PR reviews tailored for ${cityShort} teams (${cityCtx.market.dominantSectors.join(', ')}).`
        }
        primaryAction={{ label: `Enroll in ${cityShort} — ${fee}`, href: primaryHref }}
        secondaryAction={{ label: `View full ${domainShort} syllabus`, href: parentUrl }}
        trustItems={[
          `Fee: ${fee} · 2 Months`,
          `Fresher CTC: ${cityCtx.market.fresherCtcRange}`,
          `Intern Stipend: ${cityCtx.market.internStipendRange}`,
        ]}
        visual={
          <ProductPreviewFrame
            headerLeft={`${slug} · ${city}`}
            headerRight={cityData.region}
            rows={[
              { label: 'Dominant Sectors', value: cityCtx.market.dominantSectors.join(' · '), accent: true },
              { label: 'Internship Bench', value: cityCtx.market.internStipendRange },
              { label: 'Fresher CTC Band', value: cityCtx.market.fresherCtcRange },
              { label: 'Campus Alignment', value: cityData.locality },
            ]}
            codeLine={`corridor: ${cityData.street}`}
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Program fee', value: fee, sub: '2-month core sprint cohort' },
          { label: 'Intern benchmark', value: cityCtx.market.internStipendRange, sub: `${cityShort} market band` },
          { label: 'Fresher CTC', value: cityCtx.market.fresherCtcRange, sub: 'post-proof placement range' },
          { label: 'Verified directory', value: '465+', sub: 'public UUID portfolios' },
        ]}
      />

      <EditorialLedger
        eyebrow="Local Tech Corridor Context"
        title={`How sprints align with ${cityName} engineering hiring bars`}
        subtitle={cityCtx.capstoneScenario}
        rows={[
          {
            title: 'Regional Hiring Corridors',
            meta: cityData.region,
            description: cityData.techCorridorFocus,
          },
          {
            title: 'Local Campus Ecosystem',
            meta: cityData.locality,
            description: cityData.campusEcosystem,
          },
        ]}
      />

      <TimelineRail
        eyebrow="8-Week Sprint Curriculum"
        title={`${domainShort} roadmap tailored to ${cityShort}`}
        steps={curriculumBlocks.map((mod, idx) => ({
          num: mod.period || `0${idx + 1}`,
          title: mod.title,
          description: mod.topics.join(' · '),
        }))}
      />

      {liveRows.length > 0 ? (
        <EditorialLedger
          eyebrow="Live LMS Openings"
          title={`Active ${domainShort} opportunities synced from lms.dbert.in`}
          rows={liveRows}
        />
      ) : null}

      {cityCtx.verifiedAlumni.length > 0 ? (
        <EditorialLedger
          eyebrow="Verified Proof Records"
          title="Sample graduates matching this domain"
          action={{ label: directoryTarget.label || 'View domain directory', href: directoryTarget.url }}
          rows={cityCtx.verifiedAlumni.map((al) => ({
            title: al.holderName,
            meta: `${al.domain} · ${al.score}/100`,
            description: 'Published cryptographically verifiable credential dossier and PR proof.',
            link: { label: al.certId, href: `/verify/${encodeURIComponent(al.certId)}` },
          }))}
        />
      ) : null}

      {cityCtx.nearbyHubCities.length > 0 ? (
        <section className={styles.section} aria-label="Nearby tech hubs">
          <h2 className={styles.headingLg}>Compare Nearby Indian Hiring Hubs</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '14px' }}>
            {cityCtx.nearbyHubCities.map((nc) => (
              <Link
                key={nc.slug}
                href={`${baseRoutePrefix}/${slug}/${nc.slug}`}
                className={styles.secondaryBtn}
              >
                {domainShort} in {nc.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section className={styles.section} aria-label="Regional inquiry form">
        <h2 className={styles.headingLg}>Apply or Request {cityShort} Cohort Details</h2>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <TrackLeadCaptureForm
            initialDomain={slug}
            initialCity={city}
            initialProgram={tier}
            title={`${domainShort} (${cityShort}) Cohort Registration`}
          />
        </div>
      </section>

      <FaqLedger
        eyebrow="Regional FAQ"
        heading={`Stipends, campuses & remote sprints in ${cityShort}`}
        items={cityCtx.extraFaqs}
      />

      <CtaBand
        eyebrow="Ready To Start?"
        title={`Begin ${domainShort} in ${cityShort} with mentor code reviews`}
        subtitle="Work 100% remotely across India with optional onsite alignment after month two."
        primaryAction={{ label: `Proceed to ${fee} enrollment`, href: primaryHref }}
        secondaryAction={{ label: 'All course tracks', href: '/learners/courses' }}
      />
    </div>
  );
}
