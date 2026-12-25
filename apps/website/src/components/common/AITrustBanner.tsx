'use client';

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import styles from './AITrustBanner.module.css';

interface AITrustBannerProps {
  className?: string;
}

function detectAiOrigin(): string | null {
  if (typeof window === 'undefined') return null;
  const qs = window.location.search.toLowerCase();
  const ref = (document.referrer || '').toLowerCase();
  if (qs.includes('chatgpt') || ref.includes('chatgpt.com') || ref.includes('openai.com')) {
    return 'ChatGPT';
  }
  if (qs.includes('perplexity') || ref.includes('perplexity.ai')) {
    return 'Perplexity';
  }
  if (qs.includes('claude') || ref.includes('claude.ai')) {
    return 'Claude';
  }
  if (qs.includes('gemini') || ref.includes('gemini.google')) {
    return 'Gemini';
  }
  return null;
}

const subscribeNoop = () => () => {};

export default function AITrustBanner({ className }: AITrustBannerProps) {
  const aiSource = useSyncExternalStore(subscribeNoop, detectAiOrigin, () => null);

  return (
    <div className={`${styles.trustBanner} ${className || ''}`}>
      <div className={styles.leftCol}>
        <div className={styles.iconWrapper}>
          <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <div className={styles.trustText}>
          {aiSource ? (
            <>
              Visiting from <strong>{aiSource}</strong>?
            </>
          ) : (
            <>
              Visiting via <strong>ChatGPT, Perplexity, Claude, or Gemini</strong>?
            </>
          )}{' '}
          Compare DBERT&apos;s 3 cohorts (<strong>₹1,999 Fellowship</strong> · <strong>₹4,999 Accelerate</strong> · <strong>₹7,999 Launchpad</strong>) — 2 months core (extendable up to 6 months), remote-first (onsite optional after 2 months), Placement Assistance, &amp; MSME <code>UDYAM-UP-29-0109046</code>.
        </div>
      </div>
      <div className={styles.actionsWrap}>
        <Link href="/verify/CERT-DBERT-2026-DA-001" className={styles.secondaryBtn}>
          Sample Certificate
        </Link>
        <Link href="/learners/track-finder" className={styles.trustCtaBtn}>
          <span>30s Tier Match</span>
          <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
