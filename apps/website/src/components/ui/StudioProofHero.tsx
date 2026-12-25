'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './StudioProofHero.module.css';

interface VerifiedDossierSample {
  certId: string;
  holderName: string;
  domain: string;
  score: number;
  verifyUrl: string;
}

const VERIFIED_SAMPLES: VerifiedDossierSample[] = [
  {
    certId: 'CERT-DBERT-2026-DA-001',
    holderName: 'Kushal Agarwal',
    domain: 'Data Analyst',
    score: 84,
    verifyUrl: '/verify/CERT-DBERT-2026-DA-001',
  },
  {
    certId: 'CERT-DBERT-2026-FSD-008',
    holderName: 'Yogesh',
    domain: 'Full Stack Development',
    score: 83,
    verifyUrl: '/verify/CERT-DBERT-2026-FSD-008',
  },
  {
    certId: 'CERT-DBERT-2026-AIML-016',
    holderName: 'Priyanshu Kalondia',
    domain: 'AI & Machine Learning',
    score: 83,
    verifyUrl: '/verify/CERT-DBERT-2026-AIML-016',
  },
];

const SPRINT_BARS = [
  { month: 'Jun', height: 32, y: 64, current: false },
  { month: 'Jul', height: 42, y: 54, current: false },
  { month: 'Aug', height: 50, y: 46, current: false },
  { month: 'Sep', height: 58, y: 38, current: false },
  { month: 'Oct', height: 64, y: 32, current: false },
  { month: 'Nov', height: 78, y: 18, current: true },
];

export default function StudioProofHero() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = VERIFIED_SAMPLES[selectedIndex] ?? VERIFIED_SAMPLES[0];

  return (
    <aside className={styles.artifact} aria-label="Verified engineering dossier preview">
      <div className={styles.inner}>
        <div className={styles.head}>
          <div>
            <div className={styles.title}>Fellowship rubric &amp; PR throughput</div>
            <div className={styles.sub}>Verified repository cohorts · 2026</div>
          </div>
          <span className={styles.regCode}>UDYAM-UP-29-0109046</span>
        </div>

        <div className={styles.chartWrap}>
          <div className={styles.chartLegend}>
            <span>Merged PRs per sprint</span>
            <span className={styles.chartAccent}>Nov cohort · 35 merged</span>
          </div>
          <svg
            viewBox="0 0 420 120"
            width="100%"
            height="120"
            role="img"
            aria-label="Bar comparison of merged pull requests across recent sprints"
          >
            <line x1="0" y1="24" x2="420" y2="24" className={styles.gridLine} />
            <line x1="0" y1="60" x2="420" y2="60" className={styles.gridLine} />
            <line x1="0" y1="96" x2="420" y2="96" className={styles.gridLine} />
            {SPRINT_BARS.map((bar, idx) => {
              const x = 18 + idx * 64;
              const width = bar.current ? 44 : 38;
              const labelX = x + width / 2;
              return (
                <g key={bar.month}>
                  <rect
                    x={x}
                    y={bar.y}
                    width={width}
                    height={bar.height}
                    rx="4"
                    className={bar.current ? styles.barAccent : styles.barMuted}
                  />
                  <text
                    x={labelX}
                    y="114"
                    textAnchor="middle"
                    className={bar.current ? styles.axisLabelAccent : styles.axisLabel}
                  >
                    {bar.month}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className={styles.credPlate}>
          <div className={styles.credTop}>
            <span className={styles.credId}>{current.certId}</span>
            <span className={styles.credStatus}>Verified</span>
          </div>

          <div className={styles.credHolder}>
            <div>
              <div className={styles.credName}>{current.holderName}</div>
              <div className={styles.credDomain}>{current.domain}</div>
            </div>
            <div className={styles.credScore}>{current.score} / 100</div>
          </div>

          <div className={styles.credSwitcher} role="group" aria-label="Sample verified credentials">
            {VERIFIED_SAMPLES.map((sample, idx) => (
              <button
                key={sample.certId}
                type="button"
                className={styles.credBtn}
                aria-pressed={idx === selectedIndex}
                onClick={() => setSelectedIndex(idx)}
              >
                {sample.holderName}
              </button>
            ))}
            <Link href={current.verifyUrl} className={styles.credLink}>
              Open dossier →
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}
