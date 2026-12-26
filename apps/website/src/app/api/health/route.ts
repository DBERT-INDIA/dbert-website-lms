import { NextRequest, NextResponse } from 'next/server';
import fs from 'node:fs';
import { getDbertDataDir } from '@/lib/data-store';
import db from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const deep = request.nextUrl.searchParams.get('deep') === '1';
  const payload: Record<string, unknown> = {
    status: 'ok',
    service: 'dbert-website',
    timestamp: new Date().toISOString(),
  };

  if (deep) {
    let dataDirOk = false;
    let dbOk = false;
    try {
      const dir = getDbertDataDir(false);
      dataDirOk = fs.existsSync(dir);
    } catch {
      dataDirOk = false;
    }
    try {
      await db.$queryRaw`SELECT 1`;
      dbOk = true;
    } catch {
      dbOk = false;
    }
    payload.dataDirOk = dataDirOk;
    payload.dbOk = dbOk;
    if (!dataDirOk || !dbOk) {
      payload.status = 'degraded';
      return NextResponse.json(payload, { status: 503 });
    }
  }

  return NextResponse.json(payload, { status: 200 });
}
