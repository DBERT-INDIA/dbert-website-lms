import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';
import {
  CAREER_ROLES,
  REGIONAL_LANGUAGES,
  isValidIndianPhone,
  normalizeIndianPhone,
  type CareerJobRoleKey,
} from '@/data/careersRoles';
import { convertCvToCrm } from '@/lib/cvParser';

function generateRefCode(prefix: string): string {
  const ts = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${ts}${rand}`;
}

function parseBool(val: unknown): boolean {
  if (typeof val === 'boolean') return val;
  if (typeof val === 'string') {
    const lower = val.trim().toLowerCase();
    return lower === 'true' || lower === '1' || lower === 'yes' || lower === 'on';
  }
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let jobRoleRaw = '';
    let fullName = '';
    let email = '';
    let phoneRaw = '';
    let city = '';
    let state = '';
    let regionalLanguages: string[] = [];
    let otherLanguage = '';
    let monthsExperienceRaw = '0';
    let hasLaptopWifi = false;
    let flexibleShiftReady = false;
    let expectedSalary = '';
    let noticePeriod = '';
    let pitchResponse = '';
    let ctaSource = 'direct';
    let sourcePage = '';
    let utmSource = '';
    let utmMedium = '';
    let utmCampaign = '';
    let confirmUpdate = false;
    let pastedText = '';
    let cvFile: File | null = null;

    if (contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      jobRoleRaw = String(form.get('jobRole') || '').trim().toUpperCase();
      fullName = String(form.get('fullName') || '').trim();
      email = String(form.get('email') || '').trim().toLowerCase();
      phoneRaw = String(form.get('phone') || '').trim();
      city = String(form.get('city') || '').trim();
      state = String(form.get('state') || '').trim();
      const rawLangs = form.getAll('regionalLanguages').map((x) => String(x).trim()).filter(Boolean);
      if (rawLangs.length === 1 && rawLangs[0].startsWith('[')) {
        try {
          const parsed = JSON.parse(rawLangs[0]);
          regionalLanguages = Array.isArray(parsed) ? parsed.map(String) : rawLangs;
        } catch {
          regionalLanguages = rawLangs;
        }
      } else {
        regionalLanguages = rawLangs;
      }
      otherLanguage = String(form.get('otherLanguage') || '').trim();
      monthsExperienceRaw = String(form.get('monthsExperience') || '0').trim();
      hasLaptopWifi = parseBool(form.get('hasLaptopWifi'));
      flexibleShiftReady = parseBool(form.get('flexibleShiftReady'));
      expectedSalary = String(form.get('expectedSalary') || '').trim();
      noticePeriod = String(form.get('noticePeriod') || '').trim();
      pitchResponse = String(form.get('pitchResponse') || '').trim();
      ctaSource = String(form.get('ctaSource') || 'direct').trim() || 'direct';
      sourcePage = String(form.get('sourcePage') || '').trim();
      utmSource = String(form.get('utmSource') || '').trim();
      utmMedium = String(form.get('utmMedium') || '').trim();
      utmCampaign = String(form.get('utmCampaign') || '').trim();
      confirmUpdate = parseBool(form.get('confirmUpdate'));
      pastedText = String(form.get('cvText') || '').trim();
      const uploaded = form.get('cvFile');
      if (uploaded && typeof uploaded !== 'string' && uploaded.size > 0) {
        cvFile = uploaded;
      }
    } else {
      const body = await request.json().catch(() => ({}));
      jobRoleRaw = String(body.jobRole || '').trim().toUpperCase();
      fullName = String(body.fullName || '').trim();
      email = String(body.email || '').trim().toLowerCase();
      phoneRaw = String(body.phone || '').trim();
      city = String(body.city || '').trim();
      state = String(body.state || '').trim();
      regionalLanguages = Array.isArray(body.regionalLanguages) ? body.regionalLanguages.map(String) : [];
      otherLanguage = String(body.otherLanguage || '').trim();
      monthsExperienceRaw = String(body.monthsExperience ?? '0');
      hasLaptopWifi = parseBool(body.hasLaptopWifi);
      flexibleShiftReady = parseBool(body.flexibleShiftReady);
      expectedSalary = String(body.expectedSalary || '').trim();
      noticePeriod = String(body.noticePeriod || '').trim();
      pitchResponse = String(body.pitchResponse || '').trim();
      ctaSource = String(body.ctaSource || 'direct').trim() || 'direct';
      sourcePage = String(body.sourcePage || '').trim();
      utmSource = String(body.utmSource || '').trim();
      utmMedium = String(body.utmMedium || '').trim();
      utmCampaign = String(body.utmCampaign || '').trim();
      confirmUpdate = parseBool(body.confirmUpdate);
      pastedText = String(body.cvText || '').trim();
    }

    if (jobRoleRaw !== 'TELECALLING' && jobRoleRaw !== 'INSTITUTE_PARTNERSHIP') {
      return NextResponse.json({ status: 'error', message: 'Invalid job role selected.' }, { status: 400 });
    }
    const jobRole: CareerJobRoleKey = jobRoleRaw;
    const roleSpec = CAREER_ROLES[jobRole];

    if (fullName.length < 2) {
      return NextResponse.json({ status: 'error', message: 'Please enter your full name.' }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ status: 'error', message: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (!isValidIndianPhone(phoneRaw)) {
      return NextResponse.json(
        { status: 'error', message: 'Please enter a valid 10-digit Indian WhatsApp mobile number.' },
        { status: 400 }
      );
    }
    const phone = normalizeIndianPhone(phoneRaw);
    if (!city || !state) {
      return NextResponse.json({ status: 'error', message: 'Please provide both city and state.' }, { status: 400 });
    }

    const allowedSet = new Set<string>(REGIONAL_LANGUAGES);
    const cleanedLangs = Array.from(new Set(regionalLanguages.filter((l) => allowedSet.has(l))));
    if (cleanedLangs.length === 0 && !otherLanguage) {
      return NextResponse.json(
        {
          status: 'error',
          message: 'Please select at least one regional language (Tamil, Telugu, Hindi, Marathi, Bengali) or specify another regional language.',
        },
        { status: 400 }
      );
    }
    if (!hasLaptopWifi) {
      return NextResponse.json(
        { status: 'error', message: 'Personal laptop and stable broadband Wi-Fi are mandatory for this remote role.' },
        { status: 400 }
      );
    }
    if (!flexibleShiftReady) {
      return NextResponse.json(
        { status: 'error', message: 'Please confirm availability for the flexible 4-hour daily schedule.' },
        { status: 400 }
      );
    }

    const monthsExperience = Math.max(0, Math.min(360, parseInt(monthsExperienceRaw, 10) || 0));
    const experienceFlag = monthsExperience < roleSpec.minExperienceMonths ? 'UNDER_6M' : null;

    if (!expectedSalary) {
      return NextResponse.json({ status: 'error', message: 'Please select or enter your expected monthly salary.' }, { status: 400 });
    }
    if (!cvFile && pastedText.length < 50) {
      return NextResponse.json(
        { status: 'error', message: 'Please upload your CV (PDF, DOCX, PNG/JPG) or paste your resume text (minimum 50 characters).' },
        { status: 400 }
      );
    }

    // 30-day deduplication per role by email or normalized phone
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const existing = await db.careerJobApplication.findFirst({
      where: {
        jobRole,
        createdAt: { gte: thirtyDaysAgo },
        OR: [{ email }, { phone }],
      },
      orderBy: { createdAt: 'desc' },
    });

    if (existing && !confirmUpdate) {
      return NextResponse.json(
        {
          status: 'duplicate',
          duplicate: true,
          referenceCode: existing.referenceCode,
          createdAt: existing.createdAt,
          message: `You already applied for ${roleSpec.shortTitle} (Ref: ${existing.referenceCode}). Confirm below if you want to update your existing application with this newer CV.`,
        },
        { status: 409 }
      );
    }

    // Convert CV bytes / pasted text to clean text + CRM profile + Fit Score (zero raw CV persistence)
    const parsed = await convertCvToCrm({
      jobRole,
      context: {
        full_name: fullName,
        city,
        state,
        months_experience: monthsExperience,
        regional_languages: otherLanguage ? [...cleanedLangs, otherLanguage] : cleanedLangs,
        pitch_response: pitchResponse || undefined,
      },
      file: cvFile,
      pastedText,
    });

    if (parsed.status === 'invalid_file') {
      return NextResponse.json(
        { status: 'error', message: parsed.message || 'Could not read the uploaded CV file.' },
        { status: 400 }
      );
    }
    if (parsed.status === 'unreadable_needs_text') {
      return NextResponse.json(
        {
          status: 'unreadable_needs_text',
          code: parsed.code || 'SCANNED_QUOTA_FALLBACK',
          message: parsed.message || 'Please paste your resume text below so we can process your application immediately.',
        },
        { status: 422 }
      );
    }

    const commonData = {
      jobCode: roleSpec.jobCode,
      fullName,
      email,
      phone,
      city,
      state,
      regionalLanguages: cleanedLangs,
      otherLanguage: otherLanguage || null,
      monthsExperience,
      experienceFlag,
      hasLaptopWifi,
      flexibleShiftReady,
      expectedSalary,
      noticePeriod: noticePeriod || null,
      pitchResponse: pitchResponse || null,
      ctaSource: ctaSource.slice(0, 80),
      sourcePage: sourcePage ? sourcePage.slice(0, 180) : null,
      utmSource: utmSource ? utmSource.slice(0, 80) : null,
      utmMedium: utmMedium ? utmMedium.slice(0, 80) : null,
      utmCampaign: utmCampaign ? utmCampaign.slice(0, 80) : null,
      cvFileName: cvFile ? cvFile.name.slice(0, 180) : 'pasted-resume.txt',
      cvMimeType: parsed.mime_type || (cvFile ? cvFile.type : 'text/plain'),
      cvText: parsed.cv_text,
      aiStatus: parsed.status,
      aiModelUsed: parsed.model_used || null,
      aiFitScore: parsed.fit_score,
      aiFitRating: parsed.fit_rating,
      aiSummary: parsed.summary || null,
      aiStrengths: parsed.strengths || [],
      aiRedFlags: parsed.red_flags || [],
      extractedExperienceMonths: parsed.experience_months,
      extractedCompanies: parsed.companies || [],
      extractedRoles: parsed.roles || [],
      extractedSkills: parsed.skills || [],
      extractedLanguages: parsed.languages || [],
      extractedEducation: parsed.education || null,
      extractedAchievements: parsed.achievements || [],
      extractedJson: parsed as unknown as object,
    };

    if (existing && confirmUpdate) {
      // Preserve crmStage, crmNotes, assignedCluster, and referenceCode
      const updated = await db.careerJobApplication.update({
        where: { id: existing.id },
        data: commonData,
      });
      return NextResponse.json(
        {
          success: true,
          updated: true,
          referenceCode: updated.referenceCode,
          aiStatus: updated.aiStatus,
          message: `Application updated successfully. Reference ID: ${updated.referenceCode}`,
        },
        { status: 200 }
      );
    }

    const created = await db.careerJobApplication.create({
      data: {
        referenceCode: generateRefCode('DBERT-REC'),
        jobRole,
        ...commonData,
      },
    });

    return NextResponse.json(
      {
        success: true,
        updated: false,
        referenceCode: created.referenceCode,
        aiStatus: created.aiStatus,
        message: `Application submitted successfully. Reference ID: ${created.referenceCode}`,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('[POST /api/careers/apply] error:', err);
    return NextResponse.json(
      { status: 'error', message: 'Failed to submit application. Please try again.' },
      { status: 500 }
    );
  }
}
