import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyAdminSession, isSameOriginMutation } from '@/lib/adminAuth';
import { convertCvToCrm } from '@/lib/cvParser';
import type { CareerJobRoleKey } from '@/data/careersRoles';

export async function POST(request: Request) {
  if (!isSameOriginMutation(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied' }, { status: 403 });
  }
  const auth = await verifyAdminSession();
  if (!auth.ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json().catch(() => ({}));
    const id = String(body.id || '').trim();
    if (!id) {
      return NextResponse.json({ error: 'Missing application id' }, { status: 400 });
    }

    const existing = await db.careerJobApplication.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ error: 'Application not found' }, { status: 404 });
    }

    const jobRole: CareerJobRoleKey =
      existing.jobRole === 'INSTITUTE_PARTNERSHIP' ? 'INSTITUTE_PARTNERSHIP' : 'TELECALLING';

    const parsed = await convertCvToCrm({
      jobRole,
      context: {
        full_name: existing.fullName,
        city: existing.city,
        state: existing.state,
        months_experience: existing.monthsExperience,
        regional_languages: existing.otherLanguage
          ? [...existing.regionalLanguages, existing.otherLanguage]
          : existing.regionalLanguages,
        pitch_response: existing.pitchResponse || undefined,
      },
      pastedText: existing.cvText,
    });

    if (parsed.status === 'invalid_file' || parsed.status === 'unreadable_needs_text') {
      return NextResponse.json(
        { error: parsed.message || 'Unable to re-parse stored CV text.' },
        { status: 400 }
      );
    }

    const updated = await db.careerJobApplication.update({
      where: { id: existing.id },
      data: {
        cvText: parsed.cv_text || existing.cvText,
        aiStatus: parsed.status,
        aiModelUsed: parsed.model_used || existing.aiModelUsed,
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
        reviewedBy: auth.username || 'admin',
        reviewedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, application: updated }, { status: 200 });
  } catch (err) {
    console.error('[POST /api/admin/recruitment/reparse] error:', err);
    return NextResponse.json({ error: 'Failed to re-run AI CV conversion' }, { status: 500 });
  }
}
