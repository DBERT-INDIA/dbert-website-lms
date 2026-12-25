'use client';

import React from 'react';
import Link from 'next/link';
import styles from './Footer.module.css';
import { trackEvent } from '@/lib/analytics';
import ThemeToggle from './ThemeToggle';

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterColumn {
  label: string;
  links: FooterLink[];
}

const columns: FooterColumn[] = [
  {
    label: 'Programs & Verification',
    links: [
      { label: 'AI Career Programs', href: '/learners' },
      { label: '120h College OJT Guide', href: '/ojt' },
      { label: 'Applied Fellowship (₹1,999)', href: '/learners/fellowship' },
      { label: 'All 11 Engineering Tracks', href: '/learners/courses' },
      { label: '30s Track Finder Quiz', href: '/learners/track-finder' },
      { label: 'Verify Credential ID', href: '/verify' },
      { label: 'Pre-Vetted Engineers Directory', href: '/verify/directory' },
      { label: 'Free External Jobs Board', href: 'https://lms.dbert.in/internships', external: true },
    ],
  },
  {
    label: 'Startups & Enterprise AI',
    links: [
      { label: 'AI Venture Incubation', href: '/startups' },
      { label: 'Services Against Equity', href: '/startups/services/equity' },
      { label: 'Portfolio Startups', href: '/startups/portfolio' },
      { label: 'Hire Pre-Vetted Engineers', href: '/hire/pre-vetted-engineers' },
      { label: 'Enterprise AI Solutions', href: '/ai-solutions' },
      { label: 'Products Directory', href: '/ai-solutions/products' },
      { label: 'Open Source & Labs', href: '/labs/opensource' },
    ],
  },
  {
    label: 'Transparency & Support',
    links: [
      { label: 'Verified Facts & Audit', href: '/facts' },
      { label: 'Audited Outcomes', href: '/outcomes' },
      { label: 'MSME Statutory Audit', href: '/about/credentials' },
      { label: 'Engineering Team', href: '/about/team' },
      { label: 'Institute Partnerships', href: '/partnerships?src=footer_careers' },
      { label: 'Careers & WFH Hiring', href: '/about/careers?src=footer_careers' },
      { label: 'Refund Policy', href: '/refund' },
      { label: 'Grievance (48h SLA)', href: '/grievance' },
      { label: 'Contact & Admissions Desk', href: '/about/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className="wrap">
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <span className={styles.logoMark} aria-hidden="true" />
              <span className={styles.brandName}>DBERT</span>
            </Link>
            <p className={styles.blurb}>
              Digital Blinc Education Research And Technology. India&apos;s AI venture studio —
              equity-based startup incubation, enterprise sovereign products, and production engineering fellowship under one roof.
            </p>

            <div className={styles.stampRow}>
              <span className="stamp-seal">MSME registered · Delhi NCR</span>
            </div>

            <address className={styles.contact}>
              <a
                href="mailto:support@dbert.in"
                onClick={() => trackEvent('contact_email_click')}
              >
                support@dbert.in (Support)
              </a>
              <a
                href="mailto:contactus@dbert.in"
                onClick={() => trackEvent('contact_email_click')}
              >
                contactus@dbert.in (General)
              </a>
              <a
                href="tel:+918958006294"
                onClick={() => trackEvent('contact_phone_click')}
              >
                +91 89580 06294 (Support)
              </a>
              <a
                href="https://wa.me/918192911360"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('contact_phone_click')}
              >
                +91 81929 11360 (Admissions WA)
              </a>
              <span className={styles.addressLine}>Delhi NCR (Noida/Ghaziabad), India · 100% Remote Studio</span>
            </address>

            <div className={styles.social}>
              <a
                href="https://www.linkedin.com/company/dbert"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('social_click', { platform: 'linkedin' })}
              >
                LinkedIn
              </a>
              <a
                href="https://www.youtube.com/@dbert-india"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('social_click', { platform: 'youtube' })}
              >
                YouTube
              </a>
              <a
                href="https://github.com/DBERT-INDIA"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('social_click', { platform: 'github' })}
              >
                GitHub
              </a>
              <a
                href="https://github.com/ainabhinavsharma"
                target="_blank"
                rel="noopener noreferrer"
                title="Abhinav Sharma - Lead Architect & Founder GitHub"
                onClick={() => trackEvent('social_click', { platform: 'github_founder' })}
              >
                Architect
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.label} className={styles.col}>
              <div className={styles.colLabel}>{column.label}</div>
              <ul className={styles.linkList}>
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.footerLink}
                        onClick={() => trackEvent('footer_link_click', { label: link.label, href: link.href, external: true })}
                      >
                        <span>{link.label}</span>
                        <span className={styles.externalMark} aria-hidden="true">↗</span>
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className={styles.footerLink}
                        onClick={() => trackEvent('footer_link_click', { label: link.label, href: link.href, external: false })}
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ═══ REGIONAL SEO KEYWORD MESH BAR ═══ */}
        <div className={styles.seoMeshBar}>
          <div className={styles.seoMeshTitle}>Popular search topics &amp; regional directory</div>
          <div className={styles.seoMeshLinks}>
            <a href="https://lms.dbert.in/internships/full-stack-development" target="_blank" rel="noopener noreferrer">Full Stack Internships Mumbai &amp; Bangalore</a>
            <span className={styles.dot}>·</span>
            <a href="https://lms.dbert.in/internships/data-analyst-internship-work-from-home" target="_blank" rel="noopener noreferrer">Data Analyst Work From Home</a>
            <span className={styles.dot}>·</span>
            <a href="https://lms.dbert.in/internships/ai-automation-internship" target="_blank" rel="noopener noreferrer">AI Automation Internships Bangalore</a>
            <span className={styles.dot}>·</span>
            <a href="https://lms.dbert.in/jobs/full-stack-development" target="_blank" rel="noopener noreferrer">Full Stack AI Developer Jobs</a>
            <span className={styles.dot}>·</span>
            <Link href="/startups">AI Startup Incubator Delhi NCR</Link>
            <span className={styles.dot}>·</span>
            <Link href="/hire/pre-vetted-engineers">Hire Vetted AI Engineers India</Link>
            <span className={styles.dot}>·</span>
            <Link href="/about/team">Engineering Leadership &amp; Mentors</Link>
            <span className={styles.dot}>·</span>
            <Link href="/labs/opensource">Open Source Codebases &amp; Repos</Link>
            <span className={styles.dot}>·</span>
            <Link href="/ai-solutions/llm-training/private-hosting">Private Enterprise GPU LLM Hosting</Link>
            <span className={styles.dot}>·</span>
            <Link href="/learners/courses/python-automation">Python Automation Training India</Link>
            <span className={styles.dot}>·</span>
            <Link href="/about">MSME Registered DeepTech Foundry</Link>
            <span className={styles.dot}>·</span>
            <Link href="/dbert-online">DBERT.online is Now DBERT.in Notice</Link>
          </div>
        </div>

        <div className={styles.base}>
          <span>© {new Date().getFullYear()} DBERT · dbert.in · MSME UDYAM-UP-29-0109046</span>
          <span className={styles.legal}>
            <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> ·{' '}
            <Link href="/refund">Refund Policy</Link> · <Link href="/grievance">Grievance Redressal</Link>
          </span>
          <ThemeToggle compactOnMobile={false} />
        </div>

        <div className={styles.domainNoticeBar}>
          <Link href="/dbert-online" className={styles.domainNoticeLink}>
            Domain Notice: DBERT.online is now DBERT.in.
          </Link>
        </div>
      </div>
    </footer>
  );
}
