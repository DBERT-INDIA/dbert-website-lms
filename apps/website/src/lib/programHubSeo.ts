import type { Metadata } from 'next';
import { LAUNCHPAD_DOMAINS } from '@/data/launchpadDomains';
import { ACCELERATE_DOMAINS } from '@/data/accelerateDomains';

export type ProgramHubTier = 'launchpad' | 'accelerate';

interface HubMetaEntry {
  name: string;
  shortName: string;
  tagline: string;
  priceLabel: string;
  rootLabel: string;
  rootPath: string;
}

function getHubEntry(tier: ProgramHubTier, slug: string): HubMetaEntry | undefined {
  if (tier === 'launchpad') {
    const d = LAUNCHPAD_DOMAINS[slug];
    if (!d) return undefined;
    return {
      name: d.name,
      shortName: d.shortName,
      tagline: d.tagline,
      priceLabel: '₹7,999',
      rootLabel: 'Launchpad',
      rootPath: '/learners/launchpad',
    };
  }
  const d = ACCELERATE_DOMAINS[slug];
  if (!d) return undefined;
  return {
    name: d.name,
    shortName: d.shortName,
    tagline: d.tagline,
    priceLabel: '₹4,999',
    rootLabel: 'Accelerate',
    rootPath: '/learners/accelerate',
  };
}

/**
 * Generates canonical metadata for standalone Launchpad & Accelerate domain hubs.
 */
export function buildProgramHubMetadata(tier: ProgramHubTier, slug: string): Metadata {
  const entry = getHubEntry(tier, slug);
  if (!entry) {
    return {
      title: `DBERT ${tier === 'launchpad' ? 'Launchpad' : 'Accelerate'} Program`,
      description: '2-month engineering sprint programs with evaluated GitHub pull requests and MSME credentials.',
    };
  }

  const canonicalUrl = `https://dbert.in${entry.rootPath}/${slug}`;
  const title = `DBERT ${entry.rootLabel}: ${entry.shortName} (2 Months · ${entry.priceLabel})`;
  const description = `Join DBERT ${entry.rootLabel} for ${entry.name} (${entry.priceLabel}, 2 months). ${entry.tagline} with evaluated GitHub PRs & MSME certificate.`;

  return {
    title,
    description: description.slice(0, 160),
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title,
      description: description.slice(0, 160),
      url: canonicalUrl,
      siteName: 'DBERT',
      type: 'website',
    },
  };
}

/**
 * Generates BreadcrumbList JSON-LD for a standalone Launchpad or Accelerate domain hub.
 */
export function buildProgramHubBreadcrumbSchema(tier: ProgramHubTier, slug: string) {
  const entry = getHubEntry(tier, slug);
  if (!entry) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dbert.in' },
      { '@type': 'ListItem', position: 2, name: 'Learners', item: 'https://dbert.in/learners' },
      { '@type': 'ListItem', position: 3, name: entry.rootLabel, item: `https://dbert.in${entry.rootPath}` },
      { '@type': 'ListItem', position: 4, name: entry.shortName, item: `https://dbert.in${entry.rootPath}/${slug}` },
    ],
  };
}
