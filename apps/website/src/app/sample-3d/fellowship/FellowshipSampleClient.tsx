'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowRight, ShieldCheck, ChevronDown } from 'lucide-react';
import styles from '../page.module.css';

const DossierSlab3D = dynamic(() => import('@/components/3d/DossierSlab3D'), {
  ssr: false,
  loading: () => <div className={styles.canvasPlaceholder} aria-hidden="true" />,
});

const PHASES = [
  {
    number: '01',
    title: 'Technical onboarding & architecture setup (Weeks 1–2)',
    description:
      'Assigned to an active venture squad under a senior engineer with direct repository access, production database schemas, CI/CD pipelines, and your first reviewed pull request.',
  },
  {
    number: '02',
    title: 'Active contribution sprints & senior code reviews (Weeks 3–6)',
    description:
      'Build REST and streaming API routes, configure vector indexes, write migrations, and submit PRs directly to live venture repositories. Every PR is reviewed and graded before merging.',
  },
  {
    number: '03',
    title: 'System hardening, verifiable credentials & repo assignment (Weeks 7–8)',
    description:
      'Final integration tests and documentation. Receive your 3-document credential packet (verifiable on /verify), live production repo assignment, and dedicated placement support.',
  },
];

const FAQS = [
  {
    question: 'Does the ₹1,999 Fellowship include Live Production Repo Assignment & Placement Support?',
    answer:
      'Yes. Fellows receive Live Production Repo Assignment & Dedicated Placement Support across internal DBERT portfolio ventures (Gayatri AI, Alkame, Aivara) or verified corporate hiring partners upon successful sprint completion.',
  },
  {
    question: 'Do you guarantee permanent corporate employment or jobs at the end?',
    answer:
      'No. What we guarantee is real: assignment to an active client repository, senior engineering code review on every PR, an independently verifiable Certificate UUID at dbert.in/verify, and an official experience letter.',
  },
  {
    question: 'What are the official internship track fees?',
    answer:
      'DBERT offers two tracks: the ₹499 LMS Security Deposit Track (100% refundable upon clean 2-month completion) and the ₹1,999 Applied Incubation Fellowship on dbert.in/enroll/1999 (live venture GitHub repo PRs, weekly 1:1 senior reviews, and Turnitin credentialing).',
  },
];

export default function FellowshipSampleClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>DBERT Applied Fellowship · 8 Weeks · ₹1,999</p>
          <h1 className={styles.headline}>Ship production code on live venture repositories</h1>
          <p className={styles.subhead}>
            A 2-month remote engineering fellowship with senior PR reviews, verifiable UUID
            credentials, and dedicated placement support.
          </p>
          <div className={styles.actions}>
            <Link href="/enroll/1999" className={styles.primaryBtn}>
              Enroll in fellowship
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
            <Link href="/verify" className={styles.secondaryLink}>
              <ShieldCheck size={16} strokeWidth={1.5} />
              Verify credentials
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.visualFrame}>
            <div className={styles.visualHeader}>
              <span className={styles.visualTitle}>3-Document Credential Packet</span>
              <span className={styles.monoMeta}>UUID Verified · /verify</span>
            </div>
            <DossierSlab3D />
            <div className={styles.visualFooter}>
              <span className={styles.monoMeta}>Certificate · Evaluation · LOR</span>
              <span className={styles.monoMeta}>12–15 hrs / week</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="phases-heading">
        <div className={styles.sectionHeader}>
          <h2 id="phases-heading" className={styles.sectionTitle}>
            Eight-week sprint structure
          </h2>
        </div>

        <div className={styles.doorsGrid}>
          {PHASES.map((phase) => (
            <article key={phase.number} className={styles.doorCard}>
              <span className={styles.monoCode}>Phase {phase.number}</span>
              <h3 className={styles.doorTitle}>{phase.title}</h3>
              <p className={styles.doorDesc}>{phase.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-labelledby="faq-heading">
        <div className={styles.sectionHeader}>
          <h2 id="faq-heading" className={styles.sectionTitle}>
            Frequently asked questions
          </h2>
        </div>

        <div className={styles.ladderList}>
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <button
                key={faq.question}
                type="button"
                className={`${styles.ladderRow} ${isOpen ? styles.ladderRowActive : ''}`}
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                aria-expanded={isOpen}
              >
                <div className={styles.ladderRowHead}>
                  <span className={styles.ladderName}>{faq.question}</span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.5}
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1)',
                    }}
                  />
                </div>
                {isOpen && <p className={styles.ladderSummary}>{faq.answer}</p>}
              </button>
            );
          })}
        </div>
      </section>
    </main>
  );
}
