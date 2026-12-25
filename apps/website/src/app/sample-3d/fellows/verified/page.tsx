import React from 'react';
import type { Metadata } from 'next';
import FellowsClient, { type VerifiedFellowItem } from '@/app/fellows/verified/FellowsClient';
import rawFellowsData from '@/data/verified_fellows_showcase.json';
import { UnslopHero, CtaBand } from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Sample Verified Fellows & Published Case Studies',
  description:
    'Explore verified fellows and software engineering scholars from DBERT Technical Incubation. Inspect certificate dossiers, LinkedIn profiles, and published open-source articles.',
  alternates: { canonical: 'https://dbert.in/sample-3d/fellows/verified' },
};

export default function SampleVerifiedFellowsPage() {
  const fellows = rawFellowsData as unknown as VerifiedFellowItem[];

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`Alumni Proof · ${fellows.length} Verified Showcases`}
        title="Verified fellows & published engineering studies"
        description="Inspect authenticated certificate dossiers, public LinkedIn credential verifications, and peer-reviewed architectural writeups shipped by DBERT fellows."
        primaryAction={{ label: 'Browse 465+ full directory', href: '/verify/directory' }}
        secondaryAction={{ label: 'Verify a certificate ID', href: '/verify' }}
      />

      <section className={styles.section}>
        <FellowsClient fellows={fellows} />
      </section>

      <CtaBand
        title="Hire pre-vetted engineers or confirm your cohort seat"
        subtitle="Explore complete evaluation rubrics in our public directory or join the next applied fellowship."
        primaryAction={{ label: 'Hire pre-vetted engineers', href: '/hire/pre-vetted-engineers' }}
        secondaryAction={{ label: 'Apply for fellowship', href: '/learners/fellowship' }}
      />
    </div>
  );
}
