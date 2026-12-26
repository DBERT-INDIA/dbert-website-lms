import React from 'react';
import Link from 'next/link';
import { GitPullRequest, GitMerge, ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { getPrsForTrack, VERIFIED_VENTURE_REPOS } from '@/data/verified_prs.config';

interface VerifiedPRShowcaseProps {
  trackSlug?: string;
  limit?: number;
  heading?: string;
  subheading?: string;
}

export default function VerifiedPRShowcase({
  trackSlug = 'python-automation',
  limit = 4,
  heading = 'Auditable Shipped Code: Merged & Reviewed Intern Pull Requests',
  subheading = 'Inspect actual public GitHub pull requests submitted by DBERT fellows, reviewed by senior engineers (@ainabhinavsharma), and linked directly to verified credentials and architectural writeups.',
}: VerifiedPRShowcaseProps) {
  const prs = getPrsForTrack(trackSlug, limit);

  return (
    <div id="shipped-proof" className="space-y-6">
      <div>
        <div className="doclabel mb-1">PUBLICLY AUDITABLE DELIVERY PROOF</div>
        <h3 className="font-mono text-xl font-bold text-[var(--text-primary)] mb-2">{heading}</h3>
        <p className="text-sm text-[var(--text-secondary)] max-w-3xl">{subheading}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {prs.map((pr) => (
          <div key={pr.id} className="card p-5 bg-card border border-line flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 flex-wrap mb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-ok">
                  {pr.status === 'merged' ? (
                    <GitMerge size={14} aria-hidden="true" />
                  ) : (
                    <GitPullRequest size={14} aria-hidden="true" />
                  )}
                  <span>
                    {pr.status === 'merged' ? `Merged ${pr.mergedAt}` : 'In Review'} &middot; #{pr.prNumber}
                  </span>
                </span>
                <span className="tag-chip text-xs font-mono">{pr.repo}</span>
              </div>

              <h4 className="font-mono text-sm sm:text-base font-bold text-[var(--text-primary)] mb-2">
                {pr.title}
              </h4>

              <p className="text-xs text-[var(--text-secondary)] leading-relaxed mb-3">
                {pr.engineeringSummary}
              </p>

              <div className="p-3 rounded-lg border border-line/70 bg-[var(--surface-panel)] text-xs text-[var(--text-secondary)] mb-3">
                <strong className="text-[var(--text-primary)]">
                  Mentor Review ({pr.reviewerHandle}):
                </strong>{' '}
                {pr.mentorReviewNote}
              </div>
            </div>

            <div className="pt-3 border-t border-line/60 flex flex-wrap items-center gap-3 text-xs font-mono">
              <a
                href={pr.prUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent hover:underline font-semibold"
              >
                <span>Inspect GitHub PR #{pr.prNumber}</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <Link
                href={`/verify/${pr.certId}`}
                className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-accent underline"
              >
                <ShieldCheck size={12} aria-hidden="true" />
                <span>{pr.contributorName} ({pr.certId})</span>
              </Link>
              {pr.blogSlug && (
                <Link
                  href={`/blog/${pr.blogSlug}`}
                  className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-accent underline"
                >
                  <FileText size={12} aria-hidden="true" />
                  <span>Architecture Writeup</span>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* 4 Public Venture Repositories Index */}
      <div className="card p-5 bg-card border border-line">
        <div className="font-mono text-xs uppercase tracking-wider text-accent mb-3">
          4 Active Public Venture Repositories
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {VERIFIED_VENTURE_REPOS.map((r) => (
            <div key={r.name} className="p-3 rounded-lg border border-line/70 bg-[var(--surface-panel)]">
              <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs font-bold text-accent hover:underline inline-flex items-center gap-1"
                >
                  <span>{r.name}</span>
                  <ExternalLink size={11} aria-hidden="true" />
                </a>
                <a
                  href={r.mergedPrSampleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-[var(--text-secondary)] hover:text-accent underline"
                >
                  Sample PR &rarr;
                </a>
              </div>
              <p className="text-xs text-[var(--text-secondary)] m-0 leading-relaxed">{r.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
