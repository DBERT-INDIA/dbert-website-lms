'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export type TelemetryEventType =
  | 'first_touch'
  | 'page_view'
  | 'qualified_dwell'
  | 'enrollment_cta_click'
  | 'application_started'
  | 'lead_submitted';

export interface TrafficAttributionData {
  schemaVersion: 2;
  eventId: string;
  landingPage: string;
  referrerDomain: string;
  channel: 'ai_search' | 'organic_search' | 'whatsapp' | 'linkedin' | 'internal' | 'unknown_or_no_referrer' | 'referral';
  aiSource?: string;
  sessionChannel: 'ai_search' | 'organic_search' | 'whatsapp' | 'linkedin' | 'internal' | 'unknown_or_no_referrer' | 'referral';
  sessionAiSource?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  refCode?: string;
  device: 'Mobile' | 'Tablet' | 'Desktop';
  screenRes: string;
  timestamp: string;
  eventType: TelemetryEventType;
  sessionId: string;
  dwellSeconds?: number;
  ctaCode?: string;
}

function createEventId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function getOrCreateSessionId(): string {
  const KEY = 'dbert_sid_v1';
  const COOKIE_KEY = 'dbert_sid';
  let sid = sessionStorage.getItem(KEY);
  if (!sid && typeof document !== 'undefined') {
    const match = document.cookie.match(/(?:^|;\s*)dbert_sid=([^;]+)/);
    if (match?.[1]) sid = decodeURIComponent(match[1]);
  }
  if (!sid) {
    sid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
  sessionStorage.setItem(KEY, sid);
  if (typeof document !== 'undefined') {
    const isDbertDomain = window.location.hostname.includes('dbert.in');
    const domainAttr = isDbertDomain ? ';domain=.dbert.in' : '';
    const secureAttr = window.location.protocol === 'https:' ? ';Secure' : '';
    document.cookie = `${COOKIE_KEY}=${encodeURIComponent(sid)};max-age=2592000;path=/${domainAttr};SameSite=Lax${secureAttr}`;
  }
  return sid;
}

function sendBeaconSafe(data: TrafficAttributionData) {
  const payload = JSON.stringify(data);
  if (navigator.sendBeacon) {
    const blob = new Blob([payload], { type: 'application/json' });
    navigator.sendBeacon('/api/telemetry/traffic', blob);
  } else {
    fetch('/api/telemetry/traffic', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  }
}

function classifyVisitSource(referrerDomain: string, utmSource: string) {
  let channel: TrafficAttributionData['sessionChannel'] = 'unknown_or_no_referrer';
  let aiSource: string | undefined = undefined;

  if (
    referrerDomain.includes('chatgpt.com') ||
    referrerDomain.includes('openai.com') ||
    utmSource.includes('chatgpt')
  ) {
    channel = 'ai_search';
    aiSource = 'ChatGPT';
  } else if (referrerDomain.includes('perplexity.ai') || utmSource.includes('perplexity')) {
    channel = 'ai_search';
    aiSource = 'Perplexity';
  } else if (
    referrerDomain.includes('claude.ai') ||
    referrerDomain.includes('anthropic.com') ||
    utmSource.includes('claude')
  ) {
    channel = 'ai_search';
    aiSource = 'Claude';
  } else if (referrerDomain.includes('gemini.google.com') || utmSource.includes('gemini')) {
    channel = 'ai_search';
    aiSource = 'Gemini';
  } else if (referrerDomain.includes('copilot.microsoft.com') || utmSource.includes('copilot')) {
    channel = 'ai_search';
    aiSource = 'Copilot';
  } else if (
    utmSource === 'whatsapp' ||
    referrerDomain.includes('whatsapp') ||
    referrerDomain.includes('wa.me')
  ) {
    channel = 'whatsapp';
  } else if (
    utmSource === 'linkedin' ||
    referrerDomain.includes('linkedin.com') ||
    referrerDomain.includes('lnkd.in')
  ) {
    channel = 'linkedin';
  } else if (
    referrerDomain.includes('google.') ||
    referrerDomain.includes('bing.') ||
    referrerDomain.includes('duckduckgo.') ||
    referrerDomain.includes('yahoo.') ||
    referrerDomain.includes('ecosia.')
  ) {
    channel = 'organic_search';
  } else if (
    // Legacy retired domain (301 redirect to dbert.in) treated as internal traffic
    referrerDomain.includes('dbert.in') ||
    referrerDomain.includes('dbert.online')
  ) {
    channel = 'internal';
  } else if (referrerDomain) {
    channel = 'referral';
  }

  return { channel, aiSource };
}

function deriveCtaCode(target: HTMLElement | null): string | null {
  if (!target) return null;
  const el = target.closest('a, button') as HTMLElement | null;
  if (!el) return null;
  const explicit = el.getAttribute('data-cta-code');
  if (explicit) return explicit.slice(0, 60);
  const href = el.getAttribute('href') || '';
  if (href.includes('/enroll/1999')) return 'cta_enroll_1999';
  if (href.includes('lms.dbert.in/apply')) return 'cta_lms_apply';
  if (href.includes('lms.dbert.in/program')) return 'cta_lms_program';
  if (href.includes('/verify/directory')) return 'cta_verify_directory';
  if (href.includes('/learners/courses')) return 'cta_learners_courses';
  return null;
}

export default function TrafficAttributionTracker() {
  const pathname = usePathname();
  const visibleStartedAtRef = useRef<number>(0);
  const accumulatedVisibleMsRef = useRef<number>(0);
  const dwellSentRef = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    visibleStartedAtRef.current = document.visibilityState === 'visible' ? Date.now() : 0;
    accumulatedVisibleMsRef.current = 0;
    dwellSentRef.current = false;

    try {
      const STORAGE_KEY = 'dbert_first_touch_v1';
      const SESSION_TOUCH_KEY = 'dbert_session_touch_v2';
      const COOKIE_NAME = 'dbert_ft';
      const sessionId = getOrCreateSessionId();

      const ua = navigator.userAgent || '';
      let device: 'Mobile' | 'Tablet' | 'Desktop' = 'Desktop';
      if (/Tablet|iPad/i.test(ua)) {
        device = 'Tablet';
      } else if (/Mobile|Android|iPhone|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(ua)) {
        device = 'Mobile';
      }

      const rawReferrer = document.referrer || '';
      let referrerDomain = '';
      try {
        if (rawReferrer) {
          referrerDomain = new URL(rawReferrer).hostname.toLowerCase();
        }
      } catch {
        referrerDomain = '';
      }

      const urlParams = new URLSearchParams(window.location.search);
      const utmSource = (urlParams.get('utm_source') || '').toLowerCase();
      const utmMedium = (urlParams.get('utm_medium') || '').toLowerCase();
      const utmCampaign = (urlParams.get('utm_campaign') || '').toLowerCase();
      const refCode = urlParams.get('ref') || '';

      const detected = classifyVisitSource(referrerDomain, utmSource);
      const screenRes = `${window.screen?.width || 0}x${window.screen?.height || 0}`;
      // Strip arbitrary query parameters to avoid persisting sensitive values
      const canonicalPath = window.location.pathname || '/';

      let firstTouchObj: Partial<TrafficAttributionData> | null = null;
      const existingFirstTouch = localStorage.getItem(STORAGE_KEY);
      if (existingFirstTouch) {
        try {
          firstTouchObj = JSON.parse(existingFirstTouch);
        } catch {
          firstTouchObj = null;
        }
      }

      let sessionTouchObj: { channel?: TrafficAttributionData['sessionChannel']; aiSource?: string } | null = null;
      const existingSessionTouch = sessionStorage.getItem(SESSION_TOUCH_KEY);
      if (existingSessionTouch) {
        try {
          sessionTouchObj = JSON.parse(existingSessionTouch);
        } catch {
          sessionTouchObj = null;
        }
      }
      if (!sessionTouchObj || (detected.channel !== 'unknown_or_no_referrer' && detected.channel !== 'internal')) {
        sessionTouchObj = { channel: detected.channel, aiSource: detected.aiSource };
        sessionStorage.setItem(SESSION_TOUCH_KEY, JSON.stringify(sessionTouchObj));
      }

      const basePayload: Omit<TrafficAttributionData, 'eventId' | 'eventType' | 'timestamp'> = {
        schemaVersion: 2,
        landingPage: canonicalPath,
        referrerDomain,
        channel: (firstTouchObj?.channel as TrafficAttributionData['channel']) || detected.channel,
        aiSource: firstTouchObj?.aiSource || detected.aiSource,
        sessionChannel: sessionTouchObj.channel || detected.channel,
        sessionAiSource: sessionTouchObj.aiSource || detected.aiSource,
        utmSource: utmSource || firstTouchObj?.utmSource || undefined,
        utmMedium: utmMedium || firstTouchObj?.utmMedium || undefined,
        utmCampaign: utmCampaign || firstTouchObj?.utmCampaign || undefined,
        refCode: refCode || firstTouchObj?.refCode || undefined,
        device,
        screenRes,
        sessionId,
      };

      if (!existingFirstTouch) {
        const firstPayload: TrafficAttributionData = {
          ...basePayload,
          eventId: createEventId(),
          eventType: 'first_touch',
          timestamp: new Date().toISOString(),
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(firstPayload));
        const isDbertDomain = window.location.hostname.includes('dbert.in');
        const domainAttr = isDbertDomain ? ';domain=.dbert.in' : '';
        const cookieVal = encodeURIComponent(
          JSON.stringify({
            lp: canonicalPath.substring(0, 80),
            ch: detected.channel,
            ai: detected.aiSource,
            dev: device,
            ref: refCode || undefined,
            ts: Date.now(),
          })
        );
        const secureAttr = window.location.protocol === 'https:' ? ';Secure' : '';
        document.cookie = `${COOKIE_NAME}=${cookieVal};max-age=2592000;path=/${domainAttr};SameSite=Lax${secureAttr}`;
        sendBeaconSafe(firstPayload);
      } else {
        sendBeaconSafe({
          ...basePayload,
          eventId: createEventId(),
          eventType: 'page_view',
          timestamp: new Date().toISOString(),
        });
      }

      const flushDwellOnce = () => {
        if (dwellSentRef.current) return;
        const activeMs =
          visibleStartedAtRef.current > 0 ? Date.now() - visibleStartedAtRef.current : 0;
        const totalVisibleSeconds = Math.max(
          0,
          Math.min(3600, Math.round((accumulatedVisibleMsRef.current + activeMs) / 1000))
        );
        if (totalVisibleSeconds >= 10) {
          dwellSentRef.current = true;
          sendBeaconSafe({
            ...basePayload,
            eventId: createEventId(),
            eventType: 'qualified_dwell',
            dwellSeconds: totalVisibleSeconds,
            timestamp: new Date().toISOString(),
          });
        }
      };

      const qualifiedTimer = window.setTimeout(flushDwellOnce, 10000);

      const handleVisibilityChange = () => {
        if (document.visibilityState === 'hidden') {
          if (visibleStartedAtRef.current > 0) {
            accumulatedVisibleMsRef.current += Date.now() - visibleStartedAtRef.current;
            visibleStartedAtRef.current = 0;
          }
          flushDwellOnce();
        } else if (document.visibilityState === 'visible') {
          visibleStartedAtRef.current = Date.now();
        }
      };

      const handleClick = (ev: MouseEvent) => {
        const targetEl = ev.target as HTMLElement | null;
        const anchor = targetEl?.closest('a') as HTMLAnchorElement | null;
        if (anchor && anchor.href) {
          try {
            const url = new URL(anchor.href, window.location.origin);
            if (url.hostname === 'lms.dbert.in' && !url.searchParams.has('dbert_sid')) {
              url.searchParams.set('dbert_sid', sessionId);
              if (basePayload.channel && !url.searchParams.has('dbert_ch')) {
                url.searchParams.set('dbert_ch', basePayload.channel);
              }
              anchor.href = url.toString();
            }
          } catch {
            // Keep original href on malformed URLs
          }
        }
        const ctaCode = deriveCtaCode(targetEl);
        if (ctaCode) {
          sendBeaconSafe({
            ...basePayload,
            eventId: createEventId(),
            eventType: 'enrollment_cta_click',
            ctaCode,
            timestamp: new Date().toISOString(),
          });
        }
      };

      document.addEventListener('visibilitychange', handleVisibilityChange);
      document.addEventListener('click', handleClick, { capture: true });
      return () => {
        window.clearTimeout(qualifiedTimer);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        document.removeEventListener('click', handleClick, { capture: true });
      };
    } catch {
      // Non-intrusive error guard
    }
  }, [pathname]);

  return null;
}
