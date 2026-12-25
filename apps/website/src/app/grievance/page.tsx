import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import GrievanceFormClient from './GrievanceFormClient';

export const metadata: Metadata = {
  title: 'Grievance Redressal & Dispute Resolution | DBERT',
  description:
    'Formal grievance redressal portal for DBERT refund claims, UTR disputes, PR/certificate review appeals, and policy compliance under a 48h acknowledgement and 7-business-day resolution SLA.',
  alternates: {
    canonical: 'https://dbert.in/grievance',
  },
};

export default function GrievancePage() {
  return (
    <main className="min-h-screen bg-[var(--surface-base)] text-[var(--text-primary)] py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="space-y-3 border-b border-[var(--border-subtle)] pb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-soft)] border border-[var(--border-accent)] text-[var(--accent)] text-xs font-semibold uppercase tracking-wider">
            Independent Dispute &amp; SLA Desk
          </div>
          <h1 className="text-3xl sm:text-4xl font-[family-name:var(--font-serif)] font-normal text-[var(--text-primary)]">
            Grievance Redressal &amp; Appeals Portal
          </h1>
          <p className="text-[var(--text-secondary)] text-sm sm:text-base max-w-3xl">
            Every learner, applicant, partner institution, or external visitor can file a formal
            dispute regarding ₹499 deposit cash refunds, UTR reconciliation, GitHub PR/certificate audits,
            or misleading external listings with a tracked Ticket ID.
          </p>
        </header>

        <section className="grid sm:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] space-y-1">
            <div className="text-xs uppercase text-[var(--text-muted)] font-semibold">Grievance Officer</div>
            <div className="font-bold text-[var(--text-primary)]">Abhinav Sharma</div>
            <div className="text-xs text-[var(--text-muted)]">Noida, Uttar Pradesh 201301, India</div>
          </div>
          <div className="p-4 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] space-y-1">
            <div className="text-xs uppercase text-[var(--text-muted)] font-semibold">Guaranteed SLA</div>
            <div className="font-bold text-[var(--ok)]">48h Ack · 7-Day Resolution</div>
            <div className="text-xs text-[var(--text-muted)]">Logged with immutable Ticket ID (DBERT-GRV-*)</div>
          </div>
          <div className="p-4 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)] space-y-1">
            <div className="text-xs uppercase text-[var(--text-muted)] font-semibold">Direct Escalation</div>
            <div className="font-bold text-[var(--text-primary)]">support@dbert.in</div>
            <div className="text-xs text-[var(--text-muted)]">+91 89580 06294 · MSME UDYAM-UP-29-0109046</div>
          </div>
        </section>

        <GrievanceFormClient />

        <section className="p-5 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] space-y-2">
          <div className="font-semibold text-[var(--text-primary)] text-sm">Statutory &amp; External Escalation Rights</div>
          <p>
            Published in accordance with the Information Technology Act, 2000, IT Intermediary
            Guidelines Rules, 2021, and Consumer Protection (E-Commerce) Rules, 2020. Nothing in
            DBERT&apos;s{' '}
            <Link href="/refund" className="text-[var(--accent)] underline">
              Refund Policy
            </Link>{' '}
            or{' '}
            <Link href="/terms" className="text-[var(--accent)] underline">
              Terms
            </Link>{' '}
            limits your statutory rights under Indian consumer law or DPDP Act 2023.
          </p>
        </section>
      </div>
    </main>
  );
}
