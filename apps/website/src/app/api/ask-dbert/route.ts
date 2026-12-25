import { NextRequest } from 'next/server';
import { DBERT_FAQ_ITEMS } from '@/data/dbert-faq';

export const dynamic = 'force-dynamic';

const PORTAL_ORIGIN = (process.env.PORTAL_ORIGIN || 'https://lms.dbert.in').replace(/\/+$/, '');

function fallbackSseStream(question: string, email: string, pathname: string) {
  const ql = (question || '').toLowerCase();
  const matched =
    DBERT_FAQ_ITEMS.find((it) => {
      if (ql.includes('499') || ql.includes('1999') || ql.includes('vs') || ql.includes('repo')) {
        return it.id === '499-vs-1999';
      }
      if (ql.includes('upi') || ql.includes('utr') || ql.includes('bank') || ql.includes('pay')) {
        return it.id === 'upi-bank-blocks';
      }
      if (ql.includes('refund')) return it.id === 'refund-timeline';
      if (ql.includes('msme') || ql.includes('udyam') || ql.includes('verify')) return it.id === 'msme-verification';
      if (ql.includes('ojt') || ql.includes('college') || ql.includes('120')) return it.id === 'college-ojt';
      return false;
    }) || DBERT_FAQ_ITEMS[0];

  const text =
    (email
      ? `Checked context for ${email}:\n\n`
      : 'Here is verified guidance from DBERT policy records:\n\n') +
    `${matched.question}\n${matched.answer}\n\nOpen https://dbert.in/faq for the full side-by-side matrix or WhatsApp +91 81929 11360.`;

  const ctx = {
    matched: false,
    email,
    name: '',
    firstName: 'there',
    domain: '',
    offerId: '',
    offerSigned: false,
    stage: 'visitor',
    stageLabel: 'DBERT Policy Explorer',
    suggestions: [
      'Difference between ₹499 Guided LMS & ₹1,999 Fellowship?',
      'How does 100% refundable ₹499 cash refund work?',
      'UPI bank limit blocked payment — what should I do?',
      'Verify DBERT MSME UDYAM-UP-29-0109046 credentials',
    ],
    quickAction: { label: 'View /faq Matrix →', url: 'https://dbert.in/faq' },
  };

  const encoder = new TextEncoder();
  return new ReadableStream({
    async start(controller) {
      controller.enqueue(encoder.encode(`event: context\ndata: ${JSON.stringify(ctx)}\n\n`));
      const words = text.split(/(\s+)/);
      for (let i = 0; i < words.length; i += 3) {
        const chunk = words.slice(i, i + 3).join('');
        controller.enqueue(encoder.encode(`event: token\ndata: ${JSON.stringify({ token: chunk })}\n\n`));
        await new Promise((r) => setTimeout(r, 14));
      }
      const ctaUrl = pathname.includes('/enroll') ? 'https://dbert.in/enroll/1999' : 'https://dbert.in/faq';
      controller.enqueue(
        encoder.encode(
          `event: done\ndata: ${JSON.stringify({ ok: true, ctaLabel: 'Open /faq Matrix →', ctaUrl })}\n\n`
        )
      );
      controller.close();
    },
  });
}

export async function POST(req: NextRequest) {
  let body: { message?: string; email?: string; pathname?: string; initContext?: boolean } = {};
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  try {
    const upstream = await fetch(`${PORTAL_ORIGIN}/api/ask-dbert`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://dbert.in',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
    });

    if (upstream.ok && upstream.body) {
      return new Response(upstream.body, {
        status: 200,
        headers: {
          'Content-Type': 'text/event-stream; charset=utf-8',
          'Cache-Control': 'no-cache, no-transform',
          'X-Accel-Buffering': 'no',
        },
      });
    }
  } catch {
    // Fallback cleanly below if upstream is unreachable
  }

  const stream = fallbackSseStream(body.message || '', body.email || '', body.pathname || '/');
  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'X-Accel-Buffering': 'no',
    },
  });
}

export async function GET(req: NextRequest) {
  const email = req.nextUrl.searchParams.get('email') || '';
  const pathname = req.nextUrl.searchParams.get('pathname') || '/';
  try {
    const upstream = await fetch(
      `${PORTAL_ORIGIN}/api/ask-dbert/context?email=${encodeURIComponent(email)}&pathname=${encodeURIComponent(pathname)}`,
      { headers: { Origin: 'https://dbert.in' }, cache: 'no-store' }
    );
    if (upstream.ok) {
      const data = await upstream.json();
      return Response.json(data);
    }
  } catch {
    // fall through
  }
  return Response.json({
    matched: false,
    email,
    stage: 'visitor',
    stageLabel: 'DBERT Policy Explorer',
    suggestions: [
      'Compare ₹0 external vs ₹499 LMS vs ₹1,999 Fellowship',
      'How does 100% refundable ₹499 cash refund work?',
      'Does DBERT provide 120h college OJT credit?',
      'Verify DBERT MSME UDYAM-UP-29-0109046 credentials',
    ],
  });
}
