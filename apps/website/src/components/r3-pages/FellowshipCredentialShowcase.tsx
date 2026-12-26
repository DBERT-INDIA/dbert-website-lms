'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { CREDENTIAL_DOCS } from '@/components/3d/FellowshipCredential3D';
import { Lazy3DStage } from '@/components/3d/Lazy3DStage';
import s from './r3Pages.module.css';

const FellowshipCredential3D = dynamic(() => import('@/components/3d/FellowshipCredential3D'), { ssr: false });

export default function FellowshipCredentialShowcase() {
  const [activeDoc, setActiveDoc] = useState(0);

  return (
    <div className={s.panel} style={{ marginBlock: '24px' }}>
      <div className={s.panelHead}>
        <span className={s.eyebrow}>Interactive 3D Verified Packet</span>
        <span className={s.badge}>3-Document UUID Dossier</span>
      </div>

      <div className={s.tabRow} role="group" aria-label="Select credential document">
        {CREDENTIAL_DOCS.map((doc, idx) => (
          <button
            key={doc.id}
            type="button"
            className={s.tabBtn}
            aria-pressed={activeDoc === idx}
            onClick={() => setActiveDoc(idx)}
          >
            0{idx + 1} · {doc.title}
          </button>
        ))}
      </div>

      <div className={s.stage3DWrap}>
        <Lazy3DStage label="3-Document credential preview" minHeight={340}>
          <FellowshipCredential3D activeDoc={activeDoc} onSelectDoc={setActiveDoc} />
        </Lazy3DStage>
      </div>

      <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <span style={{ fontFamily: 'var(--font-m)', fontSize: '13px', color: 'var(--text-secondary)' }}>
          {CREDENTIAL_DOCS[activeDoc].subtitle}
        </span>
        <Link href="/verify/CERT-DBERT-2026-FSD-117" className="btn btn-outline btn-sm">
          Verify Sample Credential &rarr;
        </Link>
      </div>
    </div>
  );
}
