'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { Lazy3DStage } from '@/components/3d/Lazy3DStage';
import s from './r3Pages.module.css';

const VentureStack3D = dynamic(() => import('@/components/3d/VentureStack3D'), { ssr: false });

const BLADES = [
  { name: 'Alkame Inc.', sector: 'Fintech & Market Intelligence', metrics: '₹1.2Cr Seed | <100ms Latency', stack: 'Redis · Kafka · pgvector · 6,300+ Stocks', slug: 'alkame' },
  { name: 'Cognitive Solutions', sector: 'Robotics & Computer Vision', metrics: '98.4% Precision | -40% Downtime', stack: 'On-Prem GPU · PyTorch Weights', slug: 'cognitive-solutions' },
  { name: 'Digital Blaize', sector: 'Enterprise AI & Upskilling', metrics: '15-Day Onboarding | -50% Time', stack: 'Container Sandboxes · DBERT_AI', slug: 'digital-blaize' },
  { name: 'Gayatri AI', sector: 'EdTech & Open Source', metrics: '10+ Schools | ₹0 API Cost', stack: 'Offline Multi-Agent Orchestrator', slug: 'gayatri-ai' },
  { name: 'Dhanvee', sector: 'Fintech & People-First Lending', metrics: '4 Role Tracks | 7 Hub Cities', stack: 'Next.js 15 · Drizzle · PostgreSQL', slug: 'dhanvee' },
];

export default function VentureStackShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = BLADES[activeIndex];

  return (
    <div className={s.panel} style={{ marginBlock: '24px' }}>
      <div className={s.panelHead}>
        <span className={s.eyebrow}>Interactive 3D Venture Stack</span>
        <span className={s.badge}>Click any slab or pill to inspect</span>
      </div>

      <div className={s.tabRow} role="group" aria-label="Select incubated venture">
        {BLADES.map((b, idx) => (
          <button
            key={b.slug}
            type="button"
            className={s.tabBtn}
            aria-pressed={activeIndex === idx}
            onClick={() => setActiveIndex(idx)}
          >
            0{idx + 1} · {b.name}
          </button>
        ))}
      </div>

      <div className={s.stage3DWrap}>
        <Lazy3DStage label="Interactive venture stack preview" minHeight={340}>
          <VentureStack3D activeIndex={activeIndex} onSelect={setActiveIndex} blades={BLADES} />
        </Lazy3DStage>
      </div>

      <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <span style={{ fontFamily: 'var(--font-m)', fontSize: '13px', color: 'var(--text-secondary)' }}>
          {current.name} — {current.stack}
        </span>
        <Link href={`/startups/portfolio/${current.slug}`} className="btn btn-outline btn-sm">
          Inspect {current.name} Case Study &rarr;
        </Link>
      </div>
    </div>
  );
}
