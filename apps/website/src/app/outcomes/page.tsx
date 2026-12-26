import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { PROGRAM_FACTS } from '@/config/programFacts.config';
import transparencyData from '@/data/public_transparency.json';
import liveVerifiedOutcomes from '@/data/live_verified_outcomes.json';
import { VERIFIED_INTERN_PRS, VERIFIED_VENTURE_REPOS } from '@/data/verified_prs.config';
import { PRE_PAYMENT_CHECKLIST_FAQS } from '@/config/policy.config';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'DBERT Outcomes, Reviews & Legitimacy — Verified Credentials & PR Proof',
  description:
    'Inspect audited DBERT student outcomes, merged GitHub pull requests, Turnitin-verified 3-document credentials, MSME Udyam registration (UDYAM-UP-29-0109046), and transparent cohort fees.',
  alternates: {
    canonical: 'https://dbert.in/outcomes',
  },
  openGraph: {
    title: 'DBERT Outcomes, Reviews & Legitimacy — Verified Proof',
    description:
      'Transparent, auditable proof of DBERT technical incubation outcomes, merged PRs, verified fellows, and refund policies.',
    url: 'https://dbert.in/outcomes',
    type: 'website',
  },
};

export default function OutcomesPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PRE_PAYMENT_CHECKLIST_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-[var(--surface-base)] text-[var(--text-primary)] py-14 px-4 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-5xl mx-auto space-y-12">
        <header className="space-y-4 border-b border-[var(--border-subtle)] pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--ok-soft)] border border-[var(--ok-border)] text-[var(--ok)] text-xs font-semibold uppercase tracking-wider">
            Auditable Proof &amp; Legitimacy Hub
          </div>
          <h1 className="text-3xl sm:text-5xl font-[family-name:var(--font-serif)] font-normal tracking-tight text-[var(--text-primary)]">
            DBERT Outcomes, Reviews &amp; Verified Proof
          </h1>
          <p className="text-[var(--text-secondary)] text-base sm:text-lg max-w-3xl">
            Every DBERT claim is backed by public GitHub pull requests, 24/7 cryptographic certificate
            verification, and statutory MSME registration (
            <span className="font-mono text-[var(--ok)]">UDYAM-UP-29-0109046</span>).
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/pricing"
              className="px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--text-on-accent)] font-semibold text-sm hover:bg-[var(--accent-hover)] transition"
            >
              Compare Cohorts (₹1,999 / ₹4,999 / ₹7,999) →
            </Link>
            <Link
              href="/ojt"
              className="px-5 py-2.5 rounded-lg border border-[var(--border-strong)] text-[var(--text-primary)] font-semibold text-sm hover:border-[var(--accent)] transition"
            >
              120h College OJT
            </Link>
            <Link
              href="/verify"
              className="px-5 py-2.5 rounded-lg border border-[var(--border-strong)] text-[var(--text-primary)] font-semibold text-sm hover:border-[var(--accent)] transition"
            >
              Verify a Certificate
            </Link>
            <Link
              href="/grievance"
              className="px-5 py-2.5 rounded-lg border border-[var(--border-strong)] text-[var(--text-primary)] font-semibold text-sm hover:border-[var(--accent)] transition"
            >
              Grievance Redressal (48h SLA)
            </Link>
            <Link
              href="/facts"
              className="px-5 py-2.5 rounded-lg border border-[var(--border-strong)] text-[var(--text-primary)] font-semibold text-sm hover:border-[var(--accent)] transition"
            >
              Canonical Facts Dossier
            </Link>
          </div>
        </header>

        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)]">
            <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              {PROGRAM_FACTS.counts.verifiedEngineersCount}+
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">Verified Pre-Vetted Fellows</div>
          </div>
          <div className="p-5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)]">
            <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              {PROGRAM_FACTS.counts.totalDirectoryCount}+
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">Tracked Cohort Records</div>
          </div>
          <div className="p-5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)]">
            <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              {PROGRAM_FACTS.counts.publishedCaseStudiesCount}+
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">Published Case Studies</div>
          </div>
          <div className="p-5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-subtle)]">
            <div className="text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
              {VERIFIED_VENTURE_REPOS.length}
            </div>
            <div className="text-xs text-[var(--text-muted)] mt-1">Public Production Repos</div>
          </div>
        </section>

        <section className="space-y-4 rounded-2xl bg-[var(--surface-raised)] border border-[var(--border-subtle)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text-primary)]">
                Audited Financial, Completion &amp; Mentor Transparency Ledger
              </h2>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                Snapshot exported directly from EC2 PostgreSQL on {transparencyData.exported_at_ist} (excludes @dbert.test fixtures). JSON:{' '}
                <Link href="/api/public/transparency" className="text-[var(--accent)] underline">
                  /api/public/transparency
                </Link>
              </p>
            </div>
            <span className="px-3 py-1 rounded-full bg-[var(--ok-soft)] border border-[var(--ok-border)] text-[var(--ok)] text-xs font-semibold">
              Live DB Snapshot
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-[var(--surface-raised)]/70 border border-[var(--border-subtle)]">
              <div className="text-xl font-extrabold text-[var(--text-primary)]">
                {transparencyData.enrollments_and_refunds.verified_paid_enrollments}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">Verified Paid Enrollments</div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--surface-raised)]/70 border border-[var(--border-subtle)]">
              <div className="text-xl font-extrabold text-[var(--ok)]">
                {transparencyData.enrollments_and_refunds.refunds_processed_count}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">Cash / Deposit Refunds Processed</div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--surface-raised)]/70 border border-[var(--border-subtle)]">
              <div className="text-xl font-extrabold text-[var(--accent)]">
                {transparencyData.stipends_and_gates.gate4_stipend_approved_accounts}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">Gate-4 Stipend Audit Approvals (₹5k Cap)</div>
            </div>
            <div className="p-4 rounded-xl bg-[var(--surface-raised)]/70 border border-[var(--border-subtle)]">
              <div className="text-xl font-extrabold text-[var(--text-primary)]">
                {transparencyData.stipends_and_gates.gate3_approved_pr_submissions} / {transparencyData.stipends_and_gates.gate3_approved_pr_submissions + transparencyData.stipends_and_gates.gate3_revision_requested_submissions}
              </div>
              <div className="text-xs text-[var(--text-muted)] mt-1">Milestone PRs Approved vs Revisions</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-xs text-[var(--text-secondary)]">
            <div className="p-4 rounded-xl bg-[var(--surface-raised)]/70 border border-[var(--border-subtle)] space-y-1.5">
              <div className="font-semibold text-[var(--text-primary)] text-sm">Cohort Completion &amp; Attrition Disclosure</div>
              <p>
                Tracked real learner accounts: <strong>{transparencyData.cohort_completion_and_attrition.total_real_intern_accounts}</strong>{' '}
                (Active rolling: <strong>{transparencyData.cohort_completion_and_attrition.active_accounts}</strong> · Benchmarked / Gate-verified:{' '}
                <strong>{transparencyData.cohort_completion_and_attrition.benchmarked_or_gate_verified_accounts}</strong> [{transparencyData.cohort_completion_and_attrition.completion_benchmark_pct}%] · Inactive / Refunded:{' '}
                <strong>{transparencyData.cohort_completion_and_attrition.inactive_or_refunded_accounts}</strong> [{transparencyData.cohort_completion_and_attrition.inactive_refunded_pct}%]).
              </p>
              <p className="text-[var(--text-muted)]">{transparencyData.cohort_completion_and_attrition.methodology}</p>
            </div>
            <div className="p-4 rounded-xl bg-[var(--surface-raised)]/70 border border-[var(--border-subtle)] space-y-1.5">
              <div className="font-semibold text-[var(--text-primary)] text-sm">Mentor Capacity, Ratios &amp; Partner Disclosure</div>
              <p>
                Active domain mentors: <strong>{transparencyData.mentors_and_ratios.active_domain_mentors}</strong> ({transparencyData.mentors_and_ratios.weekly_availability_slots} weekly slots) · Lead Reviewer:{' '}
                <strong>{transparencyData.mentors_and_ratios.principal_reviewer}</strong> · {transparencyData.mentors_and_ratios.fellowship_squad_cap}.
              </p>
              <p className="text-[var(--text-muted)]">
                Active consented venture partners: {transparencyData.partners_and_institutions.consented_venture_partners.join(', ')}.{' '}
                {transparencyData.partners_and_institutions.unaffiliated_external_job_listings_disclosure}
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Audited Merged &amp; Reviewed Intern Pull Requests</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {VERIFIED_INTERN_PRS.slice(0, 8).map((pr) => (
              <div key={`${pr.repo}-${pr.prNumber}`} className="p-4 rounded-xl bg-[var(--surface-card)]/60 border border-[var(--border-subtle)] space-y-2">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span className="font-mono text-[var(--ok)]">{pr.repo} #{pr.prNumber}</span>
                  <span>{pr.status}</span>
                </div>
                <div className="font-semibold text-[var(--text-primary)] text-sm">{pr.title}</div>
                <div className="text-xs text-[var(--text-muted)]">
                  Contributor: <span className="text-[var(--text-primary)]">{pr.contributorName}</span> · Reviewed by{' '}
                  <span className="text-[var(--text-primary)]">{pr.reviewerHandle}</span>
                </div>
                <div className="flex gap-4 pt-1 text-xs">
                  <a href={pr.prUrl} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">
                    View GitHub PR ↗
                  </a>
                  <Link href={`/verify/${pr.certId}`} className="text-[var(--accent)] hover:underline">
                    Verify {pr.certId} →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 space-y-3">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              Recent DB-Approved Fellow PR Submissions ({liveVerifiedOutcomes.approved_pr_submissions.length} Live Verified · Synced {liveVerifiedOutcomes.synced_at_ist})
            </h3>
            <div className="grid sm:grid-cols-3 gap-3">
              {liveVerifiedOutcomes.approved_pr_submissions
                .filter((sub) => /\/pull\/\d+/i.test(sub.github_repo_url || ''))
                .slice(0, 6)
                .map((sub) => (
                  <div key={sub.submission_id} className="p-3.5 rounded-xl bg-[var(--surface-raised)] border border-[var(--border-subtle)] text-xs space-y-1.5">
                    <div className="flex items-center justify-between text-[var(--text-muted)]">
                      <span className="font-semibold text-[var(--text-primary)]">{sub.first_name}</span>
                      <span>{sub.domain}</span>
                    </div>
                    <div className="text-[var(--text-muted)]">
                      Reviewed: {String(sub.reviewed_at || '').slice(0, 10)}
                      {sub.ai_evaluation_score ? ` · Rubric Score: ${sub.ai_evaluation_score}` : ''}
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <a href={sub.github_repo_url} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">
                        GitHub PR ↗
                      </a>
                      {sub.live_demo_url && (
                        <a href={sub.live_demo_url} target="_blank" rel="noopener noreferrer" className="text-[var(--ok)] hover:underline">
                          Live Demo ↗
                        </a>
                      )}
                      {sub.cert_id && (
                        <Link href={`/verify/${sub.cert_id}`} className="text-[var(--accent)] hover:underline">
                          {sub.cert_id}
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </section>

        <p className="text-xs text-[var(--text-muted)]">
          Written refund &amp; LMS deposit terms are published at{' '}
          <Link href="/refund" className="text-[var(--accent)] underline">
            dbert.in/refund
          </Link>
          . Need ₹0 external company job listings? Browse{' '}
          <a href="https://lms.dbert.in/internships" className="text-[var(--accent)] underline">
            lms.dbert.in/internships
          </a>
          .
        </p>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[var(--text-primary)]">Live Production Systems &amp; Working Product Demos</h2>
          <p className="text-xs text-[var(--text-muted)]">
            Inspect deployed DBERT &amp; incubated studio software directly — each backed by open repositories and reviewed student PRs.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 text-xs">
            <a
              href="https://dhanvee.info"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[var(--surface-card)]/60 border border-[var(--border-subtle)] hover:border-slate-600 transition space-y-1.5 block"
            >
              <div className="font-bold text-[var(--text-primary)] text-sm">Dhanvee FinTech Studio ↗</div>
              <div className="text-[var(--text-muted)]">Next.js standalone production platform on dhanvee.info</div>
            </a>
            <a
              href="https://gayatrieducation.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl bg-[var(--surface-card)]/60 border border-[var(--border-subtle)] hover:border-slate-600 transition space-y-1.5 block"
            >
              <div className="font-bold text-[var(--text-primary)] text-sm">Gayatri AI Assessment &amp; RAG ↗</div>
              <div className="text-[var(--text-muted)]">Live Flask AI engine + vector Qdrant tutor workflows</div>
            </a>
            <Link
              href="/learners/resume-checker"
              className="p-4 rounded-xl bg-[var(--surface-card)]/60 border border-[var(--border-subtle)] hover:border-slate-600 transition space-y-1.5 block"
            >
              <div className="font-bold text-[var(--text-primary)] text-sm">DBERT AI Resume &amp; Verify APIs →</div>
              <div className="text-[var(--text-muted)]">Interactive ATS diagnostics + 24/7 cryptographic verification</div>
            </Link>
          </div>
        </section>

        <section className="space-y-3 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] p-5 text-xs text-[var(--text-secondary)]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">Opt-In Verifiable Alumni Destinations (DPDP-Compliant)</h2>
            <span className="font-mono text-[var(--ok)]">
              {liveVerifiedOutcomes.opt_in_alumni_outcomes.length} Published Opt-In Records
            </span>
          </div>
          {liveVerifiedOutcomes.opt_in_alumni_outcomes.length === 0 ? (
            <p className="text-[var(--text-muted)]">
              To comply strictly with the Digital Personal Data Protection (DPDP) Act 2023, third-party employer names and personal LinkedIn URLs are published only after a graduate explicitly enables public consent (<code>alumni_public_consent = TRUE</code>). Independent verification by Credential ID stays available 24/7 at{' '}
              <Link href="/verify" className="text-[var(--accent)] underline">
                /verify
              </Link>
              .
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-3">
              {liveVerifiedOutcomes.opt_in_alumni_outcomes.map((al: any, i: number) => (
                <div key={i} className="p-3 rounded-lg bg-[var(--surface-raised)]/70 border border-[var(--border-subtle)]">
                  <div className="font-semibold text-[var(--text-primary)]">
                    {al.first_name} · {al.domain}
                  </div>
                  <div className="text-[var(--text-muted)]">
                    {al.destination_role} {al.destination_org ? `@ ${al.destination_org}` : ''}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
