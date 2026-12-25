import React from 'react';
import { pageMetadata } from '@/lib/seo';
import StartupRegisterForm from '@/components/ui/MultiStepForm';
import { UnslopHero, RuleStatStrip } from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/startups/register');

export default function SampleStartupRegisterPage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Incubation Application · Batch 2026/2027"
        title="Apply for AI venture incubation"
        description="Accelerate your MVP cycle without cash burn. Submit your venture profile, architecture scope, and equity alignment preferences for direct partner review within 5 working days."
        trustItems={['5 Working Days Review', '100% IP Retained', '2–8% FAST Equity']}
      />

      <RuleStatStrip
        stats={[
          { label: 'Review SLA', value: '5 days', sub: 'direct engineer response' },
          { label: 'Squad size', value: 'Up to 10', sub: 'pre-vetted contributors' },
          { label: 'Compute grants', value: '₹50K–₹5L', sub: 'non-dilutive cloud credits' },
          { label: 'Cash retainer', value: '₹0', sub: 'pure equity alignment' },
        ]}
      />

      <section className={styles.section} aria-label="Startup incubation application form">
        <StartupRegisterForm />
      </section>
    </div>
  );
}
