import { NextResponse } from 'next/server';
import { razorpay } from '@/lib/razorpay';
import db from '@/lib/db';
import { verifyCandidatePaid499 } from '@/lib/verifyServer';

// Server-Authoritative Pricing Catalogue (exact key allowlist — never substring match, never trust client amount)
const PROGRAM_CATALOGUE: Record<string, number> = {
  incubation_caution_deposit: 49900,
  caution_deposit: 49900,
  lms_deposit_499: 49900,
  incubation_balance_1500: 150000,
  upgrade_1500: 150000,
  incubation_full_1999: 199900,
  paid_program: 199900,
  fellowship: 199900,
  accelerate: 499900,
  launchpad: 799900,
};

function resolveServerAuthoritativeAmount(programName: string): { key: string; paise: number } | null {
  const normKey = (programName || '').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '');
  if (normKey in PROGRAM_CATALOGUE) {
    return { key: normKey, paise: PROGRAM_CATALOGUE[normKey] };
  }
  return null;
}

export async function POST(request: Request) {
  let serverAuthoritativePaise = 199900;
  try {
    const body = await request.json();
    const { programName, domain, amount, name, email, phone, certId, internId } = body;

    if (!programName || !name || !email || !phone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const normProgram = String(programName).toLowerCase();
    if (
      normProgram.includes('certification_verification') ||
      normProgram.includes('verification_299') ||
      Number(amount) === 29900
    ) {
      return NextResponse.json(
        {
          error: 'Standalone verification checkout is permanently discontinued. Enroll via https://dbert.in/enroll/1999.',
          redirectTo: '/enroll/1999',
        },
        { status: 410 }
      );
    }

    const resolved = resolveServerAuthoritativeAmount(String(programName));
    if (!resolved) {
      return NextResponse.json(
        { error: 'Unrecognized program tier. Please select a valid program from https://dbert.in/pricing.' },
        { status: 400 }
      );
    }

    const cleanEmail = String(email).trim().toLowerCase();
    if (resolved.paise === 150000) {
      const paid499 = await verifyCandidatePaid499({
        email: cleanEmail,
        certId: typeof certId === 'string' ? certId : undefined,
        internId: typeof internId === 'string' ? internId : undefined,
      });
      if (!paid499) {
        return NextResponse.json(
          {
            error: 'A verified ₹499 LMS deposit payment is required for this upgrade tier. Please proceed with direct ₹1,999 Applied Fellowship enrollment.',
            redirectTo: '/enroll/1999',
          },
          { status: 403 }
        );
      }
    }

    serverAuthoritativePaise = resolved.paise;

    const orderOptions = {
      amount: serverAuthoritativePaise,
      currency: 'INR',
      receipt: `rcpt_${Date.now()}`,
    };

    // Step 1 — create Razorpay order with server-calculated price
    const order = await razorpay.orders.create(orderOptions);

    // Step 2 — persist enrollment record bound to this Razorpay order ID
    let enrollmentId: string | number | bigint | null = null;
    try {
      const enrollment = await db.enrollmentInquiry.create({
        data: {
          name: String(name).trim(),
          email: cleanEmail,
          phone: String(phone).trim(),
          programName: resolved.key,
          domain: domain || null,
          amount: serverAuthoritativePaise,
          razorpayOrderId: order.id,
          status: 'payment_pending',
        },
      });
      enrollmentId = enrollment.id;
    } catch (dbErr) {
      console.error('CRITICAL: Failed to persist enrollment intent for Razorpay order:', dbErr);
      return NextResponse.json(
        {
          error: 'Unable to persist payment order intent. Please retry or use UPI fallback.',
          orderId: order.id,
        },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        orderId: order.id,
        enrollmentId,
        amount: serverAuthoritativePaise,
        keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
      },
      { status: 201 }
    );
  } catch (err) {
    console.warn('[Razorpay Gateway Fallback Triggered]', err);
    return NextResponse.json(
      {
        success: false,
        fallback_upi: true,
        vpa: 'Q652429146@ybl',
        merchantName: 'DBERT Admissions',
        amount: serverAuthoritativePaise / 100,
        currency: 'INR',
        qr_url: '/images/qrcode.jpeg',
        redirect_url: '/enroll/1999',
        message: 'Razorpay gateway temporarily unreachable. Please complete payment via UPI / QR at /enroll/1999.',
      },
      { status: 503 }
    );
  }
}
