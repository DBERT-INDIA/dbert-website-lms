import React from 'react';

interface IconProps {
  className?: string;
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3 12h17m-7-7 7 7-7 7" />
    </svg>
  );
}

export function OutIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M5 19 19 5M6 5h13v13" />
    </svg>
  );
}

export function BookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="m3 18 21-11 21 11-21 11zM10 22v11q14 11 28 0V22m6-3v14m-20-15 19 1" />
    </svg>
  );
}

export function CubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="m24 3 18 10.5v21L24 45 6 34.5v-21ZM6 13.5 24 24l18-10.5M24 24v21M15 8l18 11v10L15 18Z" />
    </svg>
  );
}

export function DataIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M6 8h36v32H6ZM6 17h36M12 12.5h1m4 0h1m4 0h1M17 23l-6 5 6 5m14-10 6 5-6 5m-5-12-4 14" />
    </svg>
  );
}

export function BriefcaseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect x="4" y="14" width="40" height="26" rx="4" />
      <path d="M16 14v-4a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4M4 22q20 13 40 0m-20 4v6" />
    </svg>
  );
}

export function BrandDMarkBackup() {
  const offsets = [
    { dx: -1, dy: -1.6, stroke: '#ff7857', delay: '0s' },
    { dx: -0.8, dy: -1.28, stroke: '#e3f4ff', delay: '-0.23s' },
    { dx: -0.6, dy: -0.96, stroke: '#e3f4ff', delay: '-0.46s' },
    { dx: -0.4, dy: -0.64, stroke: '#e3f4ff', delay: '-0.69s' },
    { dx: -0.2, dy: -0.32, stroke: '#e3f4ff', delay: '-0.92s' },
    { dx: 0, dy: 0, stroke: '#ff7857', delay: '-1.15s' },
    { dx: 0.2, dy: 0.32, stroke: '#e3f4ff', delay: '-1.38s' },
    { dx: 0.4, dy: 0.64, stroke: '#e3f4ff', delay: '-1.61s' },
    { dx: 0.6, dy: 0.96, stroke: '#e3f4ff', delay: '-1.84s' },
    { dx: 0.8, dy: 1.28, stroke: '#e3f4ff', delay: '-2.07s' },
    { dx: 1, dy: 1.6, stroke: '#ff7857', delay: '-2.30s' },
  ];

  const pathD =
    'M2 3H22a17 17 0 0 1 0 34H2l5.5-7.7H22a9.3 9.3 0 0 0 0-18.6H7.5Z M0 14h21a6 6 0 0 1 0 12H0l4.8-6z';

  return (
    <svg viewBox="-6 -6 52 52" fill="none" strokeLinecap="round">
      {offsets.map((o, idx) => (
        <path
          key={idx}
          d={pathD}
          stroke={o.stroke}
          transform={`translate(${o.dx} ${o.dy})`}
          strokeWidth=".24"
          strokeDasharray=".04 .65"
          style={{ animationDelay: o.delay }}
        />
      ))}
    </svg>
  );
}
