import React from 'react';
import { pageMetadata } from '@/lib/seo';
import {
  UnslopHero,
  EditorialLedger,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/about/careers');

export default function SampleCareersPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Careers & Recruitment · Remote India"
        title="Build AI infrastructure, mentor fellows, and ship venture systems"
        description="DBERT hires practitioners, research engineers, and technical mentors—and recruits emerging developers into active cohort sprints across 5 core domains."
        primaryAction={{ label: 'Apply for Aivara cohort', href: '/cohorts/aivara' }}
        secondaryAction={{ label: 'View verified fellows', href: '/fellows/verified' }}
        trustItems={['100% Remote India', 'Async Sprint Culture', 'Direct Code Reviews']}
      />

      <EditorialLedger
        eyebrow="Active openings & cohorts"
        title="Open roles & engineering cohorts (2026/2027)"
        rows={[
          {
            title: 'Aivara Technologies Hiring Cohort',
            meta: '2-Month Sprint · Applications Open',
            description:
              'Five specialized domains: AI Agent Development, Full Stack, Python Automation, Data Analytics, and Data Engineering/ML with senior PR rubrics and placement tracks.',
            spec: 'Remote · ₹1,999 Cohort',
            link: { label: 'Apply for cohort', href: '/cohorts/aivara' },
          },
          {
            title: 'AI Engineering Fellow & Technical Mentor',
            meta: 'Full-Time / Part-Time · Telecommute India',
            description:
              'Guide incubation fellows across production LLM systems, perform pull-request code audits, and ship client architectures with Python, PyTorch, and microservices.',
            spec: 'Direct portfolio review',
            link: { label: 'Submit portfolio', href: 'mailto:contactus@dbert.in' },
          },
          {
            title: 'Pre-Vetted Fellowship Talent Pipeline',
            meta: 'Year-Round Selection',
            description:
              'Complete the Applied Fellowship or external code screening to join active partner startup squads with zero recruiting markups.',
            spec: 'Verified UUID Dossier',
            link: { label: 'Explore fellowship', href: '/learners/fellowship' },
          },
        ]}
      />

      <RuleColumns
        eyebrow="How we work"
        title="What working at DBERT requires"
        items={[
          {
            tag: '01 · Code first',
            title: 'We evaluate repositories, not buzzwords',
            body: 'Send your GitHub profile, deployed systems, or technical writeups. Every application gets a human review from an active engineer.',
          },
          {
            tag: '02 · Remote async',
            title: 'Written specs and clean PRs',
            body: 'Squads coordinate asynchronously across India via crisp architectural decision records, automated test suites, and code reviews.',
          },
          {
            tag: '03 · Ownership',
            title: 'Real users, real uptime',
            body: 'From enterprise RAG clusters to 465+ verified learner credentials, every team member owns systems deployed to production.',
          },
        ]}
      />

      <CtaBand
        title="Ready to collaborate with our engineering team?"
        subtitle="Reach out directly with your GitHub repositories or apply through our open cohort portal."
        primaryAction={{ label: 'Apply for Aivara cohort', href: '/cohorts/aivara' }}
        secondaryAction={{ label: 'Contact support@dbert.in', href: '/about/contact' }}
      />
    </div>
  );
}
