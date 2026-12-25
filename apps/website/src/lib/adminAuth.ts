import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { getJwtSecret } from '@/lib/env';

export async function verifyAdminSession(): Promise<{ ok: boolean; username?: string }> {
  const cookieStore = await cookies();
  const token = cookieStore.get('admin_token')?.value;
  if (!token) return { ok: false };

  try {
    const decoded = jwt.verify(token, getJwtSecret()) as { username?: string };
    return { ok: true, username: decoded.username || 'admin' };
  } catch {
    return { ok: false };
  }
}

export function timingSafeEqualStr(a: string, b: string): boolean {
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}
