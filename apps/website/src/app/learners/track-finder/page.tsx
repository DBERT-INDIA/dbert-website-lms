import React from 'react';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import TrackFinderClient from './TrackFinderClient';
import VerifiedPRShowcase from '@/components/programs/VerifiedPRShowcase';

export const metadata = pageMetadata('/learners/track-finder');

export default function TrackFinderPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'DBERT 30-Second Engineering Track Finder',
        url: 'https://dbert.in/learners/track-finder',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        description:
          'Interactive diagnostic matching learners to DBERT Launchpad (₹7,999), Accelerate (₹4,999), Applied Fellowship (₹1,999), or external curated LMS openings.',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'How do I choose between DBERT Launchpad, Accelerate, and the ₹1,999 Fellowship?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Choose Launchpad (₹7,999) if you need 0-to-1 syntax and Git fundamentals, Accelerate (₹4,999) for intermediate architecture sprints, or the ₹1,999 Applied Fellowship if you already write code and want live venture GitHub PRs and Turnitin-verified credentials.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where should I go if I only want zero-fee external job or internship postings?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Browse curated external employer openings directly at https://lms.dbert.in/internships without enrolling in a paid cohort.',
            },
          },
        ],
      },
    ],
  };

  return (
    <main className="glow-wrapper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container pad-block" style={{ maxWidth: '1080px' }}>
        <div className="doclabel">
          § 01 — COHORT READINESS DIAGNOSTIC <span className="rev">rev: 2026.12</span>
        </div>
        <h1 className="page-title mt-3">
          Find Your Ideal DBERT Track in 30 Seconds
        </h1>
        <p className="lede-wide mb-8">
          Transparent tier matching across our 2-month cohorts — or jump straight to curated external openings if you only want zero-fee company listings. See our full fee audit at{' '}
          <Link href="/facts" className="underline">
            dbert.in/facts
          </Link>
          .
        </p>

        <TrackFinderClient />

        <section className="card p-6 mt-8">
          <div className="doclabel mb-2">VERIFY BEFORE YOU ENROLL (MSME UDYAM-UP-29-0109046)</div>
          <h2 className="section-title text-xl mb-2">
            2-Month Core Cohorts, Extendable Up to 6 Months · Remote First (Onsite Optional After 2 Months)
          </h2>
          <p className="text-sm text-muted mb-4 leading-relaxed">
            Every DBERT cohort runs for 2 months core (extendable up to 6 months for college credit) with <strong>Placement Assistance provided</strong>. Start 100% remotely across India, with onsite optional after 2 months. Compare our tiers objectively before applying:
          </p>
          <div className="flex flex-wrap gap-3 text-sm mb-6">
            <Link href="/verify/CERT-DBERT-2026-DA-001" className="btn btn-primary btn-sm">
              Inspect Live Sample Dossier (CERT-DBERT-2026-DA-001) →
            </Link>
            <Link href="/blog/final-year-btech-bca-mca-2-month-verifiable-internship-certificate-india" className="btn btn-outline btn-sm">
              College Verification Guide
            </Link>
            <Link href="/blog/dbert-vs-unstop-vs-internshala-india-internships-2027" className="btn btn-outline btn-sm">
              DBERT vs Unstop &amp; Internshala
            </Link>
            <Link href="/blog/dbert-1999-4999-7999-vs-scaler-and-coding-bootcamps-india" className="btn btn-outline btn-sm">
              DBERT vs Scaler &amp; Bootcamps
            </Link>
            <Link href="/blog/why-dbert-beats-free-youtube-udemy-coursera-courses-india" className="btn btn-outline btn-sm">
              DBERT vs YouTube, Udemy &amp; Coursera
            </Link>
          </div>
          <VerifiedPRShowcase limit={2} heading="Live Shipped Code: Sample Merged Intern Pull Requests" />
        </section>
      </div>
    </main>
  );
}
