import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { verifyAdminSession, isSameOriginMutation } from '@/lib/adminAuth';

export async function PATCH(request: Request) {
  if (!isSameOriginMutation(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied' }, { status: 403 });
  }
  const auth = await verifyAdminSession();
  if (!auth.ok) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id, status } = await request.json();

    if (!id || !status) {
      return NextResponse.json({ error: 'Missing id or status' }, { status: 400 });
    }

    if (status !== 'approved' && status !== 'rejected') {
      return NextResponse.json({ error: 'Status must be "approved" or "rejected"' }, { status: 400 });
    }

    const updated = await db.projectContributor.update({
      where: { id },
      data: {
        status,
        reviewedAt: new Date(),
      },
    });

    return NextResponse.json({ success: true, id: updated.id, status: updated.status }, { status: 200 });
  } catch (err) {
    console.error('Alkame contributor moderation error:', err);
    return NextResponse.json({ error: 'Failed to update contributor status' }, { status: 500 });
  }
}
