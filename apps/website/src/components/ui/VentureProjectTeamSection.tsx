'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchVentureTeams, type VentureProjectSummary } from '@/lib/ventureTeams';

interface VentureProjectTeamSectionProps {
  projectSlug: string;
  projectName: string;
}

export default function VentureProjectTeamSection({
  projectSlug,
  projectName,
}: VentureProjectTeamSectionProps) {
  const [project, setProject] = useState<VentureProjectSummary | null>(null);

  useEffect(() => {
    let active = true;
    fetchVentureTeams(projectSlug).then((data) => {
      if (!active || !data) return;
      const found = data.projects?.[projectSlug] || null;
      if (found) setProject(found);
    });
    return () => {
      active = false;
    };
  }, [projectSlug]);

  const members = project?.members || [];
  const activeCount = project?.activeCount ?? 0;
  const maxMembers = project?.maxMembers ?? 10;

  if (members.length === 0) {
    return null;
  }

  return (
    <section
      id="founding-venture-team"
      className="card"
      style={{
        padding: '1.75rem',
        marginTop: '1.5rem',
        marginBottom: '1.5rem',
        border: '1px solid rgba(16, 185, 129, 0.35)',
        background: 'linear-gradient(145deg, rgba(16, 185, 129, 0.06), rgba(15, 23, 42, 0.72))',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
          flexWrap: 'wrap',
          marginBottom: '0.65rem',
        }}
      >
        <span className="doclabel" style={{ margin: 0, color: '#34D399' }}>
          &sect; FOUNDING PRODUCT &amp; VENTURE TEAM
        </span>
        <span
          className="tag-chip text-xs"
          style={{
            background: 'rgba(16, 185, 129, 0.14)',
            borderColor: 'rgba(52, 211, 153, 0.4)',
            color: '#6EE7B7',
          }}
        >
          {activeCount} / {maxMembers} Active Seats &middot; Verified Company Partners
        </span>
      </div>

      <h2 className="card-title" style={{ fontSize: '1.35rem', marginBottom: '0.4rem' }}>
        {projectName} Founding Engineering Team
      </h2>
      <p className="text-sm text-muted" style={{ marginBottom: '1.25rem' }}>
        Engineers and product builders promoted into {projectName}&apos;s dedicated venture team with cryptographically verified production credentials and active DBERT Company Portal access.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1rem',
        }}
      >
        {members.map((m) => (
          <div
            key={`${m.certId}-${m.name}`}
            className="card"
            style={{
              padding: '1.1rem',
              border: '1px solid rgba(148, 163, 184, 0.2)',
              background: 'rgba(15, 23, 42, 0.55)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '0.65rem',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  marginBottom: '0.35rem',
                }}
              >
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#34D399',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  Company Venture Partner
                </span>
                {m.certId && (
                  <span style={{ fontSize: '10.5px', fontFamily: 'monospace', color: '#94A3B8' }}>
                    {m.certId}
                  </span>
                )}
              </div>
              <h3 style={{ margin: '0 0 0.2rem', fontSize: '1rem', fontWeight: 700, color: '#F8FAFC' }}>
                {m.name}
              </h3>
              <p style={{ margin: '0 0 0.25rem', fontSize: '0.84rem', fontWeight: 600, color: '#E2B96F' }}>
                {m.positionTitle}
              </p>
              <p style={{ margin: 0, fontSize: '0.78rem', color: '#94A3B8' }}>{m.domain}</p>
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap', paddingTop: '0.5rem', borderTop: '1px solid rgba(148, 163, 184, 0.12)' }}>
              {m.verifyUrl && (
                <Link href={m.verifyUrl} className="accent-link text-xs">
                  Verify Credential &rarr;
                </Link>
              )}
              <a
                href="https://lms.dbert.in/company/login"
                target="_blank"
                rel="noopener noreferrer"
                className="accent-link text-xs"
                style={{ color: '#94A3B8' }}
              >
                Company Partner Portal &nearr;
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
