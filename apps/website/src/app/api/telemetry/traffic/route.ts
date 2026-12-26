import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import fs from 'fs';
import { getDbertDataPath } from '@/lib/data-store';

const ALLOWED_EVENT_TYPES = new Set([
  'first_touch',
  'page_view',
  'pageview',
  'dwell',
  'qualified_dwell',
  'enrollment_cta_click',
  'application_started',
  'application_submitted',
  'lead_submitted',
]);

const ALLOWED_CHANNELS = new Set([
  'ai_search',
  'organic_search',
  'whatsapp',
  'linkedin',
  'internal',
  'unknown_or_no_referrer',
  'direct',
  'referral',
]);

const MAX_BODY_BYTES = 4096;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 60;
const recentEventIds = new Map<string, number>();
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(bucketKey: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 2000) {
    for (const [k, v] of rateBuckets.entries()) {
      if (now > v.resetAt) rateBuckets.delete(k);
    }
  }
  const entry = rateBuckets.get(bucketKey);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(bucketKey, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) return false;
  entry.count += 1;
  return true;
}

function isDuplicateEvent(eventId: string | undefined): boolean {
  if (!eventId) return false;
  const now = Date.now();
  if (recentEventIds.size > 5000) {
    for (const [k, exp] of recentEventIds.entries()) {
      if (exp < now) recentEventIds.delete(k);
    }
  }
  const existing = recentEventIds.get(eventId);
  if (existing && existing > now) return true;
  recentEventIds.set(eventId, now + 300_000);
  return false;
}

function sanitizePath(raw: unknown): string {
  const str = String(raw || '').trim();
  const pathOnly = str.split('?')[0].split('#')[0];
  if (!pathOnly.startsWith('/')) return '/';
  return pathOnly.slice(0, 200);
}

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    if (!rawBody || rawBody.length > MAX_BODY_BYTES) {
      return NextResponse.json({ status: 'ignored' }, { status: 400 });
    }

    const body = JSON.parse(rawBody);
    const {
      schemaVersion,
      eventId,
      landingPage,
      referrerDomain,
      channel,
      aiSource,
      sessionChannel,
      sessionAiSource,
      utmSource,
      utmMedium,
      utmCampaign,
      refCode,
      device,
      screenRes,
      timestamp,
      eventType,
      sessionId,
      dwellSeconds,
      ctaCode,
    } = body || {};

    if (!landingPage) {
      return NextResponse.json({ status: 'ignored' }, { status: 400 });
    }

    const cleanEventType = String(eventType || 'first_touch').slice(0, 32);
    if (!ALLOWED_EVENT_TYPES.has(cleanEventType)) {
      return NextResponse.json({ status: 'ignored' }, { status: 400 });
    }

    const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
    const rateKey = crypto.createHash('sha256').update(clientIp).digest('hex').slice(0, 16);
    if (!checkRateLimit(rateKey)) {
      return NextResponse.json({ status: 'rate_limited' }, { status: 429 });
    }

    const cleanEventId = eventId ? String(eventId).slice(0, 64) : undefined;
    if (isDuplicateEvent(cleanEventId)) {
      return NextResponse.json({ status: 'ok', deduplicated: true });
    }

    const cleanChannel = ALLOWED_CHANNELS.has(String(channel || '')) ? String(channel) : 'unknown_or_no_referrer';
    const cleanSessionChannel = ALLOWED_CHANNELS.has(String(sessionChannel || ''))
      ? String(sessionChannel)
      : cleanChannel;

    const eventRecord = {
      schemaVersion: schemaVersion === 2 ? 2 : 1,
      eventId: cleanEventId,
      landingPage: sanitizePath(landingPage),
      referrerDomain: String(referrerDomain || '').slice(0, 100),
      channel: cleanChannel,
      aiSource: aiSource ? String(aiSource).slice(0, 40) : undefined,
      sessionChannel: cleanSessionChannel,
      sessionAiSource: sessionAiSource ? String(sessionAiSource).slice(0, 40) : undefined,
      utmSource: utmSource ? String(utmSource).slice(0, 50) : undefined,
      utmMedium: utmMedium ? String(utmMedium).slice(0, 50) : undefined,
      utmCampaign: utmCampaign ? String(utmCampaign).slice(0, 50) : undefined,
      refCode: typeof refCode === 'string' && /^[A-Za-z0-9_-]{3,40}$/.test(refCode.trim()) ? refCode.trim() : undefined,
      device: ['Mobile', 'Tablet', 'Desktop'].includes(String(device)) ? String(device) : 'Desktop',
      screenRes: String(screenRes || '').slice(0, 20),
      eventType: cleanEventType,
      sessionId: sessionId ? String(sessionId).slice(0, 48) : undefined,
      dwellSeconds:
        typeof dwellSeconds === 'number' ? Math.max(0, Math.min(3600, Math.round(dwellSeconds))) : undefined,
      ctaCode: ctaCode ? String(ctaCode).slice(0, 60) : undefined,
      serverReceivedAt: new Date().toISOString(),
      clientTimestamp: timestamp ? String(timestamp).slice(0, 40) : undefined,
      timestamp: new Date().toISOString(),
    };

    const targetPath = getDbertDataPath('traffic_events_buffer.jsonl', true);
    fs.appendFileSync(targetPath, JSON.stringify(eventRecord) + '\n', 'utf8');

    return NextResponse.json({ status: 'ok' });
  } catch {
    return NextResponse.json({ status: 'error', message: 'Invalid telemetry payload.' }, { status: 400 });
  }
}
