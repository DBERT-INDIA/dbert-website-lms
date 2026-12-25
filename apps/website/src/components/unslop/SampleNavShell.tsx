'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './unslop.module.css';

const HUB_NAV = [
  { label: 'Studio', href: '/sample-3d', exact: true },
  { label: 'Startups', href: '/sample-3d/startups' },
  { label: 'Portfolio', href: '/sample-3d/startups/portfolio' },
  { label: 'AI Solutions', href: '/sample-3d/ai-solutions' },
  { label: 'Learners', href: '/sample-3d/learners' },
  { label: 'Launchpad', href: '/sample-3d/learners/launchpad' },
  { label: 'Fellowship', href: '/sample-3d/learners/fellowship' },
  { label: 'Verify', href: '/sample-3d/verify' },
  { label: 'Enroll', href: '/sample-3d/enroll/1999' },
  { label: 'Pricing', href: '/sample-3d/pricing' },
  { label: 'Labs & Blog', href: '/sample-3d/labs' },
  { label: 'All Routes', href: '/sample-3d/sitemap' },
];

export default function SampleNavShell() {
  const pathname = usePathname() || '/sample-3d';

  return (
    <nav className={styles.shellNav} aria-label="Sample site hubs">
      <div className={styles.shellNavInner}>
        <Link href="/sample-3d" className={styles.shellBrand}>
          DBERT · /sample-3d mirror
        </Link>
        <div className={styles.shellLinks}>
          {HUB_NAV.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.shellLink} ${isActive ? styles.shellLinkActive : ''}`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
