import fs from 'fs';
import path from 'path';
import directoryCandidates from '@/data/directory_candidates.json';
import { GEO_CITIES } from '@/data/geo_domains.config';
import { getAllPosts } from '@/lib/blog';

export type CityProgramTier = 'internship' | 'job' | 'fellowship' | 'accelerate' | 'launchpad';

export interface CityCustomCopy {
  internship_intro?: string;
  internship_local_angle?: string;
  job_intro?: string;
  job_local_angle?: string;
  course_intro?: string;
  local_faqs?: { question: string; answer: string }[];
  source?: string;
}

export interface CityGeneratedProfile {
  slug: string;
  name: string;
  shortName?: string;
  state?: string;
  region?: string;
  tier?: string;
  nearbyHub?: string;
  industrialFocus?: string;
  street?: string;
  locality?: string;
  postalCode?: string;
  internStipendRange?: string;
  fresherCtcRange?: string;
  dominantSectors?: string[];
  techCorridorFocus?: string;
  campusEcosystem?: string;
  partnerLocalPitch?: string;
  campusOpportunityNote?: string;
  localInstituteTypes?: string[];
}

interface JsonFileCache<T> {
  mtimeMs: number;
  data: T;
}

let _profilesCache: JsonFileCache<Record<string, CityGeneratedProfile>> | null = null;
let _customCopyCache: JsonFileCache<Record<string, CityCustomCopy>> | null = null;

function readCachedJson<T>(relPath: string, cacheRef: JsonFileCache<T> | null, setCache: (v: JsonFileCache<T>) => void, fallback: T): T {
  try {
    const fullPath = path.join(process.cwd(), relPath);
    if (!fs.existsSync(fullPath)) return fallback;
    const stat = fs.statSync(fullPath);
    if (cacheRef && cacheRef.mtimeMs === stat.mtimeMs) {
      return cacheRef.data;
    }
    const parsed = JSON.parse(fs.readFileSync(fullPath, 'utf-8')) as T;
    setCache({ mtimeMs: stat.mtimeMs, data: parsed });
    return parsed;
  } catch {
    return fallback;
  }
}

export function loadCityProfilesMap(): Record<string, CityGeneratedProfile> {
  return readCachedJson('src/data/city_profiles_222.json', _profilesCache, (v) => { _profilesCache = v; }, {});
}

export function loadCityDomainCustomCopyMap(): Record<string, CityCustomCopy> {
  return readCachedJson('src/data/city_domain_custom_copy.json', _customCopyCache, (v) => { _customCopyCache = v; }, {});
}

export function getCityProfileData(citySlug: string): CityGeneratedProfile | undefined {
  return loadCityProfilesMap()[citySlug];
}

export interface CityMarketProfile {
  internStipendRange: string;
  fresherCtcRange: string;
  dominantSectors: [string, string, string];
  nearbyHubs: string[];
  dhanveeHubSlug?: string;
}

export interface VerifiedAlumniCard {
  certId: string;
  holderName: string;
  domain: string;
  score: number;
  verifyUrl: string;
}

export interface PartnerRoleLink {
  company: string;
  title: string;
  url: string;
  badge: string;
}

export interface CityBlogLink {
  slug: string;
  title: string;
  date: string;
  readTime: string;
}

export interface LiveCityOpportunityItem {
  id: number;
  company: string;
  role: string;
  location: string;
  work_model: string;
  stipend: string;
  source: string;
  url: string;
}

export interface LiveCityOpportunitiesPayload {
  internship_count: number;
  job_count: number;
  recent_internships: LiveCityOpportunityItem[];
  recent_jobs: LiveCityOpportunityItem[];
}

export interface CityProgramContext {
  citySlug: string;
  cityName: string;
  market: CityMarketProfile;
  capstoneScenario: string;
  verifiedAlumni: VerifiedAlumniCard[];
  partnerRoles: PartnerRoleLink[];
  nearbyHubCities: { slug: string; name: string }[];
  recentBlogs: CityBlogLink[];
  extraFaqs: { question: string; answer: string }[];
  customCopy: CityCustomCopy;
  cityProfile?: CityGeneratedProfile;
}

