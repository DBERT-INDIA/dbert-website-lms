'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './unslop.module.css';

export interface FaqLedgerItem {
  question: string;
  answer: string;
}

export default function FaqLedger({
  heading = 'Frequently asked questions',
  eyebrow,
  items,
}: {
  heading?: string;
  eyebrow?: string;
  items: FaqLedgerItem[];
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className={styles.section} aria-label={heading}>
      <div className={styles.sectionHeader}>
        {eyebrow && <span className={styles.monoCode}>{eyebrow}</span>}
        <h2 className={styles.sectionTitle}>{heading}</h2>
      </div>

      <div className={styles.faqList}>
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.question} className={styles.faqItem}>
              <button
                type="button"
                className={styles.faqBtn}
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.5}
                  style={{
                    flexShrink: 0,
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 160ms cubic-bezier(0.2, 0.8, 0.2, 1)',
                  }}
                />
              </button>
              {isOpen && <p className={styles.faqAnswer}>{item.answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
