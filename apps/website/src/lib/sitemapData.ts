import { seoConfig } from '@/data/seo.config';
import { BLOG_CATEGORIES, getAllPosts } from '@/lib/blog';
import { PARTNER_CITIES } from '@/data/partner_cities.config';
import { getAllDomainSlugs } from '@/data/domains.config';
import {
  getIndexableGeoCitySlugs,
  getIndexableGeoInternshipRoutes,
  getIndexableGeoJobRoutes,
  getIndexableProgramCityRoutes,
  GEO_ROLES,
  isIndexableTierCity,
} from '@/data/geo_domains.config';
import { LAUNCHPAD_DOMAINS } from '@/data/launchpadDomains';
import { ACCELERATE_DOMAINS } from '@/data/accelerateDomains';
import certificatesRegistry from '@/data/certificates_registry.json';
import publishedArticles from '@/data/published_articles.json';
import { getRemoteProgramDomainRoutes } from '@/lib/remoteProgramRoutes';

export const SITEMAP_SECTIONS = [
  'core',
  'programs',
  'internships',
  'remote',
  'blog',
  'partners',
  'credentials',
] as const;

export type SitemapSection = (typeof SITEMAP_SECTIONS)[number];

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
}

const BASE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in').replace(/\/+$/, '');
const POLICY_RELEASE_DATE = '2026-12-25';
const FACTS_RELEASE_DATE = '2026-12-03';
const SCHEMA_MIGRATION_DATE = '2026-12-03';
const CATALOG_RELEASE_DATE = '2026-11-28';
const HUB_CITY_RELEASE_DATE = '2026-12-01';
const ARTICLE_FALLBACK_DATE = '2026-11-21';

const EXCLUDED_PATTERNS: RegExp[] = [
  /^\/courses(?:\/|$)/,
  /^\/learners\/fellowship\/.+/,
  /^\/admin(?:\/|$)/,
  /^\/login(?:\/|$)/,
  /^\/api(?:\/|$)/,
  /^\/md(?:\/|$)/,
  /^\/enroll\/299$/,
  /^\/enroll\/balance$/,
  /^\/enroll$/,
  /^\/eroll$/,
  /^\/verify\/unlock$/,
  /^\/jobs$/,
  /^\/portfolio(?:\/|$)/,
  /^\/insights(?:\/|$)/,
  /^\/company(?:\/|$)/,
  /^\/blog\/reader$/,
  /^\/blog\/null$/,
  /^\/null$/,
  /\/gurgaon(?:\/|$)/,
];

function isIndexableRoute(route: string): boolean {
  if (route !== '' && !route.startsWith('/')) return false;
  return !EXCLUDED_PATTERNS.some((pattern) => pattern.test(route));
}

function normalizeDateYmd(raw?: string | null, fallback = CATALOG_RELEASE_DATE): string {
  if (!raw || typeof raw !== 'string') return fallback;
  const trimmed = raw.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return trimmed.slice(0, 10);
  }
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return parsed.toISOString().slice(0, 10);
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function dedupeEntries(items: Array<{ route: string; lastmod: string }>): SitemapUrlEntry[] {
  const map = new Map<string, string>();
  for (const { route, lastmod } of items) {
    const cleanRoute = route === '/' ? '' : route.replace(/\/+$/, '');
    if (!isIndexableRoute(cleanRoute)) continue;
    const prev = map.get(cleanRoute);
    if (!prev || lastmod > prev) {
      map.set(cleanRoute, lastmod);
    }
  }
  return Array.from(map.entries())
    .sort((a, b) => a[0].localeCompare(b[0]))
    .map(([route, lastmod]) => ({
      loc: `${BASE_URL}${route}`,
      lastmod,
    }));
}

