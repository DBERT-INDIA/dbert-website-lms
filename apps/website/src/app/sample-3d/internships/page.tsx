import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import { fetchLmsOpportunities } from '@/lib/lmsOpportunities';
import { GEO_CITIES, GEO_ROLES, PRIMARY_HUB_CITY_SLUGS } from '@/data/geo_domains.config';
import styles from '@/components/unslop/unslop.module.css';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Production Engineering Internships Across India | DBERT',
  description:
    'Browse 2-month production internships across AI Agents, Full Stack Web, Data Analytics, Python, DevOps & Security in 223 Indian cities + remote.',
  robots: { index: false, follow: false },
};

export default async function SampleInternshipsHubPage() {
  const liveFeed = await fetchLmsOpportunities({ type: 'internship', source: 'post', limit: 9 });
  const liveItems = liveFeed?.items || [];
  const totalPortalOpenings = (liveFeed?.domain_totals || []).reduce(
    (acc, d) => acc + (d.total_openings || 0),
    0
  );

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Applied Engineering Internships · 11 Domains · 223 Cities"
        title="Production internships built around merged pull requests"
        description="Start 100% remotely across India with structured sprint tasks, 1:1 mentor PR reviews, and Turnitin-checked completion credentials — synced live with lms.dbert.in."
        primaryAction={{ label: 'Browse live LMS openings ->', href: 'https://lms.dbert.in/internships' }}
        secondaryAction={{ label: 'Confirm fellowship seat (₹1,999)', href: '/enroll/1999' }}
        trustItems={[
          totalPortalOpenings > 0 ? `${totalPortalOpenings}+ Active Posts` : 'Live Repo Sprints',
          'UDYAM-UP-29-0109046',
          '100% Remote Eligible',
        ]}
        visual={
          <ProductPreviewFrame
            headerLeft="internships · portal sync"
            headerRight="2-mo sprints"
            rows={[
              { label: 'Core Domains', value: 'AI Agents · Full Stack · Data · DevOps', accent: true },
              { label: 'Work Mode', value: 'Remote first (optional onsite after 2 mo)' },
              { label: 'Verification', value: 'Certificate · Grade Card · Signed LOR' },
              { label: 'City Coverage', value: '18 Metros + 204 Tier-2/3 Cities' },
            ]}
            codeLine="portal: https://lms.dbert.in/internships"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Active portal posts', value: totalPortalOpenings > 0 ? `${totalPortalOpenings}+` : '255+', sub: 'live sync from lms.dbert.in' },
          { label: 'Technical tracks', value: `${Object.keys(GEO_ROLES).length}`, sub: 'specialized sprint domains' },
          { label: 'Fee ledger', value: '₹1,999', sub: '2-mo fellowship (₹499 deposit credited)' },
          { label: 'City hubs', value: '223', sub: 'pan-India + remote pathways' },
        ]}
      />

      {liveItems.length > 0 ? (
        <EditorialLedger
          eyebrow="Synced Live Portal Openings"
          title="Recent verified postings from lms.dbert.in"
          action={{ label: 'Open LMS board ->', href: 'https://lms.dbert.in/internships' }}
          rows={liveItems.slice(0, 6).map((item) => ({
            title: item.title,
            meta: `${item.company_name} · ${item.work_mode} · ${item.stipend_display || 'Verified'}`,
            description: `${item.domain} (${item.location}) — ${item.description?.slice(0, 140) || item.skills}`,
            link: { label: 'Apply on LMS ->', href: item.apply_url },
          }))}
        />
      ) : null}

      <RuleColumns
        eyebrow="Browse By Domain Track"
        title="Explore internships across 11 specializations"
        columns={3}
        items={Object.values(GEO_ROLES).map((role) => ({
          tag: '2-Month Track',
          title: role.title,
          body: `${role.desc} (${role.skills.slice(0, 4).join(' · ')})`,
          action: { label: 'Inspect internship hub', href: `/internships/${role.slug}` },
        }))}
      />

      <section className={styles.section} aria-label="Explore by metro corridor">
        <h2 className={styles.headingLg}>Explore By Primary Indian Tech Hub</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
          {PRIMARY_HUB_CITY_SLUGS.filter((c) => Boolean(GEO_CITIES[c])).map((cSlug) => (
            <Link key={cSlug} href={`/internships/${cSlug}`} className={styles.secondaryBtn}>
              {GEO_CITIES[cSlug].name}
            </Link>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Prefer Async Pan-India Remote Only?"
        title="Inspect dedicated remote-only tracks or run the 30-second quiz"
        subtitle="Audit candidate dossiers before applying or take our diagnostic matcher."
        primaryAction={{ label: 'Remote internships directory', href: '/remote-internships' }}
        secondaryAction={{ label: 'Take 30s track finder', href: '/learners/track-finder' }}
      />
    </div>
  );
}
