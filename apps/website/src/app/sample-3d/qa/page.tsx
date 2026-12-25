import React from 'react';
import type { Metadata } from 'next';
import QAClient, { type QAItem } from '@/app/qa/QAClient';
import qaKnowledgeBase from '@/data/qa_knowledge_base.json';
import { UnslopHero, CtaBand } from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Sample Technical Knowledge & Career Q&A Hub',
  description:
    'Peer-reviewed architectural case studies, production AI agent blueprints, financial data pipelines, and career guidance for DBERT Incubation Fellows.',
  alternates: { canonical: 'https://dbert.in/sample-3d/qa' },
};

export default function SampleQAPage() {
  const items = qaKnowledgeBase as QAItem[];

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Engineering Knowledge Base · Peer-Reviewed Q&A"
        title="Technical architecture, AI agents & career verification Q&A"
        description="Deep architectural breakdowns covering FastAPI microservices, RAG pipelines, NIFTY 50 quantitative analytics, and transparent answers about DBERT fellowships."
        primaryAction={{ label: 'Verify a credential', href: '/verify' }}
        secondaryAction={{ label: 'Explore engineering tracks', href: '/learners/courses' }}
      />

      <section className={styles.section}>
        <QAClient initialItems={items} />
      </section>

      <CtaBand
        title="Have a specific architecture or cohort question?"
        subtitle="Reach our engineering mentors directly or explore our canonical facts ledger."
        primaryAction={{ label: 'Contact support', href: '/about/contact' }}
        secondaryAction={{ label: 'Read verified facts', href: '/facts' }}
      />
    </div>
  );
}
