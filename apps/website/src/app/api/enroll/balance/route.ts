import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { PRICING_CONFIG } from '@/config/pricing.config';
import { getDbertDataPath, readDbertJsonArray } from '@/lib/data-store';
import { buildEnrollBalanceSubmittedTemplate, dispatchWebsiteEmail } from '@/lib/email';
import { verifyCandidatePaid499 } from '@/lib/verifyServer';

interface BalanceSubmission {
  id: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  college: string;
  domain: string;
  certId?: string;
  internId?: string;
  paymentMode: 'direct_1999' | 'upgrade_1500';
  amountExpected: number;
  amountClaimed?: number;
  amountVerified?: number;
  amountPaid: number;
  utrNumber: string;
  remarks?: string;
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'VERIFIED' | 'REJECTED';
  ipAddress?: string;
  userAgent?: string;
}

function resolveDataFilePath(): string {
  return getDbertDataPath('balance_enrollments_1500.json', true);
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      college,
      domain,
      certId,
      internId,
      utrNumber,
      remarks,
      paymentMode: rawPaymentMode,
      upgrade,
    } = body;

    const paymentMode: 'direct_1999' | 'upgrade_1500' =
      rawPaymentMode === 'upgrade_1500' || upgrade === true ? 'upgrade_1500' : 'direct_1999';
    const expectedAmount =
      paymentMode === 'upgrade_1500' ? PRICING_CONFIG.balancePayable : PRICING_CONFIG.totalProgramFee;

    // Validation
    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return NextResponse.json({ success: false, error: 'Full Legal Name is required.' }, { status: 400 });
    }
    if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return NextResponse.json({ success: false, error: 'A valid email address is required.' }, { status: 400 });
    }
    if (!phone || typeof phone !== 'string' || phone.trim().replace(/\D/g, '').length < 10) {
      return NextResponse.json({ success: false, error: 'A valid 10-digit contact / WhatsApp number is required.' }, { status: 400 });
    }
    if (!domain || typeof domain !== 'string' || !domain.trim()) {
      return NextResponse.json({ success: false, error: 'Domain Track selection is required.' }, { status: 400 });
    }
    if (!utrNumber || typeof utrNumber !== 'string' || !/^\d{12}$/.test(utrNumber.trim())) {
      return NextResponse.json({ success: false, error: 'A valid 12-digit numeric UPI UTR / Transaction Reference number is required.' }, { status: 400 });
    }

    const cleanUtr = utrNumber.trim().toUpperCase();
    const cleanCertId = (certId || '').trim();
    const cleanInternId = (internId || '').trim();

    if (paymentMode === 'upgrade_1500') {
      const paid499 = await verifyCandidatePaid499({
        email: email.trim().toLowerCase(),
        certId: cleanCertId,
        internId: cleanInternId,
      });
      if (!paid499) {
        return NextResponse.json(
          {
            success: false,
            error:
              'A verified ₹499 LMS deposit payment is required for upgrade pricing. Please proceed with direct ₹1,999 Applied Fellowship enrollment.',
          },
          { status: 403 }
        );
      }
    }

    // Unique submission reference
    const timestamp = new Date().toISOString();
    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const submissionId = `DBERT-ENR-${Date.now().toString().slice(-6)}-${randomHex}`;

    const submissionRecord: BalanceSubmission = {
      id: submissionId,
      submittedAt: timestamp,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      college: (college || '').trim(),
      domain: domain.trim(),
      certId: cleanCertId || undefined,
      internId: cleanInternId || undefined,
      paymentMode,
      amountExpected: expectedAmount,
      amountClaimed: expectedAmount,
      amountVerified: 0,
      amountPaid: 0, // Finding DBERT-013: Payment verified only after admin reconciliation
      utrNumber: cleanUtr,
      remarks: (remarks || '').trim() || undefined,
      status: 'SUBMITTED',
      ipAddress: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || undefined,
      userAgent: request.headers.get('user-agent') || undefined
    };

    // Save to persistent storage
    const targetFile = resolveDataFilePath();
    const existing = readDbertJsonArray<BalanceSubmission>(targetFile);
    const cleanEmail = email.trim().toLowerCase();

    // Strict single-use UTR deduplication (reject cross-account or already-VERIFIED reuse cleanly)
    const duplicate = existing.find(
      (e) =>
        (e.utrNumber || '').trim().toUpperCase() === cleanUtr &&
        e.status !== 'REJECTED'
    );
    if (duplicate) {
      if (duplicate.status === 'VERIFIED' || (duplicate.email || '').trim().toLowerCase() !== cleanEmail) {
        return NextResponse.json(
          {
            success: false,
            error: `UTR ${cleanUtr} has already been verified or recorded and cannot be reused.`,
          },
          { status: 409 }
        );
      }
      return NextResponse.json({
        success: true,
        alreadySubmitted: true,
        submissionId: duplicate.id,
        message: 'This UTR has already been recorded and is currently in the verification queue.',
      });
    }

    existing.unshift(submissionRecord);

    // Write back atomically
    const tempFile = `${targetFile}.tmp.${Date.now()}`;
    fs.writeFileSync(tempFile, JSON.stringify(existing, null, 2), 'utf-8');
    fs.renameSync(tempFile, targetFile);

    // Masked audit log (zero raw email/phone/UTR in flat log)
    const logFile = path.join(path.dirname(targetFile), 'balance_enrollments.log');
    const safeEmailLog = cleanEmail.includes('@') ? `${cleanEmail.split('@')[0].slice(0, 3)}***@${cleanEmail.split('@')[1]}` : 'redacted';
    const safeUtrTail = cleanUtr.slice(-4);
    const logLine = `[${timestamp}] SUBMISSION_RECEIVED: ID=${submissionId} MODE=${paymentMode} EMAIL="${safeEmailLog}" UTR="****${safeUtrTail}" CERT="${cleanCertId}"\n`;
    try {
      fs.appendFileSync(logFile, logLine, 'utf-8');
    } catch {
      // non-blocking
    }

    // Real-Time Convergence: Synchronize atomically to LMS PostgreSQL
    let lmsSynced = false;
    let lmsSyncError: string | null = null;
    try {
      // Keep fallback matched to untouched live apps/portal/app.py:11301 until coordinated secret rotation
      const syncEndpoint = process.env.INTERNAL_LMS_SYNC_URL || `${process.env.LMS_INTERNAL_URL || 'http://127.0.0.1:5001'}/api/internal/enrollment-sync`;
      const syncSecret = process.env.INTERNAL_SYNC_SECRET || 'dbert-secure-sync-token-2026';
      
      const syncRes = await fetch(syncEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-DBERT-Internal-Secret': syncSecret
        },
        body: JSON.stringify({
          name: fullName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          college: (college || '').trim(),
          domain: domain.trim(),
          amount: expectedAmount,
          payment_type: paymentMode === 'upgrade_1500' ? 'balance_upgrade_1500' : 'paid_program',
          utr: cleanUtr,
          submission_id: submissionId,
          remarks: (remarks || '').trim() || undefined,
          rejoin: (remarks || '').toUpperCase().includes('REJOIN')
        }),
        signal: AbortSignal.timeout(5000)
      });

      if (!syncRes.ok) {
        const errJson = await syncRes.json().catch(() => ({}));
        lmsSyncError = errJson.message || `LMS sync returned HTTP ${syncRes.status}`;
        console.error('[Data Convergence Sync Error]', lmsSyncError);
        // If client submitted invalid or duplicate data rejected by LMS validation, roll back local entry
        if (syncRes.status >= 400 && syncRes.status < 500) {
          try {
            const rolled = readDbertJsonArray<BalanceSubmission>(targetFile).filter((x) => x.id !== submissionId);
            const rbTmp = `${targetFile}.rb.${Date.now()}`;
            fs.writeFileSync(rbTmp, JSON.stringify(rolled, null, 2), 'utf-8');
            fs.renameSync(rbTmp, targetFile);
          } catch {
            // non-blocking cleanup
          }
          return NextResponse.json({
            success: false,
            error: errJson.message || 'Enrollment data rejected by verification service. Please verify your details.'
          }, { status: syncRes.status === 409 ? 409 : 400 });
        }
      } else {
        lmsSynced = true;
      }
    } catch (syncErr) {
      lmsSyncError = syncErr instanceof Error ? syncErr.message : String(syncErr);
      console.error('[Data Convergence Sync Network Error]', lmsSyncError);
    }

    // Send submission receipt email for the resolved checkout mode
    try {
      const tpl = buildEnrollBalanceSubmittedTemplate({
        candidateName: fullName.trim(),
        domain: domain.trim(),
        submissionId,
        utrNumber: cleanUtr,
        amount: expectedAmount,
        certId: cleanCertId || undefined,
      });
      await dispatchWebsiteEmail({
        to: email.trim().toLowerCase(),
        recipientName: fullName.trim(),
        template: tpl,
        dedupeKey: `website:enroll_balance:${submissionId}`,
      });
    } catch (emailErr) {
      console.warn('[Enroll Balance Email]', emailErr);
    }

    return NextResponse.json({
      success: true,
      submissionId,
      submittedAt: timestamp,
      candidateName: fullName.trim(),
      certId: cleanCertId,
      domain: domain.trim(),
      utrNumber: cleanUtr,
      paymentMode,
      amount: expectedAmount,
      syncStatus: lmsSynced ? 'SYNCHRONIZED' : 'QUEUED_FOR_RECONCILIATION',
      message: 'Your payment submission has been recorded and submitted for admissions reconciliation.'
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message || 'Internal server error' }, { status: 500 });
  }
}
