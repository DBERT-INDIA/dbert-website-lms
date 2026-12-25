'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from '@/components/unslop/SampleLink';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  CircleCheck,
  Cloud,
  Cpu,
  ExternalLink,
  Layout,
  Lock,
  Palette,
  Shield,
  Smartphone,
  Sparkles,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import LaunchpadBlueprint3D from '@/components/3d/LaunchpadBlueprint3D';
import { LAUNCHPAD_DOMAINS, type LaunchpadDomain } from '@/data/launchpadDomains';
import { GEO_CITIES } from '@/data/geo_domains.config';
import styles from '../page.module.css';

const DOMAIN_ICONS: Record<string, React.ReactNode> = {
  'data-analytics': <BarChart3 size={15} strokeWidth={1.5} />,
  'ai-agent-development': <Bot size={15} strokeWidth={1.5} />,
  'generative-ai': <Sparkles size={15} strokeWidth={1.5} />,
  'machine-learning': <Cpu size={15} strokeWidth={1.5} />,
  'python-automation': <Terminal size={15} strokeWidth={1.5} />,
  'full-stack-development': <Layout size={15} strokeWidth={1.5} />,
  'ui-ux-design': <Palette size={15} strokeWidth={1.5} />,
  'devops-cloud': <Cloud size={15} strokeWidth={1.5} />,
  'mobile-app-development': <Smartphone size={15} strokeWidth={1.5} />,
  cybersecurity: <Shield size={15} strokeWidth={1.5} />,
  'digital-marketing': <TrendingUp size={15} strokeWidth={1.5} />,
};

const DOMAIN_KEYS = Object.keys(LAUNCHPAD_DOMAINS);

