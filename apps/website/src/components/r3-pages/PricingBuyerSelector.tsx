'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import s from './r3Pages.module.css';

type BuyerType = 'learner' | 'founder' | 'enterprise';

const BUYER_TRACKS: Record<
  BuyerType,
  {
    title: string;
    summary: string;
    rows: { name: string; cost: string; notes: string; href: string; cta: string }[];
  }
> = {
  learner: {
    title: 'Learner & Job-Seeker Pathways',
    summary: 'External employer listings are free to apply. Structured DBERT training cohorts have transparent flat INR fees with zero salary ISAs.',
    rows: [
      { name: 'External Employer Jobs & Internships', cost: '₹0 (Free)', notes: 'Apply directly to external employer listings without buying a course.', href: 'https://lms.dbert.in/internships', cta: 'Browse Free Jobs' },
      { name: 'Selected-Applicant LMS Security Deposit', cost: '₹499 Deposit', notes: '100% cash-refundable on clean 2-month completion or 1-time credit toward the Applied Fellowship.', href: '/refund', cta: 'Read Deposit Rules' },
      { name: 'DBERT Applied Fellowship (2 Months)', cost: '₹1,999', notes: 'Live venture PR reviews, Turnitin audit, and 3-doc QR dossier (verified ₹499 payers pay only the remaining balance after credit).', href: '/enroll/1999', cta: 'Enroll Fellowship' },
      { name: 'DBERT Accelerate (2 Months)', cost: '₹4,999', notes: 'Applied industrial modules, RAG/API systems, senior PR reviews.', href: '/learners/accelerate', cta: 'Explore Accelerate' },
      { name: 'DBERT Launchpad (2 Months)', cost: '₹7,999', notes: '0-to-1 beginner foundations in Python, Git, SQL, and guided first project.', href: '/learners/launchpad', cta: 'Explore Launchpad' },
    ],
  },
  founder: {
    title: 'Startup Founder Incubation',
    summary: 'Build an MVP with DBERT engineering squads in exchange for milestone-linked equity instead of upfront agency retainers.',
    rows: [
      { name: 'Equity Co-Development (FAST)', cost: '2% – 8% Equity', notes: 'Scope, IP assignment, and milestones defined in a signed agreement before Sprint 0.', href: '/startups/services/equity', cta: 'Explore Equity Model' },
      { name: 'Infrastructure & Compute Grants', cost: 'Non-dilutive', notes: 'Case-by-case GPU & cloud infrastructure support for accepted studio ventures.', href: '/startups/services/funding', cta: 'View Funding Scope' },
      { name: 'Startup Application & Audit', cost: '₹0 to Apply', notes: 'Technical architecture audit and partner interview within 5 working days.', href: '/startups/register', cta: 'Apply for Incubation' },
    ],
  },
  enterprise: {
    title: 'Enterprise AI & VPC Deployments',
    summary: 'Fixed-fee commercial retainers for sovereign VPC LLM chat, Document AI pipelines, and verification APIs.',
    rows: [
      { name: 'Document AI & JSON Extraction', cost: 'From ₹35,000/mo', notes: 'Private container deployment, Pydantic validation, SQL/ERP webhooks.', href: '/ai-solutions/products/document-ai', cta: 'Inspect Document AI' },
      { name: 'DBERT Chat (Self-Hosted VPC LLM)', cost: 'Custom Retainer', notes: 'Role-gated internal knowledge search with zero third-party data leakage.', href: '/ai-solutions/products/dbert-chat', cta: 'Explore DBERT Chat' },
      { name: 'Architecture Consultation', cost: 'Scoping Call', notes: '2–6 week implementation roadmap with deterministic latency and cost bounds.', href: '/ai-solutions/consultation', cta: 'Book Consultation' },
    ],
  },
};

export default function PricingBuyerSelector() {
  const [buyer, setBuyer] = useState<BuyerType>('learner');
  const current = BUYER_TRACKS[buyer];

  return (
    <section className={s.panel} aria-labelledby="pricing-buyer-title">
      <div className={s.panelHead}>
        <span className={s.eyebrow}>Interactive Fee &amp; Scope Matrix</span>
        <span className={s.badge}>Zero hidden charges or ISAs</span>
      </div>

      <h2 id="pricing-buyer-title" className={s.title}>
        What will you pay and what does it cover?
      </h2>
      <p className={s.lead}>{current.summary}</p>

      <div className={s.tabRow} role="group" aria-label="Choose buyer type">
        {(['learner', 'founder', 'enterprise'] as BuyerType[]).map((key) => (
          <button
            key={key}
            type="button"
            className={s.tabBtn}
            aria-pressed={buyer === key}
            onClick={() => setBuyer(key)}
          >
            {key === 'learner' ? 'Learner / Job Seeker' : key === 'founder' ? 'Startup Founder' : 'Enterprise Team'}
          </button>
        ))}
      </div>

      <div className={s.listGrid}>
        {current.rows.map((row) => (
          <article key={row.name} className={s.itemCard}>
            <span className={s.badge}>{row.cost}</span>
            <h3 style={{ fontSize: '18px', color: 'var(--r3p-text)', margin: 0 }}>{row.name}</h3>
            <p style={{ fontSize: '13px', color: 'var(--r3p-muted)', margin: 0, lineHeight: 1.5 }}>{row.notes}</p>
            <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
              {row.href.startsWith('http') ? (
                <a href={row.href} className="btn btn-outline btn-sm">
                  {row.cta} &rarr;
                </a>
              ) : (
                <Link href={row.href} className="btn btn-outline btn-sm">
                  {row.cta} &rarr;
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
