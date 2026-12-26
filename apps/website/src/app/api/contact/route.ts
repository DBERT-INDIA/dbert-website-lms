import { NextResponse } from 'next/server';
import db from '@/lib/db';
import { buildContactInquiryTemplate, dispatchWebsiteEmail } from '@/lib/email';
import { checkRateLimit, extractClientIp } from '@/lib/rateLimit';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export async function POST(request: Request) {
  const rl = checkRateLimit('contact', extractClientIp(request), 6, 10 * 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many messages sent recently. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSec) } }
    );
  }
  try {
    let body: any;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json({ error: 'Request body must be a valid JSON object' }, { status: 400 });
    }

    const { name, email, phone, subject, message, sourcePage, website, company_hp } = body;
    if (website || company_hp) {
      return NextResponse.json({ success: true, id: 'accepted' }, { status: 201 });
    }

    if (!name || typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 150) {
      return NextResponse.json({ error: 'Please enter a valid name (2-150 characters).' }, { status: 400 });
    }

    if (!email || typeof email !== 'string' || !isValidEmail(email) || email.trim().length > 254) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    if (!subject || typeof subject !== 'string' || subject.trim().length < 2 || subject.trim().length > 200) {
      return NextResponse.json({ error: 'Please enter a valid subject (2-200 characters).' }, { status: 400 });
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5 || message.trim().length > 5000) {
      return NextResponse.json({ error: 'Message must be between 5 and 5,000 characters.' }, { status: 400 });
    }

    const cleanSource = (typeof sourcePage === 'string' && sourcePage.trim()) ? sourcePage.trim().slice(0, 100) : 'contact';
    const cleanPhone = (typeof phone === 'string' && phone.trim()) ? phone.trim().slice(0, 30) : null;

    const submission = await db.contactSubmission.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: cleanPhone,
        subject: subject.trim(),
        message: message.trim(),
        sourcePage: cleanSource,
      }
    });

    try {
      const tpl = buildContactInquiryTemplate({
        name: name.trim(),
        subject: subject.trim(),
        inquiryId: submission.id,
      });
      await dispatchWebsiteEmail({
        to: email.trim().toLowerCase(),
        recipientName: name.trim(),
        template: tpl,
        dedupeKey: `website:contact:${submission.id}`,
      });
    } catch (emailErr) {
      console.warn('[Contact Email]', emailErr);
    }

    return NextResponse.json({ success: true, id: submission.id }, { status: 201 });
  } catch (err) {
    console.error('Contact submission error:', err);
    return NextResponse.json({ error: 'Unable to process your request at this time. Please try again later.' }, { status: 500 });
  }
}
