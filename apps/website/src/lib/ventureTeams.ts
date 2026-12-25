export interface VentureTeamMember {
  name: string;
  positionTitle: string;
  domain: string;
  certId: string;
  verifyUrl: string;
  projectSlug: string;
  projectTitle: string;
  projectPageUrl: string;
  statusLabel: string;
  companyName: string;
  joinedAt: string;
}

export interface VentureProjectSummary {
  slug: string;
  title: string;
  badge: string;
  pageUrl: string;
  maxMembers: number;
  poolPct: number;
  activeCount: number;
  members: VentureTeamMember[];
}

export interface VentureTeamsPayload {
  status: string;
  generated_at?: string;
  projects: Record<string, VentureProjectSummary>;
  by_cert_id: Record<string, VentureTeamMember>;
}

const VENTURE_TEAMS_ENDPOINT = 'https://lms.dbert.in/api/public/venture-teams';

export async function fetchVentureTeams(projectSlug?: string): Promise<VentureTeamsPayload | null> {
  try {
    const url = projectSlug
      ? `${VENTURE_TEAMS_ENDPOINT}?project=${encodeURIComponent(projectSlug)}`
      : VENTURE_TEAMS_ENDPOINT;
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const data = (await res.json()) as VentureTeamsPayload;
    if (data && data.status === 'ok') return data;
  } catch {
    // Graceful non-blocking fallback if offline
  }
  return null;
}
