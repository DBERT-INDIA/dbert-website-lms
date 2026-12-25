'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './homeR3.module.css';
import { ArrowIcon, BookIcon, BriefcaseIcon, CubeIcon, DataIcon, OutIcon } from './R3Icons';

interface StudioCardsSectionProps {
  onSelectLearner: () => void;
  onSelectFounder: () => void;
  isMoving: boolean;
}

export default function StudioCardsSection({
  onSelectLearner,
  onSelectFounder,
  isMoving,
}: StudioCardsSectionProps) {
  const slotsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const smooth = (x: number) => x * x * (3 - 2 * x);
    const clamp = (x: number) => Math.max(0, Math.min(1, x));

    let raf = 0;
    const updateTilt = () => {
      raf = 0;
      const h = window.innerHeight || 800;
      const small = window.innerWidth <= 740;
      slotsRef.current.forEach((slot, i) => {
        if (!slot) return;
        const card = slot.firstElementChild as HTMLElement | null;
        if (!card) return;
        const top = slot.getBoundingClientRect().top;
        const f = isMoving && !slot.matches(':focus-within') ? smooth(clamp((top - h * 0.5) / (h * 0.55))) : 0;
        card.style.transform =
          f > 0
            ? `translate3d(${f * (small ? 34 : 66)}px,${f * (small ? 26 : 42)}px,0) rotate(${f * (i % 2 ? 15 : 11)}deg) rotateX(${-9 * f}deg)`
            : 'none';
      });
    };

    const scheduleTilt = () => {
      if (!raf) raf = window.requestAnimationFrame(updateTilt);
    };

    updateTilt();
    window.addEventListener('scroll', scheduleTilt, { passive: true });
    window.addEventListener('resize', scheduleTilt);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', scheduleTilt);
      window.removeEventListener('resize', scheduleTilt);
    };
  }, [isMoving]);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMoving) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="studio" className={`${styles.studio} ${styles.shell}`} aria-labelledby="studio-title">
      <div className={styles.introcard}>
        <div className={styles.overline}>The studio</div>
        <h2 className={styles.focus} id="studio-title">
          What brings you
          <br /> to DBERT?
        </h2>
        <p className={styles.note}>
          You can join a project to learn, bring us a product idea or browse open roles. Applying for a job is free.
        </p>
        <a className={styles.textlink} href="#ventures">
          <span>See our projects</span>
          <ArrowIcon className={`${styles.ico} ${styles.down}`} />
        </a>
      </div>

      <div className={styles.features}>
        <div
          className={styles.slot}
          ref={(el) => {
            slotsRef.current[0] = el;
          }}
          onPointerMove={handleCardPointerMove}
        >
          <a
            className={styles.feature}
            href="#programmes"
            data-learn="true"
            onClick={() => onSelectLearner()}
          >
            <div className={styles.frame}>
              <BookIcon className={styles.ico} />
            </div>
            <h3>Learn with a mentor</h3>
            <p>Choose a subject, try a task and see how an engineer would review your work.</p>
            <div className={styles.featureFooter}>
              <span>Compare programmes</span>
              <ArrowIcon className={styles.ico} />
            </div>
          </a>
        </div>

        <div
          className={styles.slot}
          ref={(el) => {
            slotsRef.current[1] = el;
          }}
          onPointerMove={handleCardPointerMove}
        >
          <a
            className={styles.feature}
            href="#programmes"
            data-founder="true"
            onClick={() => onSelectFounder()}
          >
            <div className={styles.frame}>
              <CubeIcon className={styles.ico} />
            </div>
            <h3>Build a product</h3>
            <p>Decide what to test with your first users and how an equity agreement could work.</p>
            <div className={styles.featureFooter}>
              <span>Explore incubation</span>
              <ArrowIcon className={styles.ico} />
            </div>
          </a>
        </div>

        <div
          className={styles.slot}
          ref={(el) => {
            slotsRef.current[2] = el;
          }}
          onPointerMove={handleCardPointerMove}
        >
          <Link className={styles.feature} href="/ai-solutions/products">
            <div className={styles.frame}>
              <DataIcon className={styles.ico} />
            </div>
            <h3>Find software for work</h3>
            <p>Explore tools for document processing, private search, hiring and training.</p>
            <div className={styles.featureFooter}>
              <span>Browse products</span>
              <OutIcon className={styles.ico} />
            </div>
          </Link>
        </div>

        <div
          className={styles.slot}
          ref={(el) => {
            slotsRef.current[3] = el;
          }}
          onPointerMove={handleCardPointerMove}
        >
          <a className={styles.feature} href="https://lms.dbert.in/internships" target="_blank" rel="noopener noreferrer">
            <div className={styles.frame}>
              <BriefcaseIcon className={styles.ico} />
            </div>
            <h3>Find an internship</h3>
            <p>Search jobs and internships from other employers. No course enrolment required.</p>
            <div className={styles.featureFooter}>
              <span>See free openings</span>
              <OutIcon className={styles.ico} />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