const CITY_MARKETS: Record<string, CityMarketProfile> = {
  'bengaluru': {
    internStipendRange: '₹15,000 – ₹35,000 / mo',
    fresherCtcRange: '₹6.0 – ₹12.0 LPA',
    dominantSectors: ['B2B SaaS', 'AI Agent Platforms', 'FinTech'],
    nearbyHubs: ['hyderabad', 'chennai', 'pune', 'remote'],
    dhanveeHubSlug: 'bangalore',
  },
  'delhi-ncr': {
    internStipendRange: '₹12,000 – ₹28,000 / mo',
    fresherCtcRange: '₹5.2 – ₹10.5 LPA',
    dominantSectors: ['D2C Commerce', 'EdTech & GovTech', 'Enterprise AI'],
    nearbyHubs: ['jaipur', 'lucknow', 'chandigarh', 'remote'],
    dhanveeHubSlug: 'delhi',
  },
  'mumbai': {
    internStipendRange: '₹15,000 – ₹32,000 / mo',
    fresherCtcRange: '₹5.8 – ₹11.5 LPA',
    dominantSectors: ['FinTech & Payments', 'Capital Markets BI', 'MediaTech'],
    nearbyHubs: ['pune', 'ahmedabad', 'bengaluru', 'remote'],
    dhanveeHubSlug: 'mumbai',
  },
  'pune': {
    internStipendRange: '₹12,000 – ₹25,000 / mo',
    fresherCtcRange: '₹5.0 – ₹9.5 LPA',
    dominantSectors: ['Enterprise SaaS', 'Cloud Automation', 'Automotive Tech'],
    nearbyHubs: ['mumbai', 'nagpur', 'hyderabad', 'remote'],
    dhanveeHubSlug: 'pune',
  },
  'hyderabad': {
    internStipendRange: '₹12,000 – ₹28,000 / mo',
    fresherCtcRange: '₹5.5 – ₹10.8 LPA',
    dominantSectors: ['Global Capability Centers', 'Cloud & Data Platforms', 'Applied AI'],
    nearbyHubs: ['bengaluru', 'visakhapatnam', 'chennai', 'remote'],
    dhanveeHubSlug: 'hyderabad',
  },
  'chennai': {
    internStipendRange: '₹12,000 – ₹26,000 / mo',
    fresherCtcRange: '₹5.0 – ₹9.8 LPA',
    dominantSectors: ['B2B SaaS Unicorns', 'FinTech Infrastructure', 'Enterprise Security'],
    nearbyHubs: ['bengaluru', 'coimbatore', 'hyderabad', 'remote'],
    dhanveeHubSlug: 'chennai',
  },
  'kolkata': {
    internStipendRange: '₹10,000 – ₹20,000 / mo',
    fresherCtcRange: '₹4.2 – ₹8.0 LPA',
    dominantSectors: ['IT Services & Consulting', 'Remote SaaS', 'Analytics'],
    nearbyHubs: ['bhubaneswar', 'delhi-ncr', 'bengaluru', 'remote'],
  },
  'ahmedabad': {
    internStipendRange: '₹10,000 – ₹22,000 / mo',
    fresherCtcRange: '₹4.5 – ₹8.5 LPA',
    dominantSectors: ['GIFT City FinTech', 'E-Commerce Automation', 'SaaS'],
    nearbyHubs: ['mumbai', 'indore', 'jaipur', 'remote'],
  },
  'jaipur': {
    internStipendRange: '₹8,000 – ₹18,000 / mo',
    fresherCtcRange: '₹4.0 – ₹7.5 LPA',
    dominantSectors: ['D2C Product Studios', 'E-Commerce APIs', 'Remote Analytics'],
    nearbyHubs: ['delhi-ncr', 'ahmedabad', 'indore', 'remote'],
  },
  'lucknow': {
    internStipendRange: '₹8,000 – ₹16,000 / mo',
    fresherCtcRange: '₹3.8 – ₹7.0 LPA',
    dominantSectors: ['MSME Digitalization', 'Python Automation', 'EdTech'],
    nearbyHubs: ['delhi-ncr', 'jaipur', 'indore', 'remote'],
  },
  'chandigarh': {
    internStipendRange: '₹10,000 – ₹20,000 / mo',
    fresherCtcRange: '₹4.2 – ₹8.2 LPA',
    dominantSectors: ['Mohali SaaS', 'Web & Mobile Studios', 'Cloud Ops'],
    nearbyHubs: ['delhi-ncr', 'jaipur', 'lucknow', 'remote'],
  },
  'indore': {
    internStipendRange: '₹8,000 – ₹18,000 / mo',
    fresherCtcRange: '₹4.0 – ₹7.5 LPA',
    dominantSectors: ['IT Park SaaS', 'Full Stack Agencies', 'Data BI'],
    nearbyHubs: ['ahmedabad', 'nagpur', 'pune', 'remote'],
  },
  'kochi': {
    internStipendRange: '₹10,000 – ₹20,000 / mo',
    fresherCtcRange: '₹4.2 – ₹8.0 LPA',
    dominantSectors: ['Infopark SaaS', 'Cloud & DevOps', 'AI Product Teams'],
    nearbyHubs: ['coimbatore', 'bengaluru', 'chennai', 'remote'],
  },
  'bhubaneswar': {
    internStipendRange: '₹8,000 – ₹18,000 / mo',
    fresherCtcRange: '₹3.8 – ₹7.2 LPA',
    dominantSectors: ['GovTech & Analytics', 'Cloud Engineering', 'Enterprise IT'],
    nearbyHubs: ['kolkata', 'visakhapatnam', 'hyderabad', 'remote'],
  },
  'nagpur': {
    internStipendRange: '₹8,000 – ₹17,000 / mo',
    fresherCtcRange: '₹3.8 – ₹7.2 LPA',
    dominantSectors: ['MIHAN IT Corridor', 'Enterprise Automation', 'QA & Cloud'],
    nearbyHubs: ['pune', 'indore', 'hyderabad', 'remote'],
  },
  'coimbatore': {
    internStipendRange: '₹10,000 – ₹20,000 / mo',
    fresherCtcRange: '₹4.2 – ₹8.0 LPA',
    dominantSectors: ['Industrial IoT & SaaS', 'Full Stack Engineering', 'BI Analytics'],
    nearbyHubs: ['chennai', 'kochi', 'bengaluru', 'remote'],
  },
  'visakhapatnam': {
    internStipendRange: '₹9,000 – ₹18,000 / mo',
    fresherCtcRange: '₹4.0 – ₹7.5 LPA',
    dominantSectors: ['Fintech Valley', 'Maritime & Supply Chain BI', 'Cloud Apps'],
    nearbyHubs: ['hyderabad', 'bhubaneswar', 'chennai', 'remote'],
  },
  'remote': {
    internStipendRange: '₹5,000 – ₹25,000 / mo',
    fresherCtcRange: '₹4.5 – ₹10.0 LPA',
    dominantSectors: ['Distributed SaaS', 'Remote AI Squads', 'Async Product Teams'],
    nearbyHubs: ['bengaluru', 'delhi-ncr', 'mumbai', 'hyderabad'],
    dhanveeHubSlug: 'remote',
  },
};

