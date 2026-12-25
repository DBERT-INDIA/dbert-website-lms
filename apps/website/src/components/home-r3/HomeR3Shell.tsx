'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import styles from './homeR3.module.css';
import { AudienceKind } from './r3Data';
import HeroMotionStage from './HeroMotionStage';
import StudioCardsSection from './StudioCardsSection';
import UploadAuditDemo from './UploadAuditDemo';
import AudienceSelectorSection from './AudienceSelectorSection';
import VenturesGallery from './VenturesGallery';
import FounderAboutSection from './FounderAboutSection';
import ClosingCtaSection from './ClosingCtaSection';
import HomeEcosystemSections from './HomeEcosystemSections';

export default function HomeR3Shell() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [audience, setAudience] = useState<AudienceKind>('founder');
  const [hydrated, setHydrated] = useState(false);
  const [isMoving, setIsMoving] = useState(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const targets = root.querySelectorAll(
      `.${styles.focus}, .${styles.note}, .${styles.rise}, .${styles.experiment}, .${styles.sheet}, .${styles.overline}`
    );

    setHydrated(true);
    setIsMoving(!reduce.matches);

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add(styles.seen));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.seen);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -5% 0px', threshold: 0.035 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleRunChange = useCallback((running: boolean) => {
    setHydrated(true);
    setIsMoving(running);
  }, []);

  const selectFounder = useCallback(() => setAudience('founder'), []);
  const selectLearner = useCallback(() => setAudience('learner'), []);

  const motionClass = !hydrated ? '' : isMoving ? styles.moving : styles.paused;

  return (
    <div ref={rootRef} id="r3-home" className={`${styles.r3Root} ${motionClass}`}>
      <HeroMotionStage onRunChange={handleRunChange} />
      <div className={styles.content}>
        <StudioCardsSection
          onSelectLearner={selectLearner}
          onSelectFounder={selectFounder}
          isMoving={isMoving}
        />
        <UploadAuditDemo />
        <AudienceSelectorSection
          audience={audience}
          onAudienceChange={setAudience}
          isMoving={isMoving}
        />
        <VenturesGallery isMoving={isMoving} />
        <FounderAboutSection />
        <ClosingCtaSection />
        <HomeEcosystemSections />
      </div>
    </div>
  );
}
