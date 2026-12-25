export interface LmsOpportunity {
  id: number;
  post_type: 'internship' | 'job' | string;
  source: string;
  is_verified: boolean;
  title: string;
  company_name: string;
  domain: string;
  domain_slug: string;
  location: string;
  work_mode: string;
  duration: string;
  stipend_display: string;
  stipend_min: number;
  stipend_max: number;
  skills: string;
  description: string;
  path: string;
  url: string;
  apply_url: string;
  published_at: string;
  applications_count: number;
}

export interface LmsDomainTotal {
  domain: string;
  internship_count: number;
  job_count: number;
  total_openings: number;
  slug: string;
}

export interface LmsOpportunitiesResponse {
  status: string;
  total: number;
  count: number;
  domain_totals: LmsDomainTotal[];
  items: LmsOpportunity[];
}

export async function fetchLmsOpportunities(options?: {
  type?: 'internship' | 'job' | 'all';
  domain?: string;
  source?: 'post' | 'all';
  limit?: number;
}): Promise<LmsOpportunitiesResponse | null> {
  const baseUrl = (process.env.LMS_INTERNAL_API_URL || 'https://lms.dbert.in').replace(/\/$/, '');
  const params = new URLSearchParams();
  params.set('type', options?.type || 'all');
  params.set('source', options?.source || 'post');
  params.set('limit', String(options?.limit || 12));
  if (options?.domain) {
    params.set('domain', options.domain);
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch(`${baseUrl}/api/public/opportunities?${params.toString()}`, {
      signal: controller.signal,
      next: { revalidate: 300 },
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as LmsOpportunitiesResponse;
    if (!data || data.status !== 'success' || !Array.isArray(data.items)) {
      return null;
    }
    return data;
  } catch {
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}
