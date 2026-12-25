import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import { getDbertDataPath, readDbertJsonArray } from '@/lib/data-store';

interface PartnerApplication {
  id: string;
  submittedAt: string;
  instituteName: string;
  instituteType: string;
  city: string;
  citySlug?: string;
  state: string;
  cohortSize: number;
  coordinatorName: string;
  coordinatorRole: string;
  email: string;
  phone: string;
  website?: string;
  foundingOfferEligible: boolean;
}

function getStorePath(): string {
  return getDbertDataPath('educational_partner_applications.json', true);
}

function readApplications(filePath: string): PartnerApplication[] {
  return readDbertJsonArray<PartnerApplication>(filePath);
}

export async function GET() {
  const apps = readApplications(getStorePath());
  const used = apps.length;
  return NextResponse.json({
    status: 'success',
    totalApplications: used,
    foundingLimit: 100,
    remainingFoundingSlots: Math.max(0, 100 - used),
  });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const instituteName = String(body.instituteName || '').trim();
    const instituteType = String(body.instituteType || '').trim();
    const city = String(body.city || '').trim();
    const citySlug = String(body.citySlug || '').trim();
    const state = String(body.state || '').trim();
    const cohortSize = Number(body.cohortSize || 0);
    const coordinatorName = String(body.coordinatorName || '').trim();
    const coordinatorRole = String(body.coordinatorRole || 'TPO / Placement Coordinator').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phone = String(body.phone || '').trim();
    const website = String(body.website || '').trim();

    if (!instituteName || !city || !state || !coordinatorName || !email || !phone) {
      return NextResponse.json(
        { status: 'error', message: 'Please complete all required institute and coordinator fields.' },
        { status: 400 }
      );
    }
    if (!Number.isFinite(cohortSize) || cohortSize < 10) {
      return NextResponse.json(
        { status: 'error', message: 'Minimum annual cohort size is 10 students to qualify for DBERT Educational Partner onboarding.' },
        { status: 400 }
      );
    }
    if (!email.includes('@')) {
      return NextResponse.json(
        { status: 'error', message: 'Please provide a valid institutional or coordinator email address.' },
        { status: 400 }
      );
    }

    const storePath = getStorePath();
    const existing = readApplications(storePath);
    const dup = existing.find(
      (a) => a.email === email && a.instituteName.toLowerCase() === instituteName.toLowerCase()
    );
    if (dup) {
      return NextResponse.json({
        status: 'success',
        alreadySubmitted: true,
        applicationId: dup.id,
        remainingFoundingSlots: Math.max(0, 100 - existing.length),
        message: `Application ${dup.id} is already registered for ${instituteName}.`,
      });
    }

    const appId = `DBERT-EDU-${Date.now().toString().slice(-6)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const record: PartnerApplication = {
      id: appId,
      submittedAt: new Date().toISOString(),
      instituteName,
      instituteType: instituteType || 'Private Educational Institute',
      city,
      citySlug: citySlug || undefined,
      state,
      cohortSize,
      coordinatorName,
      coordinatorRole,
      email,
      phone,
      website: website || undefined,
      foundingOfferEligible: existing.length < 100,
    };

    existing.push(record);
    const tempPath = `${storePath}.tmp.${Date.now()}`;
    fs.writeFileSync(tempPath, JSON.stringify(existing, null, 2), { encoding: 'utf-8', mode: 0o600 });
    fs.renameSync(tempPath, storePath);

    return NextResponse.json({
      status: 'success',
      applicationId: appId,
      foundingOfferEligible: record.foundingOfferEligible,
      remainingFoundingSlots: Math.max(0, 100 - existing.length),
      message: `Thank you! Partner application ${appId} received. Our Institutional Partnerships team will share the MoU & TPO dashboard setup within 24 hours.`,
    });
  } catch {
    return NextResponse.json(
      { status: 'error', message: 'Invalid request payload.' },
      { status: 400 }
    );
  }
}
