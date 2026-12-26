import { NextResponse } from 'next/server';
import { readFileSync, renameSync, writeFileSync, existsSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { getDbertDataPath } from '@/lib/data-store';
import {
  buildGrievanceInternalAlertTemplate,
  buildGrievanceTicketTemplate,
  dispatchWebsiteEmail,
} from '@/lib/email';
import { checkRateLimit, extractClientIp } from '@/lib/rateLimit';

export const runtime = 'nodejs';

interface GrievanceRecord {
  ticketId: string;
  createdAtIst: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  referenceId: string;
  summary: string;
  status: 'OPEN' | 'ACKNOWLEDGED' | 'RESOLVED';
  ackSlaHours: number;
  resolutionSlaBusinessDays: number;
}

export async function POST(req: Request) {
  const ip = extractClientIp(req);
  const rl = checkRateLimit('grievance', ip, 5, 10 * 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many submissions. Please wait a few minutes before retrying.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    if (body.website || body.company_hp) {
      return NextResponse.json({ ok: true, message: 'Ticket logged.' });
    }
    const name = String(body.name || '').trim().slice(0, 140);
    const email = String(body.email || '').trim().toLowerCase().slice(0, 180);
    const phone = String(body.phone || '').trim().slice(0, 24);
    const category = String(body.category || 'refund_or_utr').trim().slice(0, 60);
    const referenceId = String(body.referenceId || '').trim().slice(0, 80);
    const summary = String(body.summary || '').trim();

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || summary.length < 15) {
      return NextResponse.json(
        {
          error: 'Please enter a valid name, email address, and grievance summary (minimum 15 characters).',
        },
        { status: 400 }
      );
    }

    const ticketId = `DBERT-GRV-${randomBytes(3).toString('hex').toUpperCase()}`;
    const istNow = new Date(Date.now() + 5.5 * 3600 * 1000)
      .toISOString()
      .replace('T', ' ')
      .slice(0, 19) + ' IST';

    const record: GrievanceRecord = {
      ticketId,
      createdAtIst: istNow,
      name,
      email,
      phone,
      category,
      referenceId,
      summary: summary.slice(0, 2000),
      status: 'OPEN',
      ackSlaHours: 48,
      resolutionSlaBusinessDays: 7,
    };

    const target = getDbertDataPath('grievance_tickets.json', true);
    let existing: GrievanceRecord[] = [];
    if (existsSync(target)) {
      const parsed: unknown = JSON.parse(readFileSync(target, 'utf-8'));
      if (!Array.isArray(parsed)) {
        throw new Error('Grievance ledger is invalid.');
      }
      existing = parsed as GrievanceRecord[];
    }
    existing.unshift(record);
    const tmp = `${target}.tmp.${Date.now()}.${randomBytes(2).toString('hex')}`;
    writeFileSync(tmp, JSON.stringify(existing, null, 2), 'utf-8');
    renameSync(tmp, target);

    // Best-effort acknowledgement & internal alert (nch-ca@gov.in blocked inside dispatchWebsiteEmail)
    void Promise.allSettled([
      dispatchWebsiteEmail({
        to: email,
        recipientName: name,
        template: buildGrievanceTicketTemplate({ name, ticketId, category }),
        dedupeKey: `grv-ack-${ticketId}`,
      }),
      dispatchWebsiteEmail({
        to: 'support@dbert.in',
        recipientName: 'DBERT Grievance Officer',
        template: buildGrievanceInternalAlertTemplate({
          ticketId,
          name,
          email,
          category,
          referenceId,
          summary: record.summary,
        }),
        dedupeKey: `grv-alert-${ticketId}`,
      }),
    ]);

    return NextResponse.json({
      ok: true,
      ticketId,
      status: 'OPEN',
      ackSlaHours: 48,
      resolutionSlaBusinessDays: 7,
      officerEmail: 'support@dbert.in',
      message: `Ticket ${ticketId} logged. Acknowledgement SLA: 48 hours; reasoned resolution SLA: 7 business days.`,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unable to submit grievance' },
      { status: 500 }
    );
  }
}
