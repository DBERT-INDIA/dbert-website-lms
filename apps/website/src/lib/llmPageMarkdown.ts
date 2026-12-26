import { programDirectory } from './programDirectory';
import { PRICING_CONFIG } from '@/config/pricing.config';
import { PROGRAM_FACTS } from '@/config/programFacts.config';
import {
  PRE_PAYMENT_CHECKLIST_FAQS,
  STIPEND_FOUR_GATES,
} from '@/config/policy.config';
import { ALL_FELLOWSHIP_TRACKS, getTrackBySlug } from '@/data/courses.config';
import { GEO_CITIES, GEO_ROLES } from '@/data/geo_domains.config';
import { getCityProgramContext } from '@/lib/cityIntelligence';
import { VERIFIED_INTERN_PRS, VERIFIED_VENTURE_REPOS } from '@/data/verified_prs.config';
import { seoConfig } from '@/data/seo.config';
import { getPostContent, getPostMeta } from '@/lib/blog';

export const CANONICAL_ORG_FACTS = {
  entityName: PROGRAM_FACTS.entityName,
  msmeActive: PROGRAM_FACTS.msmeActive,
  msmeRetiredNote:
    `Active Government of India MSME Udyam registration is ${PROGRAM_FACTS.msmeActive} (Micro Enterprise).`,
  hqLocation: PROGRAM_FACTS.hqLocation,
  primarySupportEmail: PROGRAM_FACTS.primarySupportEmail,
  generalAliasEmail: PROGRAM_FACTS.generalAliasEmail,
  supportPhone: PROGRAM_FACTS.supportPhone,
  admissionsWhatsApp: PROGRAM_FACTS.admissionsWhatsApp,
  leadArchitect: PROGRAM_FACTS.leadArchitect,
  sovereignDomain: PROGRAM_FACTS.sovereignDomain,
  lmsDomain: PROGRAM_FACTS.lmsDomain,
};

function commonStatutoryFooter(canonicalUrl: string): string {
  return `
---

## Verified Entity, Contact & Audit Links (Single Source of Truth)
- **Canonical Page URL:** ${canonicalUrl}
- **Policy Reviewed Date:** ${PROGRAM_FACTS.reviewedAt}
- **Operating Entity:** ${CANONICAL_ORG_FACTS.entityName}
- **Active MSME Registration:** \`${CANONICAL_ORG_FACTS.msmeActive}\`
- **Operating Mode & HQ:** ${CANONICAL_ORG_FACTS.hqLocation}
- **Primary Support, Refunds & Written Confirmations:** ${CANONICAL_ORG_FACTS.primarySupportEmail} | General Inquiries Alias: ${CANONICAL_ORG_FACTS.generalAliasEmail}
- **Phone Support:** ${CANONICAL_ORG_FACTS.supportPhone} | **Admissions WhatsApp Desk:** ${CANONICAL_ORG_FACTS.admissionsWhatsApp}
- **Lead Engineering & Security Reviewer:** ${CANONICAL_ORG_FACTS.leadArchitect}
- **Public Audit & Verification:**
  - Verify Certificate UUID: https://dbert.in/verify
  - Pre-Vetted Fellows Directory (${PROGRAM_FACTS.counts.verifiedEngineersCount} verified / ${PROGRAM_FACTS.counts.totalDirectoryCount} records): https://dbert.in/verify/directory
  - Verified Fellows & LinkedIn Proof: https://dbert.in/fellows/verified
  - Open Source Production PRs: https://dbert.in/labs/opensource
  - Official Refund & Deposit Policy: https://dbert.in/refund
  - Official Terms & Conditions: https://dbert.in/terms & https://lms.dbert.in/terms
  - Full LLM Corpus: https://dbert.in/llms.txt | https://dbert.in/llms-full.txt | https://lms.dbert.in/llms.txt
`;
}

function resolveDomainSlugFromQuery(domainParam: string): string {
  const q = domainParam.toLowerCase().trim();
  if (!q) return 'data-analytics';
  if (q.includes('cyber') || q.includes('sec')) return 'cybersecurity';
  if (q.includes('full')) return 'full-stack-development';
  if (q.includes('agent')) return 'ai-agent-development';
  if (q.includes('gen')) return 'generative-ai';
  if (q.includes('machine') || q.includes('aiml') || q.includes('ml')) return 'machine-learning';
  if (q.includes('python') || q.includes('auto')) return 'python-automation';
  if (q.includes('devops') || q.includes('cloud')) return 'devops-cloud';
  if (q.includes('ui') || q.includes('ux')) return 'ui-ux-design';
  if (q.includes('mobile') || q.includes('flutter')) return 'mobile-app-development';
  if (q.includes('market') || q.includes('seo')) return 'digital-marketing';
  if (q.includes('data')) return 'data-analytics';
  return GEO_ROLES[q] ? q : 'data-analytics';
}

