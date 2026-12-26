'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { LmsOpportunity } from '@/lib/lmsOpportunities';
import s from './r3Pages.module.css';

interface InternshipsBoardClientProps {
  items: LmsOpportunity[];
  fetchError?: boolean;
}

export default function InternshipsBoardClient({ items, fetchError = false }: InternshipsBoardClientProps) {
  const [query, setQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [modeFilter, setModeFilter] = useState('');

  const locations = useMemo(() => {
    const set = new Set<string>();
    items.forEach((item) => {
      if (item.location) set.add(item.location);
    });
    return Array.from(set).sort();
  }, [items]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      const hay = `${item.title} ${item.company_name} ${item.description} ${item.domain}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (locationFilter && item.location !== locationFilter) return false;
      const modeText = `${item.work_mode || ''} ${item.location || ''}`.toLowerCase();
      const isRemote = modeText.includes('remote') || modeText.includes('wfh') || modeText.includes('work from home');
      if (modeFilter === 'remote' && !isRemote) {
        return false;
      }
      if (modeFilter === 'onsite' && isRemote) {
        return false;
      }
      return true;
    });
  }, [items, query, locationFilter, modeFilter]);

  const clearFilters = () => {
    setQuery('');
    setLocationFilter('');
    setModeFilter('');
  };

  return (
    <section className={s.panel} aria-labelledby="internships-board-title">
      <div className={s.panelHead}>
        <span className={s.eyebrow}>Free External Employer Listings</span>
        <span className={s.badge}>Free to apply · No phone gate</span>
      </div>

      <h2 id="internships-board-title" className={s.title}>
        Find an internship you can apply for
      </h2>
      <p className={s.lead}>
        Applying to an external employer is free. Filter by role, location, or work mode and check the closing window
        and destination before you apply.
      </p>

      <div className={s.filterBar}>
        <label className={s.fieldLabel}>
          <span>Search by role or skill</span>
          <input
            className={s.input}
            placeholder="e.g. Python, React, Data, QA"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>

        <label className={s.fieldLabel}>
          <span>Location</span>
          <select className={s.select} value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)}>
            <option value="">All locations</option>
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </label>

        <label className={s.fieldLabel}>
          <span>Work mode</span>
          <select className={s.select} value={modeFilter} onChange={(e) => setModeFilter(e.target.value)}>
            <option value="">All modes</option>
            <option value="remote">Remote / WFH</option>
            <option value="onsite">Onsite / Hybrid</option>
          </select>
        </label>

        <button type="button" className="btn btn-outline" onClick={clearFilters}>
          Clear filters
        </button>
      </div>

      {fetchError && items.length === 0 ? (
        <div className={s.outcomeBox}>
          We can’t load the live listings right now. Try again shortly or{' '}
          <a
            href="https://lms.dbert.in/internships"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--r3p-accent)', textDecoration: 'underline' }}
          >
            open the DBERT Jobs board ↗
          </a>
          .
        </div>
      ) : filtered.length === 0 ? (
        <div className={s.outcomeBox}>
          We couldn’t find an open position with those filters. Try a wider location or{' '}
          <button
            type="button"
            onClick={clearFilters}
            style={{ color: 'var(--r3p-accent)', textDecoration: 'underline', background: 'none', border: 0 }}
          >
            see all current openings
          </button>
          .
        </div>
      ) : (
        <div className={s.listGrid}>
          {filtered.map((opp) => (
            <article key={opp.id} className={s.itemCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                <span className={s.badge}>{opp.company_name}</span>
                <span style={{ fontSize: '11px', fontFamily: 'var(--font-m)', color: 'var(--r3p-faint)' }}>
                  {opp.location}
                </span>
              </div>
              <h3 style={{ fontSize: '17px', color: 'var(--r3p-text)', margin: 0 }}>{opp.title}</h3>
              <p style={{ fontSize: '13px', color: 'var(--r3p-muted)', margin: 0, lineHeight: 1.5 }}>{opp.description}</p>
              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--r3p-divider)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  fontSize: '12px',
                  fontFamily: 'var(--font-m)',
                }}
              >
                <span style={{ color: 'var(--r3p-muted)' }}>{opp.stipend_display || 'External listing'}</span>
                <a
                  href={/^https?:\/\//i.test(opp.url || '') ? opp.url : 'https://lms.dbert.in/internships'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  View listing on DBERT Jobs ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      <div
        style={{
          marginTop: '24px',
          paddingTop: '16px',
          borderTop: '1px solid var(--r3p-divider)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <span style={{ fontSize: '13px', color: 'var(--r3p-muted)' }}>
          Looking for supervised engineering practice instead? <strong>Training is optional.</strong>
        </span>
        <Link href="/learners" className="btn btn-outline btn-sm">
          Compare training programmes &amp; fees &rarr;
        </Link>
      </div>
    </section>
  );
}
