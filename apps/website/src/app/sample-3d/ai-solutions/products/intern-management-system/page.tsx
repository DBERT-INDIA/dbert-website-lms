import React from 'react';
import type { Metadata } from 'next';
import EnterpriseProductPage from '@/components/unslop/EnterpriseProductPage';

export const metadata: Metadata = {
  title: 'Intern Management System — Cohort & PR Tracking OS | DBERT',
  description:
    'Monitor apprentice GitHub commits, route mentor pull request reviews, enforce stipend gates, and issue verifiable SHA-256 credentials.',
  robots: { index: false, follow: false },
};

export default function SampleInternManagementSystemPage() {
  return (
    <EnterpriseProductPage
      spec={{
        slug: 'intern-management-system',
        title: 'Intern Management System',
        headline: 'Accelerate talent — from apprentices to production engineers',
        description:
          'An end-to-end industrial training OS connecting directly to GitHub/GitLab webhooks to log daily commits, route mentor PR reviews, manage stipend milestones, and mint verifiable SHA-256 certificates.',
        trustItems: ['GitHub / GitLab Webhooks', 'Configurable Prisma Rubrics', 'Powers lms.dbert.in'],
        previewHeader: 'intern-os · cohort milestone engine',
        previewStatus: 'OAuth webhooks synced',
        previewRows: [
          { label: 'Code Tracking', value: 'GitHub OAuth PR velocity & CI test passes', accent: true },
          { label: 'Mentor Queue', value: 'Inline feedback & resubmission workflows' },
          { label: 'Data Schema', value: 'Custom PostgreSQL + Prisma cohort KPIs' },
          { label: 'Credential Mint', value: 'Auto SHA-256 diplomas & signed LORs' },
        ],
        stackLine: 'runtime: Next.js / Flask · PostgreSQL · SHA-256 Cert Emitter',
        stats: [
          { label: 'Academy tier', value: '₹30,000', sub: 'up to 100 active student seats/mo' },
          { label: 'Enterprise tier', value: '₹75,000', sub: '500 seats + cryptographic verify sync' },
          { label: 'Live proof', value: 'lms.dbert', sub: 'runs all DBERT national fellowships' },
          { label: 'Security', value: 'RBAC', sub: 'encrypted registers + daily snapshots' },
        ],
        provenanceTitle: 'Operating system of DBERT Labs Industrial Training',
        provenanceSummary:
          'Built internally to orchestrate task submissions, daily PR code reviews, multi-gate stipend tracking, and certificate issuance across active cohorts.',
        capabilities: [
          {
            title: '01 · Automated GitHub & GitLab PR Sync',
            meta: 'Real Commit Telemetry',
            description:
              'OAuth webhook listeners parse commit frequency, test suite runs, and pull request diffs directly into mentor grading queues.',
            spec: 'Zero manual status sheets',
          },
          {
            title: '02 · Customizable Prisma Rubric Schemas',
            meta: 'University & Corporate Fit',
            description:
              'Tailor attendance gates, weighted sprint rubrics, milestone deadlines, and evaluation checklists per institution or hiring partner.',
            spec: 'PostgreSQL multi-tenant',
          },
          {
            title: '03 · SHA-256 Experience Letters & LORs',
            meta: 'Integrated Verification API',
            description:
              'Authorized leads mint cryptographically signed completion certificates and Letters of Recommendation immediately verifiable on /verify.',
            spec: 'Tamper-proof issuance',
          },
        ],
        tiers: [
          {
            tag: 'Academy Tier · ₹30,000 / mo',
            title: 'Bootcamps & Startup Cohorts',
            body: 'Up to 100 active learner seats, automated GitHub PR tracking, and business-hour mentor onboarding.',
            action: { label: 'Select academy tier', href: '#demo-request' },
          },
          {
            tag: 'University & Enterprise · ₹75,000 / mo',
            title: 'Large-Scale Institutions',
            body: 'Up to 500 learner seats, native SHA-256 Certificate Verification integration, and 24/7 database SLA.',
            action: { label: 'Inquire enterprise tier', href: '#demo-request' },
          },
          {
            tag: 'On-Premise Custom · Custom Scope',
            title: 'Campus Subnet & White Label',
            body: 'Custom institutional subdomain, air-gapped campus subnet deployment, and dedicated engineering support.',
            action: { label: 'Discuss custom scope', href: '/about/contact' },
          },
        ],
        ventureTeamSlug: 'intern-management-system',
        related: [
          {
            tag: 'Complement 01',
            title: 'Certificate Verification API',
            body: 'Let recruiters verify student LORs and graduation IDs minted inside the LMS.',
            href: '/ai-solutions/products/certificate-verification-api',
            cta: 'Inspect Verification API',
          },
          {
            tag: 'Complement 02',
            title: 'Hiring Automation Suite',
            body: 'Automate applicant repository scoring prior to cohort admission.',
            href: '/ai-solutions/products/hiring-automation-suite',
            cta: 'Inspect Hiring Suite',
          },
          {
            tag: 'Complement 03',
            title: 'Academic Partnerships',
            body: 'See how technical universities deploy DBERT cohort infrastructure campus-wide.',
            href: '/partners/educational',
            cta: 'Explore university track',
          },
        ],
        faqs: [
          {
            question: 'How does the portal integrate with student GitHub and GitLab repos?',
            answer:
              'OAuth apps and webhook listeners capture commit logs, test passes, and PR submissions directly into each mentor’s review dashboard.',
          },
          {
            question: 'Can we issue cryptographically verifiable diplomas and LORs?',
            answer:
              'Yes — mentors approve signed experience credentials tagged with SHA-256 hashes wired into our Certificate Verification API.',
          },
          {
            question: 'Is on-premises deployment available for universities?',
            answer:
              'Yes — containerized local builds deploy inside campus subnets or isolated Indian cloud regions under university branding.',
          },
        ],
      }}
    />
  );
}
