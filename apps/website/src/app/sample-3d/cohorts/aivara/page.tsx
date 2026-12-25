import React from 'react';
import { pageMetadata } from '@/lib/seo';
import AivaraApplySection from '@/components/cohorts/AivaraApplySection';
import {
  UnslopHero,
  RuleStatStrip,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/cohorts/aivara');

export default function SampleAivaraCohortPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Recruitment & Incubation Sprint · Cohort 2026/2027"
        title="Aivara Technologies remote internship cohort"
        description="A 2-month production engineering sprint for college students and emerging developers. Build real systems, receive senior code reviews, and earn verified placement support from anywhere in India."
        primaryAction={{ label: 'Confirm cohort seat (₹1,999)', href: '/enroll/1999' }}
        secondaryAction={{ label: 'Compare fellowship structure', href: '/learners/fellowship' }}
        trustItems={['100% Remote India', '10 hrs/week Flexible', 'Live Production Repos']}
      />

      <RuleStatStrip
        stats={[
          { label: 'Duration', value: '8 Weeks', sub: '2-month engineering sprint' },
          { label: 'Weekly commitment', value: '10 hrs', sub: 'async & campus compatible' },
          { label: 'Specializations', value: '5 Tracks', sub: 'Agents · Full Stack · Data' },
          { label: 'Placement', value: 'Included', sub: 'live repo & partner support' },
        ]}
      />

      <section className={styles.section} aria-label="Apply to Aivara Cohort">
        <AivaraApplySection />
      </section>

      <RuleColumns
        eyebrow="Cohort benefits & structure"
        title="Built for college students and emerging builders"
        items={[
          {
            tag: '01 · Location independent',
            title: '100% remote internship',
            body: 'Work from anywhere across India with zero relocation costs. All squad pairing and code evaluations run asynchronously.',
          },
          {
            tag: '02 · Campus compatible',
            title: 'Flexible working hours',
            body: 'Coordinate engineering deliverables around daily university lectures and lab practicals with a sustainable 10-hour weekly cadence.',
          },
          {
            tag: '03 · Production deployment',
            title: 'Live repo assignment & placement support',
            body: 'Ship real features across DBERT portfolio ventures (Gayatri AI, Alkame, Aivara) and graduate with a 3-document verifiable credential packet.',
          },
        ]}
      />

      <CtaBand
        title="Ready to confirm your seat for the Aivara Cohort?"
        subtitle="Proceed directly to fellowship enrollment or explore all 11 technical tracks."
        primaryAction={{ label: 'Enroll in cohort (₹1,999)', href: '/enroll/1999' }}
        secondaryAction={{ label: 'View all 11 domains', href: '/learners/courses' }}
      />
    </div>
  );
}
