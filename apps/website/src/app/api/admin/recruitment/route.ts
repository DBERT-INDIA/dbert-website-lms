import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyAdminSession, isSameOriginMutation } from '@/lib/adminAuth';
import {
  PARTNERSHIP_INQUIRY_STAGES,
  TELECALLING_CRM_STAGES,
} from '@/data/careersRoles';

export async function GET(request: Request) {
  const auth = await verifyAdminSession();
  if (!auth.ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const jobRole = searchParams.get('jobRole');

    const [applications, inquiries] = await Promise.all([
      db.careerJobApplication.findMany({
        where: jobRole && jobRole !== 'ALL' ? { jobRole } : undefined,
        orderBy: [{ aiFitScore: 'desc' }, { createdAt: 'desc' }],
      }),
      db.institutePartnershipInquiry.findMany({
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return NextResponse.json({ applications, inquiries }, { status: 200 });
  } catch (err) {
    console.error('[GET /api/admin/recruitment] error:', err);
    return NextResponse.json({ error: 'Failed to load recruitment CRM data' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!isSameOriginMutation(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied' }, { status: 403 });
  }
  const auth = await verifyAdminSession();
  if (!auth.ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const recordType = String(body.recordType || 'application');
    const id = String(body.id || '').trim();
    const crmStage = body.crmStage ? String(body.crmStage).trim() : undefined;
    const crmNotes = body.crmNotes !== undefined ? String(body.crmNotes) : undefined;
    const assignedCluster = body.assignedCluster !== undefined ? String(body.assignedCluster).trim() : undefined;

    if (!id) {
      return NextResponse.json({ error: 'Missing record id' }, { status: 400 });
    }

    if (recordType === 'inquiry') {
      if (crmStage && !(PARTNERSHIP_INQUIRY_STAGES as readonly string[]).includes(crmStage)) {
        return NextResponse.json({ error: 'Invalid partnership inquiry stage' }, { status: 400 });
      }
      const updated = await db.institutePartnershipInquiry.update({
        where: { id },
        data: {
          ...(crmStage ? { crmStage } : {}),
          ...(crmNotes !== undefined ? { crmNotes: crmNotes || null } : {}),
          reviewedBy: auth.username || 'admin',
          reviewedAt: new Date(),
        },
      });
      return NextResponse.json({ success: true, inquiry: updated }, { status: 200 });
    }

    if (crmStage && !(TELECALLING_CRM_STAGES as readonly string[]).includes(crmStage)) {
      return NextResponse.json({ error: 'Invalid recruitment CRM stage' }, { status: 400 });
    }

    const updated = await db.careerJobApplication.update({
      where: { id },
      data: {
        ...(crmStage ? { crmStage } : {}),
        ...(crmNotes !== undefined ? { crmNotes: crmNotes || null } : {}),
        ...(assignedCluster !== undefined ? { assignedCluster: assignedCluster || null } : {}),
        reviewedBy: auth.username || 'admin',
        reviewedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, application: updated }, { status: 200 });
  } catch (err) {
    console.error('[PATCH /api/admin/recruitment] error:', err);
    return NextResponse.json({ error: 'Failed to update CRM record' }, { status: 500 });
  }
}