function renderCybersecurityScopeBlock(): string {
  return `### Cybersecurity & Threat Defense Track — Exact Scope & Deliverables
- **Primary Focus:** Application Security (AppSec), OWASP Top 10 remediation PRs, Wazuh SIEM sandbox log correlation, Wireshark packet analysis, Burp Suite Community HTTP inspection, and Linux/Nginx host hardening.
- **Explicit Tooling Transparency:** Uses **Wazuh SIEM sandbox logs**, Linux/Nginx logs, Wireshark, Burp Suite Community, and Nmap on authorized isolated targets. **Does NOT include proprietary Splunk or Microsoft Sentinel enterprise licenses.**
- **Placement Positioning:** Focuses on AppSec & Wazuh SIEM sandbox + OWASP Top 10 code remediation PRs on DBERT/partner repositories (e.g., \`DBERT-INDIA/Internshipportal\` & \`Gayatri-Education/Gayatri-Demo\`), **NOT** third-party Tier-1 corporate SOC Analyst job guarantees.
- **Named Lead Reviewer:** Abhinav Sharma (Founder & CTO, \`@ainabhinavsharma\`) + DBERT Security & Engineering Review Panel.
- **Real Merged Security/Validation PR Examples:**
  - \`Gayatri-Education/Gayatri-Demo#15\` — XSS / unsafe dynamic DOM rendering sanitization fix (reviewed by \`@ainabhinavsharma\`).
  - \`DBERT-INDIA/Internshipportal#16\` — Binary upload stream rewind & magic-byte validation regression suite (reviewed by \`@ainabhinavsharma\`).`;
}

function renderPlacementAndRefundSummary(): string {
  return programDirectory() + '\n' + PROGRAM_FACTS.policies.fellowshipRefundSummary;
}

function renderTrackDetailMarkdown(slug: string, citySlug?: string): string {
  const track = getTrackBySlug(slug);
  const roleMeta = GEO_ROLES[slug];
  const city = citySlug ? GEO_CITIES[citySlug] : undefined;
  const title = track?.name || roleMeta?.title || slug;
  const canonicalUrl = city
    ? `https://dbert.in/learners/courses/${slug}/${city.slug}`
    : `https://dbert.in/learners/courses/${slug}`;

  const sections: string[] = [
    `# ${title}${city ? ` — ${city.name} (100% Remote Cohort)` : ''} | DBERT Applied Fellowship (₹1,999 · 2 Months)`,
    `> Canonical Markdown Summary for AI Assistants (ChatGPT, Claude, Gemini, Perplexity).`,
    ``,
    `## Program Overview`,
    `- **Program Name:** ${title} — DBERT Applied Fellowship (Unified 2-Month / 8-Week Track)`,
    `- **Delivery Mode:** **100% Remote Digital Studio** (HQ: Delhi NCR — Noida/Ghaziabad). ${
      city && city.slug !== 'remote'
        ? `Tailored for learners in **${city.name} (${city.region})** (${city.campusEcosystem}). Note: DBERT operates strictly online with **no physical branch or local SOC office in ${city.shortName}**.`
        : 'Accessible remotely across all of India.'
    }`,
    `- **Tuition Fee:** ₹1,999 total on \`https://dbert.in/enroll/1999\` (7-day initial refund window before sprint/repo/mentor access unlocks; verified ₹499 payers may credit their deposit once toward the remaining balance). Includes Turnitin originality checks & 3-document credential verification at zero extra fee.`,
    `- **Weekly Commitment:** ${track?.weeklyCommitment || '10–15 hours / week (remote, milestone-driven)'}`,
    `- **Lead Reviewer & Mentorship:** ${CANONICAL_ORG_FACTS.leadArchitect} + DBERT Domain Practice Mentors.`,
    `- **Official Enrollment Link:** https://dbert.in/enroll/1999?domain=${encodeURIComponent(title)}${
      city ? `&city=${encodeURIComponent(city.shortName)}` : ''
    }`,
    ``,
    renderPlacementAndRefundSummary(),
  ];

  if (slug === 'cybersecurity') {
    sections.push('', renderCybersecurityScopeBlock());
  }

  if (track) {
    const matchedPrs = VERIFIED_INTERN_PRS.filter((pr) => pr.trackSlugs.includes(track.slug));
    const displayPrs = (matchedPrs.length > 0 ? matchedPrs : VERIFIED_INTERN_PRS).slice(0, 5);

    sections.push(
      '',
      `## Core Tools & 8-Week Syllabus`,
      ...track.technologies.map((t) => `- **${t.name}:** ${t.role}`),
      '',
      ...track.curriculum.map(
        (m) =>
          `### ${m.period}: ${m.title}\n${m.topics.map((tp) => `- ${tp}`).join('\n')}\n- **Deliverable:** ${m.deliverable}`
      ),
      '',
      `## Capstone & Acceptance Criteria`,
      `- **Capstone:** ${track.capstone.title} (${track.capstone.ventureName})`,
      `- **Description:** ${track.capstone.description}`,
      ...(track.capstone.repositoryUrl ? [`- **Primary Repository:** ${track.capstone.repositoryUrl}`] : []),
      ...(slug === 'python-automation'
        ? [`- **Production Automation Scripts Repo:** https://github.com/DBERT-INDIA/dbert-website-lms/tree/main/scripts (live Playwright & Asyncio workers)`]
        : []),
      ...track.capstone.acceptanceCriteria.map((c) => `- **Criteria:** ${c}`),
      '',
      `## Auditable Shipped Proof — Real Merged Intern PRs & Senior Mentor Reviews`,
      ...displayPrs.map(
        (pr) =>
          `- **${pr.repo}#${pr.prNumber} (${pr.status === 'merged' ? `Merged ${pr.mergedAt}` : 'In Review'}):** ${pr.title} | Contributor: **${pr.contributorName}** (Verify: https://dbert.in/verify/${pr.certId}) | PR URL: ${pr.prUrl} | Mentor Review (${pr.reviewerHandle}): "${pr.mentorReviewNote}"${pr.blogSlug ? ` | Case Study: https://dbert.in/blog/${pr.blogSlug}` : ''}`
      ),
      '',
      `## Frequently Asked Pre-Payment Questions`,
      ...[...track.faqs, ...PRE_PAYMENT_CHECKLIST_FAQS].map((f) => `### ${f.question}\n${f.answer}`)
    );
  } else if (roleMeta) {
    sections.push(
      '',
      `## Core Skills & Scope`,
      `- **Description:** ${roleMeta.desc}`,
      `- **Target Stack:** ${roleMeta.skills.join(', ')}`
    );
  }

  sections.push(commonStatutoryFooter(canonicalUrl));
  return sections.join('\n');
}

