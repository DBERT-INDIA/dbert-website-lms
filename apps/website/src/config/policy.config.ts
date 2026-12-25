/**
 * policy.config.ts — Canonical Financial, Refund, Deposit & Track Policy Ledger
 *
 * Derived directly from programFacts.config.ts and rendered into /refund, /terms,
 * /pricing, /learners/fellowship, /learners/courses/*, /qa, Schema.org JSON-LD,
 * /md/*, and /api/public/outcomes.
 */

import { PROGRAM_FACTS } from '@/config/programFacts.config';

export interface PolicyFaqItem {
  question: string;
  answer: string;
}

export const PRE_PAYMENT_CHECKLIST_FAQS: PolicyFaqItem[] = [
  {
    question: 'Is the ₹499 security deposit 100% refundable in cash after completion?',
    answer: `Yes — ${PROGRAM_FACTS.policies.depositRefundSummary}`,
  },
  {
    question: 'Does the ₹499 track allow GitHub pull requests, or do live venture repos and 1:1 senior reviews require ₹1,999?',
    answer:
      'Under the ₹499 Guided LMS Training Cohort, candidates complete structured LMS portal tasks, milestone projects, and sandbox showcase PRs. Live client venture repository write access, weekly 1:1 mentorship, Turnitin/Gate 1 verification clearance, written senior engineer code reviews, and structured partner-project sprint assignment require the ₹1,999 Applied Fellowship (distinct from an unconditional third-party job guarantee).',
  },
  {
    question: 'Is there a separate ₹299 verification fee?',
    answer: PROGRAM_FACTS.policies.legacy299Summary,
  },
  {
    question: 'Does DBERT promise an unconditional cash stipend?',
    answer: PROGRAM_FACTS.policies.internalIncentiveSummary,
  },
  {
    question: 'Where can I inspect actual merged intern Pull Requests and verified graduates before enrolling?',
    answer: `Every claim is publicly auditable: inspect merged intern PRs across DBERT-INDIA/Internshipportal (PR #16, #15), Alkameinc/alkame-nifty-50-educational (PR #35, #32, #31), and Gayatri-Education/Gayatri-Demo (PR #17, #16, #15, #14), browse ${PROGRAM_FACTS.counts.verifiedEngineersCount} verified pre-vetted engineer dossiers (${PROGRAM_FACTS.counts.totalDirectoryCount} total tracked records) at dbert.in/verify/directory, and read ${PROGRAM_FACTS.counts.publishedCaseStudiesCount} published engineering case studies at dbert.in/blog.`,
  },
  {
    question: 'Does DBERT guarantee a permanent full-time salaried job upon completion?',
    answer: `No. ${PROGRAM_FACTS.policies.placementScopeSummary}`,
  },
];

export const STIPEND_FOUR_GATES = [
  {
    gate: 'Gate 1 — LinkedIn Credential Verification',
    detail: 'Verified DBERT credential ID anchored on candidate LinkedIn & dbert.in/verify/<certId>.',
  },
  {
    gate: 'Gate 2 — Technical Article / Case Study (Turnitin <3%)',
    detail: 'Peer-reviewed technical architecture case study with Turnitin originality below 3%.',
  },
  {
    gate: 'Gate 3 — Merged Production PR on Official DBERT Org',
    detail: 'Merged Pull Request on an official DBERT organization repository reviewed against tests, security, and hygiene.',
  },
  {
    gate: 'Gate 4 — Admin / Architect Audit',
    detail: 'Final audit confirming 80h standard (or 120h academic) hours, 75 tasks, and 2 LMS certifications.',
  },
] as const;