export default function LaunchpadSampleClient({
  initialDomain = 'ai-agent-development',
}: {
  initialDomain?: string;
}) {
  const safeInitial = LAUNCHPAD_DOMAINS[initialDomain] ? initialDomain : 'ai-agent-development';
  const [selectedDomainId, setSelectedDomainId] = useState<string>(safeInitial);
  const currentDomain: LaunchpadDomain =
    LAUNCHPAD_DOMAINS[selectedDomainId] || LAUNCHPAD_DOMAINS['ai-agent-development'];

  const [step, setStep] = useState<'details' | 'payment'>('details');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    utr: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submissionId, setSubmissionId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const numericPrice = Number(currentDomain.price.replace(/[^0-9]/g, '')) || 7999;
  const upiDeepLink = `upi://pay?pa=Q652429146@ybl&pn=DBERT%20Admissions&am=${numericPrice}&cu=INR&tn=${encodeURIComponent(
    `DBERT-LAUNCHPAD-${numericPrice}`
  )}`;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleProceedToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg('Please enter your full name, email, and 10-digit WhatsApp number.');
      return;
    }
    setErrorMsg('');
    setStep('payment');
  };

  const handleFinalEnrollment = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanUtr = formData.utr.trim().toUpperCase();
    if (!cleanUtr || cleanUtr.length < 6) {
      setErrorMsg('Please enter a valid 12-digit UPI UTR / Transaction Reference number.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/courses/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.name.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          college: formData.college.trim(),
          domain: `DBERT Launchpad: ${currentDomain.name}`,
          courseTitle: `DBERT Launchpad: ${currentDomain.name}`,
          programType: 'launchpad',
          amountInr: numericPrice,
          utrNumber: cleanUtr,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Enrollment submission failed. Please try again.');
      }
      setSubmissionId(data.submissionId || '');
      setSuccess(true);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : 'Network error while validating payment.';
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page} style={{ gap: '44px' }}>
      {/* Integrated Underlined 11-Domain Selector Bar */}
      <header className={styles.topTabBlock}>
        <div className={styles.topTabScroll} role="tablist" aria-label="Launchpad 11 domain tracks">
          {DOMAIN_KEYS.map((key) => {
            const domain = LAUNCHPAD_DOMAINS[key];
            const isActive = selectedDomainId === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedDomainId(key)}
                className={`${styles.topTabItem} ${isActive ? styles.topTabItemActive : ''}`}
              >
                {DOMAIN_ICONS[key]}
                <span>{domain.shortName}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Hero: Track Details + Unboxed 3D Sprint Blueprint */}
      <section className={styles.hero}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>
            DBERT Launchpad · 0-to-1 Track ({currentDomain.duration} · {currentDomain.price})
          </p>
          <h1 className={styles.headline}>{currentDomain.name}</h1>
          <p className={styles.subhead}>{currentDomain.tagline}</p>

          <div className={styles.actions}>
            <a href="#enroll-dossier" className={styles.primaryBtn}>
              <span>Confirm seat ({currentDomain.price})</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </a>
            <a href="#repos-heading" className={styles.quietLink}>
              Inspect production repos
            </a>
          </div>
        </div>

        <div className={styles.heroStage}>
          <LaunchpadBlueprint3D domain={currentDomain} />
        </div>
      </section>

      {/* 4-Cell Hairline Spec Strip */}
      <section aria-label="Program specifications">
        <div className={styles.ruleStatStrip}>
          <div className={styles.ruleStatCell}>
            <span className={styles.monoMeta}>Duration</span>
            <span className={styles.statNumber} style={{ fontSize: '28px' }}>
              {currentDomain.duration}
            </span>
            <span className={styles.statLabel}>8 weekly sprint cycles</span>
          </div>
          <div className={styles.ruleStatCell}>
            <span className={styles.monoMeta}>Commitment</span>
            <span className={styles.statNumber} style={{ fontSize: '28px' }}>
              10–15 hrs
            </span>
            <span className={styles.statLabel}>per week (async sprints)</span>
          </div>
          <div className={styles.ruleStatCell}>
            <span className={styles.monoMeta}>Assessment</span>
            <span className={styles.statNumber} style={{ fontSize: '28px' }}>
              PR Reviews
            </span>
            <span className={styles.statLabel}>senior engineering grading</span>
          </div>
          <div className={styles.ruleStatCell}>
            <span className={styles.monoMeta}>Credential</span>
            <span className={styles.statNumber} style={{ fontSize: '28px' }}>
              SHA-256
            </span>
            <span className={styles.statLabel}>verifiable at /verify</span>
          </div>
        </div>
      </section>

      {/* Two-Column Product Architecture: Syllabus & Repos + Unified Checkout Dossier */}
      <div className={styles.launchpadSplit}>
        <div className={styles.section} style={{ gap: '56px' }}>
          {/* Editorial 2-Col Syllabus Outline */}
          <section className={styles.section} aria-labelledby="curriculum-heading">
            <div className={styles.sectionHeader}>
              <span className={styles.monoCode}>Curriculum architecture</span>
              <h2 id="curriculum-heading" className={styles.sectionTitle}>
                Weekly production sprints &amp; deliverables
              </h2>
              <p className={styles.sectionSub}>
                Hands-on engineering modules worked through on real code. You write executable
                scripts, build backend pipelines, and submit evaluated pull requests each sprint.
              </p>
            </div>

            <div className={styles.syllabusCols}>
              {currentDomain.curriculum.map((block, idx) => (
                <article key={idx} className={styles.syllabusCol}>
                  <span className={styles.monoCode}>{block.period}</span>
                  <h3 className={styles.colTitle}>{block.title}</h3>
                  <span className={styles.monoMeta}>
                    {block.period.includes('Month') ? '4 Weekly Sprints' : '2-Week Sprint'} ·
                    Evaluated PR Review
                  </span>
                  <ul className={styles.topicList}>
                    {block.topics.map((topic, tIdx) => (
                      <li key={tIdx}>{topic}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Active Production Repositories Ledger */}
          <section className={styles.section} aria-labelledby="repos-heading">
            <div className={styles.sectionHeader}>
              <span className={styles.monoCode}>Active production opportunities</span>
              <h2 id="repos-heading" className={styles.sectionTitle}>
                Where interns are contributing right now
              </h2>
              <p className={styles.sectionSub}>
                We do not assign isolated classroom exercises. Your weekly sprint tasks and
                capstone map directly to these active production repositories maintained across our
                venture studio squads.
              </p>
            </div>

            <div className={styles.ledger}>
              {currentDomain.githubRepos.map((repo) => (
                <article
                  key={repo.name}
                  className={styles.ledgerRow}
                  style={{ gridTemplateColumns: '1fr auto', alignItems: 'start' }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div className={styles.inlineSpecList}>
                      <span
                        className={styles.ledgerTitle}
                        style={{ fontFamily: 'var(--font-jetbrains-src), monospace' }}
                      >
                        {repo.name}
                      </span>
                      {repo.badgeText && <span>· {repo.badgeText}</span>}
                      <span style={{ color: 'var(--ok)' }}>· Production</span>
                    </div>
                    <div className={styles.monoMeta}>{repo.role}</div>
                    <p className={styles.ledgerDesc} style={{ margin: 0 }}>
                      {repo.description}
                    </p>
                    <div className={styles.inlineSpecList}>
                      <span>Modules:</span>
                      <span>{repo.keyModules.join(' · ')}</span>
                    </div>
                  </div>
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.quietLink}
                    aria-label={`View ${repo.name} on GitHub`}
                  >
                    GitHub
                    <ExternalLink size={14} strokeWidth={1.5} />
                  </a>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sticky Column: One Unified Architectural Enrollment Dossier */}
        <aside
          id="enroll-dossier"
          className={styles.unifiedDossier}
          aria-label="Program investment and enrollment"
        >
          <div className={styles.dossierSection}>
            <span className={styles.monoMeta}>Total program fee ({currentDomain.duration})</span>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className={styles.statNumber}>{currentDomain.price}</span>
              <span className={styles.monoMeta}>all inclusive</span>
            </div>
            <p className={styles.colBody} style={{ fontSize: '13px', marginTop: '4px' }}>
              All programs unified to 2 months: <strong>Launchpad (₹7,999)</strong> 0-to-1 ·{' '}
              <strong>Accelerate (₹4,999)</strong> applied ·{' '}
              <strong>Fellowship (₹1,999)</strong> live client repo.
            </p>
            <div className={styles.tabStrip} style={{ gap: '14px' }}>
              <Link href={`/learners/accelerate/${selectedDomainId}`} className={styles.quietLink}>
                Accelerate (₹4,999)
              </Link>
              <Link href={`/learners/courses/${selectedDomainId}`} className={styles.quietLink}>
                Fellowship (₹1,999)
              </Link>
            </div>
          </div>

          <div className={styles.dossierSection}>
            <span className={styles.monoCode}>Who it&apos;s for</span>
            <p className={styles.colBody} style={{ fontSize: '13px' }}>
              {currentDomain.audience}
            </p>
          </div>

          <div className={styles.dossierSection}>
            <span className={styles.monoCode}>Verified outcome</span>
            <p className={styles.colBody} style={{ fontSize: '13px' }}>
              {currentDomain.outcome}
            </p>
          </div>

          <div className={styles.dossierSection}>
            {success ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span className={styles.monoCode} style={{ color: 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <CircleCheck size={15} strokeWidth={1.5} />
                  Seat confirmed
                </span>
                <p className={styles.colBody} style={{ fontSize: '13px' }}>
                  Your enrollment has been recorded (Ref: <code>{submissionId}</code>). Your LMS
                  student account is active.
                </p>
                <a
                  href="https://lms.dbert.in/portal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  <span>Enter my LMS portal</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </a>
              </div>
            ) : step === 'details' ? (
              <form
                onSubmit={handleProceedToPayment}
                style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
              >
                <span className={styles.colTitle} style={{ fontSize: '16px' }}>
                  Secure your seat
                </span>
                <p className={styles.colBody} style={{ fontSize: '13px' }}>
                  Enroll in {currentDomain.shortName} ({currentDomain.price} ·{' '}
                  {currentDomain.duration}).
                </p>
                {errorMsg && (
                  <div style={{ color: 'var(--err)', fontSize: '13px' }}>{errorMsg}</div>
                )}
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Full Legal Name"
                  aria-label="Full Legal Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={styles.input}
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email Address"
                  aria-label="Email Address"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={styles.input}
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="10-Digit WhatsApp Phone"
                  aria-label="Phone Number"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={styles.input}
                />
                <input
                  type="text"
                  name="college"
                  placeholder="College / University Name"
                  aria-label="College Name"
                  value={formData.college}
                  onChange={handleInputChange}
                  className={styles.input}
                />
                <button type="submit" className={styles.primaryBtn} style={{ marginTop: '4px' }}>
                  <span>Proceed to UPI QR ({currentDomain.price})</span>
                  <ArrowRight size={16} strokeWidth={1.5} />
                </button>
              </form>
            ) : (
              <form
                onSubmit={handleFinalEnrollment}
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
              >
                <div className={styles.timelineMetaRow}>
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className={styles.tabTextBtn}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  >
                    <ArrowLeft size={14} strokeWidth={1.5} /> Back
                  </button>
                  <span className={styles.monoCode}>Step 2 · UPI payment</span>
                </div>

                <div
                  style={{
                    textAlign: 'center',
                    padding: '14px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-subtle)',
                    backgroundColor: 'var(--surface-raised)',
                  }}
                >
                  <div className={styles.monoMeta}>Scan with any UPI app</div>
                  <div className={styles.statNumber} style={{ fontSize: '26px', margin: '4px 0 10px' }}>
                    Pay {currentDomain.price}
                  </div>
                  <div
                    style={{
                      width: '148px',
                      height: '148px',
                      margin: '0 auto',
                      background: '#ffffff',
                      borderRadius: '6px',
                      padding: '6px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Image
                      src="/images/qrcode.jpeg"
                      alt="DBERT UPI QR Code"
                      width={136}
                      height={136}
                      style={{ objectFit: 'contain' }}
                      priority
                    />
                  </div>
                  <div className={styles.monoMeta} style={{ marginTop: '8px' }}>
                    UPI ID: <strong style={{ color: 'var(--text-primary)' }}>Q652429146@ybl</strong>
                  </div>
                </div>

                <a href={upiDeepLink} className={styles.secondaryBtn}>
                  <Smartphone size={15} strokeWidth={1.5} />
                  Open UPI app
                </a>

                {errorMsg && (
                  <div style={{ color: 'var(--err)', fontSize: '13px' }}>{errorMsg}</div>
                )}

                <label className={styles.monoMeta} htmlFor="sample-utr-input">
                  12-Digit UPI Transaction ID / UTR *
                </label>
                <input
                  id="sample-utr-input"
                  type="text"
                  name="utr"
                  required
                  placeholder="e.g. 418293849102"
                  maxLength={16}
                  value={formData.utr}
                  onChange={handleInputChange}
                  className={styles.input}
                  style={{ fontFamily: 'var(--font-jetbrains-src), monospace' }}
                />

                <button type="submit" className={styles.primaryBtn} disabled={loading}>
                  <Lock size={15} strokeWidth={1.5} />
                  <span>
                    {loading ? 'Verifying...' : `Confirm seat & enroll (${currentDomain.price})`}
                  </span>
                </button>
              </form>
            )}
          </div>
        </aside>
      </div>

      {/* Regional City Editions Directory (Preserved SEO Mesh below conversion fold) */}
      <section className={styles.section} aria-label="Regional city editions">
        <div className={styles.sectionHeader}>
          <span className={styles.monoCode}>Regional cohorts</span>
          <h2 className={styles.sectionTitle} style={{ fontSize: '24px' }}>
            {currentDomain.shortName} city editions
          </h2>
        </div>
        <div className={styles.cityStrip}>
          {Object.values(GEO_CITIES).map((c) => (
            <Link
              key={c.slug}
              href={`/learners/launchpad/${selectedDomainId}/${c.slug}`}
              className={styles.cityLink}
            >
              {c.shortName}
            </Link>
          ))}
        </div>
      </section>

      {/* Quiet Sample Footer Navigation */}
      <footer className={styles.sampleFooter} aria-label="Sample page navigation">
        <span>DBERT Editorial Sample Pages</span>
        <div className={styles.sampleFooterLinks}>
          <Link href="/sample-3d" className={styles.sampleFooterLink}>
            Studio Overview
          </Link>
          <Link href="/sample-3d/portfolio" className={styles.sampleFooterLink}>
            Portfolio
          </Link>
          <Link
            href="/sample-3d/launchpad"
            className={`${styles.sampleFooterLink} ${styles.sampleFooterLinkActive}`}
          >
            Launchpad
          </Link>
          <Link href="/sample-3d/fellowship" className={styles.sampleFooterLink}>
            Fellowship
          </Link>
        </div>
      </footer>
    </div>
  );
}
