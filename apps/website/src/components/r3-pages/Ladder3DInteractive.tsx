'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Ladder3DShowcase, { type LadderStageItem } from '@/components/3d/Ladder3DShowcase';
import s from './r3Pages.module.css';

const LADDER_DETAILS: {
  href: string;
  cta: string;
  fee: string;
}[] = [
  { href: '/learners/launchpad', cta: 'Start Launchpad (₹7,999)', fee: '₹7,999 · 2 Months' },
  { href: '/learners/accelerate', cta: 'Explore Accelerate (₹4,999)', fee: '₹4,999 · 2 Months' },
  { href: '/learners/fellowship', cta: 'View Applied Fellowship (₹1,999)', fee: '₹1,999 · 2 Months' },
  { href: '/learners/jobs', cta: 'Browse AI Jobs Board', fee: 'Free for verified builders' },
];

export default function Ladder3DInteractive({ steps }: { steps: LadderStageItem[] }) {
  const [activeStage, setActiveStage] = useState(2);
  const current = steps[activeStage];
  const detail = LADDER_DETAILS[activeStage];

  return (
    <div className={s.panel}>
      <div className={s.panelHead}>
        <span className={s.eyebrow}>P039 · Interactive 3D Career Progression</span>
        <span className={s.badge}>{detail.fee}</span>
      </div>

      <div className={s.split}>
        <Ladder3DShowcase steps={steps} activeStage={activeStage} onSelectStage={setActiveStage} />

        <div className={`${s.outcomeBox} ${activeStage >= 2 ? s.outcomeOk : ''}`}>
          <div style={{ fontFamily: 'var(--font-m)', fontSize: '12px', color: '#ff8a6c', marginBottom: '6px' }}>
            {current.num} · {current.tag}
          </div>
          <h3 style={{ color: '#f0f7eb', marginBottom: '10px', fontSize: '22px' }}>{current.title}</h3>
          <p style={{ color: '#c3cdca', marginBottom: '12px' }}>{current.forText}</p>
          <p style={{ fontFamily: 'var(--font-m)', fontSize: '13px', color: '#4cc38a', marginBottom: '16px' }}>
            Verified Outcome: {current.outcome}
          </p>
          <Link href={detail.href} className="btn btn-primary btn-sm">
            {detail.cta} &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