export function getSitemapEntries(section: SitemapSection): SitemapUrlEntry[] {
  switch (section) {
    case 'core': {
      const excludedFromCorePrefixes = [
        '/blog',
        '/verify',
        '/internships',
        '/partners/educational',
        '/learners/courses',
        '/learners/launchpad',
        '/learners/accelerate',
        '/learners/jobs',
        '/remote-internships',
        '/remote-jobs',
      ];
      const seoCore = Object.entries(seoConfig)
        .filter(([route, entry]) => {
          if (entry.noindex) return false;
          return !excludedFromCorePrefixes.some(
            (prefix) => route === prefix || route.startsWith(`${prefix}/`)
          );
        })
        .map(([route]) => ({
          route,
          lastmod: [
            '/facts',
            '/learners/track-finder',
            '/learners/resume-checker',
            '/cohorts/aivara',
            '/about/careers',
          ].includes(route)
            ? SCHEMA_MIGRATION_DATE
            : ['/refund', '/terms', '/privacy', '/enroll/1999', '/dbert-online', '/pricing', '/qa'].includes(route)
            ? POLICY_RELEASE_DATE
            : CATALOG_RELEASE_DATE,
        }));

      const domainDirs = getAllDomainSlugs().map((slug) => ({
        route: `/verify/directory/${slug}`,
        lastmod: POLICY_RELEASE_DATE,
      }));

      return dedupeEntries([
        { route: '', lastmod: CATALOG_RELEASE_DATE },
        { route: '/facts', lastmod: FACTS_RELEASE_DATE },
        { route: '/outcomes', lastmod: '2026-12-10' },
        { route: '/ojt', lastmod: '2026-12-16' },
        { route: '/faq', lastmod: '2026-12-25' },
        { route: '/grievance', lastmod: '2026-12-25' },
        { route: '/fellows/verified', lastmod: CATALOG_RELEASE_DATE },
        { route: '/verify/directory', lastmod: CATALOG_RELEASE_DATE },
        ...seoCore,
        ...domainDirs,
      ]);
    }

    case 'programs': {
      const courseRoutes = Object.keys(seoConfig)
        .filter(
          (route) =>
            !seoConfig[route].noindex &&
            (route === '/learners/courses' ||
              route.startsWith('/learners/courses/') ||
              route === '/learners/launchpad' ||
              route === '/learners/accelerate')
        )
        .map((route) => ({ route, lastmod: CATALOG_RELEASE_DATE }));

      const launchpadHubs = Object.keys(LAUNCHPAD_DOMAINS).map((slug) => ({
        route: `/learners/launchpad/${slug}`,
        lastmod: CATALOG_RELEASE_DATE,
      }));
      const accelerateHubs = Object.keys(ACCELERATE_DOMAINS).map((slug) => ({
        route: `/learners/accelerate/${slug}`,
        lastmod: CATALOG_RELEASE_DATE,
      }));
      const programCities = getIndexableProgramCityRoutes().map((route) => ({
        route,
        lastmod: HUB_CITY_RELEASE_DATE,
      }));

      return dedupeEntries([
        ...courseRoutes,
        ...launchpadHubs,
        ...accelerateHubs,
        ...programCities,
      ]);
    }

    case 'internships': {
      const indexableCities = getIndexableGeoCitySlugs();
      const items = [
        { route: '/internships', lastmod: FACTS_RELEASE_DATE },
        { route: '/learners/jobs', lastmod: FACTS_RELEASE_DATE },
        ...Object.keys(GEO_ROLES).map((r) => ({
          route: `/internships/${r}`,
          lastmod: CATALOG_RELEASE_DATE,
        })),
        ...indexableCities.map((c) => ({
          route: `/internships/${c}`,
          lastmod: HUB_CITY_RELEASE_DATE,
        })),
        ...getIndexableGeoInternshipRoutes().map((route) => ({
          route,
          lastmod: SCHEMA_MIGRATION_DATE,
        })),
        ...Object.keys(GEO_ROLES).map((r) => ({
          route: `/learners/jobs/${r}`,
          lastmod: SCHEMA_MIGRATION_DATE,
        })),
        ...indexableCities.map((c) => ({
          route: `/learners/jobs/${c}`,
          lastmod: HUB_CITY_RELEASE_DATE,
        })),
        ...getIndexableGeoJobRoutes().map((route) => ({
          route,
          lastmod: SCHEMA_MIGRATION_DATE,
        })),
      ];
      return dedupeEntries(items);
    }

    case 'remote': {
      const items = [
        { route: '/remote-internships', lastmod: FACTS_RELEASE_DATE },
        { route: '/remote-jobs', lastmod: FACTS_RELEASE_DATE },
        ...getRemoteProgramDomainRoutes('internships').map((route) => ({
          route,
          lastmod: SCHEMA_MIGRATION_DATE,
        })),
        ...getRemoteProgramDomainRoutes('jobs').map((route) => ({
          route,
          lastmod: SCHEMA_MIGRATION_DATE,
        })),
      ];
      return dedupeEntries(items);
    }

    case 'blog': {
      const items: Array<{ route: string; lastmod: string }> = [
        { route: '/blog', lastmod: SCHEMA_MIGRATION_DATE },
        ...BLOG_CATEGORIES.map((c) => ({
          route: `/blog/category/${c.slug}`,
          lastmod: CATALOG_RELEASE_DATE,
        })),
      ];

      for (const post of getAllPosts()) {
        if (post.slug && post.slug !== 'null') {
          items.push({
            route: `/blog/${post.slug}`,
            lastmod: normalizeDateYmd(post.date, ARTICLE_FALLBACK_DATE),
          });
        }
      }

      for (const art of publishedArticles as Array<{ slug?: string; date?: string; publishedAt?: string }>) {
        if (art?.slug && art.slug !== 'null') {
          items.push({
            route: `/blog/${art.slug}`,
            lastmod: normalizeDateYmd(art.date || art.publishedAt, ARTICLE_FALLBACK_DATE),
          });
        }
      }

      return dedupeEntries(items);
    }

    case 'partners': {
      const items = [
        { route: '/partners/educational', lastmod: CATALOG_RELEASE_DATE },
        { route: '/partners/educational/business-opportunity', lastmod: POLICY_RELEASE_DATE },
      ];
      return dedupeEntries(items);
    }

    case 'credentials': {
      const certEntries = Object.entries(
        certificatesRegistry as Record<
          string,
          { verified?: boolean; isProvisional?: boolean; issueDate?: string; evalDate?: string; endDate?: string }
        >
      )
        .filter(([, cert]) => !cert.isProvisional && cert.verified === true)
        .map(([certId, cert]) => ({
          route: `/verify/${certId}`,
          lastmod: normalizeDateYmd(cert.issueDate || cert.evalDate || cert.endDate, ARTICLE_FALLBACK_DATE),
        }));

      return dedupeEntries([
        { route: '/verify', lastmod: POLICY_RELEASE_DATE },
        ...certEntries,
      ]);
    }
  }
}

export function renderUrlSetXml(entries: SitemapUrlEntry[]): string {
  const body = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

export function renderSitemapIndexXml(): string {
  const children = SITEMAP_SECTIONS.map((section) => {
    const entries = getSitemapEntries(section);
    const maxLastmod = entries.reduce(
      (acc, cur) => (cur.lastmod > acc ? cur.lastmod : acc),
      CATALOG_RELEASE_DATE
    );
    return `  <sitemap>\n    <loc>${escapeXml(`${BASE_URL}/sitemaps/${section}.xml`)}</loc>\n    <lastmod>${maxLastmod}</lastmod>\n  </sitemap>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${children}\n</sitemapindex>\n`;
}
