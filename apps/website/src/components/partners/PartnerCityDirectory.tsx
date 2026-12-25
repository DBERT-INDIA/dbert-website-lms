'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import type { PartnerCity } from '@/data/partner_cities.config';

interface PartnerCityDirectoryProps {
  cities: PartnerCity[];
  states: string[];
}

export default function PartnerCityDirectory({ cities, states }: PartnerCityDirectoryProps) {
  const [query, setQuery] = useState('');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedTier, setSelectedTier] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cities.filter((c) => {
      const mQ = !q || c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q) || c.industrialFocus.toLowerCase().includes(q);
      const mS = selectedState === 'all' || c.state === selectedState;
      const mT = selectedTier === 'all' || c.tier === selectedTier;
      return mQ && mS && mT;
    });
  }, [cities, query, selectedState, selectedTier]);

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        <input
          type="text"
          aria-label="Search partner cities, states, or tech hubs"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search cities, states, or tech hubs..."
          style={{ flex: '1 1 240px', padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }}
        />
        <select
          aria-label="Filter partner cities by state or union territory"
          value={selectedState}
          onChange={(e) => setSelectedState(e.target.value)}
          style={{ padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }}
        >
          <option value="all">All States &amp; UTs ({states.length})</option>
          {states.map((st) => (
            <option key={st} value={st}>{st}</option>
          ))}
        </select>
        <select
          aria-label="Filter partner cities by tier"
          value={selectedTier}
          onChange={(e) => setSelectedTier(e.target.value)}
          style={{ padding: '0.6rem 0.85rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }}
        >
          <option value="all">All Tiers ({cities.length})</option>
          <option value="Tier-1">Tier-1 Hubs</option>
          <option value="Tier-2">Tier-2 Cities</option>
          <option value="Tier-3">Tier-3 Cities</option>
        </select>
      </div>

      <p className="faint-label mb-4">Showing {filtered.length} of {cities.length} Educational Partner Cities</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '0.75rem' }}>
        {filtered.map((c) => (
          <Link
            key={c.slug}
            href={`/partners/educational/${c.slug}`}
            className="card card-lift"
            style={{ padding: '0.9rem 1rem', textDecoration: 'none' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
              <strong style={{ color: 'var(--text-primary)', fontSize: '0.96rem' }}>{c.name}</strong>
              <span className="tag-chip" style={{ fontSize: '0.68rem' }}>{c.tier}</span>
            </div>
            <div className="faint-label" style={{ fontSize: '0.78rem' }}>{c.state}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
