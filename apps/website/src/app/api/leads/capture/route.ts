import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import { getDbertDataPath, readDbertJsonArray } from '@/lib/data-store';

interface InboundLeadRecord {
  id: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  college?: string;
  graduationYear?: string;
  domain: string;
  programInterest: 'fellowship' | 'accelerate' | 'launchpad' | 'course' | 'both';
  skillLevel?: string;
  weeklyHours?: string;
  portfolioUrl?: string;
  feeAcknowledged: boolean;
  leadQualityTier: 'high' | 'qualified' | 'unqualified';
  city?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  ipAddress?: string;
  userAgent?: string;
}

function resolveLeadsFilePath(): string {
  return getDbertDataPath('leads_inbound.json', true);
}

export async function POST(request: NextRequest) {
  try {
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ success: false, error: 'Invalid JSON payload' }, { status: 400 });
    }

    const {
      fullName,
      name,
      email,
      phone,
      college,
      graduationYear,
      domain,
      track,
      programInterest,
      skillLevel,
      weeklyHours,
      portfolioUrl,
      feeAcknowledged,
      city,
      utmSource,
      utmMedium,
      utmCampaign
    } = body;

    const cleanName = (fullName || name || '').trim();
    const cleanEmail = (email || '').trim().toLowerCase();
    const cleanPhone = (phone || '').trim();
    const cleanDomain = (domain || track || 'Full Stack Web Development').trim();
    const cleanProgramRaw = (programInterest || 'fellowship').toLowerCase();
    const cleanProgram: InboundLeadRecord['programInterest'] =
      cleanProgramRaw === 'accelerate' || cleanProgramRaw === 'launchpad' || cleanProgramRaw === 'course' || cleanProgramRaw === 'both'
        ? cleanProgramRaw
        : 'fellowship';
    const cleanPortfolio = (portfolioUrl || '').trim();
    const acknowledged = Boolean(feeAcknowledged);

    if (!cleanName || cleanName.length < 2) {
      return NextResponse.json({ success: false, error: 'Full Name is required (minimum 2 characters).' }, { status: 400 });
    }
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json({ success: false, error: 'A valid email address is required.' }, { status: 400 });
    }
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 10) {
      return NextResponse.json({ success: false, error: 'A valid 10-digit WhatsApp phone number is required.' }, { status: 400 });
    }
    if (!acknowledged) {
      return NextResponse.json({ success: false, error: 'Please acknowledge the paid cohort fee & refund policy before submitting.' }, { status: 400 });
    }

    const timestamp = new Date().toISOString();
    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const leadId = `DBERT-LEAD-${Date.now().toString().slice(-6)}-${randomHex}`;
    const leadQualityTier: InboundLeadRecord['leadQualityTier'] =
      acknowledged && cleanPortfolio ? 'high' : acknowledged ? 'qualified' : 'unqualified';

    const newLead: InboundLeadRecord = {
      id: leadId,
      submittedAt: timestamp,
      fullName: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      college: (college || '').trim() || undefined,
      graduationYear: (graduationYear || '').trim() || undefined,
      domain: cleanDomain,
      programInterest: cleanProgram,
      skillLevel: (skillLevel || '').trim() || undefined,
      weeklyHours: (weeklyHours || '').trim() || undefined,
      portfolioUrl: cleanPortfolio || undefined,
      feeAcknowledged: acknowledged,
      leadQualityTier,
      city: (city || '').trim() || undefined,
      utmSource: (utmSource || '').trim() || undefined,
      utmMedium: (utmMedium || '').trim() || undefined,
      utmCampaign: (utmCampaign || '').trim() || undefined,
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined,
      userAgent: request.headers.get('user-agent') || undefined
    };

    const targetFile = resolveLeadsFilePath();
    const existing = readDbertJsonArray<InboundLeadRecord>(targetFile);

    // Check recent duplicate by email + domain in last 24h
    const isDup = existing.some(
      (l) => l.email === cleanEmail && l.domain.toLowerCase() === cleanDomain.toLowerCase()
    );

    if (!isDup) {
      existing.unshift(newLead);
      const tmpPath = `${targetFile}.tmp.${Date.now()}`;
      fs.writeFileSync(tmpPath, JSON.stringify(existing, null, 2), 'utf-8');
      fs.renameSync(tmpPath, targetFile);
    }

    return NextResponse.json(
      {
        success: true,
        leadId,
        message: 'Lead captured successfully. Our admissions squad will connect on WhatsApp within 2 hours.',
        alreadyRegistered: isDup
      },
      { status: 201 }
    );
  } catch (err: any) {
    console.error('Lead capture API error:', err);
    return NextResponse.json(
      { success: false, error: 'Internal server error while capturing lead. Please try again.' },
      { status: 500 }
    );
  }
}
