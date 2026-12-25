'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import DossierSlab3D, { VERIFIED_SAMPLES } from '@/components/3d/DossierSlab3D';
import s from './r3Pages.module.css';

export default function DossierSlabShowcase({
  onSelectCertId,
}: {
  onSelectCertId?: (certId: string) => void;
}) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = VERIFIED_SAMPLES[selectedIndex];

  return (
    <div className={s.panel} style={{ marginBottom: '28px' }}>
      <div className={s.panelHead}>
        <span className={s.eyebrow}>P089 · Cryptographic 3D Credential Plaque</span>
        <span className={s.badge}>SHA-256 Registry Preview</span>
      </div>

      <div className={s.tabRow} role="group" aria-label="Select sample verified credential">
        {VERIFIED_SAMPLES.map((sample, idx) => (
          <button
            key={sample.certId}
            type="button"
            className={s.tabBtn}
            aria-pressed={selectedIndex === idx}
            onClick={() => setSelectedIndex(idx)}
          >
            {sample.holderName} · {sample.score}/100
          </button>
        ))}
      </div>

      <div className={s.stage3DWrap}>
        <DossierSlab3D selectedIndex={selectedIndex} />
      </div>

      <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <span style={{ fontFamily: 'var(--font-m)', fontSize: '13px', color: '#c3cdca' }}>
          {active.certId} · {active.domain} · {active.prs} merged PRs
        </span>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {onSelectCertId && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onSelectCertId(active.certId)}
            >
              Verify {active.certId} Now
            </button>
          )}
          <Link href={`/verify/${active.certId}`} className="btn btn-outline btn-sm">
            Open Full Dossier &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
