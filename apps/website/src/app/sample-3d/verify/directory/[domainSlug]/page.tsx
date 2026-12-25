import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from '@/components/unslop/SampleLink';
import DirectoryClient, { type CandidateDirectoryItem } from '@/app/verify/directory/DirectoryClient';
import directoryData from '@/data/directory_candidates.json';
import {
  CANONICAL_DOMAINS,
  getDomainBySlug,
  normalizeDomainToSlug,
} from '@/data/domains.config';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const dynamicParams = true;

interface DomainPageProps {
  params: Promise<{
    domainSlug: string;
  }>;
}

export async function generateMetadata({ params }: DomainPageProps): Promise<Metadata> {
  const { domainSlug } = await params;
  const domain = getDomainBySlug(domainSlug);
  return {
    title: domain ? `${domain.shortName} Pre-Vetted Directory | DBERT` : 'Domain Directory',
    description: domain?.seoDescription || 'Search pre-vetted software and AI engineers.',
    robots: { index: false, follow: false },
  };
}

export default async function SampleDomainDirectoryPage({ params }: DomainPageProps) {
  const { domainSlug } = await params;
  const domain = getDomainBySlug(domainSlug);

  if (!domain) {
    notFound();
  }

  const allVerifiedCandidates = (directoryData as CandidateDirectoryItem[])
    .filter((c) => !c.isProvisional && (c.status?.toUpperCase() === 'VERIFIED' || c.verified === true))
    .sort((a, b) => (b.score || 0) - (a.score || 0) || a.holderName.localeCompare(b.holderName) || a.certId.localeCompare(b.certId));

  const domainCandidates = allVerifiedCandidates.filter(
    (c) => normalizeDomainToSlug(c.domain) === domain.slug
  );

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`${domain.badge} · Domain Pre-Vetted Directory`}
        title={domain.headline}
        description={domain.description}
        primaryAction={{ label: 'Explore B2B hiring & 14-day trial', href: '/hire/pre-vetted-engineers' }}
        secondaryAction={{ label: 'View all verified domains', href: '/verify/directory' }}
        trustItems={[`${domainCandidates.length} Domain Verified`, domain.primarySkills.slice(0, 2).join(' · '), '48h Match Turnaround']}
        visual={
          <ProductPreviewFrame
            headerLeft={`directory · ${domain.slug}`}
            headerRight={`${domainCandidates.length} Verified`}
            rows={[
              { label: 'Core Skills', value: domain.primarySkills.slice(0, 4).join(' · '), accent: true },
              { label: 'Verified Fellows', value: `${domainCandidates.length} Domain Specialists` },
              { label: 'Verification Rubric', value: '9-Dimension Rubric + Turnitin Check' },
              { label: 'Recruiter Fee', value: '₹0 Agency Markup on Direct Hires' },
            ]}
            codeLine={`related course: /learners/courses/${domain.slug}`}
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: `${domain.shortName} verified`, value: `${domainCandidates.length}`, sub: 'evaluated on production code' },
          { label: 'All-domain roster', value: `${allVerifiedCandidates.length}`, sub: 'total verified fellows' },
          { label: 'Turnaround', value: '48h', sub: 'direct shortlist to interview' },
          { label: 'Hiring fee', value: '₹0', sub: 'zero agency placement markup' },
        ]}
      />

      <section className={styles.section} aria-label="Domain filter bar">
        <p className={styles.eyebrow}>Filter Canonical Domains</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
          {Object.values(CANONICAL_DOMAINS).map((d) => (
            <Link
              key={d.slug}
              href={`/verify/directory/${d.slug}`}
              className={d.slug === domain.slug ? styles.primaryBtn : styles.secondaryBtn}
            >
              {d.shortName}
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-label="Filtered candidate roster">
        <div className={styles.frame}>
          <DirectoryClient
            candidates={allVerifiedCandidates}
            currentDomainSlug={domain.slug}
            customHeadline={domain.headline}
            customDescription={domain.description}
            customBadge={domain.badge}
          />
        </div>
      </section>

      <FaqLedger
        eyebrow={`${domain.shortName} Hiring FAQ`}
        heading="Screening methodology & squad deployment"
        items={domain.faqs}
      />

      <CtaBand
        eyebrow="Hire Pre-Vetted Talent"
        title={`Interview vetted ${domain.shortName} engineers within 48 hours`}
        subtitle="Connect directly on lms.dbert.in/company/signup with verified proof dossiers and a 14-day risk-free sprint trial."
        primaryAction={{ label: 'Explore B2B hiring & retainers', href: '/hire/pre-vetted-engineers' }}
        secondaryAction={{ label: 'Inspect fellowship course', href: `/learners/courses/${domain.slug}` }}
      />
    </div>
  );
}
