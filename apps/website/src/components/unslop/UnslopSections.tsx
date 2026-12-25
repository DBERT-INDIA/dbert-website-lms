import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { toSampleHref } from './sampleLinks';
import styles from './unslop.module.css';

export interface LinkAction {
  label: string;
  href: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: LinkAction;
}) {
  return (
    <div className={styles.sectionHeaderRow}>
      <div className={styles.sectionHeader}>
        {eyebrow && <span className={styles.monoCode}>{eyebrow}</span>}
        <h2 className={styles.sectionTitle}>{title}</h2>
        {subtitle && <p className={styles.sectionSub}>{subtitle}</p>}
      </div>
      {action && (
        <Link href={toSampleHref(action.href)} className={styles.quietLink}>
          {action.label}
          <ArrowRight size={14} strokeWidth={1.5} />
        </Link>
      )}
    </div>
  );
}

export function UnslopHero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  trustItems,
  visual,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: LinkAction;
  secondaryAction?: LinkAction;
  trustItems?: string[];
  visual?: React.ReactNode;
}) {
  const content = (
    <div className={styles.heroText}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h1 className={styles.headline}>{title}</h1>
      <p className={styles.subhead}>{description}</p>

      {(primaryAction || secondaryAction) && (
        <div className={styles.actions}>
          {primaryAction && (
            <Link href={toSampleHref(primaryAction.href)} className={styles.primaryBtn}>
              <span>{primaryAction.label}</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </Link>
          )}
          {secondaryAction && (
            <Link href={toSampleHref(secondaryAction.href)} className={styles.quietLink}>
              {secondaryAction.label}
            </Link>
          )}
        </div>
      )}

      {trustItems && trustItems.length > 0 && (
        <div className={styles.trustLine}>
          {trustItems.map((item, idx) => (
            <React.Fragment key={item}>
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{item}</span>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );

  if (!visual) {
    return <section className={styles.heroSingle}>{content}</section>;
  }

  return (
    <section className={styles.hero}>
      {content}
      <div>{visual}</div>
    </section>
  );
}

export interface ProductPreviewRow {
  label: string;
  value: string;
  accent?: boolean;
}

export function ProductPreviewFrame({
  headerLeft,
  headerRight,
  rows,
  codeLine,
}: {
  headerLeft: string;
  headerRight?: string;
  rows: ProductPreviewRow[];
  codeLine?: string;
}) {
  return (
    <div className={styles.previewFrame}>
      <div className={styles.previewTopBar}>
        <span className={styles.monoCode}>{headerLeft}</span>
        {headerRight && <span className={styles.monoMeta}>{headerRight}</span>}
      </div>
      <div className={styles.previewBody}>
        {rows.map((r) => (
          <div key={r.label} className={styles.previewRow}>
            <span style={{ color: 'var(--text-muted)' }}>{r.label}</span>
            <span
              style={{
                color: r.accent ? 'var(--accent)' : 'var(--text-primary)',
                fontWeight: 500,
                textAlign: 'right',
              }}
            >
              {r.value}
            </span>
          </div>
        ))}
        {codeLine && (
          <div
            style={{
              marginTop: '4px',
              padding: '10px 12px',
              borderRadius: '6px',
              backgroundColor: 'var(--surface-raised)',
              color: 'var(--text-primary)',
              fontSize: '12px',
              overflowX: 'auto',
            }}
          >
            {codeLine}
          </div>
        )}
      </div>
    </div>
  );
}

export function RuleStatStrip({
  stats,
  footnote,
}: {
  stats: { label: string; value: string; sub: string }[];
  footnote?: string;
}) {
  const stripClass = stats.length === 3 ? styles.ruleStatStrip3 : styles.ruleStatStrip;
  return (
    <section aria-label="Key metrics">
      <div className={stripClass}>
        {stats.map((st) => (
          <div key={st.label} className={styles.ruleStatCell}>
            <span className={styles.monoMeta}>{st.label}</span>
            <span className={styles.statNumber}>{st.value}</span>
            <span className={styles.statLabel}>{st.sub}</span>
          </div>
        ))}
      </div>
      {footnote && (
        <p className={styles.monoMeta} style={{ marginTop: '12px' }}>
          {footnote}
        </p>
      )}
    </section>
  );
}

export function RuleColumns({
  eyebrow,
  title,
  subtitle,
  columns = 3,
  items,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  columns?: 2 | 3;
  items: {
    tag?: string;
    title: string;
    body: string;
    action?: LinkAction;
  }[];
}) {
  return (
    <section className={styles.section}>
      {(eyebrow || title) && (
        <SectionHeader eyebrow={eyebrow} title={title || ''} subtitle={subtitle} />
      )}
      <div className={columns === 2 ? styles.ruleCols2 : styles.ruleCols3}>
        {items.map((item) => (
          <article key={item.title} className={styles.ruleColItem}>
            {item.tag && <span className={styles.colHead}>{item.tag}</span>}
            <h3 className={styles.colTitle}>{item.title}</h3>
            <p className={styles.colBody}>{item.body}</p>
            {item.action && (
              <div>
                <Link href={toSampleHref(item.action.href)} className={styles.quietLink}>
                  {item.action.label}
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function TimelineRail({
  eyebrow,
  title,
  subtitle,
  steps,
  disclosure,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  steps: { num: string; title: string; description: string; meta?: string }[];
  disclosure?: { label: string; text: string };
}) {
  return (
    <section className={styles.section}>
      <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <div className={styles.timelineRail}>
        {steps.map((step) => (
          <article key={step.num} className={styles.timelineStop}>
            <div className={styles.timelineMetaRow}>
              <span className={styles.monoCode}>{step.num}</span>
              {step.meta && <span className={styles.monoMeta}>{step.meta}</span>}
            </div>
            <h3 className={styles.colTitle}>{step.title}</h3>
            <p className={styles.colBody}>{step.description}</p>
          </article>
        ))}
      </div>
      {disclosure && (
        <div className={styles.disclosureNote}>
          <strong style={{ color: 'var(--text-primary)' }}>{disclosure.label}</strong>{' '}
          {disclosure.text}
        </div>
      )}
    </section>
  );
}

export function EditorialLedger({
  eyebrow,
  title,
  subtitle,
  action,
  rows,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: LinkAction;
  rows: {
    title: string;
    meta?: string;
    description: string;
    spec?: string;
    link?: LinkAction;
  }[];
}) {
  const hasSpec = rows.some((r) => Boolean(r.spec));
  return (
    <section className={styles.section}>
      <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} action={action} />
      <div className={styles.ledger}>
        {rows.map((row) => (
          <div key={row.title} className={hasSpec ? styles.ledgerRow : styles.ledgerRow3}>
            <div className={styles.ledgerPrimary}>
              <span className={styles.ledgerTitle}>{row.title}</span>
              {row.meta && <span className={styles.monoMeta}>{row.meta}</span>}
            </div>
            <div className={styles.ledgerDesc}>{row.description}</div>
            {hasSpec && <div className={styles.monoMeta}>{row.spec || ''}</div>}
            <div>
              {row.link && (
                <Link href={toSampleHref(row.link.href)} className={styles.quietLink}>
                  {row.link.label}
                  <ArrowRight size={14} strokeWidth={1.5} />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ManifestoSpread({
  children,
  marginalia,
}: {
  children: React.ReactNode;
  marginalia: React.ReactNode;
}) {
  return (
    <section className={styles.editorialSpread}>
      <div className={styles.prose}>{children}</div>
      <aside className={styles.marginalia}>{marginalia}</aside>
    </section>
  );
}

export function DisclosureNote({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className={styles.disclosureNote}>
      <strong style={{ color: 'var(--text-primary)' }}>{label}</strong> {children}
    </div>
  );
}

export function CtaBand({
  eyebrow,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  trustItems,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  primaryAction: LinkAction;
  secondaryAction?: LinkAction;
  trustItems?: string[];
}) {
  return (
    <section className={styles.ctaBand}>
      {eyebrow && <span className={styles.monoCode}>{eyebrow}</span>}
      <h2 className={styles.sectionTitle}>{title}</h2>
      <p className={styles.sectionSub}>{subtitle}</p>
      <div className={styles.actions}>
        <Link href={toSampleHref(primaryAction.href)} className={styles.primaryBtn}>
          <span>{primaryAction.label}</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </Link>
        {secondaryAction && (
          <Link href={toSampleHref(secondaryAction.href)} className={styles.quietLink}>
            {secondaryAction.label}
          </Link>
        )}
      </div>
      {trustItems && trustItems.length > 0 && (
        <div className={styles.trustLine} style={{ borderTop: 'none', paddingTop: 0 }}>
          {trustItems.map((item, idx) => (
            <React.Fragment key={item}>
              {idx > 0 && <span aria-hidden="true">·</span>}
              <span>{item}</span>
            </React.Fragment>
          ))}
        </div>
      )}
    </section>
  );
}
