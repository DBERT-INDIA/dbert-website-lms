import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PARTNER_CITIES, getPartnerCityBySlug } from '@/data/partner_cities.config';
import { isIndexableTierCity } from '@/data/geo_domains.config';
import PartnerApplyForm from '@/components/partners/PartnerApplyForm';
import { getCityProfileData } from '@/lib/cityIntelligence';

export const dynamicParams = true;
export const revalidate = 86400;

interface PartnerCityPageProps {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return PARTNER_CITIES.slice(0, 30).map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: PartnerCityPageProps): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getPartnerCityBySlug(citySlug);
  if (!city) return { title: 'Educational Partner' };

  const title = `Educational Partner Program — ${city.name}, ${city.state}`;
  const description = `Private colleges, universities, polytechnics & coding institutes in ${city.name} (${city.state}): partner with DBERT. License fee waived for first 100 partners (min 10 students).`;
  const url = `https://dbert.in/partners/educational/${city.slug}`;
  return {
    title,
    description,
    robots: { index: false, follow: true },
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website' },
  };
}

export default async function PartnerCityPage({ params }: PartnerCityPageProps) {
  const { city: citySlug } = await params;
  const city = getPartnerCityBySlug(citySlug);
  if (!city) notFound();

  const cityProfile = getCityProfileData(city.slug);
  const siblingCities = PARTNER_CITIES.filter((c) => c.state === city.state && c.slug !== city.slug).slice(0, 10);
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `DBERT Educational Partner Program — ${city.name}`,
        provider: { '@type': 'EducationalOrganization', name: 'DBERT', url: 'https://dbert.in' },
        areaServed: `${city.name}, ${city.state}, India`,
        description: `Institutional AI Lab, NAAC/NBA internship compliance, and remote startup placement pipeline for colleges and training institutes in ${city.name}, ${city.state}.`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dbert.in' },
          { '@type': 'ListItem', position: 2, name: 'Educational Partners', item: 'https://dbert.in/partners/educational' },
          { '@type': 'ListItem', position: 3, name: `${city.name}, ${city.state}`, item: `https://dbert.in/partners/educational/${city.slug}` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: `How can colleges or training institutes in ${city.name} partner with DBERT?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Institutes in ${city.name}, ${city.state} with 10+ students can apply online at dbert.in/partners/educational/${city.slug}. The institutional license fee is 100% waived for the first 100 founding partners.`,
            },
          },
          {
            '@type': 'Question',
            name: `What remote and nearby tech internships do ${city.name} students unlock?`,
            acceptedAnswer: {
              '@type': 'Answer',
              text: `Students in ${city.name} access verified production sprints, Turnitin/GitHub evaluated credentials, and remote + ${city.nearbyHub} placement drives across AI Agents, Full-Stack, Data Analytics, and Cloud.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="section-subpage-hero">
        <div className="wrap">
          <div className="doclabel mb-2">
            <Link href="/partners/educational">EDUCATIONAL PARTNERS</Link> / {city.state.toUpperCase()} / {city.tier.toUpperCase()}
          </div>
          <h1>Partner with DBERT in {city.name}, {city.state}</h1>
          <p className="intro-copy max-w-3xl">
            {cityProfile?.partnerLocalPitch || `Empower private colleges, universities, polytechnics, and training institutes in ${city.name} (${city.industrialFocus}) with production AI internships, NAAC/NBA documentation, and national startup placements. Institutional license fee waived for the first 100 partners.`}
          </p>
          <div className="stack-h gap-3 flex-wrap mt-4">
            <a href="#apply-city-partner" className="btn btn-primary">Apply from {city.name} (Fee Waived) &rarr;</a>
            <Link href="/partners/educational/business-opportunity" className="btn btn-outline">
              Business Opportunity &amp; Models
            </Link>
            <Link href={`/internships/${city.slug}`} className="btn btn-outline">
              {city.name} Internships
            </Link>
            <Link href={`/learners/jobs/${city.slug}`} className="btn btn-outline">
              {city.name} Tech Jobs
            </Link>
            <Link href="/partners/educational" className="btn btn-outline">All Partner Cities</Link>
          </div>
        </div>
      </section>

      <section className="wrap section-breath border-t border-line">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '1.25rem' }}>
          <div className="card">
            <div className="doclabel mb-1">PARTNER ROLE IN {city.name.toUpperCase()}</div>
            <h2>Institutional Coordinator &amp; Cohort</h2>
            <p className="body-copy">
              Nominate 1 TPO or faculty coordinator, onboard a minimum cohort of <strong>10+ students</strong> onto `lms.dbert.in`, and integrate DBERT&apos;s 8-week Launchpad, Accelerate, or ₹1,999 Incubation tracks into your semester calendar.
            </p>
          </div>
          <div className="card">
            <div className="doclabel mb-1">BENEFITS FOR {city.name.toUpperCase()} CAMPUSES</div>
            <h2>NAAC/NBA Reports &amp; National Placements</h2>
            <p className="body-copy">
              {cityProfile?.campusOpportunityNote || `Bridge ${city.tier} geography gaps: ${city.name} students receive live GitHub PR reviews, 24/7 verifiable credentials on dbert.in/verify, and direct placement interviews with startups in ${city.nearbyHub} and across India.`}
            </p>
            {cityProfile?.internStipendRange && (
              <p className="faint-label mt-2" style={{ fontSize: '0.8rem' }}>
                Local Benchmarks: Stipend {cityProfile.internStipendRange} · Fresher CTC {cityProfile.fresherCtcRange || '₹3.8 – ₹7.5 LPA'}
              </p>
            )}
          </div>
          <div className="card">
            <div className="doclabel mb-1">REQUIREMENTS &amp; FEE WAIVER</div>
            <h2>Founding 100 Zero-Fee Onboarding</h2>
            <p className="body-copy">
              Open to {(cityProfile?.localInstituteTypes || ['private colleges', 'autonomous institutes', 'coding & training centers']).join(', ')} in {city.name} with 10+ students and strict Turnitin/GitHub anti-plagiarism compliance. ₹0 institutional license fee for the first 100 partners.
            </p>
          </div>
        </div>
      </section>

      <section id="apply-city-partner" className="wrap section-breath border-t border-line">
        <PartnerApplyForm defaultCity={city.name} defaultCitySlug={city.slug} defaultState={city.state} />
      </section>

      <section className="wrap section-breath border-t border-line pb-16">
        <div className="doclabel mb-2">INTERCONNECTED ECOSYSTEM &amp; NEARBY {city.state.toUpperCase()} CITIES</div>
        <div className="stack-h gap-2 flex-wrap mb-4">
          <Link href="/partners/educational/business-opportunity" className="tag-chip">Business Opportunity &amp; Revenue Model</Link>
          <Link href={`/internships/${city.slug}`} className="tag-chip">{city.name} Internships</Link>
          <Link href={`/learners/jobs/${city.slug}`} className="tag-chip">{city.name} Tech Jobs</Link>
          <Link href="/learners/courses" className="tag-chip">DBERT ₹1,999 Incubation</Link>
          <Link href="/learners/accelerate" className="tag-chip">DBERT Accelerate</Link>
          <Link href="/learners/launchpad" className="tag-chip">DBERT Launchpad</Link>
          <Link href="/verify/directory" className="tag-chip">Pre-Vetted Engineers Directory</Link>
          <Link href="/blog/dbert-educational-partner-business-opportunity-india-2026" className="tag-chip">Partner Business Guide</Link>
        </div>
        {siblingCities.length > 0 && (
          <div className="stack-h gap-2 flex-wrap">
            {siblingCities.map((sc) => (
              <Link key={sc.slug} href={`/partners/educational/${sc.slug}`} className="tag-chip">
                {sc.name} Partners
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
