'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import s from './r3Pages.module.css';

export default function EquityCalculatorWidget() {
  const [equityPct, setEquityPct] = useState(4);
  const [totalShares, setTotalShares] = useState(1000000);

  const dbertShares = Math.round((totalShares * equityPct) / 100);
  const founderShares = totalShares - dbertShares;
  const estSquadMonths = equityPct <= 3 ? '6–8 weeks' : equityPct <= 5 ? '8–12 weeks' : '12–16 weeks';

  return (
    <section className={s.panel} aria-labelledby="equity-calc-title">
      <div className={s.panelHead}>
        <span className={s.eyebrow}>P081 · Interactive Equity Split Arithmetic</span>
        <span className={s.badge}>FAST / Advisory Model · 2%–8%</span>
      </div>

      <h2 id="equity-calc-title" className={s.title}>
        How an equity arrangement works
      </h2>
      <p className={s.lead}>
        Adjust the hypothetical share split to inspect arithmetic dilution against milestone-vested engineering delivery.
        Actual scope, IP assignment, and vesting clauses depend on the signed bilateral agreement.
      </p>

      <div className={s.split}>
        <div>
          <label className={s.fieldLabel} style={{ marginBottom: '16px' }}>
            <span>Hypothetical Studio Equity Allocation: {equityPct}%</span>
            <input
              type="range"
              min={2}
              max={8}
              step={1}
              value={equityPct}
              onChange={(e) => setEquityPct(Number(e.target.value))}
              style={{ accentColor: '#ff694b' }}
            />
          </label>

          <div className={s.tabRow} role="group" aria-label="Authorized share pool presets">
            {[100000, 1000000, 10000000].map((pool) => (
              <button
                key={pool}
                type="button"
                className={s.tabBtn}
                aria-pressed={totalShares === pool}
                onClick={() => setTotalShares(pool)}
              >
                {pool.toLocaleString('en-IN')} shares
              </button>
            ))}
          </div>

          <div className={s.statRow} style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div className={s.statBox}>
              <span className={s.statNum}>{100 - equityPct}%</span>
              <span className={s.statLbl}>Founder Retained ({founderShares.toLocaleString('en-IN')})</span>
            </div>
            <div className={s.statBox}>
              <span className={s.statNum}>{equityPct}%</span>
              <span className={s.statLbl}>Milestone Equity ({dbertShares.toLocaleString('en-IN')})</span>
            </div>
            <div className={s.statBox}>
              <span className={s.statNum}>{estSquadMonths}</span>
              <span className={s.statLbl}>Illustrative Build Scope</span>
            </div>
          </div>
        </div>

        <div className={s.outcomeBox}>
          <strong style={{ display: 'block', marginBottom: '8px', color: '#f0f7eb' }}>
            Milestone-Vested Protection
          </strong>
          <p style={{ margin: '0 0 12px 0' }}>
            Under milestone-linked advisory shares, equity vests only as agreed code deliverables ship. You keep 100%
            proprietary IP ownership and zero agency cash burn during the initial build window.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link href="/startups/services/equity/term-sheets" className="btn btn-outline btn-sm">
              Read Sample Term Sheet &rarr;
            </Link>
            <Link href="/startups/register" className="btn btn-primary btn-sm">
              Start Application &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
