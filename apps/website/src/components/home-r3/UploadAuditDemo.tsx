'use client';

import React, { useRef, useState } from 'react';
import styles from './homeR3.module.css';
import { R3_SAMPLE_BYTES, R3_UPLOAD_STEPS } from './r3Data';
import { ArrowIcon, OutIcon } from './R3Icons';

export default function UploadAuditDemo() {
  const [stepIdx, setStepIdx] = useState(0);
  const liveBoxRef = useRef<HTMLDivElement | null>(null);
  const current = R3_UPLOAD_STEPS[stepIdx];

  const handleAdvance = () => {
    const next = (stepIdx + 1) % R3_UPLOAD_STEPS.length;
    setStepIdx(next);
    if (liveBoxRef.current?.animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      liveBoxRef.current.animate(
        [
          { opacity: 0.38, transform: 'translateY(7px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 420, easing: 'cubic-bezier(.2,.65,.25,1)' }
      );
    }
  };

  return (
    <section className={`${styles.case} ${styles.shell}`} id="work" aria-labelledby="work-title">
      <div className={styles.casecopy}>
        <div className={styles.overline}>Inside a code review</div>
        <h2 className={styles.focus} id="work-title">
          Can we still read the whole file?
        </h2>
        <p className={styles.note}>
          When you upload a document, the portal reads the first few bytes to check the file type. But what if the next
          step starts reading where that check stopped?
        </p>
        <p>A developer added a test for exactly that on DBERT’s internship portal. Walk through a simplified example.</p>
        <a
          className={styles.textlink}
          href="https://github.com/DBERT-INDIA/Internshipportal/pull/16"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>Read the merged change on GitHub</span>
          <OutIcon className={styles.ico} />
        </a>
      </div>

      <div className={styles.experiment}>
        <div className={styles.expheader}>
          <span>
            <i />
            Upload test
          </span>
          <span id="step">{current.stepText}</span>
        </div>
        <div className={styles.scan}>
          <div className={styles.scantitle}>
            sample.pdf<span>Bytes 0–7</span>
          </div>
          <div className={styles.cells} aria-hidden="true">
            {R3_SAMPLE_BYTES.map((byte, idx) => (
              <span key={idx} className={current.highlightFirstFour && idx < 4 ? styles.read : undefined}>
                {byte}
              </span>
            ))}
            <b
              id="cursor"
              className={styles.cursor}
              style={{ transform: `translateX(${current.cursorOffsetPct}%)` }}
            >
              ↑
            </b>
          </div>
        </div>
        <div ref={liveBoxRef} aria-live="polite" aria-atomic="true">
          <h3 id="example-title">{current.title}</h3>
          <p id="example-desc">{current.desc}</p>
        </div>
        <button type="button" className={styles.advance} id="advance" onClick={handleAdvance}>
          <span>{current.button}</span>
          <ArrowIcon className={styles.ico} />
        </button>
      </div>
    </section>
  );
}
