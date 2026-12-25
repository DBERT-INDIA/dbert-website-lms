import type { LiveCityOpportunityItem } from '@/lib/cityIntelligence';

export function toOpportunityLedgerRows(
  items: LiveCityOpportunityItem[] | undefined,
  fallbackLocation: string,
  limit = 6
) {
  return (items ?? []).slice(0, limit).map((opp) => ({
    title: opp.role,
    meta: `${opp.company} · ${opp.stipend || opp.work_model || 'Verified Opening'}`,
    description: `${opp.work_model} · ${opp.location || fallbackLocation}`,
    link: { label: 'Apply on LMS ->', href: opp.url },
  }));
}
