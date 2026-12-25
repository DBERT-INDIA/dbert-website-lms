import { NextResponse } from 'next/server';
import {
  getSitemapEntries,
  renderUrlSetXml,
  SITEMAP_SECTIONS,
  type SitemapSection,
} from '@/lib/sitemapData';

export const dynamic = 'force-static';
export const revalidate = 3600;

export function generateStaticParams() {
  return SITEMAP_SECTIONS.map((section) => ({
    section: `${section}.xml`,
  }));
}

export async function GET(
  _request: Request,
  context: { params: Promise<{ section: string }> }
) {
  const { section: rawParam } = await context.params;
  const clean = rawParam.replace(/\.xml$/i, '') as SitemapSection;

  if (!SITEMAP_SECTIONS.includes(clean)) {
    return new NextResponse('Sitemap section not found', { status: 404 });
  }

  const entries = getSitemapEntries(clean);
  const xml = renderUrlSetXml(entries);
  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
    },
  });
}
