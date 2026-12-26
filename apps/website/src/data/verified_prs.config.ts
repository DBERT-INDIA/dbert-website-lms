/**
 * verified_prs.config.ts — Publicly Inspectable GitHub Pull Requests & Mentor Review Audit Log
 *
 * Every entry corresponds to a live public GitHub PR, a verifiable DBERT Credential ID,
 * and (where published) a technical engineering case study on https://dbert.in/blog.
 */

export interface VerifiedPullRequest {
  id: string;
  repo: string;
  repoUrl: string;
  prNumber: number;
  prUrl: string;
  title: string;
  status: 'merged' | 'in-review';
  mergedAt?: string;
  reviewerHandle: string;
  contributorName: string;
  contributorGithub: string;
  certId: string;
  trackSlugs: string[];
  engineeringSummary: string;
  mentorReviewNote: string;
  blogSlug?: string;
}

export const VERIFIED_VENTURE_REPOS = [
  {
    name: 'DBERT-INDIA / Internshipportal',
    url: 'https://github.com/DBERT-INDIA/Internshipportal',
    focus: 'Flask LMS backend, upload validation, pytest suites, GitHub Actions CI & Playwright E2E workflows',
    mergedPrSampleUrl: 'https://github.com/DBERT-INDIA/Internshipportal/pull/16',
  },
  {
    name: 'DBERT-INDIA / dbert-website-lms',
    url: 'https://github.com/DBERT-INDIA/dbert-website-lms',
    focus: 'Next.js 16 SSR/SSG portal, Flask API, Playwright automation scripts (`scripts/`) & SQLite/Postgres verification',
    mergedPrSampleUrl: 'https://github.com/DBERT-INDIA/Internshipportal/pull/16',
  },
  {
    name: 'Alkameinc / alkame-nifty-50-educational',
    url: 'https://github.com/Alkameinc/alkame-nifty-50-educational',
    focus: 'Conformal quantitative prediction pipelines, NSE exchange-calendar logic & prediction audit trails',
    mergedPrSampleUrl: 'https://github.com/Alkameinc/alkame-nifty-50-educational/pull/35',
  },
  {
    name: 'Gayatri-Education / Gayatri-Demo',
    url: 'https://github.com/Gayatri-Education/Gayatri-Demo',
    focus: 'Multi-agent RAG tutor, PDF/DOCX parser diagnostics, checksum verification & XSS/DOM hardening',
    mergedPrSampleUrl: 'https://github.com/Gayatri-Education/Gayatri-Demo/pull/17',
  },
] as const;

