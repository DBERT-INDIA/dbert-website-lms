import { NextResponse } from 'next/server';
import db from '@/lib/db';
import bcrypt from 'bcryptjs';
import { timingSafeEqualStr } from '@/lib/adminAuth';

export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('Authorization') || '';
    const setupToken = process.env.ADMIN_SETUP_TOKEN || '';

    if (!setupToken || !timingSafeEqualStr(authHeader, `Bearer ${setupToken}`)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const adminCount = await db.adminUser.count();
    if (adminCount > 0) {
      return NextResponse.json({ error: 'Initial admin already configured.' }, { status: 403 });
    }

    const { username, password } = await request.json();

    if (!username || !password || String(password).length < 12) {
      return NextResponse.json({ error: 'Username and password (min 12 characters) are required.' }, { status: 400 });
    }

    const existingUser = await db.adminUser.findUnique({
      where: { username },
    });

    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(String(password), 10);

    const user = await db.adminUser.create({
      data: {
        username: String(username).trim(),
        passwordHash,
      },
    });

    return NextResponse.json({ success: true, userId: user.id }, { status: 201 });
  } catch (error) {
    console.error('Setup error:', error);
    return NextResponse.json({ error: 'Failed to create admin' }, { status: 500 });
  }
}
