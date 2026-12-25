import { NextRequest, NextResponse } from 'next/server';
import { generatePageMarkdown } from '@/lib/llmPageMarkdown';

export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug?: string[] }> }
) {
  const { slug } = await context.params;
  const rawPath = slug && slug.length > 0 ? `/${slug.join('/')}` : '/';
  const domainParam = request.nextUrl.searchParams.get('domain') || undefined;
  const markdown = generatePageMarkdown(rawPath, domainParam);

  const canonicalPath = rawPath === '/' ? '' : rawPath;
  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      'X-Content-Type-Options': 'nosniff',
      'X-Robots-Tag': 'noindex, follow',
      Link: `<https://dbert.in${canonicalPath}>; rel="canonical"`,
    },
  });
}
