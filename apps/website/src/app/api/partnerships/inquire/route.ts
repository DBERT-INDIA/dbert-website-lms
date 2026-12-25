import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import { isValidIndianPhone, normalizeIndianPhone } from '@/data/careersRoles';

function generateRefCode(): string {
  const ts = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `DBERT-PTR-${ts}${rand}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const instituteName = String(body.instituteName || '').trim();
    const contactName = String(body.contactName || '').trim();
    const designation = String(body.designation || '').trim();
    const email = String(body.email || '').trim().toLowerCase();
    const phoneRaw = String(body.phone || '').trim();
    const city = String(body.city || '').trim();
    const state = String(body.state || '').trim();
    const instituteType = String(body.instituteType || 'Coaching / Training Center').trim();
    const studentStrength = String(body.studentStrength || '').trim();
    const preferredModel = String(body.preferredModel || 'Authorized Study Center').trim();
    const message = String(body.message || '').trim();
    const ctaSource = String(body.ctaSource || 'partnerships_page').trim() || 'partnerships_page';
    const utmSource = String(body.utmSource || '').trim();
    const utmMedium = String(body.utmMedium || '').trim();
    const utmCampaign = String(body.utmCampaign || '').trim();

    if (instituteName.length < 2) {
      return NextResponse.json({ status: 'error', message: 'Please enter your institute or organization name.' }, { status: 400 });
    }
    if (contactName.length < 2 || designation.length < 2) {
      return NextResponse.json({ status: 'error', message: 'Please enter contact person name and designation.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ status: 'error', message: 'Please enter a valid official email address.' }, { status: 400 });
    }
    if (!isValidIndianPhone(phoneRaw)) {
      return NextResponse.json({ status: 'error', message: 'Please enter a valid 10-digit Indian phone / WhatsApp number.' }, { status: 400 });
    }
    if (!city || !state) {
      return NextResponse.json({ status: 'error', message: 'Please enter your city and state.' }, { status: 400 });
    }

    const phone = normalizeIndianPhone(phoneRaw);

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const existing = await db.institutePartnershipInquiry.findFirst({
      where: {
        createdAt: { gte: sevenDaysAgo },
        OR: [{ email }, { phone }],
      },
      orderBy: { createdAt: 'desc' },
    });

    if (existing) {
      return NextResponse.json(
        {
          success: true,
          duplicate: true,
          referenceCode: existing.referenceCode,
          message: `Your partnership inquiry is already logged under Reference ID ${existing.referenceCode}.`,
        },
        { status: 200 }
      );
    }

    const created = await db.institutePartnershipInquiry.create({
      data: {
        referenceCode: generateRefCode(),
        instituteName,
        contactName,
        designation,
        email,
        phone,
        city,
        state,
        instituteType,
        studentStrength: studentStrength || null,
        preferredModel,
        message: message || null,
        ctaSource: ctaSource.slice(0, 80),
        utmSource: utmSource ? utmSource.slice(0, 80) : null,
        utmMedium: utmMedium ? utmMedium.slice(0, 80) : null,
        utmCampaign: utmCampaign ? utmCampaign.slice(0, 80) : null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        duplicate: false,
        referenceCode: created.referenceCode,
        message: `Partnership inquiry recorded successfully. Reference ID: ${created.referenceCode}`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/partnerships/inquire] error:', err);
    return NextResponse.json(
      { status: 'error', message: 'Failed to submit partnership inquiry. Please try again.' },
      { status: 500 }
    );
  }
}