export const VERIFIED_INTERN_PRS: VerifiedPullRequest[] = [
  {
    id: 'internshipportal-19',
    repo: 'DBERT-INDIA/Internshipportal',
    repoUrl: 'https://github.com/DBERT-INDIA/Internshipportal',
    prNumber: 19,
    prUrl: 'https://github.com/DBERT-INDIA/Internshipportal/pull/19',
    title: 'Improve security regression tests and enable Security Scan workflow',
    status: 'in-review',
    reviewerHandle: '@ainabhinavsharma',
    contributorName: 'Kasapu Prabhudeep',
    contributorGithub: 'kasapuprabhudeep',
    certId: 'DBERT-C3-I6140-9476F9',
    trackSlugs: ['cybersecurity', 'devops-cloud', 'data-analytics', 'python-automation', 'full-stack-development'],
    engineeringSummary:
      'Hardened Phase 2 concurrency security regression tests and enabled the automated GitHub Actions Security Scan CI workflow (+28/-15 lines across 2 files).',
    mentorReviewNote:
      'Approved (90/100) as grandfathered reference contribution; awaiting maintainer UI squash-merge (modifies .github/workflows/).',
  },
  {
    id: 'internshipportal-16',
    repo: 'DBERT-INDIA/Internshipportal',
    repoUrl: 'https://github.com/DBERT-INDIA/Internshipportal',
    prNumber: 16,
    prUrl: 'https://github.com/DBERT-INDIA/Internshipportal/pull/16',
    title: 'test: verify upload stream rewinds after type check',
    status: 'merged',
    mergedAt: '2026-11-21',
    reviewerHandle: '@ainabhinavsharma',
    contributorName: 'Kundan Kumhar',
    contributorGithub: 'kundankumhar',
    certId: 'CERT-DBERT-2026-FSD-056',
    trackSlugs: ['python-automation', 'full-stack-development', 'devops-cloud', 'cybersecurity'],
    engineeringSummary:
      'Added automated regression test asserting binary upload streams reset seek offset (`seek(0)`) after magic-byte validation so Flask file persistence never writes truncated empty payloads.',
    mentorReviewNote:
      'Approved & merged after verifying isolated pytest stream-rewind assertions cleanly catch EOF bugs before storage writes.',
    blogSlug: 'architecting-incubacloud-production-full-stack-development-w',
  },
  {
    id: 'internshipportal-15',
    repo: 'DBERT-INDIA/Internshipportal',
    repoUrl: 'https://github.com/DBERT-INDIA/Internshipportal',
    prNumber: 15,
    prUrl: 'https://github.com/DBERT-INDIA/Internshipportal/pull/15',
    title: 'fix(gemini & ui): support new API key formats, resolve contrast, and fix circular blueprint import',
    status: 'merged',
    mergedAt: '2026-09-22',
    reviewerHandle: '@ainabhinavsharma',
    contributorName: 'Shanu Sri Gowtham',
    contributorGithub: 'editor-shannu',
    certId: 'CERT-DBERT-2026-AIML-013',
    trackSlugs: ['ai-agent-development', 'generative-ai', 'python-automation', 'full-stack-development'],
    engineeringSummary:
      'Eliminated a circular Flask blueprint import crashing worker startup, added support for updated Gemini credential prefixes, and fixed accessible contrast across portal cards (+259/-66 lines across 5 files).',
    mentorReviewNote:
      'Approved & merged: modular blueprint boundaries and key parser normalization resolved startup failure cleanly.',
    blogSlug: 'architecting-gayatri-ai-neet-engine-qdrant-langgraph-rag',
  },
  {
    id: 'alkame-35',
    repo: 'Alkameinc/alkame-nifty-50-educational',
    repoUrl: 'https://github.com/Alkameinc/alkame-nifty-50-educational',
    prNumber: 35,
    prUrl: 'https://github.com/Alkameinc/alkame-nifty-50-educational/pull/35',
    title: 'Fix exchange-timezone handling in market calendar',
    status: 'merged',
    mergedAt: '2026-11-21',
    reviewerHandle: '@ainabhinavsharma',
    contributorName: 'Gurveer Singh',
    contributorGithub: 'Gurveer0347',
    certId: 'CERT-DBERT-2026-UIUX-040',
    trackSlugs: ['python-automation', 'ai-agent-development', 'data-analytics', 'machine-learning'],
    engineeringSummary:
      'Fixed IST (`Asia/Kolkata`) vs UTC timezone boundary drift in NSE trading-session date resolution (+61/-21 lines) so scheduled data ingestion avoids off-by-one market-day errors.',
    mentorReviewNote:
      'Approved & merged after validating exchange-local cutoff edge cases across midnight UTC boundaries.',
    blogSlug: 'architecting-alkame-nifty-50-educational-production-ai-agent',
  },
  {
    id: 'gayatri-17',
    repo: 'Gayatri-Education/Gayatri-Demo',
    repoUrl: 'https://github.com/Gayatri-Education/Gayatri-Demo',
    prNumber: 17,
    prUrl: 'https://github.com/Gayatri-Education/Gayatri-Demo/pull/17',
    title: 'fix: log PDF and DOCX parser failures',
    status: 'merged',
    mergedAt: '2026-11-10',
    reviewerHandle: '@ainabhinavsharma',
    contributorName: 'Nishant Makwane',
    contributorGithub: 'nishantmak04',
    certId: 'CERT-DBERT-2026-DA-044',
    trackSlugs: ['python-automation', 'data-analytics', 'ai-agent-development', 'machine-learning'],
    engineeringSummary:
      'Replaced silent document extraction failures with structured error telemetry across PDF and DOCX ingestion handlers (+56/-1 lines), improving RAG observability.',
    mentorReviewNote:
      'Approved & merged alongside sibling security/checksum fixes PR #15 (DOM XSS sanitization) and PR #16 (release checksum verification).',
    blogSlug: 'architecting-gayatri-ai-bug-fixes-production-data-analyst-wi',
  },
  {
    id: 'alkame-32',
    repo: 'Alkameinc/alkame-nifty-50-educational',
    repoUrl: 'https://github.com/Alkameinc/alkame-nifty-50-educational',
    prNumber: 32,
    prUrl: 'https://github.com/Alkameinc/alkame-nifty-50-educational/pull/32',
    title: 'fix: complete ML-02 prediction evidence handling',
    status: 'merged',
    mergedAt: '2026-09-16',
    reviewerHandle: '@ainabhinavsharma',
    contributorName: 'Rajveer Singh',
    contributorGithub: 'rajveerpopli1-beep',
    certId: 'CERT-DBERT-2026-AIML-100',
    trackSlugs: ['machine-learning', 'generative-ai', 'ai-agent-development', 'data-analytics'],
    engineeringSummary:
      'Added deterministic validation & evidence persistence for NIFTY 50 ML predictions across 10 files (+655/-23 lines), ensuring reproducible audit trails.',
    mentorReviewNote:
      'Approved & merged with schema consistency checks verifying evidence logs match inference outputs.',
  },
  {
    id: 'gayatri-15',
    repo: 'Gayatri-Education/Gayatri-Demo',
    repoUrl: 'https://github.com/Gayatri-Education/Gayatri-Demo',
    prNumber: 15,
    prUrl: 'https://github.com/Gayatri-Education/Gayatri-Demo/pull/15',
    title: 'Fix unsafe dynamic DOM rendering in tutor UI (#9)',
    status: 'merged',
    mergedAt: '2026-11-10',
    reviewerHandle: '@ainabhinavsharma',
    contributorName: 'Nishant Makwane',
    contributorGithub: 'nishantmak04',
    certId: 'CERT-DBERT-2026-DA-044',
    trackSlugs: ['cybersecurity', 'full-stack-development', 'ui-ux-design', 'generative-ai'],
    engineeringSummary:
      'Replaced unsafe raw HTML injection in AI tutor responses with escaped node rendering (+84/-125 lines), mitigating stored/reflected XSS vectors.',
    mentorReviewNote:
      'Approved & merged: security hardening prevents untrusted markdown/model tokens from executing arbitrary DOM scripts.',
    blogSlug: 'architecting-gayatri-ai-bug-fixes-production-data-analyst-wi',
  },
  {
    id: 'monorepo-2',
    repo: 'DBERT-INDIA/dbert-website-lms',
    repoUrl: 'https://github.com/DBERT-INDIA/dbert-website-lms',
    prNumber: 2,
    prUrl: 'https://github.com/DBERT-INDIA/dbert-website-lms/pull/2',
    title: 'Course cohorts, source-grounded Study Classroom, atomic payments & 130+ offline tests',
    status: 'in-review',
    reviewerHandle: '@ainabhinavsharma',
    contributorName: 'Yasharth Poddar',
    contributorGithub: 'Yasharthpoddar',
    certId: 'CERT-DBERT-2026-FSD-046',
    trackSlugs: ['full-stack-development', 'python-automation', 'devops-cloud', 'mobile-app-development', 'ui-ux-design'],
    engineeringSummary:
      'Full-stack monorepo PR introducing atomic seat reservations, source-grounded Study Classroom, idempotent gateway orders, and 130+ offline pytest & SEO checks.',
    mentorReviewNote:
      'Reviewed against CI matrix and offline pytest harness; capstone case study verified & published.',
    blogSlug: 'architecting-dbert-cohorts-study-classroom-verification',
  },
];

export function getPrsForTrack(trackSlug: string, limit = 4): VerifiedPullRequest[] {
  const matched = VERIFIED_INTERN_PRS.filter((pr) => pr.trackSlugs.includes(trackSlug));
  if (matched.length >= limit) return matched.slice(0, limit);
  const rest = VERIFIED_INTERN_PRS.filter((pr) => !pr.trackSlugs.includes(trackSlug));
  return [...matched, ...rest].slice(0, limit);
}
