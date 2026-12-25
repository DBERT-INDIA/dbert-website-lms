'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import s from './r3Pages.module.css';

interface InvoiceField {
  id: 'issued' | 'due' | 'total';
  label: string;
  value: string;
  prompt: string;
  explanation: string;
  rect: { x: number; y: number; w: number; h: number };
}

const FIELDS: InvoiceField[] = [
  {
    id: 'issued',
    label: 'Issued',
    value: '4 June 2026',
    prompt: 'Which label identifies the invoice date?',
    explanation: 'You chose 4 June 2026 (Issued). Keeping Issued separate from Payment due avoids premature overdue flags in accounting syncs.',
    rect: { x: 24, y: 82, w: 170, h: 42 },
  },
  {
    id: 'due',
    label: 'Payment due',
    value: '4 July 2026',
    prompt: 'What would happen if the two dates were swapped?',
    explanation: 'You chose 4 July 2026 (Payment due). The invoice date is 4 June 2026. Swapping them triggers false 30-day ledger mismatches.',
    rect: { x: 214, y: 82, w: 170, h: 42 },
  },
  {
    id: 'total',
    label: 'Total',
    value: '₹8,400',
    prompt: 'Can you trace the amount to the total line?',
    explanation: 'You chose ₹8,400 (Total). Bilateral arithmetic checks verify subtotal (₹7,119) + GST (₹1,281) = ₹8,400 before webhook dispatch.',
    rect: { x: 24, y: 180, w: 360, h: 46 },
  },
];

export default function DocumentAiInvoiceDemo() {
  const [selectedId, setSelectedId] = useState<'issued' | 'due' | 'total'>('due');
  const current = FIELDS.find((f) => f.id === selectedId) || FIELDS[1];

  return (
    <section className={s.panel} aria-labelledby="docai-demo-title">
      <div className={s.panelHead}>
        <span className={s.eyebrow}>P018 · Interactive Extraction Review</span>
        <span className={s.badge}>Fictional sample invoice · No upload needed</span>
      </div>

      <h2 id="docai-demo-title" className={s.title}>
        Which date should go into the invoice record?
      </h2>
      <p className={s.lead}>
        There are two dates on this fictional invoice. Select any extracted field below to inspect where the system
        located the value on the page and verify why a swap breaks downstream ledgers.
      </p>

      <div className={s.tabRow} role="group" aria-label="Select sample invoice field">
        {FIELDS.map((field) => (
          <button
            key={field.id}
            type="button"
            className={s.tabBtn}
            aria-pressed={selectedId === field.id}
            onClick={() => setSelectedId(field.id)}
          >
            {field.label}: {field.value}
          </button>
        ))}
      </div>

      <div className={s.split}>
        <div className={s.blueprintSheet}>
          <svg
            viewBox="0 0 410 250"
            className={s.svgDraw}
            style={{ width: '100%' }}
            role="img"
            aria-label={`Sample invoice highlighting ${current.label}: ${current.value}`}
          >
            <rect x="10" y="10" width="390" height="230" rx="8" fill="#080e14" stroke="#3a4547" strokeWidth="1.5" />
            <text x="24" y="42" fill="#f0f7eb" fontSize="13" fontFamily="monospace" fontWeight="600">
              INVOICE #SAMPLE-2026-041 (FICTIONAL)
            </text>
            <line x1="24" y1="58" x2="386" y2="58" stroke="#2b383b" strokeWidth="1" />

            {FIELDS.map((field) => {
              const isSelected = field.id === selectedId;
              return (
                <g key={field.id} onClick={() => setSelectedId(field.id)} style={{ cursor: 'pointer' }}>
                  <rect
                    x={field.rect.x}
                    y={field.rect.y}
                    width={field.rect.w}
                    height={field.rect.h}
                    rx="5"
                    fill={isSelected ? 'rgba(255, 105, 75, 0.16)' : '#0d171b'}
                    stroke={isSelected ? '#ff694b' : '#3a4547'}
                    strokeWidth={isSelected ? '2' : '1'}
                  />
                  <text x={field.rect.x + 10} y={field.rect.y + 16} fill="#9fb3af" fontSize="10" fontFamily="monospace">
                    {field.label.toUpperCase()}
                  </text>
                  <text
                    x={field.rect.x + 10}
                    y={field.rect.y + 33}
                    fill={isSelected ? '#ff8a6c' : '#f0f7eb'}
                    fontSize="13"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    {field.value}
                  </text>
                </g>
              );
            })}

            <text x="24" y="154" fill="#9fb3af" fontSize="11" fontFamily="monospace">
              Subtotal: ₹7,119 · GST (18%): ₹1,281
            </text>
          </svg>
        </div>

        <div>
          <div className={`${s.outcomeBox} ${s.outcomeOk}`} aria-live="polite">
            <strong style={{ display: 'block', marginBottom: '6px', color: '#f0f7eb' }}>
              Review prompt: {current.prompt}
            </strong>
            <p style={{ margin: 0 }}>{current.explanation}</p>
          </div>
          <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <Link href="/ai-solutions/consultation" className="btn btn-primary">
              Discuss a document trial &rarr;
            </Link>
          </div>
          <p className={s.disclosure}>
            How this example works: This fictional sample demonstrates DBERT Document AI’s human-review principle. It
            does not represent live customer extraction metrics. Keep sensitive customer files out of initial enquiries.
          </p>
        </div>
      </div>
    </section>
  );
}
