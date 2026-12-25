import React from 'react';
import type { Metadata } from 'next';
import EnterpriseProductPage from '@/components/unslop/EnterpriseProductPage';

export const metadata: Metadata = {
  title: 'Hiring Automation Suite — Technical Git Auditing & CV Scoring | DBERT',
  description:
    'Replace keyword puzzles with real Git repository audits, AST boilerplate detection, PDF resume matching, and Slack/HRIS webhooks.',
  robots: { index: false, follow: false },
};

export default function SampleHiringAutomationSuitePage() {
  return (
    <EnterpriseProductPage
      spec={{
        slug: 'hiring-automation-suite',
        title: 'Hiring Automation Suite',
        headline: 'Hire smarter — automated Git audits & technical talent intelligence',
        description:
          'Evaluate engineers on real commits rather than timed algorithm trivia. Run AST code quality heuristics, parse unstructured PDF resumes into competency rubrics, and sync interviewer scorecards to Slack or HRIS.',
        trustItems: ['Git Commit & PR Analysis', 'AST Boilerplate Detection', 'HRIS & Slack Webhooks'],
        previewHeader: 'hiring-suite · candidate eval pipe',
        previewStatus: 'AST heuristics online',
        previewRows: [
          { label: 'Code Proof Signal', value: 'Commit hygiene · PR diffs · Test suites', accent: true },
          { label: 'Plagiarism Check', value: 'AST structure + timestamp burst audit' },
          { label: 'Resume Engine', value: 'Document AI optical skill mapping' },
          { label: 'Workflow Sync', value: 'Greenhouse · Workday · Slack alerts' },
        ],
        stackLine: 'pipeline: AST Parser · Document AI OCR · Bidirectional Webhooks',
        stats: [
          { label: 'Startup squad tier', value: '₹40,000', sub: 'up to 250 candidate repo audits/mo' },
          { label: 'Enterprise tier', value: '₹95,000', sub: 'up to 1,500 audits/mo + HRIS sync' },
          { label: 'Screening lens', value: 'Real PRs', sub: 'replaces synthetic puzzle trivia' },
          { label: 'Integration SLA', value: 'REST/Slack', sub: 'bidirectional scorecard updates' },
        ],
        provenanceTitle: 'Built to screen hundreds of fellowship applicants monthly',
        provenanceSummary:
          'Developed inside DBERT Venture Studio recruiting pipelines to review hundreds of applicant codebases cleanly without superficial keyword tricks.',
        capabilities: [
          {
            title: '01 · Repository & Commit Authenticity Audit',
            meta: 'Real Engineering Proof',
            description:
              'Measures modular test coverage, commit cadence, PR description rigor, and code maintainability directly against submitted Git repositories.',
            spec: 'AST structural inspection',
          },
          {
            title: '02 · Boilerplate & Single-Dump Anomaly Detection',
            meta: 'Filter AI-Slop Submissions',
            description:
              'Flags unreviewed single-commit codebase dumps and tutorial clones so technical interviewers spend time exclusively on authentic builders.',
            spec: 'Heuristic commit trace',
          },
          {
            title: '03 · Unstructured PDF Scoring + HRIS Webhooks',
            meta: 'Document AI Backed',
            description:
              'Maps diverse PDF portfolio layouts onto team hiring matrices and syncs approved scorecards straight into Greenhouse, Workday, or Slack.',
            spec: 'Encrypted scorecard tables',
          },
        ],
        tiers: [
          {
            tag: 'Startup Squad Tier · ₹40,000 / mo',
            title: 'Agile Engineering Recruiting',
            body: 'Up to 250 candidate repository audits/mo, semantic PDF resume scoring, and standard engineering SLA.',
            action: { label: 'Select startup tier', href: '#demo-request' },
          },
          {
            tag: 'Enterprise Recruiting · ₹95,000 / mo',
            title: 'High-Volume Talent Ops',
            body: 'Up to 1,500 repository audits/mo, AST boilerplate detection, and bidirectional Greenhouse / Slack webhook integration.',
            action: { label: 'Inquire enterprise tier', href: '#demo-request' },
          },
          {
            tag: 'Venture Studio Custom · Custom Scope',
            title: 'Pre-Vetted Pipeline Access',
            body: 'Custom repo heuristic tuning combined with direct hiring access to top 3% pre-vetted DBERT fellows.',
            action: { label: 'Discuss custom scope', href: '/about/contact' },
          },
        ],
        related: [
          {
            tag: 'Complement 01',
            title: 'Pre-Vetted Engineers Directory',
            body: 'Inspect DBERT’s live ranked talent pool screened by code review and Turnitin checks.',
            href: '/verify/directory',
            cta: 'Browse directory',
          },
          {
            tag: 'Complement 02',
            title: 'Certificate Verification API',
            body: 'Authenticate candidate diplomas and LOR hashes inside the same screening flow.',
            href: '/ai-solutions/products/certificate-verification-api',
            cta: 'Inspect Verification API',
          },
          {
            tag: 'Complement 03',
            title: 'Intern Management System',
            body: 'Onboard selected engineers straight into mentor-reviewed sprint workspaces.',
            href: '/ai-solutions/products/intern-management-system',
            cta: 'Inspect Intern Portal',
          },
        ],
        faqs: [
          {
            question: 'How does repository auditing outperform timed coding puzzles?',
            answer:
              'Real PR diffs, commit history, test suites, and modular architecture demonstrate sustained software craft rather than memorized trivia.',
          },
          {
            question: 'How do you spot AI-generated single-commit portfolio dumps?',
            answer:
              'AST structural comparisons alongside commit timing and tutorial similarity heuristics flag sudden boilerplate dumps automatically for review.',
          },
          {
            question: 'Which HR tools receive scorecard webhooks?',
            answer:
              'Greenhouse, Workday, BambooHR, corporate Slack channels, and Microsoft Teams via encrypted bidirectional REST endpoints.',
          },
        ],
      }}
    />
  );
}
