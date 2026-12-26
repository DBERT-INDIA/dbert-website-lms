import { NextRequest, NextResponse } from 'next/server';
import { generatePageMarkdown } from '@/lib/llmPageMarkdown';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in';

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/admin') ||
    pathname.startsWith('/md') ||
    pathname.startsWith('/images') ||
    pathname.startsWith('/certificates') ||
    pathname.startsWith('/datasets') ||
    pathname.startsWith('/payment-return') ||
    pathname === '/llms.txt' ||
    pathname === '/llms-full.txt' ||
    pathname === '/llms-cities.txt' ||
    pathname === '/robots.txt' ||
    pathname === '/sitemap.xml'
  ) {
    return NextResponse.next();
  }

  const domainParam = searchParams.get('domain') || undefined;

  // Support explicit .md suffix requests (e.g., /internships/cybersecurity/kochi.md)
  if (pathname.endsWith('.md')) {
    const clean = pathname.slice(0, -3) || '/';
    const markdown = generatePageMarkdown(clean, domainParam);
    return new NextResponse(markdown, {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  // Support content negotiation: Accept: text/markdown
  const accept = request.headers.get('accept') || '';
  if (accept.includes('text/markdown') && !accept.includes('text/html')) {
    const markdown = generatePageMarkdown(pathname, domainParam);
    return new NextResponse(markdown, {
      status: 200,
      headers: {
        'Content-Type': 'text/markdown; charset=utf-8',
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  }

  // Attach RFC 8288 Link header pointing to this exact page's LLM Markdown URL
  const response = NextResponse.next();
  const mdPath = pathname === '/' ? '/md' : `/md${pathname}`;
  response.headers.set('Link', `<${SITE_URL}${mdPath}>; rel="alternate"; type="text/markdown"`);
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|favicon.svg|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico|css|js|woff2|pdf|jsonl|xml|txt)$).*)',
  ],
};
