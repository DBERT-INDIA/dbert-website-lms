'use client';

import React, { useState } from 'react';
import Link from '@/components/unslop/SampleLink';
import Ladder3DShowcase, { type LadderStageItem } from '@/components/3d/Ladder3DShowcase';
import { UnslopHero } from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export interface LearnersLadderStage extends LadderStageItem {
  price: string;
  ctaText: string;
  ctaHref: string;
}

export default function LearnersLadderHeroClient({
  stages,
}: {
  stages: LearnersLadderStage[];
}) {
  const [activeStage, setActiveStage] = useState(0);
  const current = stages[activeStage] ?? stages[0];

  return (
    <UnslopHero
      eyebrow="01 / Learning · Progressive Engineering Ladder"
      title="AI career programs built as four progressive rungs"
      description="Sequential progression where each milestone provides the verifiable technical baseline for the next: from first Python script and applied RAG sprints to live venture repository PRs and curated AI job placement."
      primaryAction={{ label: 'Find your track in 30s', href: '/learners/track-finder' }}
      secondaryAction={{ label: 'Apply on lms.dbert.in ->', href: 'https://lms.dbert.in/' }}
      trustItems={['4 Progressive Rungs', '2-Month Core Sprints', 'UDYAM-UP-29-0109046']}
      visual={
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
          <Ladder3DShowcase
            steps={stages}
            activeStage={activeStage}
            onSelectStage={setActiveStage}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              flexWrap: 'wrap',
              paddingTop: '12px',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <div className={styles.monoMeta}>
                {current.num} · {current.title} · {current.price}
              </div>
              <p className={styles.monoMeta} style={{ marginTop: '4px', color: 'var(--text-secondary)' }}>
                {current.forText}
              </p>
            </div>
            <Link href={current.ctaHref} className={styles.quietLink}>
              <span>{current.ctaText}</span>
            </Link>
          </div>
        </div>
      }
    />
  );
}
