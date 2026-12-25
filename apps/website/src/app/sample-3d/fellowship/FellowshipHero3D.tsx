'use client';

import React, { useState } from 'react';
import Link from '@/components/unslop/SampleLink';
import { ArrowRight } from 'lucide-react';
import FellowshipCredential3D, { CREDENTIAL_DOCS } from '@/components/3d/FellowshipCredential3D';
import styles from '../page.module.css';

export default function FellowshipHero3D() {
  const [activeDoc, setActiveDoc] = useState(0);

  return (
    <div className={styles.heroStage}>
      <FellowshipCredential3D activeDoc={activeDoc} onSelectDoc={setActiveDoc} />

      <div className={styles.stageControls}>
        <div className={styles.tabStrip} role="tablist" aria-label="Credential packet documents">
          {CREDENTIAL_DOCS.map((doc, idx) => {
            const isActive = activeDoc === idx;
            return (
              <button
                key={doc.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveDoc(idx)}
                className={`${styles.tabTextBtn} ${
                  isActive ? styles.tabTextBtnActive : ''
                }`}
              >
                {doc.title}
              </button>
            );
          })}
        </div>
        <Link href="/verify" className={styles.quietLink}>
          Verify UUID
          <ArrowRight size={14} strokeWidth={1.5} />
        </Link>
      </div>
    </div>
  );
}
