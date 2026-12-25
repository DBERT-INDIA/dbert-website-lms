import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  DisclosureNote,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import CoursesCatalogueClient from '@/components/courses/CoursesCatalogueClient';
import { getPublishedTracks, FELLOWSHIP_FEE } from '@/data/courses.config';
import { GEO_CITIES } from '@/data/geo_domains.config';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: '11 Applied Engineering & AI Fellowship Tracks | DBERT',
  description:
    'Filter and compare all 11 DBERT 2-month production engineering courses (₹1,999 total fee) with verifiable GitHub pull requests and 3-document credential packets.',
  robots: { index: false, follow: false },
};

export default function SampleCoursesHubPage() {
  const publishedTracks = getPublishedTracks();

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="§ 01 — Courses Catalogue · 11 Fellowship Tracks"
        title="Eleven production AI & software engineering tracks"
        description={`Guided 2-month engineering cohorts (${FELLOWSHIP_FEE.formattedTotal} all-inclusive program fee). Merge pull requests against real startup repositories, pass mentor code reviews, and publish cryptographically verifiable credentials.`}
        primaryAction={{ label: `Complete enrollment — ${FELLOWSHIP_FEE.formattedTotal}`, href: '/enroll/1999' }}
        secondaryAction={{ label: 'Explore 4-stage ladder', href: '/learners' }}
        trustItems={[`${FELLOWSHIP_FEE.formattedTotal} Total Fee`, '11 Canonical Domains', '18+ Metro Hiring Hubs']}
        visual={
          <ProductPreviewFrame
            headerLeft="courses · 11 active tracks"
            headerRight={FELLOWSHIP_FEE.formattedTotal}
            rows={[
              { label: 'AI & Data Tracks', value: 'AI Agents · GenAI · ML · Data Analytics', accent: true },
              { label: 'Software & Cloud', value: 'Full Stack · Python · DevOps · Security' },
              { label: 'Product & Growth', value: 'Mobile App · UI/UX Design · Digital Growth' },
              { label: 'Output Standard', value: '1+ Merged PR · 3-Doc Cryptographic Packet' },
            ]}
            codeLine="policy: 10 hrs/wk · 2 months core · Turnitin & Round-1 waivers"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'All-inclusive fee', value: FELLOWSHIP_FEE.formattedTotal, sub: '₹499 deposit credited toward ₹1,500 balance' },
          { label: 'Core duration', value: '2 Months', sub: '1:1 weekly mentor PR reviews' },
          { label: 'Domain catalog', value: '11 Tracks', sub: 'live client & venture repo capstones' },
          { label: 'Verified directory', value: '465+', sub: 'alumni listed on /verify/directory' },
        ]}
      />

      <section className={styles.section} aria-label="Interactive course catalogue filter">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>Filter By Domain Category</p>
            <h2 className={styles.headingLg}>Inspect every syllabus, capstone & stack</h2>
          </div>
          <Link href="/verify/directory" className={styles.quietLink}>
            <span>Inspect verified alumni</span>
          </Link>
        </div>
        <div className={styles.frame}>
          <CoursesCatalogueClient tracks={publishedTracks} formattedFee={FELLOWSHIP_FEE.formattedTotal} />
        </div>
      </section>

      <EditorialLedger
        eyebrow="All 11 Canonical Sample Course Routes"
        title="Direct links into Unslopped track pages"
        rows={publishedTracks.map((t) => ({
          title: t.name,
          meta: `${t.category} · ${t.duration}`,
          description: `${t.shortDescription} Stack: ${t.technologies.slice(0, 4).map((x) => x.name).join(' · ')}.`,
          link: { label: 'Inspect track', href: `/learners/courses/${t.slug}` },
        }))}
      />

      <section className={styles.section} aria-label="18 Indian tech corridors">
        <h2 className={styles.headingLg}>Multi-City Sprint Hubs Across 18 Tech Corridors</h2>
        <p className={styles.subtitle}>
          Every fellowship operates 100% remotely and pairs with regional hiring expectations across India:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
          {Object.values(GEO_CITIES).slice(0, 18).map((city) => (
            <Link key={city.slug} href={`/internships/${city.slug}`} className={styles.secondaryBtn}>
              {city.name}
            </Link>
          ))}
        </div>
      </section>

      <DisclosureNote label="4-Gate LMS Milestone Eligibility">
        Internal LMS milestone reward qualification applies only upon full 2-month completion with 10 hrs/wk activity, 75 reviewed tasks, 1 merged GitHub PR, and 2 verified domain certifications.
      </DisclosureNote>

      <CtaBand
        eyebrow="Ready To Enroll?"
        title={`Confirm your fellowship seat for ${FELLOWSHIP_FEE.formattedTotal}`}
        subtitle="Or inspect the ₹1,999 ledger breakdown first if you have already completed your ₹499 caution deposit."
        primaryAction={{ label: 'Complete enrollment — ₹1,999', href: '/enroll/1999' }}
        secondaryAction={{ label: 'Take 30s track finder', href: '/learners/track-finder' }}
      />
    </div>
  );
}
