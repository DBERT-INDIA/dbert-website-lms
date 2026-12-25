'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import styles from './homeR3.module.css';
import {
  AudienceKind,
  LearnerTrackId,
  R3_SUBJECTS,
  R3_TRACKS,
  resolveLearnerHref,
} from './r3Data';
import { OutIcon } from './R3Icons';
import FounderBriefForm from './FounderBriefForm';
import { trackEvent } from '@/lib/analytics';

interface AudienceSelectorSectionProps {
  audience: AudienceKind;
  onAudienceChange: (next: AudienceKind) => void;
  isMoving: boolean;
}

export default function AudienceSelectorSection({
  audience,
  onAudienceChange,
  isMoving,
}: AudienceSelectorSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const starsRef = useRef<HTMLCanvasElement | null>(null);
  const descRef = useRef<HTMLParagraphElement | null>(null);

  const [track, setTrack] = useState<LearnerTrackId>('fellowship');
  const [subject, setSubject] = useState('');

  useEffect(() => {
    const section = sectionRef.current;
    const stars = starsRef.current;
    if (!section || !stars) return;
    const sky = stars.getContext('2d');
    if (!sky) return;

    const { sin, PI, min } = Math;
    const TAU = 2 * PI;
    let seed = 481516;
    const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
    const dust = Array.from({ length: 1520 }, () => [rand(), rand(), rand(), rand(), rand()]);

    let sw = 0;
    let sh = 0;
    let small = false;
    let frame = 0;
    let last = 0;
    let time = 0;
    let onSky = false;

    const fit = () => {
      const r = stars.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = min(window.devicePixelRatio || 1, 1.6, 2000 / r.width);
      stars.width = Math.round(r.width * dpr);
      stars.height = Math.round(r.height * dpr);
      sky.setTransform(dpr, 0, 0, dpr, 0, 0);
      sw = r.width;
      sh = r.height;
      small = sw <= 740;
    };

    const drawStars = () => {
      if (!sw || !sh) return;
      sky.clearRect(0, 0, sw, sh);
      sky.fillStyle = '#d4ecfc';
      const count = small ? 540 : 1520;
      for (let k = 0; k < count; k++) {
        const [u, v, r, a, b] = dust[k];
        const x = (u + time * 0.004 * r) % 1;
        const y = (v + time * 0.012 * (a + 0.35)) % 1;
        const s = 0.4 + 1.9 * r * r;
        sky.globalAlpha = (0.08 + 0.38 * b) * (0.7 + 0.3 * sin(a * TAU + time * 1.6)) * sin(y * PI);
        sky.fillRect(x * sw, y * sh + 15 * sin(9 * u + time * 0.72), s, s);
      }
      sky.globalAlpha = 1;
    };

    const play = () => {
      if (isMoving && !frame && !document.hidden && onSky) {
        last = 0;
        frame = window.requestAnimationFrame(tick);
      }
    };

    function tick(now: number) {
      frame = 0;
      if (!isMoving || document.hidden || !onSky) return;
      if (!last || now - last >= (small ? 31 : 20)) {
        const elapsed = last ? min(0.35, (now - last) * 0.001) : 0.016;
        const d = min(0.09, elapsed);
        last = now;
        time += d;
        drawStars();
      }
      frame = window.requestAnimationFrame(tick);
    }

    const syncVisibility = () => {
      const zone = stars.getBoundingClientRect();
      const h = window.innerHeight || 800;
      onSky = zone.bottom > 0 && zone.top < h;
      if (!isMoving && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      play();
    };

    let ro: ResizeObserver | null = null;
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(() => {
        fit();
        drawStars();
      });
      ro.observe(section);
    }

    fit();
    drawStars();
    syncVisibility();

    window.addEventListener('scroll', syncVisibility, { passive: true });
    window.addEventListener('resize', fit);
    window.addEventListener('focus', play);
    document.addEventListener('visibilitychange', play);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      ro?.disconnect();
      window.removeEventListener('scroll', syncVisibility);
      window.removeEventListener('resize', fit);
      window.removeEventListener('focus', play);
      document.removeEventListener('visibilitychange', play);
    };
  }, [isMoving]);

  const pulseDescription = () => {
    if (isMoving && descRef.current?.animate) {
      descRef.current.animate(
        [
          { opacity: 0.38, transform: 'translateY(7px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 420, easing: 'cubic-bezier(.2,.65,.25,1)' }
      );
    }
  };

  const isFounder = audience === 'founder';
  const activeTrack = R3_TRACKS[track];
  const ctaHref = isFounder ? '/startups' : resolveLearnerHref(track, subject);
  const ctaLabel = isFounder
    ? 'Explore startup incubation'
    : subject
      ? 'View the subject'
      : activeTrack.ctaLabel;

  return (
    <section
      ref={sectionRef}
      id="programmes"
      className={styles.choice}
      aria-labelledby={isFounder ? 'founder-title' : 'choice-heading'}
    >
      <canvas ref={starsRef} id="stars" className={styles.starsCanvas} aria-hidden="true" />
      <div className={`${styles.shell} ${styles.options}`}>
        <div className={styles.switch} role="group" aria-label="Who are you?">
          <button
            type="button"
            data-aim="founder"
            aria-pressed={isFounder}
            onClick={() => onAudienceChange('founder')}
          >
            For founders
          </button>
          <button
            type="button"
            data-aim="learner"
            aria-pressed={!isFounder}
            onClick={() => onAudienceChange('learner')}
          >
            For learners
          </button>
        </div>

        <div id="founding" hidden={!isFounder}>
          <h2 className={styles.focus} id="founder-title">
            What would you build first?
          </h2>
          <p className={styles.foundingLead}>
            Start with one person who has the problem. Describe what they do today, where they get stuck and the
            smallest change you could test with them.
          </p>
          <ol className={styles.stepsList}>
            <li>Identify the first user</li>
            <li>Agree on a milestone</li>
            <li>Review ownership and costs</li>
          </ol>
          <p className={styles.terms}>
            DBERT considers engineering work in exchange for equity. The scope and ownership terms depend on the
            agreement. <Link href="/startups/services/equity">Explore the equity model</Link>
          </p>
          <FounderBriefForm />
        </div>

        <div id="learning" hidden={isFounder}>
          <h2 className={styles.focus} id="choice-heading">
            Choose a programme
          </h2>
          <div className={styles.tracks} role="group" aria-label="Select a programme">
            {(['launchpad', 'accelerate', 'fellowship'] as LearnerTrackId[]).map((t) => (
              <button
                key={t}
                type="button"
                data-track={t}
                aria-pressed={track === t}
                onClick={() => {
                  setTrack(t);
                  pulseDescription();
                }}
              >
                {R3_TRACKS[t].label}
              </button>
            ))}
          </div>

          <div aria-live="polite" id="learner-info">
            <p ref={descRef} id="track-desc" className={styles.trackDesc}>
              {activeTrack.description}
            </p>
            <div className={`${styles.nums} ${styles.rise}`}>
              <div>
                <strong id="price">{activeTrack.fee}</strong>
                <span>Programme fee</span>
              </div>
              <div>
                <strong>{activeTrack.duration}</strong>
                <span>Weeks</span>
              </div>
              <div>
                <strong>{activeTrack.subjectsCount}</strong>
                <span>Subjects</span>
              </div>
              <div>
                <strong>{activeTrack.format}</strong>
                <span>Learning format</span>
              </div>
            </div>
            <p className={styles.terms}>
              <span id="terms">{activeTrack.terms}</span>{' '}
              <Link href="/refund">Refund policy</Link>
            </p>
          </div>

          <label className={styles.subject}>
            <span>Subject</span>
            <select
              id="subject"
              value={subject}
              onChange={(e) => {
                setSubject(e.target.value);
                pulseDescription();
              }}
            >
              <option value="">All subjects</option>
              {R3_SUBJECTS.map((opt) => (
                <option key={opt.slug} value={opt.slug}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <Link
          className={`${styles.cta} ${styles.programmeCta}`}
          id="programme-link"
          href={ctaHref}
          onClick={() =>
            trackEvent('cta_click', {
              location: 'homepage_programmes',
              audience,
              track: isFounder ? 'incubation' : track,
              destination: ctaHref,
            })
          }
        >
          <span>{ctaLabel}</span>
          <OutIcon className={styles.ico} />
        </Link>
      </div>
    </section>
  );
}
