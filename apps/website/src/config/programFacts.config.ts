/**
 * programFacts.config.ts — Single Approved Source of Program & Policy Facts
 *
 * All public FAQs, policy tables, /refund, /terms, /api/public/outcomes,
 * /md/* Markdown endpoints, and llms*.txt generators derive canonical facts
 * from this module to prevent cross-surface drift.
 */

import catalog from '../../public/program-catalog.json';
import directoryData from '@/data/directory_candidates.json';
import publishedArticles from '@/data/published_articles.json';
import cityProfiles from '@/data/city_profiles_222.json';

interface DirectoryEntry {
  verified?: boolean;
  isProvisional?: boolean;
  status?: string;
}

const directoryList = directoryData as DirectoryEntry[];
const verifiedEngineersCount = directoryList.filter(
  (c) => !c.isProvisional && (c.status?.toUpperCase() === 'VERIFIED' || c.verified === true)
).length;

export const PROGRAM_FACTS = {
  reviewedAt: catalog.version,
  policyOwner: 'Digital Blinc Education Research And Technology (DBERT)',
  entityName: 'Digital Blinc Education Research And Technology (DBERT)',
  msmeActive: 'UDYAM-UP-29-0109046',
  sovereignDomain: 'https://dbert.in',
  lmsDomain: 'https://lms.dbert.in',
  hqLocation:
    'Delhi NCR (Noida, Uttar Pradesh 201301 / Ghaziabad NCR), India — 100% Remote Digital Studio (no physical regional branch offices).',
  primarySupportEmail: 'support@dbert.in',
  generalAliasEmail: 'contactus@dbert.in',
  supportPhone: '+91 89580 06294',
  admissionsWhatsApp: '+91 81929 11360',
  leadArchitect:
    'Abhinav Sharma (Founder, CTO & Principal AI Architect — https://github.com/ainabhinavsharma)',
  durationLabel: '2 Months (8 Weeks)',
  freeTrackAvailable: false,
  counts: {
    verifiedEngineersCount,
    totalDirectoryCount: directoryList.length,
    publishedCaseStudiesCount: Array.isArray(publishedArticles) ? publishedArticles.length : 0,
    cityHubCount: cityProfiles && typeof cityProfiles === 'object' ? Object.keys(cityProfiles).length : 223,
    indexableMetroHubsCount: 82,
    canonicalDomainsCount: 11,
  },
  fees: {
    depositTrackInr: catalog.deposit,
    fellowshipInr: catalog.fellowship,
    fellowshipCreditBalanceInr: catalog.fellowship - catalog.deposit,
    accelerateInr: catalog.accelerate,
    launchpadInr: catalog.launchpad,
    legacyVerificationRetired: true,
  },
  policies: {
    depositRefundSummary: catalog.refund,
    fellowshipRefundSummary:
      '₹1,999 Applied Fellowship carries a 7-day initial refund window before live sprint access, private venture repository permissions, and senior mentor allocation unlock; once unlocked or after 7 days, it is non-refundable (see https://dbert.in/refund). Launchpad (₹7,999) and Accelerate (₹4,999) also carry a 7-day initial refund window.',
    legacy299Summary:
      'Standalone ₹299 verification fees have been discontinued (/verify/unlock permanently redirects to /enroll/1999). Turnitin originality checks, 9-dimension rubric authentication, and 3-document credential issuance are included in full inside the ₹1,999 Applied Fellowship.',
    placementScopeSummary:
      'Live Production Repo Assignment & Dedicated Placement Support: guarantees structured sprint assignment on internal DBERT or partner repositories upon 8-week completion, with career referrals — distinct from an unconditional third-party corporate full-time job offer.',
    internalIncentiveSummary:
      'DBERT makes zero unconditional cash stipend promises on public marketing pages. Internal LMS performance incentives (capped at ₹5,000 total upon completion) are governed inside https://lms.dbert.in after meeting activity benchmarks (80 login hours at 10 hrs/wk — or 120 login hours for academic verification — 75 tasks, and 2 certifications) across 4 verification gates: (1) LinkedIn credential verification, (2) technical article/case study with Turnitin <3%, (3) merged PR on an official DBERT GitHub repository, and (4) Admin/Architect audit.',
    cybersecurityScopeSummary:
      'Explicitly scoped to Application Security (AppSec), OWASP Top 10 remediation PRs on DBERT/partner repositories, Burp Suite Community, Wireshark, Linux/Nginx hardening, and Wazuh SIEM sandbox log correlation — does NOT include proprietary Splunk/Microsoft Sentinel licenses or external Tier-1 corporate SOC Analyst job guarantees.',
  },
  canonicalAnswerContract: `${catalog.refund} ${catalog.delivery} Compare the programs at ${catalog.guides}.`,
} as const;