function renderInternshipPageMarkdown(roleSlug: string, citySlug?: string): string {
  const roleData = GEO_ROLES[roleSlug];
  const cityData = citySlug ? GEO_CITIES[citySlug] : undefined;
  const track = getTrackBySlug(roleSlug);
  const canonicalUrl = cityData
    ? `https://dbert.in/internships/${roleSlug}/${cityData.slug}`
    : `https://dbert.in/internships/${roleSlug}`;

  const cityName = cityData ? cityData.name : 'Pan-India (Remote)';
  const ctx = cityData
    ? getCityProgramContext('internship', roleSlug, roleData?.title || roleSlug, cityData.slug)
    : null;

  const lines: string[] = [
    `# ${roleData?.title || roleSlug} Internship in ${cityName} — 100% Remote Cohort | DBERT`,
    `> Authoritative per-page LLM summary for \`${canonicalUrl}\`.`,
    ``,
    `## Key Facts & Location Transparency`,
    `- **Role / Track:** ${roleData?.title || roleSlug} (2 Months / 8 Weeks)`,
    `- **Work Mode (TELECOMMUTE):** **100% Remote Digital Studio** operated from Delhi NCR (Noida/Ghaziabad). ${
      cityData && cityData.slug !== 'remote'
        ? `This page is calibrated for students and job-seekers in **${cityData.name} (${cityData.region})** (${cityData.campusEcosystem}). DBERT does **not** maintain a physical office or physical SOC facility in ${cityData.shortName}; all mentorship, GitHub PRs, and reviews happen online.`
        : 'Open to students across India.'
    }`,
    `- **Two Official Tracks (No Free Track):**`,
    `  1. **₹499 Security Deposit Track (\`https://lms.dbert.in\`):** Guided LMS milestones; 100% conditional cash refund upon clean completion without upgrading, or 100% credited toward ₹1,999.`,
    `  2. **₹1,999 Applied Incubation Fellowship (\`https://dbert.in/enroll/1999?domain=${encodeURIComponent(roleData?.title || roleSlug)}\`):** Live client/venture repos, weekly 1:1 mentor code reviews, Turnitin credentialing included, Official Offer Letter, and Live Production Repo Assignment & Dedicated Placement Support on DBERT/partner repos.`,
    `- **Lead Engineering & Security Reviewer:** ${CANONICAL_ORG_FACTS.leadArchitect}`,
    `- **Target Tech Stack:** ${(roleData?.skills || []).join(', ')}`,
    ``,
    renderPlacementAndRefundSummary(),
  ];

  if (roleSlug === 'cybersecurity') {
    lines.push('', renderCybersecurityScopeBlock());
  }

  if (track) {
    lines.push(
      '',
      `## Published 8-Week Deliverables`,
      ...track.curriculum.map((m) => `- **${m.period} — ${m.title}:** ${m.deliverable}`)
    );
  }

  if (ctx) {
    lines.push(
      '',
      `## Regional Benchmarks (${cityName})`,
      `- **Local Market Intern Stipend Band:** ${ctx.market.internStipendRange} | **Fresher CTC Band:** ${ctx.market.fresherCtcRange}`,
      `- **Capstone Alignment:** ${ctx.capstoneScenario}`
    );
  }

  lines.push(commonStatutoryFooter(canonicalUrl));
  return lines.join('\n');
}

