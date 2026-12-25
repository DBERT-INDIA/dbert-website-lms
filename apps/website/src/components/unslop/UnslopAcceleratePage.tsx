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
import { ACCELERATE_DOMAINS } from '@/data/accelerateDomains';
import { GEO_CITIES, PRIMARY_HUB_CITY_SLUGS } from '@/data/geo_domains.config';
import styles from '@/components/unslop/unslop.module.css';

const DOMAIN_KEYS = Object.keys(ACCELERATE_DOMAINS);

const ACCELERATE_FAQS = [
  {
    question: 'Who is DBERT Accelerate built for compared to Launchpad and Fellowship?',
    answer:
      'Launchpad (₹7,999) teaches zero-to-one coding foundations. Accelerate (₹4,999) is an applied intermediate 2-month sprint building three architecture microservices before advancing into the ₹1,999 live client repository Fellowship.',
  },
  {
    question: 'Do mentors review actual Git pull requests or auto-graded quizzes?',
    answer:
      'Every fortnight sprint closes with senior practitioner PR reviews covering architecture trade-offs, test coverage, latency metrics, and schema design.',
  },
  {
    question: 'Are EMI installments available for the ₹4,999 fee?',
    answer:
      'Yes — installment splits are supported during admissions qualification so learners can spread fees smoothly.',
  },
];

export default function UnslopAcceleratePage({ initialDomain }: { initialDomain?: string }) {
  const activeKey = initialDomain && ACCELERATE_DOMAINS[initialDomain] ? initialDomain : 'ai-agent-development';
  const current = ACCELERATE_DOMAINS[activeKey];

  return (
    <div className={styles.page}>
      <section className={styles.section} aria-label="Domain selector">
        <p className={styles.eyebrow}>Stage 02 · Applied Intermediate Sprints (₹4,999 · 2 Months)</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
          {DOMAIN_KEYS.map((key) => {
            const d = ACCELERATE_DOMAINS[key];
            const isActive = key === activeKey;
            return (
              <Link
                key={key}
                href={`/learners/accelerate/${key}`}
                className={isActive ? styles.primaryBtn : styles.secondaryBtn}
              >
                {d.shortName}
              </Link>
            );
          })}
        </div>
      </section>

      <UnslopHero
        eyebrow={`DBERT Accelerate · ${current.shortName} · ${current.duration}`}
        title={current.name}
        description={`${current.tagline}. ${current.scopeSummary}`}
        primaryAction={{ label: 'Apply for Accelerate — ₹4,999', href: '#accelerate-apply' }}
        secondaryAction={{ label: 'Compare Fellowship tier (₹1,999)', href: `/learners/courses/${activeKey}` }}
        trustItems={[current.price, current.duration, 'Senior PR Reviews Included']}
        visual={
          <ProductPreviewFrame
            headerLeft={`accelerate · ${current.id}`}
            headerRight={current.price}
            rows={[
              { label: 'Target Builder', value: current.audience.slice(0, 72) + '...', accent: true },
              { label: 'Delivery Cadence', value: current.duration },
              { label: 'Capstone Goal', value: current.outcome.slice(0, 72) + '...' },
              { label: 'Next Pathway', value: 'Direct qualification into ₹1,999 Fellowship' },
            ]}
            codeLine={`sprint repos: ${current.githubRepos[0]?.name || 'dbert-applied-sprints'}`}
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Program fee', value: current.price, sub: 'full 2-month intermediate sprint' },
          { label: 'Duration', value: '8 Weeks', sub: 'bi-weekly architecture deliverables' },
          { label: 'Track focus', value: current.shortName, sub: '11 applied industrial tracks' },
          { label: 'Advancement', value: 'Direct Gate', sub: 'qualify into ₹1,999 client PRs' },
        ]}
      />

      <EditorialLedger
        eyebrow="Reference Sprint Repositories"
        title="Applied codebases engineered during this track"
        rows={current.githubRepos.map((repo) => ({
          title: repo.name,
          meta: `${repo.role} · ${repo.badgeText}`,
          description: `${repo.description} Core modules: ${repo.keyModules.join(', ')}.`,
          link: { label: 'Inspect GitHub', href: repo.url },
        }))}
      />

      <TimelineRail
        eyebrow="8-Week Applied Curriculum"
        title="Four progressive engineering sprints"
        subtitle={current.outcome}
        steps={current.curriculum.map((mod, idx) => ({
          num: mod.period || `0${idx + 1}`,
          title: mod.title,
          description: mod.topics.join(' '),
        }))}
      />

      <RuleColumns
        eyebrow="City Cohort Alignment"
        title={`Explore ${current.shortName} Accelerate by tech hub`}
        columns={3}
        items={PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c]))
          .slice(0, 6)
          .map((citySlug) => {
            const c = GEO_CITIES[citySlug];
            return {
              tag: c.region,
              title: `${current.shortName} in ${c.name}`,
              body: c.techCorridorFocus,
              action: {
                label: `Inspect ${c.shortName}`,
                href: `/learners/accelerate/${activeKey}/${c.slug}`,
              },
            };
          })}
      />

      <section id="accelerate-apply" className={styles.section} aria-label="Apply for DBERT Accelerate">
        <h2 className={styles.headingLg}>Apply for {current.name}</h2>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <TrackLeadCaptureForm
            initialDomain={activeKey}
            initialProgram="accelerate"
            title={`${current.shortName} Accelerate Admissions`}
            subtitle={`Submit your GitHub or technical background to join the next 2-month ${current.price} sprint cohort.`}
          />
        </div>
      </section>

      <FaqLedger
        eyebrow="Accelerate FAQ"
        heading="Prerequisites, code reviews & Fellowship progression"
        items={ACCELERATE_FAQS}
      />

      <CtaBand
        eyebrow="Explore Full Ladder"
        title="Need 0-to-1 syntax first or ready directly for live client PRs?"
        subtitle="Navigate between Launchpad (₹7,999), Accelerate (₹4,999), and Applied Fellowship (₹1,999)."
        primaryAction={{ label: 'Explore Launchpad (₹7,999)', href: `/learners/launchpad/${activeKey}` }}
        secondaryAction={{ label: 'Explore Fellowship (₹1,999)', href: `/learners/courses/${activeKey}` }}
      />
    </div>
  );
}
