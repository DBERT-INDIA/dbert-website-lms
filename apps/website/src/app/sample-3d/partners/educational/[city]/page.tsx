import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import { notFound } from 'next/navigation';
import { PARTNER_CITIES, getPartnerCityBySlug } from '@/data/partner_cities.config';
import PartnerApplyForm from '@/components/partners/PartnerApplyForm';
import { getCityProfileData } from '@/lib/cityIntelligence';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  EditorialLedger,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import FaqLedger from '@/components/unslop/FaqLedger';
import styles from '@/components/unslop/unslop.module.css';

export const dynamic = 'force-dynamic';

interface PartnerCityPageProps {
  params: Promise<{ city: string }>;
}

export async function generateMetadata({ params }: PartnerCityPageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getPartnerCityBySlug(citySlug);
  return {
    title: city ? `Educational Partner Program — ${city.name}, ${city.state} | DBERT` : 'Educational Partner',
    robots: { index: false, follow: false },
  };
}

export default async function SamplePartnerCityPage({ params }: PartnerCityPageProps) {
  const { city: citySlug } = await params;
  const city = getPartnerCityBySlug(citySlug);
  if (!city) notFound();

  const cityProfile = getCityProfileData(city.slug);
  const siblingCities = PARTNER_CITIES.filter((c) => c.state === city.state && c.slug !== city.slug).slice(0, 10);

  const faqs = [
    {
      question: `How can colleges or training institutes in ${city.name} partner with DBERT?`,
      answer: `Institutes in ${city.name}, ${city.state} enrolling 10+ students apply directly below — the institutional license fee is 100% waived for the first 100 founding partners.`,
    },
    {
      question: `What internships do ${city.name} students unlock through a campus MoU?`,
      answer: `Verified 2-month production sprints, SHA-256 credentials on dbert.in/verify, and remote + ${city.nearbyHub} placement pipelines across AI Agents, Full Stack, Data Analytics, and Cloud.`,
    },
  ];

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`Educational Partners · ${city.state} · ${city.tier}`}
        title={`Partner with DBERT in ${city.name}, ${city.state}`}
        description={
          cityProfile?.partnerLocalPitch ||
          `Equip private colleges, universities, polytechnics, and coding institutes in ${city.name} (${city.industrialFocus}) with production AI internships, NAAC/NBA telemetry, and national startup placements.`
        }
        primaryAction={{ label: 'Apply for Founding 100 fee waiver', href: '#partner-city-form' }}
        secondaryAction={{ label: 'All partner benefits', href: '/partners/educational' }}
        trustItems={[`${city.name} · ${city.state}`, `Nearby Hub: ${city.nearbyHub}`, '₹0 Founding Fee']}
        visual={
          <ProductPreviewFrame
            headerLeft={`partner-city · ${city.slug}`}
            headerRight={city.tier}
            rows={[
              { label: 'Industrial Focus', value: city.industrialFocus, accent: true },
              { label: 'License Fee', value: '₹0 Founding 100 Institutional Waiver' },
              { label: 'Placement Corridor', value: `Remote Pan-India + ${city.nearbyHub}` },
              { label: 'Compliance Support', value: 'NAAC · NBA · NIRF Student Logs' },
            ]}
            codeLine={`state: ${city.state} · minimum cohort: 10 students`}
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Setup fee', value: '₹0', sub: 'Founding 100 institutional waiver' },
          { label: 'Hub alignment', value: city.nearbyHub, sub: 'direct corridor hiring sync' },
          { label: 'Minimum batch', value: '10+', sub: 'enrolled campus fellows' },
          { label: 'Verification', value: 'SHA-256', sub: 'co-branded public dossiers' },
        ]}
      />

      <EditorialLedger
        eyebrow="Campus Ecosystem Alignment"
        title={`Designed for institutions across ${city.name}`}
        rows={[
          {
            title: 'Regional Industrial Alignment',
            meta: city.industrialFocus,
            description:
              cityProfile?.campusOpportunityNote ||
              `Connects ${city.name} students straight to live startup pull requests and verifiable evaluations without leaving campus.`,
          },
          {
            title: 'Accreditation & Placement Reporting',
            meta: 'NAAC · NBA · NIRF Ready',
            description:
              'Automated internship completion audits, mentor PR logs, and verifiable certificate links inside one TPO dashboard.',
          },
        ]}
      />

      {siblingCities.length > 0 ? (
        <section className={styles.section} aria-label="Nearby cities in same state">
          <h2 className={styles.headingLg}>More Partner Programs in {city.state}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '14px' }}>
            {siblingCities.map((sc) => (
              <Link key={sc.slug} href={`/partners/educational/${sc.slug}`} className={styles.secondaryBtn}>
                {sc.name}
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <section id="partner-city-form" className={styles.section} aria-label="Institutional partner form">
        <h2 className={styles.headingLg}>Submit Partner Application ({city.name})</h2>
        <div className={styles.frame} style={{ marginTop: '20px' }}>
          <PartnerApplyForm />
        </div>
      </section>

      <FaqLedger
        eyebrow="Local Partnership FAQ"
        heading={`Campus setup in ${city.name}`}
        items={faqs}
      />

      <CtaBand
        eyebrow="Explore All 222 Cities"
        title="Compare business models or browse verified engineering alumni"
        subtitle="Audit live candidate proof dossiers before scheduling a campus orientation."
        primaryAction={{ label: 'Business opportunity overview', href: '/partners/educational/business-opportunity' }}
        secondaryAction={{ label: 'View verified alumni', href: '/verify/directory' }}
      />
    </div>
  );
}