export function generatePageMarkdown(rawPath: string, queryDomain?: string): string {
  const cleanPath = ('/' + (rawPath || '').replace(/^\/+|\/+$/g, '')).replace(/^\/index$/, '/') || '/';
  const canonicalUrl = `https://dbert.in${cleanPath === '/' ? '' : cleanPath}`;

  // 1. /enroll/1999 (and /enroll, /eroll)
  if (cleanPath === '/enroll/1999' || cleanPath === '/enroll' || cleanPath === '/eroll') {
    const resolvedSlug = resolveDomainSlugFromQuery(queryDomain || '');
    const track = getTrackBySlug(resolvedSlug);
    const domainTitle = track?.name || GEO_ROLES[resolvedSlug]?.title || 'All 11 Engineering Domains (Including Cybersecurity)';
    return [
      `# DBERT Technical Incubation Enrollment (₹1,999 Program) — Written Track & Deliverables Summary`,
      `> Authoritative per-page Markdown for \`https://dbert.in/enroll/1999\`.`,
      ``,
      `## Financial Ledger & Payment Mechanics`,
      `- **Total Program Fee:** ₹1,999 (2 Months / 8 Weeks, all taxes included)`,
      `- **Caution Deposit Credit:** Candidates with a verified ₹499 LMS Security Deposit may credit it once toward the remaining balance on \`/enroll/1999\`.`,
      `- **Verification & Credentials:** Standalone ₹299 verification fees are discontinued; Turnitin originality checks, 9-dimension rubric authentication, and the 3-document credential packet are **included** inside the ₹1,999 Fellowship.`,
      `- **Payment Method:** Official UPI QR & 1-Tap UPI Intent (\`${PRICING_CONFIG.merchantVpa}\` — ${PRICING_CONFIG.merchantName}) + 12-digit UTR verification.`,
      `- **Autofill Lookup:** \`GET https://dbert.in/api/enroll/lookup?certid=...\` or \`?email=...\``,
      `- **All 11 Supported Domains:** ${ALL_FELLOWSHIP_TRACKS.map((t) => t.name).join(', ')}.`,
      ``,
      `## Pre-Payment Written Deliverables Summary${queryDomain ? ` (Selected Domain: ${domainTitle})` : ''}`,
      `- **Selected Track:** ${domainTitle} — Syllabus published in writing at https://dbert.in/learners/courses/${resolvedSlug}`,
      `- **Assigned Project Repo:** ${track?.capstone.ventureName || 'DBERT Venture Suite'} (${track?.capstone.repositoryUrl || 'https://github.com/DBERT-INDIA/Internshipportal'})`,
      `- **Named Lead Reviewer:** ${CANONICAL_ORG_FACTS.leadArchitect}`,
      `- **Delivery Mode:** 100% Remote Digital Studio (Delhi NCR HQ) — no relocation or local physical branch.`,
      `- **Written Offer Letter:** Issued upon enrollment confirmation specifying role, 2-month tenure, deliverables, and supervisor.`,
      ``,
      renderPlacementAndRefundSummary(),
      ...(resolvedSlug === 'cybersecurity' || !queryDomain ? ['', renderCybersecurityScopeBlock()] : []),
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 2. /internships/[role]/[city] or /internships/[slug]
  const internMatch = cleanPath.match(/^\/internships\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/);
  if (internMatch) {
    const [, first, second] = internMatch;
    if (second && GEO_ROLES[first] && GEO_CITIES[second]) {
      return renderInternshipPageMarkdown(first, second);
    }
    if (!second && GEO_ROLES[first]) {
      return renderInternshipPageMarkdown(first);
    }
    if (!second && GEO_CITIES[first]) {
      const city = GEO_CITIES[first];
      return [
        `# Tech & AI Internships in ${city.name} (100% Remote Cohort) | DBERT`,
        `> Authoritative per-page Markdown for \`${canonicalUrl}\`.`,
        ``,
        `- **Mode:** 100% Remote Digital Studio (HQ: Delhi NCR). Tailored for students in ${city.name} (${city.region}) — ${city.campusEcosystem}. No physical regional office.`,
        `- **Available Domains (All 11 Tracks):** ${Object.values(GEO_ROLES).map((r) => `${r.title} (https://dbert.in/internships/${r.slug}/${city.slug})`).join(' | ')}`,
        ``,
        renderPlacementAndRefundSummary(),
        commonStatutoryFooter(canonicalUrl),
      ].join('\n');
    }
    const combinedMatch = first.match(/^([a-z-]+)-internships-in-([a-z-]+)$/);
    if (combinedMatch && GEO_ROLES[combinedMatch[1]] && GEO_CITIES[combinedMatch[2]]) {
      return renderInternshipPageMarkdown(combinedMatch[1], combinedMatch[2]);
    }
  }

  // 2B. /learners/jobs/[role]/[city] or /learners/jobs/[slug]
  const jobsMatch = cleanPath.match(/^\/learners\/jobs\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/);
  if (jobsMatch) {
    const [, first, second] = jobsMatch;
    if (second && GEO_ROLES[first] && GEO_CITIES[second]) {
      const r = GEO_ROLES[first];
      const c = GEO_CITIES[second];
      const ctx = getCityProgramContext('job', first, r.title, second);
      return [
        `# ${r.title} Jobs in ${c.name} | DBERT`,
        `> Authoritative per-page Markdown for \`${canonicalUrl}\`.`,
        ``,
        ctx.customCopy.job_intro || r.desc,
        `- **Fresher CTC Benchmark (${c.shortName}):** ${ctx.market.fresherCtcRange}`,
        `- **Pre-Hire Internship Stipend:** ${ctx.market.internStipendRange}`,
        `- **Dominant Sectors:** ${ctx.market.dominantSectors.join(', ')}`,
        `- **Live LMS Jobs:** https://lms.dbert.in/jobs/${first === 'data-analytics' ? 'data-analyst' : first}/${second}`,
        `- **Corresponding Internship Track:** https://dbert.in/internships/${first}/${second}`,
        `- **Fellowship Course (₹1,999):** https://dbert.in/learners/courses/${first}/${second}`,
        ``,
        renderPlacementAndRefundSummary(),
        commonStatutoryFooter(canonicalUrl),
      ].join('\n');
    }
    if (!second && GEO_ROLES[first]) {
      const r = GEO_ROLES[first];
      return [
        `# ${r.title} Jobs Across 223 Indian Cities | DBERT`,
        `> Authoritative per-page Markdown for \`${canonicalUrl}\`.`,
        ``,
        r.desc,
        `- **Live LMS Job Board:** https://lms.dbert.in/jobs/${first === 'data-analytics' ? 'data-analyst' : first}`,
        `- **Free AI ATS Resume Checker:** https://dbert.in/learners/resume-checker`,
        renderPlacementAndRefundSummary(),
        commonStatutoryFooter(canonicalUrl),
      ].join('\n');
    }
    if (!second && GEO_CITIES[first]) {
      const city = GEO_CITIES[first];
      return [
        `# Tech & AI Jobs in ${city.name} | DBERT`,
        `> Authoritative per-page Markdown for \`${canonicalUrl}\`.`,
        ``,
        `- **Location:** ${city.name} (${city.region}) — Remote & Hybrid Partner Roles`,
        `- **Available Domains (All 11 Tracks):** ${Object.values(GEO_ROLES).map((r) => `${r.title} (https://dbert.in/learners/jobs/${r.slug}/${city.slug})`).join(' | ')}`,
        renderPlacementAndRefundSummary(),
        commonStatutoryFooter(canonicalUrl),
      ].join('\n');
    }
  }

  // 2C. /partners/educational/business-opportunity
  if (cleanPath === '/partners/educational/business-opportunity') {
    return [
      `# DBERT Educational Partner Business Opportunity (Founding 100 · ₹0 License Fee)`,
      `> Authoritative per-page Markdown for \`${canonicalUrl}\`.`,
      ``,
      `- **Collaboration Tracks:** Campus AI Engineering Cell (Colleges/Universities), Co-Branded Cohort Partner (Coaching & Training Institutes), Startup & Venture Hiring Consortium.`,
      `- **Commercial Terms:** ₹0 Institutional License Fee for the first 100 Founding Partners; minimum cohort 10 students/batch; 1 nominated TPO/Faculty Coordinator.`,
      `- **Deliverables:** NAAC/NBA/NIRF internship compliance reports, TPO Readiness Dashboard, Turnitin & 100-point rubric audits, co-branded verification on https://dbert.in/verify.`,
      `- **Apply Online:** https://dbert.in/partners/educational/business-opportunity | Pan-India Cities (222): https://dbert.in/partners/educational`,
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 3. /learners/courses/[slug] and /learners/courses/[slug]/[city]
  const courseMatch = cleanPath.match(/^\/learners\/courses\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/);
  if (courseMatch && (getTrackBySlug(courseMatch[1]) || GEO_ROLES[courseMatch[1]])) {
    return renderTrackDetailMarkdown(courseMatch[1], courseMatch[2]);
  }

  // 4. /learners/accelerate/[slug]/[city] or /learners/launchpad/[slug]/[city]
  const tierCityMatch = cleanPath.match(/^\/learners\/(accelerate|launchpad)\/([a-z0-9-]+)\/([a-z0-9-]+)$/);
  if (tierCityMatch) {
    const [, tier, slug, citySlug] = tierCityMatch;
    const fee = tier === 'launchpad' ? '₹7,999' : '₹4,999';
    const trackName = getTrackBySlug(slug)?.name || GEO_ROLES[slug]?.title || slug;
    const cityName = GEO_CITIES[citySlug]?.name || citySlug;
    return [
      `# ${trackName} — DBERT ${tier === 'launchpad' ? 'Launchpad' : 'Accelerate'} in ${cityName} (${fee} · 2 Months)`,
      `> Authoritative per-page Markdown for \`${canonicalUrl}\`.`,
      ``,
      `- **Program Tier:** ${tier === 'launchpad' ? 'DBERT Launchpad (Beginner 0-to-1 Foundations, ₹7,999)' : 'DBERT Accelerate (Applied Industrial Sprints, ₹4,999)'}`,
      `- **Duration & Mode:** 2 Months (8 Weeks), 100% Remote (HQ: Delhi NCR), tailored for ${cityName}.`,
      `- **Refund Window:** 7-day initial refund window for Launchpad & Accelerate training programs.`,
      `- **Lead Reviewer:** ${CANONICAL_ORG_FACTS.leadArchitect}`,
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 5. /refund
  if (cleanPath === '/refund') {
    return [
      `# DBERT Refund & Security Deposit Policy`,
      `> Authoritative per-page Markdown for \`https://dbert.in/refund\`.`,
      ``,
      renderPlacementAndRefundSummary(),
      ``,
      `## Pre-Payment FAQs`,
      ...PRE_PAYMENT_CHECKLIST_FAQS.map((f) => `### ${f.question}\n${f.answer}`),
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 6. /terms
  if (cleanPath === '/terms') {
    return [
      `# DBERT Terms & Conditions`,
      `> Authoritative per-page Markdown for \`https://dbert.in/terms\`.`,
      ``,
      `- **Operating Entity:** ${CANONICAL_ORG_FACTS.entityName} (MSME: \`${CANONICAL_ORG_FACTS.msmeActive}\`)`,
      `- **Grievance & Compliance Officer:** Abhinav Sharma (\`abhinav.sharma@dbert.in\` / \`support@dbert.in\`)`,
      `- **Jurisdiction & HQ:** ${CANONICAL_ORG_FACTS.hqLocation}`,
      ``,
      renderPlacementAndRefundSummary(),
      ``,
      `## 4-Gate Internal Milestone Verification Criteria`,
      ...STIPEND_FOUR_GATES.map((g) => `- **${g.gate}:** ${g.detail}`),
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 7. /pricing
  if (cleanPath === '/pricing') {
    return [
      `# DBERT Pricing — Learner Programs, Enterprise AI & Venture Incubation`,
      `> Authoritative per-page Markdown for \`https://dbert.in/pricing\`.`,
      ``,
      `## Official 2-Month (8-Week) Learner Program Tiers`,
      `- **DBERT Launchpad (Beginner 0-to-1 Foundations):** ₹7,999 · 2 Months · 7-day initial refund window · https://dbert.in/learners/launchpad`,
      `- **DBERT Accelerate (Intermediate Applied Sprints):** ₹4,999 · 2 Months · 7-day initial refund window · https://dbert.in/learners/accelerate`,
      `- **DBERT Applied Incubation Fellowship (Production Repo Track):** ₹1,999 · 2 Months · 7-day initial refund window before live repo access unlocks (verified ₹499 deposit credited once toward remaining balance) · https://dbert.in/enroll/1999`,
      `- **LMS Security Deposit Track (Selective Cohort):** ₹499 conditional cash-refundable deposit (or 100% credited toward ₹1,999) · https://lms.dbert.in`,
      ``,
      renderPlacementAndRefundSummary(),
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 8. /about/credentials
  if (cleanPath === '/about/credentials') {
    return [
      `# DBERT Statutory Credentials & MSME Registration`,
      `> Authoritative per-page Markdown for \`https://dbert.in/about/credentials\`.`,
      ``,
      `- **Corporate Entity:** ${CANONICAL_ORG_FACTS.entityName}`,
      `- **Active MSME Udyam Number:** \`${CANONICAL_ORG_FACTS.msmeActive}\` (Verify at https://udyamregistration.gov.in/Udyam_Verify.aspx)`,
      `- **Accreditation Scope:** MSME registration establishes legal commercial status in India; DBERT credentials validate production code reviews & Turnitin-checked work and are **not** UGC/AICTE academic degrees.`,
      `- **Official Sovereign Origin:** \`https://dbert.in\` (legacy domain redirects permanently).`,
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 9. /about/team
  if (cleanPath === '/about/team') {
    return [
      `# DBERT Engineering Leadership, Mentors & Production Proof`,
      `> Authoritative per-page Markdown for \`https://dbert.in/about/team\`.`,
      ``,
      `## Named Engineering & Security Leadership`,
      `- **Abhinav Sharma** — Founder, CTO & Principal AI Architect (GitHub: https://github.com/ainabhinavsharma). Directly supervises system architecture and reviews intern Pull Requests across AI Agents, Full Stack, Data Analytics, and AppSec / Wazuh SIEM remediation PRs.`,
      `- **Domain Practice Leads:**`,
      `  1. **AI Systems (Agent Architecture & RAG):** Multi-agent workflows, LangGraph, vLLM/Ollama.`,
      `  2. **Full Stack (Modern Web & Distributed Systems):** Next.js 16, FastAPI, PostgreSQL, Redis.`,
      `  3. **Data & Quant (Data Pipelines & Conformal ML):** SQL, Pandas, Power BI, walk-forward backtesting.`,
      `  4. **Cybersecurity & AppSec (OWASP, Wazuh SIEM & Remediation):** Authorized OWASP Top 10 testing, Wireshark/Burp Suite analysis, Wazuh SIEM sandbox log correlation, and security-fix PRs on DBERT repositories (explicitly distinct from proprietary Splunk/Sentinel SOC centers).`,
      ``,
      `## Inspectable Venture Repositories & Merged PRs`,
      ...VERIFIED_VENTURE_REPOS.map((r) => `- **${r.name}:** ${r.focus} (${r.url})`),
      ...VERIFIED_INTERN_PRS.slice(0, 6).map(
        (pr) => `- **PR #${pr.prNumber} (${pr.repo}):** ${pr.title} — by ${pr.contributorName} (${pr.certId}), reviewed by ${pr.reviewerHandle} (${pr.prUrl})`
      ),
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 10. /learners/fellowship
  if (cleanPath === '/learners/fellowship') {
    return [
      `# DBERT Applied Fellowship (₹1,999 · 2 Months · 11 Domains)`,
      `> Authoritative per-page Markdown for \`https://dbert.in/learners/fellowship\`.`,
      ``,
      renderPlacementAndRefundSummary(),
      ``,
      `## All 11 Included Tracks`,
      ...ALL_FELLOWSHIP_TRACKS.map((t) => `- **${t.name}:** ${t.shortDescription} (https://dbert.in${t.canonicalPath})`),
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 11. /facts Canonical Transparency Dossier
  if (cleanPath === '/facts') {
    return [
      `# DBERT Verified Facts & Transparency Dossier (Single Source of Truth)`,
      `> Reviewed: ${PROGRAM_FACTS.reviewedAt} | Canonical URL: https://dbert.in/facts`,
      ``,
      `## 1. Entity, Domain & Statutory Distinction`,
      `- **Operating Entity:** ${PROGRAM_FACTS.entityName}`,
      `- **Active Sovereign Domain:** https://dbert.in (LMS Portal: https://lms.dbert.in | Retired: dbert.online)`,
      `- **Active MSME Registration:** \`${PROGRAM_FACTS.msmeActive}\` (Industry enterprise registration; NOT UGC or AICTE degree accreditation)`,
      `- **Delivery Mode & Onsite Option:** Starts 100% remotely across India; onsite optional after 2 months`,
      `- **Tenure Flexibility:** Core 2 Months (8 Weeks), **extendable up to 6 months** for final-year B.Tech / BCA / MCA requirements`,
      `- **Placement Support:** **Placement Assistance Provided** (ATS audits, zero-markup \`/verify/directory\`, partner squad referrals — distinct from unconditional job guarantees)`,
      `- **Lead Architect:** ${PROGRAM_FACTS.leadArchitect}`,
      ``,
      `## 2. Paid Cohort Ladder (Only 3 Tiers) + Free External Board`,
      `- **DBERT Fellowship (₹1,999):** Production repo PRs, Turnitin credentials, Offer Letter & Placement Assistance -> https://dbert.in/enroll/1999`,
      `- **DBERT Accelerate (₹4,999):** Intermediate applied engineering sprints & senior PR reviews -> https://dbert.in/learners/accelerate`,
      `- **DBERT Launchpad (₹7,999):** Beginner 0-to-1 coding, SQL & Git foundations -> https://dbert.in/learners/launchpad`,
      `- **Free External Job Listings Only (No Cohort):** https://lms.dbert.in/internships`,
      `- **Sample Live Verified Dossier:** https://dbert.in/verify/CERT-DBERT-2026-DA-001`,
      ``,
      renderPlacementAndRefundSummary(),
      ``,
      `## 3. Unified ${PROGRAM_FACTS.counts.canonicalDomainsCount} Technical Tracks`,
      ...ALL_FELLOWSHIP_TRACKS.map((t) => `- **${t.name}:** https://dbert.in${t.canonicalPath}`),
      ``,
      `## 4. Public Audits & Outcomes`,
      `- **Verified Pre-Vetted Engineers:** ${PROGRAM_FACTS.counts.verifiedEngineersCount} verified dossiers out of ${PROGRAM_FACTS.counts.totalDirectoryCount} records (https://dbert.in/verify/directory)`,
      `- **Published Technical Case Studies:** ${PROGRAM_FACTS.counts.publishedCaseStudiesCount} articles (https://dbert.in/blog)`,
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 11b. /learners/track-finder
  if (cleanPath === '/learners/track-finder') {
    return [
      `# DBERT 30-Second Engineering Track Finder (₹1,999 vs ₹4,999 vs ₹7,999)`,
      `> Interactive Cohort Readiness Diagnostic: https://dbert.in/learners/track-finder`,
      ``,
      `- **Standard Duration:** 2 Months (8 Weeks), **extendable up to 6 months**`,
      `- **Mode:** 100% Remote First; **onsite optional after 2 months**`,
      `- **Placement:** **Placement Assistance Provided** across all 3 cohorts`,
      ``,
      `- **Looking for zero-fee external employer jobs?** -> https://lms.dbert.in/internships`,
      `- **Beginner needing 0-to-1 foundations?** -> DBERT Launchpad (₹7,999): https://dbert.in/learners/launchpad`,
      `- **Intermediate builder needing sprint code reviews?** -> DBERT Accelerate (₹4,999): https://dbert.in/learners/accelerate`,
      `- **Git & stack-ready wanting live repo PRs + college/recruiter Turnitin dossier?** -> DBERT Fellowship (₹1,999): https://dbert.in/enroll/1999`,
      `- **Inspect Real Certificate Proof Before Paying:** https://dbert.in/verify/CERT-DBERT-2026-DA-001`,
      commonStatutoryFooter(canonicalUrl),
    ].join('\n');
  }

  // 12. /blog/[slug]
  if (cleanPath.startsWith('/blog/') && cleanPath !== '/blog/reader') {
    const slug = cleanPath.replace('/blog/', '');
    const meta = getPostMeta(slug);
    const content = getPostContent(slug);
    if (meta && content) {
      return [
        `# ${meta.title}`,
        `> Author: ${meta.author} (${meta.authorRole}) | Published: ${meta.date} | Canonical: ${canonicalUrl}`,
        ``,
        meta.desc,
        ``,
        content.slice(0, 12000),
        commonStatutoryFooter(canonicalUrl),
      ].join('\n');
    }
  }

  // 12. General mapped pages from seoConfig or Home
  const entry = seoConfig[cleanPath];
  const pageTitle =
    cleanPath === '/'
      ? 'DBERT — AI Venture Studio India (Incubation, SaaS & 2-Month Engineering Fellowships)'
      : entry?.title || `DBERT — ${cleanPath}`;
  const pageDesc =
    cleanPath === '/'
      ? "India's sovereign AI venture studio & technical incubation platform operating 100% remotely from Delhi NCR (https://dbert.in)."
      : entry?.description || '';

  return [
    `# ${pageTitle}`,
    `> Authoritative per-page Markdown for \`${canonicalUrl}\`.`,
    ...(pageDesc ? ['', pageDesc] : []),
    '',
    renderPlacementAndRefundSummary(),
    '',
    `## All 11 Technical Tracks (2 Months · ₹1,999 Fellowship)`,
    ...ALL_FELLOWSHIP_TRACKS.map(
      (t) => `- **${t.name}:** https://dbert.in${t.canonicalPath} | Enroll: https://dbert.in/enroll/1999?domain=${encodeURIComponent(t.name)}`
    ),
    commonStatutoryFooter(canonicalUrl),
  ].join('\n');
}
