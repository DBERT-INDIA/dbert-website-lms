import { NextRequest, NextResponse } from 'next/server';
import fs from 'node:fs';
import { getDbertDataPath, readDbertJsonArray } from '@/lib/data-store';
import { checkRateLimit, extractClientIp } from '@/lib/rateLimit';

export const runtime = 'nodejs';

const PAY_ID_RE = /^pay_[A-Za-z0-9]{10,24}$/i;
const UTR_12_RE = /^\d{12}$/;

function isValidRef(ref: string): boolean {
  const s = ref.trim();
  return PAY_ID_RE.test(s) || UTR_12_RE.test(s);
}

interface PaymentReturnRecord {
  email: string;
  recordedRef: string;
  paymentPageId: string | null;
  detectionMethod: string;
  track: '499' | '1999';
  amountInr: number;
  status: 'pending_human_verification';
  createdAt: string;
}

export async function POST(req: NextRequest) {
  const ip = extractClientIp(req);
  const rl = checkRateLimit('payment-return', ip, 12, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { success: false, error: 'Too many requests. Please wait a minute and retry.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const email = String(body?.email || '').trim().toLowerCase();
    const paymentId = String(body?.paymentId || '').trim();
    const paymentPageId = String(body?.paymentPageId || '').trim().slice(0, 80);
    const detectionMethod = String(body?.detectionMethod || 'manual_return').trim().slice(0, 40);
    const track: '499' | '1999' = String(body?.track || '').trim() === '499' ? '499' : '1999';

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter your registered email address.' },
        { status: 400 }
      );
    }

    const recordedRef = isValidRef(paymentId) ? paymentId : 'RZP-RETURN-PENDING';
    const ledgerPath = getDbertDataPath('razorpay_returns_1999.json', true);

    // Fail-closed JSON parse so a corrupt ledger is never silently overwritten
    let records: PaymentReturnRecord[] = [];
    if (fs.existsSync(ledgerPath)) {
      records = readDbertJsonArray<PaymentReturnRecord>(ledgerPath);
    }

    // Deduplicate reload-triggered RZP-RETURN-PENDING rows for the same email/track
    if (recordedRef === 'RZP-RETURN-PENDING') {
      const existingPending = records.find(
        (r) =>
          (r.email || '').toLowerCase() === email &&
          r.recordedRef === 'RZP-RETURN-PENDING' &&
          (r.track || '1999') === track
      );
      if (existingPending) {
        return NextResponse.json({
          success: true,
          alreadyRecorded: true,
          recordedRef,
          track,
          message: 'Your payment return is already queued for human verification. Add your pay_... ID or 12-digit UTR below if available.',
        });
      }
    } else {
      const existingReal = records.find(
        (r) => (r.recordedRef || '').toLowerCase() === recordedRef.toLowerCase()
      );
      if (existingReal) {
        if ((existingReal.email || '').toLowerCase() === email) {
          return NextResponse.json({
            success: true,
            alreadyRecorded: true,
            recordedRef,
            track: existingReal.track || track,
            message: 'This payment reference is already queued for human verification.',
          });
        }
        return NextResponse.json(
          { success: false, error: 'Unable to record this payment reference. Contact support@dbert.in for verification.' },
          { status: 409 }
        );
      }
    }

    records.unshift({
      email,
      recordedRef,
      paymentPageId: paymentPageId || null,
      detectionMethod,
      track,
      amountInr: track === '499' ? 499 : 1999,
      status: 'pending_human_verification',
      createdAt: new Date().toISOString(),
    });

    const tmpPath = `${ledgerPath}.tmp.${Date.now()}.${Math.random().toString(36).slice(2, 6)}`;
    fs.writeFileSync(tmpPath, JSON.stringify(records, null, 2), 'utf-8');
    fs.renameSync(tmpPath, ledgerPath);

    return NextResponse.json({
      success: true,
      track,
      message: 'Payment return recorded and queued for human verification.',
      recordedRef,
    });
  } catch (err) {
    console.error('[api/payment-return error]', err instanceof Error ? err.message : String(err));
    return NextResponse.json(
      { success: false, error: 'Could not process payment return. Please retry or email support@dbert.in.' },
      { status: 500 }
    );
  }
}
