'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ADSENSE_CLIENT, isValidAdClient, isValidAdSlot } from '@/lib/adsense';
import { isAdSenseAllowedPath } from '@/components/ads/AdSenseHeadGuard';
import styles from './AdSenseSlot.module.css';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export type AdSenseVariant = 'banner' | 'in-article' | 'card';

export interface AdSenseSlotProps {
  slotId?: string;
  variant?: AdSenseVariant;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'fluid';
  responsive?: boolean;
  className?: string;
}

export default function AdSenseSlot({
  slotId,
  variant = 'banner',
  format,
  responsive = true,
  className = '',
}: AdSenseSlotProps) {
  const pathname = usePathname();
  const insRef = useRef<HTMLModElement | null>(null);
  const [unfilled, setUnfilled] = useState(false);

  const clientValid = isValidAdClient(ADSENSE_CLIENT);
  const slotValid = isValidAdSlot(slotId);
  const allowedRoute = isAdSenseAllowedPath(pathname);

  useEffect(() => {
    if (!clientValid || !slotValid || !allowedRoute) return;
    const insEl = insRef.current;
    if (!insEl) return;

    // Guard against React StrictMode double-push on the same <ins> element
    if (!insEl.getAttribute('data-adsbygoogle-status')) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // AdSense script not yet ready or blocked by browser privacy extension
      }
    }

    if (insEl.getAttribute('data-ad-status') === 'unfilled') {
      setUnfilled(true);
      return;
    }

    const observer = new MutationObserver(() => {
      if (insEl.getAttribute('data-ad-status') === 'unfilled') {
        setUnfilled(true);
      }
    });
    observer.observe(insEl, {
      attributes: true,
      attributeFilter: ['data-ad-status'],
    });

    return () => observer.disconnect();
  }, [clientValid, slotValid, slotId, allowedRoute]);

  if (!clientValid || !slotValid || !allowedRoute) {
    return null;
  }

  const isCard = variant === 'card';
  const isInArticle = variant === 'in-article';

  const containerClass = isCard
    ? `card ${styles.adCardContainer} ${className}`.trim()
    : isInArticle
      ? `${styles.adContainer} ${styles.adInArticleContainer} ${className}`.trim()
      : `${styles.adContainer} ${className}`.trim();

  const resolvedFormat = isInArticle ? 'fluid' : (format || 'auto');

  const insStyle: React.CSSProperties = isCard
    ? { display: 'inline-block', width: '300px', height: '250px', maxWidth: '100%' }
    : isInArticle
      ? { display: 'block', textAlign: 'center', width: '100%' }
      : { display: 'block', width: '100%', minHeight: '90px' };

  return (
    <aside
      className={containerClass}
      aria-label="Advertisement"
      style={unfilled ? { display: 'none' } : undefined}
    >
      <div className={styles.adHeader}>
        <span className={styles.adTag}>Advertisement</span>
      </div>
      <div className={isCard ? styles.adCardBody : styles.adBody}>
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={insStyle}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slotId}
          {...(isInArticle ? { 'data-ad-layout': 'in-article' } : {})}
          {...(!isCard ? { 'data-ad-format': resolvedFormat } : {})}
          {...(!isCard && !isInArticle
            ? { 'data-full-width-responsive': responsive ? 'true' : 'false' }
            : {})}
        />
      </div>
    </aside>
  );
}
