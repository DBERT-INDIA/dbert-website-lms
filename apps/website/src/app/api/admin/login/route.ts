import { NextResponse } from 'next/server';
import db from '@/lib/db';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { getJwtSecret } from '@/lib/env';
import { timingSafeEqualStr } from '@/lib/adminAuth';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    if (!username || !password || typeof username !== 'string' || typeof password !== 'string') {
      return NextResponse.json({ error: 'Missing username or password' }, { status: 400 });
    }

    let tokenPayload: { id: string; username: string };
    const user = await db.adminUser.findUnique({
      where: { username },
    });

    if (user) {
      const isValid = await bcrypt.compare(password, user.passwordHash);
      if (!isValid) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
      await db.adminUser.update({
        where: { id: user.id },
        data: { lastLogin: new Date() },
      });
      tokenPayload = { id: String(user.id), username: user.username };
    } else {
      const adminCount = await db.adminUser.count();
      const envUser = process.env.ADMIN_USERNAME || '';
      const envPass = process.env.ADMIN_PASSWORD || '';
      if (
        adminCount === 0 &&
        envUser &&
        envPass &&
        timingSafeEqualStr(username, envUser) &&
        timingSafeEqualStr(password, envPass)
      ) {
        tokenPayload = { id: 'env-admin', username: envUser };
      } else {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
    }

    const token = jwt.sign(tokenPayload, getJwtSecret(), { expiresIn: '12h' });

    const response = NextResponse.json({ success: true }, { status: 200 });

    // Set cookie
    response.cookies.set('admin_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 12 * 60 * 60, // 12 hours
    });

    return response;
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Login failed' }, { status: 500 });
  }
}
