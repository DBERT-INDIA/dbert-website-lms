import { NextResponse } from 'next/server';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { randomBytes } from 'node:crypto';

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

function getDataFile(): string {
  if (process.platform !== 'win32') {
    return '/var/www/dbert-website-lms/data/grievance_tickets.json';
  }
  return join(process.cwd(), 'data', 'grievance_tickets.json');
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Record<string, unknown>;
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const category = String(body.category || 'refund_or_utr').trim();
    const referenceId = String(body.referenceId || '').trim();
    const summary = String(body.summary || '').trim();

    if (name.length < 2 || !email.includes('@') || summary.length < 15) {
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

    const target = getDataFile();
    mkdirSync(join(/*turbopackIgnore: true*/ target, '..'), { recursive: true });
    let existing: GrievanceRecord[] = [];
    try {
      existing = JSON.parse(readFileSync(/*turbopackIgnore: true*/ target, 'utf-8')) as GrievanceRecord[];
    } catch {
      existing = [];
    }
    existing.unshift(record);
    writeFileSync(/*turbopackIgnore: true*/ target, JSON.stringify(existing.slice(0, 500), null, 2), 'utf-8');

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
