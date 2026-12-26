import { NextResponse } from 'next/server';
import directoryData from '@/data/directory_candidates.json';
import publishedArticles from '@/data/published_articles.json';
import transparencyData from '@/data/public_transparency.json';
import liveVerifiedOutcomes from '@/data/live_verified_outcomes.json';
import { VERIFIED_INTERN_PRS, VERIFIED_VENTURE_REPOS } from '@/data/verified_prs.config';
import { PROGRAM_FACTS } from '@/config/programFacts.config';
import {
  PRE_PAYMENT_CHECKLIST_FAQS,
  STIPEND_FOUR_GATES,
} from '@/config/policy.config';

export const dynamic = 'force-static';
export const revalidate = 3600;

const OFFICIAL_GITHUB_ORGS = new Set([
  'alkameinc',
  'ainabhinavsharma',
  'gayatri-education',
  'dbert-india',
  'aivara-technologies',
  'aivaratechinfomatics',
]);

function filterOfficialPrs(raw: typeof liveVerifiedOutcomes) {
  const prs = Array.isArray(raw?.approved_pr_submissions)
    ? raw.approved_pr_submissions.filter((pr: { github_repo_url?: string }) => {
        const m = String(pr?.github_repo_url || '').match(/github\.com\/([^/]+)\/[^/]+\/pull\/\d+/i);
        return Boolean(m && OFFICIAL_GITHUB_ORGS.has(m[1].toLowerCase()));
      })
    : [];
  return { ...raw, approved_pr_submissions: prs };
}

export async function GET() {
  const sanitizedOutcomes = filterOfficialPrs(liveVerifiedOutcomes);
  return NextResponse.json(
    {
      organization: PROGRAM_FACTS.entityName,
      sovereignDomain: PROGRAM_FACTS.sovereignDomain,
      lmsDomain: PROGRAM_FACTS.lmsDomain,
      reviewedAt: PROGRAM_FACTS.reviewedAt,
      generatedAt: new Date().toISOString().slice(0, 10),
      auditableCounts: {
        verifiedPreVettedEngineers: PROGRAM_FACTS.counts.verifiedEngineersCount,
        totalDirectoryCandidates: PROGRAM_FACTS.counts.totalDirectoryCount,
        publishedInternCaseStudies: PROGRAM_FACTS.counts.publishedCaseStudiesCount,
        cityHubsCovered: PROGRAM_FACTS.counts.cityHubCount,
        featuredPublicRepositories: VERIFIED_VENTURE_REPOS.length,
        featuredAuditedPullRequests: VERIFIED_INTERN_PRS.length,
      },
      verificationEndpoints: {
        certificateVerification: 'https://dbert.in/verify',
        talentDirectory: 'https://dbert.in/verify/directory',
        openSourceProof: 'https://dbert.in/labs/opensource',
        engineeringBlog: 'https://dbert.in/blog',
        refundPolicy: 'https://dbert.in/refund',
        transparencyApi: 'https://dbert.in/api/public/transparency',
        grievancePortal: 'https://dbert.in/grievance',
        terms: 'https://dbert.in/terms',
      },
      transparencyLedger: transparencyData,
      liveVerifiedOutcomes: sanitizedOutcomes,
      policySummary: {
        freeTrackAvailable: PROGRAM_FACTS.freeTrackAvailable,
        depositTrackFeeInr: PROGRAM_FACTS.fees.depositTrackInr,
        depositCashRefundPolicy: PROGRAM_FACTS.policies.depositRefundSummary,
        legacyVerificationFeeRetired: PROGRAM_FACTS.fees.legacyVerificationRetired,
        verificationFeePolicy: PROGRAM_FACTS.policies.legacy299Summary,
        fellowshipFeeInr: PROGRAM_FACTS.fees.fellowshipInr,
        fellowshipScope: `${PROGRAM_FACTS.policies.placementScopeSummary} ${PROGRAM_FACTS.policies.legacy299Summary}`,
        stipendGates: STIPEND_FOUR_GATES,
      },
      featuredRepositories: VERIFIED_VENTURE_REPOS,
      featuredPullRequests: VERIFIED_INTERN_PRS.map((pr) => ({
        repo: pr.repo,
        prNumber: pr.prNumber,
        status: pr.status,
        mergedAt: pr.mergedAt || null,
        title: pr.title,
        prUrl: pr.prUrl,
        contributorName: pr.contributorName,
        reviewerHandle: pr.reviewerHandle,
        certId: pr.certId,
        verifyUrl: `https://dbert.in/verify/${pr.certId}`,
        caseStudyUrl: pr.blogSlug ? `https://dbert.in/blog/${pr.blogSlug}` : null,
      })),
      prePaymentFaqs: PRE_PAYMENT_CHECKLIST_FAQS,
    },
    {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    }
  );
}
