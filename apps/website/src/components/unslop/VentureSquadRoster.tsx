'use client';

import React, { useEffect, useState } from 'react';
import Link from '@/components/unslop/SampleLink';
import { fetchVentureTeams, type VentureProjectSummary } from '@/lib/ventureTeams';
import { SectionHeader } from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export default function VentureSquadRoster({
  projectSlug,
  projectName,
}: {
  projectSlug: string;
  projectName: string;
}) {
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

  const members = project?.members ?? [];
  const activeCount = project?.activeCount ?? 0;
  const maxMembers = project?.maxMembers ?? 10;

  return (
    <section className={styles.section} aria-labelledby={`squad-${projectSlug}`}>
      <SectionHeader
        eyebrow={`Founding Venture Squad · ${activeCount} / ${maxMembers} Active Seats`}
        title={`Engineers building ${projectName}`}
        subtitle="Verified builders promoted into the venture squad with audited PR history and cryptographically verifiable DBERT credentials."
        action={{ label: 'Inspect verified directory', href: '/verify/directory' }}
      />

      {members.length > 0 ? (
        <div className={styles.ledger}>
          {members.map((m) => (
            <div key={`${m.certId}-${m.name}`} className={styles.ledgerRow3}>
              <div className={styles.ledgerPrimary}>
                <span className={styles.ledgerTitle}>{m.name}</span>
                {m.domain ? <span className={styles.monoMeta}>{m.domain}</span> : null}
              </div>
              <p className={styles.ledgerDesc}>
                {m.positionTitle} · {m.statusLabel || 'Active Venture Engineer'} · {m.companyName}
              </p>
              <Link href={`/verify/${encodeURIComponent(m.certId)}`} className={styles.quietLink}>
                <span>{m.certId}</span>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p className={styles.monoMeta}>
          Live venture seat ledger syncs from lms.dbert.in · Apply via the Fellowship ladder to join the {projectName} repository squad.
        </p>
      )}
    </section>
  );
}
