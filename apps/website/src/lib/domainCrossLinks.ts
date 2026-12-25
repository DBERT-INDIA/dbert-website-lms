import { GEO_CITIES, GEO_SHORT_DOMAIN_LABELS } from '@/data/geo_domains.config';
import { CANONICAL_DOMAINS } from '@/data/domains.config';

export const ACTIVE_DOMAIN_SLUGS = Object.keys(GEO_SHORT_DOMAIN_LABELS);

const DIRECTORY_SLUG_ALIAS: Record<string, string> = {
  'machine-learning': 'ai-machine-learning',
  'generative-ai': 'ai-machine-learning',
};

export interface DomainCrossLinkSet {
  slug: string;
  label: string;
  citySlug?: string;
  cityName?: string;
  fellowshipCourseUrl: string;
  launchpadUrl: string;
  accelerateUrl: string;
  internshipUrl: string;
  jobsUrl: string;
  directoryUrl: string;
  directoryLabel: string;
  hasDedicatedDirectoryPage: boolean;
}

/**
 * Resolves Verified Directory route for any of the 11 active domain slugs.
 * Maps machine-learning & generative-ai to ai-machine-learning directory,
 * and digital-marketing to the main directory hub.
 */
export function resolveDirectoryTarget(slug: string): {
  url: string;
  label: string;
  hasDedicatedDirectoryPage: boolean;
} {
  if (CANONICAL_DOMAINS[slug]) {
    return {
      url: `/verify/directory/${slug}`,
      label: CANONICAL_DOMAINS[slug].shortName,
      hasDedicatedDirectoryPage: true,
    };
  }
  const alias = DIRECTORY_SLUG_ALIAS[slug];
  if (alias && CANONICAL_DOMAINS[alias]) {
    return {
      url: `/verify/directory/${alias}`,
      label: CANONICAL_DOMAINS[alias].shortName,
      hasDedicatedDirectoryPage: true,
    };
  }
  return {
    url: '/verify/directory',
    label: 'All Pre-Vetted Talent',
    hasDedicatedDirectoryPage: false,
  };
}

/**
 * Builds canonical bidirectional URLs across all 5 DBERT ecosystems
 * for any of the 11 active domains (with optional city hub localization).
 */
export function getDomainCrossLinks(slug: string, citySlug?: string): DomainCrossLinkSet {
  const validCity = citySlug && GEO_CITIES[citySlug] ? citySlug : undefined;
  const cityName = validCity ? GEO_CITIES[validCity].name : undefined;
  const label = GEO_SHORT_DOMAIN_LABELS[slug] || slug;
  const dir = resolveDirectoryTarget(slug);

  return {
    slug,
    label,
    citySlug: validCity,
    cityName,
    fellowshipCourseUrl: validCity
      ? `/learners/courses/${slug}/${validCity}`
      : `/learners/courses/${slug}`,
    launchpadUrl: validCity
      ? `/learners/launchpad/${slug}/${validCity}`
      : `/learners/launchpad/${slug}`,
    accelerateUrl: validCity
      ? `/learners/accelerate/${slug}/${validCity}`
      : `/learners/accelerate/${slug}`,
    internshipUrl: validCity
      ? `/internships/${slug}/${validCity}`
      : `/internships/${slug}`,
    jobsUrl: validCity
      ? `/learners/jobs/${slug}/${validCity}`
      : `/learners/jobs/${slug}`,
    directoryUrl: dir.url,
    directoryLabel: dir.label,
    hasDedicatedDirectoryPage: dir.hasDedicatedDirectoryPage,
  };
}
