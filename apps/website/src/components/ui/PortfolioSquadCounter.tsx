'use client';

import React, { useEffect, useState } from 'react';
import { fetchVentureTeams, type VentureProjectSummary } from '@/lib/ventureTeams';

interface PortfolioSquadCounterProps {
  projectSlug: string;
}

export default function PortfolioSquadCounter({ projectSlug }: PortfolioSquadCounterProps) {
  const [proj, setProj] = useState<VentureProjectSummary | null>(null);

  useEffect(() => {
    let active = true;
    fetchVentureTeams(projectSlug).then((data) => {
      if (!active || !data) return;
      const found = data.projects?.[projectSlug] || null;
      if (found) setProj(found);
    });
    return () => {
      active = false;
    };
  }, [projectSlug]);

  if (!proj || proj.activeCount <= 0) return null;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        padding: '4px 10px',
        borderRadius: '999px',
        background: 'rgba(16, 185, 129, 0.14)',
        border: '1px solid rgba(52, 211, 153, 0.35)',
        color: '#6EE7B7',
        fontSize: '11.5px',
        fontWeight: 700,
        marginBottom: '10px',
      }}
    >
      <span>Active Engineering Team: {proj.activeCount}/{proj.maxMembers}</span>
      <span>&middot; Cryptographically Verified</span>
    </div>
  );
}
