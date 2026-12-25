import { GEO_CITIES, GEO_ROLES } from '@/data/geo_domains.config';

export type RemoteProgramKind = 'internships' | 'jobs';
const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in';

export const REMOTE_CITY_SLUGS = Object.keys(GEO_CITIES).filter((slug) => slug !== 'remote');

export function getRemoteProgramPath(kind: RemoteProgramKind, domain: string, city?: string): string {
  const root = kind === 'internships' ? '/remote-internships' : '/remote-jobs';
  return city ? root + '/' + domain + '/' + city : root + '/' + domain;
}

export function getAllRemoteProgramRoutes(kind: RemoteProgramKind): string[] {
  const routes: string[] = [];
  for (const domain of Object.keys(GEO_ROLES)) {
    routes.push(getRemoteProgramPath(kind, domain));
    for (const city of REMOTE_CITY_SLUGS) {
      routes.push(getRemoteProgramPath(kind, domain, city));
    }
  }
  return routes;
}

export function getRemoteProgramDomainRoutes(kind: RemoteProgramKind): string[] {
  return Object.keys(GEO_ROLES).map((domain) => getRemoteProgramPath(kind, domain));
}

export function buildRemoteMetadata(kind: RemoteProgramKind, domainSlug: string, citySlug?: string) {
  const role = GEO_ROLES[domainSlug];
  const city = citySlug ? GEO_CITIES[citySlug] : GEO_CITIES.remote;
  if (!role || !city) return { title: 'Remote Opportunities', robots: { index: false, follow: true } };
  const title = (kind === 'internships' ? role.title + ' Remote Internship' : 'Remote ' + role.title + ' Jobs') + ' — ' + (citySlug ? city.shortName : 'India');
  const description = kind === 'internships'
    ? 'Apply for the 2027 DBERT ' + role.title + ' remote internship track ' + (citySlug ? 'in ' + city.name : 'across India') + '. Ship production PRs, verify skills, and get placement assistance.'
    : 'Explore 2027 remote ' + role.title + ' job pathways ' + (citySlug ? 'from ' + city.name : 'across India') + '. Browse verified hiring referrals and build an audited portfolio.';
  const canonical = BASE_URL + getRemoteProgramPath(kind, domainSlug);
  const selfUrl = BASE_URL + getRemoteProgramPath(kind, domainSlug, citySlug);
  return {
    title,
    description,
    robots: citySlug ? { index: false, follow: true } : undefined,
    alternates: {
      canonical,
      types: { 'text/markdown': BASE_URL + '/md' + getRemoteProgramPath(kind, domainSlug, citySlug) },
    },
    openGraph: { title: title + ' | DBERT', description, url: selfUrl, type: 'website' as const },
  };
}

export function buildRemoteDirectoryMetadata(kind: RemoteProgramKind) {
  const title = kind === 'internships' ? 'Remote Internships Across India (2027)' : 'Remote Tech Jobs Across India (2027)';
  const description = kind === 'internships'
    ? 'Browse 2027 DBERT remote internships across 11 tech domains and 222 Indian cities. Ship production PRs, earn verified MSME credentials, and grow.'
    : 'Browse 2027 remote tech jobs and fresher referrals across 11 AI, Web, Cloud & Data tracks in India. Prepare audited portfolios and connect on LMS.';
  const canonical = BASE_URL + (kind === 'internships' ? '/remote-internships' : '/remote-jobs');
  return { title, description, alternates: { canonical, types: { 'text/markdown': BASE_URL + '/md' + (kind === 'internships' ? '/remote-internships' : '/remote-jobs') } }, openGraph: { title: title + ' | DBERT', description, url: canonical, type: 'website' as const } };
}