function domainMatches(candidateDomain: string, slug: string): boolean {
  const d = candidateDomain.toLowerCase();
  if (slug.includes('data')) return d.includes('data');
  if (slug.includes('ai') || slug.includes('ml') || slug.includes('machine') || slug.includes('gen')) {
    return d.includes('ai') || d.includes('machine') || d.includes('intelligence');
  }
  if (slug.includes('full-stack') || slug.includes('web')) return d.includes('full stack') || d.includes('web');
  if (slug.includes('python')) return d.includes('python');
  if (slug.includes('cyber')) return d.includes('cyber');
  if (slug.includes('devops') || slug.includes('cloud')) return d.includes('devops') || d.includes('cloud');
  if (slug.includes('ui-ux')) return d.includes('ui') || d.includes('ux');
  if (slug.includes('mobile')) return d.includes('mobile');
  if (slug.includes('digital') || slug.includes('marketing')) return d.includes('marketing');
  return true;
}

function hashCityIndex(citySlug: string): number {
  let h = 0;
  for (let i = 0; i < citySlug.length; i++) {
    h = (h * 31 + citySlug.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getCityProgramContext(
  tier: CityProgramTier,
  domainSlug: string,
  domainTitle: string,
  citySlug: string
): CityProgramContext {
  const baseCityMeta = GEO_CITIES[citySlug] || GEO_CITIES['remote'];
  const genProfile = getCityProfileData(citySlug);
  const cityMeta = {
    ...baseCityMeta,
    techCorridorFocus: genProfile?.techCorridorFocus || baseCityMeta.techCorridorFocus,
    campusEcosystem: genProfile?.campusEcosystem || baseCityMeta.campusEcosystem,
  };

  const presetMarket = CITY_MARKETS[citySlug];
  const nearbyHub = genProfile?.nearbyHub || baseCityMeta.nearbyHub || 'bengaluru';
  const genSectors = genProfile?.dominantSectors && genProfile.dominantSectors.length >= 3
    ? ([genProfile.dominantSectors[0], genProfile.dominantSectors[1], genProfile.dominantSectors[2]] as [string, string, string])
    : (['Remote SaaS', 'Applied AI Systems', 'MSME Digitalization'] as [string, string, string]);
  const market: CityMarketProfile = presetMarket || {
    internStipendRange: genProfile?.internStipendRange || '₹6,000 – ₹18,000 / mo',
    fresherCtcRange: genProfile?.fresherCtcRange || '₹3.8 – ₹7.5 LPA',
    dominantSectors: genSectors,
    nearbyHubs: Array.from(new Set([nearbyHub, 'bengaluru', 'delhi-ncr', 'remote'])),
    dhanveeHubSlug: CITY_MARKETS[nearbyHub]?.dhanveeHubSlug,
  };

  const customCopyMap = loadCityDomainCustomCopyMap();
  const customCopy: CityCustomCopy = customCopyMap[`${domainSlug}::${citySlug}`] || {};

  const cityName = cityMeta.name;
  const [sec1, sec2, sec3] = market.dominantSectors;

  // Tier-distinct capstone scenario tailored to city sectors
  const capstoneScenario =
    tier === 'internship'
      ? customCopy.internship_local_angle || `Ship production pull requests for ${cityName}'s ${sec1} and ${sec2} hiring benchmarks — building audited ${domainTitle} deliverables that map directly to ${market.internStipendRange} internship interviews.`
      : tier === 'job'
      ? customCopy.job_local_angle || `Prepare for ${cityName}'s ${sec1} and ${sec2} full-time engineering interviews (${market.fresherCtcRange}) with audited GitHub pull requests, Turnitin scorecards, and ATS-ready proof dossiers.`
      : tier === 'fellowship'
      ? `Execute an 8-week live client repository sprint tuned to ${cityName}'s ${sec1} & ${sec3} teams, graduating with a Turnitin-checked dossier and 9-dimension rubric for ${market.fresherCtcRange} roles.`
      : tier === 'accelerate'
      ? `Complete intermediate ${domainTitle} system-design & refactoring sprints modeled on ${cityName}'s ${sec1} and ${sec2} production architectures with 1:1 mentor code audits.`
      : `Bridge campus theory in ${cityName} (${cityMeta.campusEcosystem}) into a guided 0-to-1 ${domainTitle} portfolio project aligned with ${sec1} entry-level expectations.`;

  // Match verified alumni deterministically per city + domain
  type RawCand = {
    certId: string;
    holderName: string;
    domain: string;
    score?: number;
    verifyUrl: string;
    verified?: boolean;
  };
  const verifiedPool = (directoryCandidates as RawCand[]).filter(
    (c) => c.verified === true && domainMatches(c.domain || '', domainSlug)
  );
  const fallbackPool = (directoryCandidates as RawCand[]).filter((c) => c.verified === true);
  const pool = verifiedPool.length >= 3 ? verifiedPool : fallbackPool;

  const verifiedAlumni: VerifiedAlumniCard[] = [];
  if (pool.length > 0) {
    const start = hashCityIndex(citySlug + tier) % pool.length;
    for (let i = 0; i < Math.min(3, pool.length); i++) {
      const item = pool[(start + i * 3) % pool.length];
      verifiedAlumni.push({
        certId: item.certId,
        holderName: item.holderName,
        domain: item.domain,
        score: item.score || 92,
        verifyUrl: item.verifyUrl || `/verify/${item.certId}`,
      });
    }
  }

  // Partner role links (including Dhanvee's 4 live LMS roles)
  const partnerRoles: PartnerRoleLink[] = [];
  if (market.dhanveeHubSlug) {
    if (domainSlug.includes('ai') || domainSlug.includes('ml')) {
      partnerRoles.push({
        company: 'Dhanvee (dhanvee.info)',
        title: `AI Agent Developer — ${cityMeta.shortName}`,
        url: 'https://lms.dbert.in/internships/ai-agent-developer-dhanvee-fintech-beta-258',
        badge: 'Live on LMS',
      });
    } else if (domainSlug.includes('data')) {
      partnerRoles.push({
        company: 'Dhanvee (dhanvee.info)',
        title: `Machine Learning Analyst — ${cityMeta.shortName}`,
        url: 'https://lms.dbert.in/internships/machine-learning-analyst-dhanvee-fintech-beta-257',
        badge: 'Live on LMS',
      });
    } else if (domainSlug.includes('python')) {
      partnerRoles.push({
        company: 'Dhanvee (dhanvee.info)',
        title: `Python Developer — ${cityMeta.shortName}`,
        url: 'https://lms.dbert.in/internships/python-developer-dhanvee-fintech-beta-259',
        badge: 'Live on LMS',
      });
    } else if (domainSlug.includes('digital')) {
      partnerRoles.push({
        company: 'Dhanvee (dhanvee.info)',
        title: `Business Development Partner — ${cityMeta.shortName}`,
        url: 'https://lms.dbert.in/internships/business-development-partner-dhanvee-fintech-beta-256',
        badge: 'Live on LMS',
      });
    }
  }
  partnerRoles.push({
    company: 'DBERT Portfolio & Partners',
    title: `Browse All Live ${domainTitle} Openings`,
    url: `https://lms.dbert.in/internships/${domainSlug === 'data-analytics' ? 'data-analyst' : domainSlug}`,
    badge: '255+ Active Roles',
  });

  const nearbyHubCities = market.nearbyHubs
    .filter((s) => s !== citySlug && GEO_CITIES[s])
    .map((s) => ({ slug: s, name: GEO_CITIES[s].name }));

  const extraFaqs: { question: string; answer: string }[] = [
    ...(customCopy.local_faqs || []).slice(0, 2),
    {
      question: `What is the average ${domainTitle} stipend and fresher salary in ${cityName}?`,
      answer: `In ${cityName}, ${domainTitle} internships typically offer ${market.internStipendRange}, while entry-level full-time roles across ${sec1} and ${sec2} range from ${market.fresherCtcRange} depending on verified GitHub pull requests and system design proof.`,
    },
    {
      question: `Which ${cityName} colleges and tech corridors align with DBERT's ${domainTitle} ${tier}?`,
      answer: `${cityMeta.campusEcosystem} Our ${tier} sprint deliverables are calibrated to ${cityMeta.techCorridorFocus}`,
    },
  ];

  // Match 3 recent blog posts, prioritizing the exact (domain, city) 2026 guide first
  const allPosts = getAllPosts();
  const exactSlug = `${domainSlug}-jobs-internships-skills-salary-${citySlug}-2026`;
  const exactMatch = allPosts.filter((p) => p.slug === exactSlug);
  const kwList = domainSlug.split('-').filter((w) => w.length > 2);
  const matchedBlogs = allPosts.filter((p) => {
    if (p.slug === exactSlug) return false;
    const hay = `${p.title} ${p.desc} ${(p.tags || []).join(' ')}`.toLowerCase();
    return kwList.some((k) => hay.includes(k)) && hay.includes(cityName.toLowerCase());
  });
  const domainFallback = allPosts.filter((p) => {
    if (p.slug === exactSlug) return false;
    const hay = `${p.title} ${p.desc} ${(p.tags || []).join(' ')}`.toLowerCase();
    return kwList.some((k) => hay.includes(k));
  });
  const combined = [...exactMatch, ...matchedBlogs, ...domainFallback, ...allPosts];
  const seenSlugs = new Set<string>();
  const recentBlogs: CityBlogLink[] = [];
  for (const p of combined) {
    if (seenSlugs.has(p.slug)) continue;
    seenSlugs.add(p.slug);
    recentBlogs.push({ slug: p.slug, title: p.title, date: p.date, readTime: p.readTime });
    if (recentBlogs.length >= 3) break;
  }

  return {
    citySlug,
    cityName,
    market,
    capstoneScenario,
    verifiedAlumni,
    partnerRoles,
    nearbyHubCities,
    recentBlogs,
    extraFaqs,
    customCopy,
    cityProfile: genProfile,
  };
}

export async function fetchLiveCityOpportunities(
  domainSlug: string,
  citySlug: string
): Promise<LiveCityOpportunitiesPayload | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 1500);
  try {
    const mappedDomain = domainSlug === 'data-analytics' ? 'data-analyst' : domainSlug;
    const url = `https://lms.dbert.in/api/public/city-opportunities?domain=${encodeURIComponent(mappedDomain)}&city=${encodeURIComponent(citySlug)}`;
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as LiveCityOpportunitiesPayload;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
