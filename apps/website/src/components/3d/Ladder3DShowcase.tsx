'use client';

import React from 'react';
import styles from './Ladder3DShowcase.module.css';

export interface LadderStageItem {
  num: string;
  tag: string;
  title: string;
  forText: string;
  outcome: string;
}

export default function Ladder3DShowcase({
  steps,
  activeStage,
  onSelectStage,
}: {
  steps: LadderStageItem[];
  activeStage: number;
  onSelectStage: (index: number) => void;
}) {
  return (
    <div className={styles.stageWrap} aria-label="Interactive 3D ascending engineering ladder">
      <div className={styles.perspectiveStage}>
        {steps.map((step, idx) => {
          const isActive = activeStage === idx;
          const isPassed = idx < activeStage;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => onSelectStage(idx)}
              className={`${styles.rungPlate} ${isActive ? styles.rungPlateActive : ''} ${
                isPassed ? styles.rungPlatePassed : ''
              }`}
              style={
                {
                  '--step-index': idx,
                } as React.CSSProperties
              }
              aria-pressed={isActive}
            >
              <div className={styles.rungEdge} aria-hidden="true" />
              <div className={styles.rungHeader}>
                <span className={styles.rungNum}>{step.num}</span>
                <span className={styles.rungTitle}>{step.title}</span>
                <span className={styles.rungTag}>{step.tag}</span>
              </div>
              <div className={styles.rungOutcome}>Outcome: {step.outcome}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
