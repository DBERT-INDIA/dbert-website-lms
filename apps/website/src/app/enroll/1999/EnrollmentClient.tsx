'use client';

import React, { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import s from './enroll.module.css';
import { PRICING_CONFIG, formatINR } from '@/config/pricing.config';
import { ALL_FELLOWSHIP_TRACKS } from '@/data/courses.config';
import { getNextCohortStandup } from '@/lib/cohortCalendar';
import { trackEvent } from '@/lib/analytics';

interface CandidateData {
  certId: string;
  internId?: string;
  holderName: string;
  email?: string;
  phone?: string;
  college?: string;
  domain?: string;
  project?: string;
  batch?: string;
  isProvisional?: boolean;
  utrNumber?: string;
  amountPaid?: number;
  submissionId?: string;
}

interface SubmissionResponse {
  submissionId: string;
  submittedAt: string;
  candidateName: string;
  certId?: string;
  domain: string;
  utrNumber: string;
  amount: number;
}

interface ApprovedRecord {
  submissionId: string;
  candidateName: string;
  email: string;
  phone?: string;
  college?: string;
  domain: string;
  certId?: string;
  internId?: string;
  utrNumber: string;
  amountPaid: number;
  batchStartDate: string;
  batchStartDisplay: string;
}

const DOMAIN_OPTIONS = [
  'Data Analyst',
  'AI Agent Development',
  'Generative AI',
  'Machine Learning',
  'Full Stack Web Development',
  'Python Automation & Scripting',
  'Mobile App Development (Android/iOS)',
  'Cybersecurity & Threat Defense',
  'Cloud Computing & DevOps',
  'UI/UX Design & Prototyping',
  'Digital Marketing & Business Branding',
];

function resolveTrackSpec(selectedDomain: string) {
  const q = (selectedDomain || '').toLowerCase();
  let slug = 'data-analytics';
  if (q.includes('cyber') || q.includes('sec')) slug = 'cybersecurity';
  else if (q.includes('full')) slug = 'full-stack-development';
  else if (q.includes('agent')) slug = 'ai-agent-development';
  else if (q.includes('gen')) slug = 'generative-ai';
  else if (q.includes('ai') || q.includes('ml') || q.includes('machine')) slug = 'machine-learning';
  else if (q.includes('python') || q.includes('auto')) slug = 'python-automation';
  else if (q.includes('devops') || q.includes('cloud')) slug = 'devops-cloud';
  else if (q.includes('ui') || q.includes('ux')) slug = 'ui-ux-design';
  else if (q.includes('mobile') || q.includes('android') || q.includes('flutter')) slug = 'mobile-app-development';
  else if (q.includes('market') || q.includes('seo')) slug = 'digital-marketing';

  const track = ALL_FELLOWSHIP_TRACKS.find((t) => t.slug === slug) || ALL_FELLOWSHIP_TRACKS[0];
  return {
    slug: track.slug,
    title: track.name,
    syllabusHref: track.canonicalPath,
    repoName: track.capstone.ventureName,
    repoUrl: track.capstone.repositoryUrl || 'https://github.com/DBERT-INDIA/Internshipportal',
    summary: track.shortDescription,
    isCybersecurity: track.slug === 'cybersecurity',
  };
}

function resolveInitialDomainOption(paramDomain: string): string {
  const q = (paramDomain || '').toLowerCase().trim();
  if (!q) return 'Data Analyst';
  const exact = DOMAIN_OPTIONS.find((d) => d.toLowerCase() === q);
  if (exact) return exact;
  if (q.includes('cyber') || q.includes('sec')) return 'Cybersecurity & Threat Defense';
  if (q.includes('full')) return 'Full Stack Web Development';
  if (q.includes('python')) return 'Python Automation & Scripting';
  if (q.includes('devops') || q.includes('cloud')) return 'Cloud Computing & DevOps';
  if (q.includes('mobile') || q.includes('flutter')) return 'Mobile App Development (Android/iOS)';
  if (q.includes('ui') || q.includes('ux')) return 'UI/UX Design & Prototyping';
  if (q.includes('market')) return 'Digital Marketing & Business Branding';
  if (q.includes('agent')) return 'AI Agent Development';
  if (q.includes('gen')) return 'Generative AI';
  if (q.includes('ai') || q.includes('ml') || q.includes('machine')) return 'Machine Learning';
  return paramDomain;
}

export default function EnrollmentClient() {
  const searchParams = useSearchParams();

  // URL Query Parameters
  const paramCertId = searchParams.get('certid') || searchParams.get('certId') || '';
  const paramEmail = searchParams.get('email') || '';
  const paramName = searchParams.get('name') || '';
  const paramPhone = searchParams.get('phone') || '';
  const paramCollege = searchParams.get('college') || '';
  const paramDomain = searchParams.get('domain') || '';
  const paramInternId = searchParams.get('intern_id') || '';
  const isRejoin = searchParams.get('rejoin') === '1';
  const paramQuery = searchParams.get('q') || paramCertId || paramEmail || '';
  const isLegacyRedirect = searchParams.get('from') === 'verify-unlock' || searchParams.get('legacy') === '299';

  // Strictly gate ₹1,500 upgrade view to users confirmed as having a verified ₹499 payment
  const [eligibleFor1500Upgrade, setEligibleFor1500Upgrade] = useState(false);
  const [isUpgradeMode, setIsUpgradeMode] = useState(false);
  const payableAmount =
    eligibleFor1500Upgrade && isUpgradeMode
      ? PRICING_CONFIG.balancePayable
      : PRICING_CONFIG.totalProgramFee;
  const formattedPayable = formatINR(payableAmount);
  const paymentMode: 'direct_1999' | 'upgrade_1500' =
    eligibleFor1500Upgrade && isUpgradeMode ? 'upgrade_1500' : 'direct_1999';

  const resolvedInitialDomain = resolveInitialDomainOption(paramDomain);

  // Lookup State
  const [lookupQuery, setLookupQuery] = useState(paramQuery);
  const [lookupLoading, setLookupLoading] = useState(Boolean(paramQuery));
  const [lookupAlert, setLookupAlert] = useState<{ type: 'success' | 'error'; text: string } | null>(
    isRejoin && (paramName || paramEmail)
      ? {
          type: 'success',
          text: paramQuery
            ? `Verifying cohort profile & deposit eligibility for ${paramName || paramEmail}...`
            : `✓ Portal profile prefilled for ${paramName || paramEmail}. Complete the ₹1,999 Fellowship enrollment below to join the new cohort.`
        }
      : null
  );
  const [isAutofilled, setIsAutofilled] = useState(isRejoin && Boolean(paramName || paramEmail));

  // Approved Candidate State & Countdown
  const [approvedRecord, setApprovedRecord] = useState<ApprovedRecord | null>(null);
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isStarted: false
  });

  // Form Fields
  const [fullName, setFullName] = useState(paramName);
  const [email, setEmail] = useState(paramEmail);
  const [phone, setPhone] = useState(paramPhone);
  const [college, setCollege] = useState(paramCollege);
  const [domain, setDomain] = useState(resolvedInitialDomain);
  const [certId, setCertId] = useState(paramCertId);
  const [internId, setInternId] = useState(paramInternId);
  const [utrNumber, setUtrNumber] = useState('');
  const [remarks, setRemarks] = useState(isRejoin ? 'REJOIN_COHORT' : '');

  // Hesitation Micro-Survey State
  const [surveyChoice, setSurveyChoice] = useState<string | null>(null);
  const handleMicroSurvey = (reasonKey: string) => {
    setSurveyChoice(reasonKey);
    trackEvent('checkout_micro_survey', { reason: reasonKey, payment_mode: paymentMode });
    try {
      fetch('/api/telemetry/traffic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          schemaVersion: 2,
          landingPage: '/enroll/1999',
          channel: 'internal',
          sessionChannel: 'internal',
          device: deviceType === 'desktop' ? 'Desktop' : 'Mobile',
          eventType: 'cta_click',
          ctaCode: `micro_survey:${reasonKey}`,
          timestamp: new Date().toISOString(),
        }),
        keepalive: true,
      }).catch(() => {});
    } catch {}
  };

  // UI / Payment State
  const [copiedVpa, setCopiedVpa] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submissionResult, setSubmissionResult] = useState<SubmissionResponse | null>(null);

  // Detect device platform
  const deviceType = useSyncExternalStore(
    () => () => {},
    () => {
      const ua = typeof navigator !== 'undefined' ? (navigator.userAgent || '') : '';
      if (/android/i.test(ua)) return 'android';
      if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
      return 'desktop';
    },
    () => 'desktop' as const
  );

  const applyCandidateRecord = (data: any, q: string) => {
    const canUpgrade1500 = Boolean(data?.eligibleFor1500Upgrade);
    setEligibleFor1500Upgrade(canUpgrade1500);
    setIsUpgradeMode(canUpgrade1500);

    if (data.found && data.candidate) {
      const c: CandidateData = data.candidate;
      trackEvent('enrollment_candidate_lookup', { found: true, domain: c.domain || 'Unknown', certId: c.certId });

      // Check if candidate already has an approved enrollment (skip when re-joining a new cohort)
      if (!isRejoin && (data.isApproved || data.enrollmentStatus === 'APPROVED')) {
        const defaultCohort = getNextCohortStandup();
        const startDate = data.batchStartDate || defaultCohort.batchStartDate;
        const displayDate = data.batchStartDisplay || defaultCohort.batchStartDisplay;

        setApprovedRecord({
          submissionId: c.submissionId || 'DBERT-ENR-CONFIRMED',
          candidateName: c.holderName,
          email: c.email || q,
          phone: c.phone || '',
          college: c.college || '',
          domain: c.domain || 'Full Stack Web Development',
          certId: c.certId,
          internId: c.internId,
          utrNumber: c.utrNumber || 'Recorded (verified)',
          amountPaid: c.amountPaid || PRICING_CONFIG.totalProgramFee,
          batchStartDate: startDate,
          batchStartDisplay: displayDate
        });
        setLookupAlert({
          type: 'success',
          text: `✓ Official Enrollment Approved for ${c.holderName}! Batch commences ${displayDate}.`
        });
        return;
      }

      // Check if candidate has submitted but pending review (skip when re-joining a new cohort)
      if (!isRejoin && data.enrollmentStatus === 'SUBMITTED') {
        setSubmissionResult({
          submissionId: c.submissionId || 'DBERT-ENR-RECORDED',
          submittedAt: new Date().toISOString(),
          candidateName: c.holderName,
          certId: c.certId,
          domain: c.domain || 'Data Analyst',
          utrNumber: c.utrNumber || '',
          amount: c.amountPaid || 1999
        });
        return;
      }

      // Check if previous submission was rejected
      if (data.enrollmentStatus === 'REJECTED') {
        setApprovedRecord(null);
        setSubmissionResult(null);
        setFullName(prev => c.holderName || prev);
        if (c.email) setEmail(prev => (!prev || !c.email!.includes('***')) ? c.email! : prev);
        if (c.phone) setPhone(prev => (!prev || !c.phone!.includes('*')) ? c.phone! : prev);
        if (c.college) setCollege(prev => c.college || prev);
        if (c.domain) {
          const matchOpt = DOMAIN_OPTIONS.find(d => d.toLowerCase() === c.domain?.toLowerCase());
          setDomain(matchOpt || c.domain);
        }
        setCertId(prev => c.certId || prev);
        setInternId(prev => c.internId || prev);
        setIsAutofilled(true);
        const reason = data.rejectionReason || 'Previous UTR could not be reconciled on the UPI settlement ledger.';
        setLookupAlert({
          type: 'error',
          text: `⚠️ Previous submission unverified: ${reason} Please complete the ${formatINR(canUpgrade1500 ? PRICING_CONFIG.balancePayable : PRICING_CONFIG.totalProgramFee)} program payment via QR code or 1-Tap UPI and enter your valid 12-digit UTR below.`
        });
        return;
      }

      // Unenrolled candidate: autofill form without clobbering unmasked query params
      setApprovedRecord(null);
      setFullName(prev => c.holderName || prev);
      if (c.email) setEmail(prev => (!prev || !c.email!.includes('***')) ? c.email! : prev);
      if (c.phone) setPhone(prev => (!prev || !c.phone!.includes('*')) ? c.phone! : prev);
      if (c.college) setCollege(prev => c.college || prev);
      if (c.domain) {
        const matchOpt = DOMAIN_OPTIONS.find(d => d.toLowerCase() === c.domain?.toLowerCase());
        setDomain(matchOpt || c.domain);
      }
      setCertId(prev => c.certId || prev);
      setInternId(prev => c.internId || prev);
      setIsAutofilled(true);
      const resolvedFee = formatINR(canUpgrade1500 ? PRICING_CONFIG.balancePayable : PRICING_CONFIG.totalProgramFee);
      setLookupAlert({
        type: 'success',
        text: isRejoin
          ? canUpgrade1500
            ? `✓ Verified ₹499 deposit found for ${c.holderName}. Rejoin cohort with the ${resolvedFee} balance below.`
            : `✓ Portal profile verified for ${c.holderName}. Complete the ${resolvedFee} Applied Fellowship enrollment below to rejoin the cohort.`
          : `✓ Verified record loaded for ${c.holderName}${c.certId ? ` (${c.certId})` : ''}. Payable Amount: ${resolvedFee}.`
      });
    } else {
      setEligibleFor1500Upgrade(false);
      setIsUpgradeMode(false);
      setIsAutofilled(false);
      setApprovedRecord(null);
      setLookupAlert({
        type: 'error',
        text: 'No matching candidate record found. You can still manually complete the form below.'
      });
    }
  };

  // Lookup function
  const handleLookup = async (queryVal?: string) => {
    const q = (queryVal || lookupQuery).trim();
    if (!q) {
      setLookupAlert({ type: 'error', text: 'Please enter a Certificate ID, Intern ID, or Registered Email.' });
      return;
    }

    setLookupLoading(true);
    setLookupAlert(null);

    try {
      const res = await fetch(`/api/enroll/lookup?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      applyCandidateRecord(data, q);
    } catch (err: any) {
      setLookupAlert({
        type: 'error',
        text: `Lookup connection error: ${err.message}. Please enter details manually.`
      });
    } finally {
      setLookupLoading(false);
    }
  };

  const applyCandidateRef = useRef(applyCandidateRecord);
  useEffect(() => {
    applyCandidateRef.current = applyCandidateRecord;
  });

  // Autofill and verify ₹499 deposit eligibility on mount even when rejoin=1 is present
  useEffect(() => {
    if (!paramQuery) return;
    let ignore = false;
    fetch(`/api/enroll/lookup?q=${encodeURIComponent(paramQuery.trim())}`)
      .then(res => res.json())
      .then(data => {
        if (!ignore) {
          applyCandidateRef.current(data, paramQuery.trim());
        }
      })
      .catch((err: any) => {
        if (!ignore) {
          setLookupAlert({
            type: 'error',
            text: `Lookup connection error: ${err.message}. Please enter details manually.`
          });
        }
      })
      .finally(() => {
        if (!ignore) {
          setLookupLoading(false);
        }
      });

    return () => {
      ignore = true;
    };
  }, [paramQuery]);

  // Countdown timer hook when approvedRecord is set
  useEffect(() => {
    if (!approvedRecord) return;
    const defaultCohort = getNextCohortStandup();
    const targetTime = new Date(approvedRecord.batchStartDate || defaultCohort.batchStartDate).getTime();

    const tick = () => {
      const now = Date.now();
      const diff = targetTime - now;
      if (diff <= 0) {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0, isStarted: true });
      } else {
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);
        setCountdown({ days, hours, minutes, seconds, isStarted: false });
      }
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [approvedRecord]);

  // Copy Merchant VPA
  const merchantVpa = PRICING_CONFIG.merchantVpa;
  const handleCopyVpa = () => {
    navigator.clipboard.writeText(merchantVpa);
    setCopiedVpa(true);
    setTimeout(() => setCopiedVpa(false), 3000);
  };

  // Download QR Code (Mobile + Desktop friendly blob download)
  const [downloadingQr, setDownloadingQr] = useState(false);
  const handleDownloadQr = async () => {
    setDownloadingQr(true);
    trackEvent('qr_code_download', { certId: certId || 'UNKNOWN' });
    if (email) {
      fetch('https://lms.dbert.in/api/activity/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, event_type: 'upi_qr_clicked', pathname: '/enroll/1999', source: 'enroll_1999' }),
        keepalive: true,
      }).catch(() => {});
    }
    try {
      const res = await fetch(PRICING_CONFIG.qrCodePath);
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `DBERT-Payment-QR-${certId || 'Fellowship'}.jpeg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => window.URL.revokeObjectURL(url), 1000);
    } catch {
      window.open(PRICING_CONFIG.qrCodePath, '_blank');
    } finally {
      setDownloadingQr(false);
    }
  };

  // UPI deep links
  const noteParam = certId
    ? `DBERT-${certId}`
    : isUpgradeMode
      ? `DBERT-UPGRADE-${payableAmount}`
      : `DBERT-FELLOWSHIP-${payableAmount}`;
  const upiQuery = `pa=${merchantVpa}&pn=${encodeURIComponent(PRICING_CONFIG.merchantName)}&am=${payableAmount}&cu=INR&tn=${encodeURIComponent(noteParam)}`;
  const genericUpiUri = `upi://pay?${upiQuery}`;

  const gpayUri = deviceType === 'android'
    ? `intent://pay?${upiQuery}#Intent;scheme=upi;package=com.google.android.apps.nbu.paisa.user;end`
    : `gpay://upi/pay?${upiQuery}`;

  const phonepeUri = deviceType === 'android'
    ? `intent://pay?${upiQuery}#Intent;scheme=upi;package=com.phonepe.app;end`
    : `phonepe://pay?${upiQuery}`;

  const paytmUri = deviceType === 'android'
    ? `intent://pay?${upiQuery}#Intent;scheme=upi;package=net.one97.paytm;end`
    : `paytmmp://pay?${upiQuery}`;

  // Form Submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Validate
    if (!fullName.trim()) {
      setSubmitError('Please enter your full legal name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubmitError('Please enter a valid registered email address.');
      return;
    }
    if (!phone.trim() || phone.trim().replace(/\D/g, '').length < 10) {
      setSubmitError('Please enter a valid 10-digit WhatsApp/contact number.');
      return;
    }
    if (!/^\d{12}$/.test(utrNumber.trim())) {
      setSubmitError('Please enter your 12-digit numeric UPI UTR / Transaction Reference number.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/enroll/balance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          college: college.trim(),
          domain,
          certId: certId.trim(),
          internId: internId.trim(),
          utrNumber: utrNumber.trim(),
          remarks: remarks.trim(),
          paymentMode,
          upgrade: isUpgradeMode
        })
      });

      const data = await res.json();
      if (data.success) {
        const resolvedAmt = typeof data.amount === 'number' ? data.amount : payableAmount;
        trackEvent('utr_submitted', {
          submissionId: data.submissionId,
          certId: certId.trim(),
          amount: resolvedAmt,
          payment_mode: paymentMode,
          domain
        });
        try {
          fetch('/api/telemetry/traffic', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              schemaVersion: 2,
              landingPage: '/enroll/1999',
              channel: 'internal',
              sessionChannel: 'internal',
              device: deviceType === 'desktop' ? 'Desktop' : 'Mobile',
              eventType: 'application_submitted',
              ctaCode: paymentMode,
              timestamp: new Date().toISOString(),
            }),
            keepalive: true,
          }).catch(() => {});
        } catch {}
        setSubmissionResult({
          submissionId: data.submissionId,
          submittedAt: data.submittedAt || new Date().toISOString(),
          candidateName: fullName.trim(),
          certId: certId.trim(),
          domain,
          utrNumber: utrNumber.trim().toUpperCase(),
          amount: resolvedAmt
        });
      } else {
        setSubmitError(data.error || 'Submission failed. Please verify your details and try again.');
      }
    } catch (err: any) {
      setSubmitError(`Network error: ${err.message}. Please try again.`);
    } finally {
      setSubmitting(false);
    }
  };

  // WhatsApp screenshot proof link for pending submissions
  const generateWhatsAppProofUrl = () => {
    if (!submissionResult) return '#';
    const amtFmt = formatINR(submissionResult.amount || payableAmount);
    const text = [
      `*Official DBERT Incubation Program Payment Proof (${amtFmt})*`,
      ``,
      `Hello DBERT Admissions, I have completed the program enrollment payment of *${amtFmt}* for my technical internship & incubation program:`,
      ``,
      `• *Candidate Name:* ${submissionResult.candidateName}`,
      `• *Certificate ID:* ${submissionResult.certId || 'N/A'}`,
      `• *Domain Track:* ${submissionResult.domain}`,
      `• *12-Digit UTR:* ${submissionResult.utrNumber}`,
      `• *Submission Ref:* ${submissionResult.submissionId}`,
      `• *Amount Paid:* ${amtFmt} (${isUpgradeMode ? 'Balance after ₹499 Deposit Credit' : 'Incubation Program Fee Paid in Full'})`,
      ``,
      `I am attaching my payment transaction screenshot below for instant verification & credential unlock.`
    ].join('\n');

    return `https://wa.me/${PRICING_CONFIG.admissionsWhatsApp}?text=${encodeURIComponent(text)}`;
  };

  // ── Render: APPROVED ENROLLMENT & LIVE COUNTDOWN VIEW ─────────────────────────
  if (approvedRecord) {
    const whatsappApprovedUrl = `https://wa.me/${PRICING_CONFIG.admissionsWhatsApp}?text=${encodeURIComponent(
      `*DBERT Approved Incubation Enrollment Confirmation*\n\n` +
      `Hello DBERT Admissions, I checked my enrollment for *${approvedRecord.candidateName}* (Ref: ${approvedRecord.submissionId}).\n\n` +
      `• Candidate: ${approvedRecord.candidateName}\n` +
      `• Registered Email: ${approvedRecord.email}\n` +
      `• Domain Track: ${approvedRecord.domain}\n` +
      `• Batch Kickoff: ${approvedRecord.batchStartDisplay} (06:00 PM IST)\n` +
      `• Verified UTR: ${approvedRecord.utrNumber}\n\n` +
      `I see my enrollment is officially approved with seat confirmed. Ready for induction sprints!`
    )}`;

    return (
      <div className={s.container}>
        <Link href="/verify" className={s.breadcrumb}>
          ← Back to Verification Engine
        </Link>

        <div className={s.approvedCard}>
          <div className={s.approvedBadge}>
            <span className={s.approvedPulseDot} />
            <span>✓ OFFICIAL ENROLLMENT APPROVED & SEAT CONFIRMED</span>
          </div>

          <h1 className={s.approvedTitle}>
            Welcome to DBERT Technical Incubation, {approvedRecord.candidateName}!
          </h1>
          <p className={s.approvedSubtitle}>
            Your ₹1,999 program payment has been verified and your seat is officially confirmed in the{' '}
            <strong style={{ color: 'var(--text-primary)' }}>{approvedRecord.domain}</strong> production engineering cohort.
          </p>

          {/* Live Countdown Box */}
          <div className={s.countdownBox}>
            <div className={s.countdownHeader}>
              <span>⏳</span>
              <span>BATCH INDUCTION COUNTDOWN</span>
            </div>
            <div className={s.countdownKickoffDate}>
              Orientation & Sprint Kickoff:{' '}
              <span style={{ color: 'var(--accent-warm)' }}>
                {approvedRecord.batchStartDisplay} · 06:00 PM IST
              </span>
            </div>

            <div className={s.countdownGrid}>
              <div className={s.countdownTile}>
                <span className={s.countdownNumber}>{String(countdown.days).padStart(2, '0')}</span>
                <span className={s.countdownLabel}>DAYS</span>
              </div>
              <div className={s.countdownTile}>
                <span className={s.countdownNumber}>{String(countdown.hours).padStart(2, '0')}</span>
                <span className={s.countdownLabel}>HOURS</span>
              </div>
              <div className={s.countdownTile}>
                <span className={s.countdownNumber}>{String(countdown.minutes).padStart(2, '0')}</span>
                <span className={s.countdownLabel}>MINUTES</span>
              </div>
              <div className={s.countdownTile}>
                <span className={s.countdownNumber}>{String(countdown.seconds).padStart(2, '0')}</span>
                <span className={s.countdownLabel}>SECONDS</span>
              </div>
            </div>
          </div>

          {/* Authenticated Dossier Table */}
          <div className={s.receiptDetails}>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Enrollment Status</span>
              <span className={s.receiptVal} style={{ color: 'var(--ok)', fontWeight: 700 }}>
                APPROVED & SEAT CONFIRMED
              </span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Candidate Name</span>
              <span className={s.receiptVal}>{approvedRecord.candidateName}</span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Registered Email</span>
              <span className={s.receiptVal} style={{ color: 'var(--accent)' }}>{approvedRecord.email}</span>
            </div>
            {approvedRecord.phone && (
              <div className={s.receiptRow}>
                <span className={s.receiptLabel}>WhatsApp Phone</span>
                <span className={s.receiptVal}>{approvedRecord.phone}</span>
              </div>
            )}
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Domain Track</span>
              <span className={s.receiptVal}>{approvedRecord.domain}</span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Program Fee Settlement</span>
              <span className={s.receiptVal} style={{ color: 'var(--ok)' }}>
                {formatINR(approvedRecord.amountPaid)} Verified &amp; Reconciled
              </span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Verified 12-Digit UTR</span>
              <span className={s.receiptVal} style={{ fontFamily: 'monospace', color: 'var(--accent-warm)' }}>
                {approvedRecord.utrNumber}
              </span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Permanent Intern ID</span>
              <span className={s.receiptVal} style={{ fontFamily: 'monospace', color: 'var(--accent)' }}>
                {approvedRecord.internId || 'Assigned at kickoff'}
              </span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Certificate Identifier</span>
              <span className={s.receiptVal} style={{ fontFamily: 'monospace', color: 'var(--accent)' }}>
                {approvedRecord.certId || 'Issued upon completion'}
              </span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Official Batch Kickoff</span>
              <span className={s.receiptVal} style={{ color: 'var(--text-primary)', fontWeight: 700 }}>
                {approvedRecord.batchStartDisplay} (06:00 PM IST)
              </span>
            </div>
          </div>

          {/* Induction Roadmap */}
          <div className={s.roadmapBox}>
            <div className={s.roadmapHeader}>
              <span>🚀</span>
              <span>Induction Sprint Preparation Roadmap</span>
            </div>
            <div className={s.roadmapTimeline}>
              <div className={s.roadmapStep}>
                <span className={s.stepBadge}>STEP 01</span>
                <div className={s.stepContent}>
                  <div className={s.stepTitle}>Live Orientation & Induction Kickoff</div>
                  <div className={s.stepDesc}>
                    Commences <strong>{approvedRecord.batchStartDisplay} at 06:00 PM IST</strong> via Google Meet. Program Head Mr. Abhinav Sharma will outline sprint milestones and project architectures.
                  </div>
                </div>
              </div>
              <div className={s.roadmapStep}>
                <span className={s.stepBadge}>STEP 02</span>
                <div className={s.stepContent}>
                  <div className={s.stepTitle}>Cloud Workspace & Repository Provisioning</div>
                  <div className={s.stepDesc}>
                    Your production GitHub branch, Discord developer channel, and LMS credentials will be dispatched to your registered email.
                  </div>
                </div>
              </div>
              <div className={s.roadmapStep}>
                <span className={s.stepBadge}>STEP 03</span>
                <div className={s.stepContent}>
                  <div className={s.stepTitle}>Production Sprint Deliverables</div>
                  <div className={s.stepDesc}>
                    Engage in 2-week agile sprint cycles delivering production features with live code review, unit testing, and architectural benchmarking.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <a
            href={whatsappApprovedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={s.approvedWhatsAppBtn}
          >
            <span>📲 Contact Admissions Concierge on WhatsApp</span>
          </a>

          <div>
            <button
              type="button"
              className={s.btnResetCheck}
              onClick={() => {
                setApprovedRecord(null);
                setIsAutofilled(false);
                setLookupQuery('');
              }}
            >
              ← Check Another Candidate or Certificate ID
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Render: Post-Submission Success State (Pending) ──────────────────────────
  if (submissionResult) {
    return (
      <div className={s.container}>
        <div className={s.successCard}>
          <div className={s.successIcon}>✓</div>
          <h1 className={s.successTitle}>Payment Submitted Successfully</h1>
          <p className={s.successDesc}>
            Your {formatINR(submissionResult.amount || payableAmount)} program payment submission has been securely recorded. The admissions council is validating your 12-digit UTR with bank records.
          </p>

          <div className={s.receiptDetails}>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Submission Reference</span>
              <span className={s.receiptVal} style={{ color: 'var(--accent-warm)' }}>{submissionResult.submissionId}</span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Candidate Name</span>
              <span className={s.receiptVal}>{submissionResult.candidateName}</span>
            </div>
            {submissionResult.certId && (
              <div className={s.receiptRow}>
                <span className={s.receiptLabel}>Certificate Identifier</span>
                <span className={s.receiptVal} style={{ color: 'var(--accent)' }}>{submissionResult.certId}</span>
              </div>
            )}
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Domain Track</span>
              <span className={s.receiptVal}>{submissionResult.domain}</span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Amount Submitted</span>
              <span className={s.receiptVal} style={{ color: 'var(--signal)' }}>{formatINR(submissionResult.amount || payableAmount)} (Pending Verification)</span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>12-Digit UTR / Ref ID</span>
              <span className={s.receiptVal}>{submissionResult.utrNumber}</span>
            </div>
            <div className={s.receiptRow}>
              <span className={s.receiptLabel}>Status</span>
              <span className={s.receiptVal} style={{ color: 'var(--signal)' }}>PENDING VERIFICATION (2-4 hrs)</span>
            </div>
          </div>

          <a
            href={generateWhatsAppProofUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className={s.whatsappProofBtn}
            onClick={() => trackEvent('whatsapp_proof_routing_click', { certId: submissionResult?.certId, submissionId: submissionResult?.submissionId })}
          >
            <span>📲 Send Payment Screenshot via WhatsApp to Admissions</span>
          </a>

          <div>
            {submissionResult.certId ? (
              <Link href={`/verify/${submissionResult.certId}`} className={s.backVerifyLink}>
                ← Return to Credential Verification Page ({submissionResult.certId})
              </Link>
            ) : (
              <Link href="/verify" className={s.backVerifyLink}>
                ← Go to DBERT Credential Verification Engine
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Render: Active Enrollment Form ───────────────────────────────────────────
  const activeTrackSpec = resolveTrackSpec(domain);
  return (
    <div className={s.container}>
      {/* Breadcrumb */}
      <Link href="/verify" className={s.breadcrumb}>
        ← Back to Verification Engine
      </Link>

      {isRejoin && (
        <div style={{
          background: 'var(--signal-soft)',
          border: '1px solid var(--signal-border)',
          borderRadius: '10px',
          padding: '14px 18px',
          marginBottom: '20px',
          color: 'var(--text-primary)',
          fontSize: '13.5px',
          lineHeight: '1.6'
        }}>
          <strong>Re-Joining New Cohort:</strong> Your LMS profile details have been prefilled below. Complete the ₹1,999 Fellowship enrollment to activate your new 8-week sprint seat.
        </div>
      )}

      {isLegacyRedirect && (
        <div style={{
          background: 'var(--ok-soft)',
          border: '1px solid var(--ok-border)',
          borderRadius: '10px',
          padding: '14px 18px',
          marginBottom: '20px',
          color: 'var(--text-primary)',
          fontSize: '13.5px',
          lineHeight: '1.6'
        }}>
          <strong>Notice:</strong> Standalone ₹299 verification fees have been discontinued. Verified credentials, Turnitin evaluation rubrics, and letters of recommendation are fully included in the official Fellowship (₹1,999 all-inclusive).
        </div>
      )}

      {/* Main Header & Ledger */}
      <div className={s.headerCard}>
        <div className={s.badgeRow}>
          <span className={s.portalBadge}>Official Admissions Portal</span>
          <span className={s.sovereignBadge}>DBERT Sovereign Incubation · dbert.in</span>
        </div>

        <h1 className={s.pageTitle}>
          120-Hour College Project &amp; Verified Fellowship Enrollment (₹1,999 Program)
        </h1>
        <p className={s.pageSubtitle}>
          Fulfill your mandatory 120-hour / 2-month university OJT or technical internship documentation with QR-verified credentials on dbert.in/verify, Turnitin originality audit, architect-signed LOR, and 2-month remote core (optional onsite extension up to 6 months).
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '10px',
          margin: '14px 0 18px',
          padding: '12px 14px',
          borderRadius: '10px',
          background: 'var(--surface-raised)',
          border: '1px solid var(--border-accent)',
          fontSize: '0.82rem',
          lineHeight: '1.5',
          color: 'var(--text-secondary)'
        }}>
          <div>
            <strong style={{ color: 'var(--accent)' }}>Cohort Cadence:</strong> <strong>Rolling Monday cohorts</strong> with immediate LMS onboarding.
          </div>
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>University OJT Pack:</strong> HOD confirmation letter, weekly logbook, merged PR &amp; QR dossier (subject to college department norms; MSME <code>UDYAM-UP-29-0109046</code>, not UGC/AICTE accredited).
          </div>
          <div>
            <strong style={{ color: 'var(--text-primary)' }}>Prefer Trial Deposit?</strong> Selected applicants can start via{' '}
            <a href="https://lms.dbert.in/portal/offer" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}>₹499 Refundable Deposit</a>{' '}
            or compare tracks on <Link href="/ojt" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}>/ojt</Link>.
          </div>
        </div>

        <details style={{
          margin: '0 0 18px',
          padding: '12px 16px',
          borderRadius: '10px',
          background: 'var(--surface-raised)',
          border: '1px solid var(--border-subtle)',
          fontSize: '0.84rem',
          lineHeight: '1.6'
        }}>
          <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--text-primary)' }}>
            Before You Confirm: Quick Written FAQ &amp; UPI Bank-Limit Tip
          </summary>
          <ul style={{ margin: '10px 0 6px', paddingLeft: '18px' }}>
            <li><strong>Live Venture Repo PRs &amp; 1:1 Reviews:</strong> Included in the ₹1,999 Applied Fellowship (carries a 7-day initial refund window before sprint/repo/mentor access unlocks). Looking only for LMS modules + conditional deposit refund? Check <a href="https://lms.dbert.in/portal/offer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>₹499 Offer Portal</a>.</li>
            <li><strong>If Your UPI App Blocks or Hits Daily Bank Limit:</strong> Click <strong>Download QR</strong> below and scan inside <strong>BHIM, PhonePe, Google Pay, or Paytm</strong> from an alternate bank account, then paste your unique 12-digit UTR once.</li>
            <li><strong>Verify Corporate Legitimacy:</strong> MSME <code>UDYAM-UP-29-0109046</code> · <Link href="/faq" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 700 }}>Open Full Transparency &amp; FAQ Matrix →</Link></li>
          </ul>
        </details>

        {/* Financial Transparency Ledger */}
        <div className={s.ledgerBox}>
          {eligibleFor1500Upgrade && (
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
              <button
                type="button"
                onClick={() => setIsUpgradeMode(false)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '8px',
                  border: !isUpgradeMode ? '1.5px solid var(--accent)' : '1px solid var(--border-subtle)',
                  background: !isUpgradeMode ? 'var(--surface-raised)' : 'transparent',
                  color: 'var(--text-primary)',
                  fontWeight: !isUpgradeMode ? 700 : 500,
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
              >
                Direct Fellowship (₹1,999)
              </button>
              <button
                type="button"
                onClick={() => setIsUpgradeMode(true)}
                style={{
                  padding: '7px 14px',
                  borderRadius: '8px',
                  border: isUpgradeMode ? '1.5px solid var(--accent)' : '1px solid var(--border-subtle)',
                  background: isUpgradeMode ? 'var(--surface-raised)' : 'transparent',
                  color: 'var(--text-primary)',
                  fontWeight: isUpgradeMode ? 700 : 500,
                  fontSize: '0.84rem',
                  cursor: 'pointer'
                }}
              >
                Verified ₹499 Deposit Upgrade (₹1,500 Balance)
              </button>
            </div>
          )}
          <div className={s.ledgerItem}>
            <span className={s.ledgerLabel}>
              {eligibleFor1500Upgrade && isUpgradeMode
                ? 'Fellowship Upgrade Balance Payable (after verified ₹499 credit):'
                : 'Technical Incubation Program Fee:'}
            </span>
            <span className={`${s.ledgerValue} ${s.ledgerPayable}`}>{formattedPayable}</span>
          </div>
          <div className={s.ledgerItem}>
            <span className={s.ledgerLabel}>Official Track Included:</span>
            <span className={s.ledgerValue}>
              {eligibleFor1500Upgrade
                ? '₹499 Deposit Verified · ₹1,500 Fellowship Upgrade Unlocked'
                : '₹1,999 Applied Fellowship (2 Mo Remote Core)'}
            </span>
          </div>
          <p className={s.ledgerNote}>
            💡 <strong>{eligibleFor1500Upgrade && isUpgradeMode ? 'Deposit-Credited Fellowship Upgrade:' : 'Committed Program Enrollment:'}</strong>{' '}
            {eligibleFor1500Upgrade && isUpgradeMode
              ? 'Your verified ₹499 LMS deposit is credited once toward the ₹1,999 Fellowship, leaving a ₹1,500 net balance (credited deposits are not separately refunded).'
              : 'Covers your 80–120 hour / 2-month university-compliant remote core (optional onsite extension up to 6 months), client repository PRs, 1:1 mentor reviews, Turnitin originality audit, and 7-day initial refund window before sprint/repo/mentor access unlocks.'}
          </p>
        </div>
      </div>

      {/* Instant Profile Lookup Bar */}
      <div className={s.lookupSection}>
        <div className={s.lookupTitle}>Already Registered? Check Enrollment Status & Auto-Fill</div>
        <p className={s.lookupSubtitle}>
          Enter your Registered Email, Certificate ID, or Intern ID to instantly check your enrollment status or autofill your candidate profile.
        </p>
        <div className={s.lookupRow}>
          <input
            id="enroll-lookup"
            type="text"
            aria-label="Lookup Email, Certificate ID, or Intern ID"
            className={s.lookupInput}
            placeholder="e.g. student@example.edu, CERT-DBERT-2026-DA-057"
            value={lookupQuery}
            onChange={(e) => setLookupQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleLookup(); }}
          />
          <button
            type="button"
            className={s.btnLookup}
            disabled={lookupLoading}
            onClick={() => handleLookup()}
          >
            {lookupLoading ? 'Checking...' : 'Check Status / Auto-Fill'}
          </button>
        </div>
        {lookupAlert && (
          <div className={`${s.lookupAlert} ${lookupAlert.type === 'success' ? s.lookupAlertSuccess : s.lookupAlertError}`}>
            {lookupAlert.text}
          </div>
        )}
      </div>

      {/* Main 3-Step Form & Payment Workflow (Logical DOM & Visual Flow: 01 Details -> 02 Pay QR/UPI -> 03 Enter UTR & Submit) */}
      <form onSubmit={handleSubmit}>
        <div className={s.contentGrid}>
          {/* Step 01: Candidate & Admission Form */}
          <div className={s.sectionCard}>
            <div className={s.sectionHeader}>
              <div className={`${s.sectionIcon} ${s.iconCyan}`}>01</div>
              <div>
                <div className={s.sectionTitle}>Candidate Profile & Verification</div>
                <div className={s.sectionSubtitle}>Confirm your legal academic details for official records</div>
              </div>
            </div>

            <div className={s.formGroup}>
              <label htmlFor="enroll-fullname" className={s.formLabel}>
                Full Legal Name <span className={s.requiredAsterisk}>*</span>
              </label>
              <input
                id="enroll-fullname"
                type="text"
                className={s.formInput}
                placeholder="Full Name as per official ID"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className={s.formGroup}>
              <label htmlFor="enroll-email" className={s.formLabel}>
                Registered Email Address <span className={s.requiredAsterisk}>*</span>
              </label>
              <input
                id="enroll-email"
                type="email"
                className={s.formInput}
                placeholder="candidate@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <span className={s.formHint}>Must match your original registration email</span>
            </div>

            <div className={s.formGroup}>
              <label htmlFor="enroll-phone" className={s.formLabel}>
                WhatsApp / Contact Number <span className={s.requiredAsterisk}>*</span>
              </label>
              <input
                id="enroll-phone"
                type="tel"
                className={s.formInput}
                placeholder="10-digit mobile number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <div className={s.formGroup}>
              <label htmlFor="enroll-college" className={s.formLabel}>College / Institutional Name</label>
              <input
                id="enroll-college"
                type="text"
                className={s.formInput}
                placeholder="Your University or Engineering College"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
              />
            </div>

            <div className={s.formGroup}>
              <label htmlFor="enroll-domain" className={s.formLabel}>
                Technical Incubation Domain Track <span className={s.requiredAsterisk}>*</span>
              </label>
              <select
                id="enroll-domain"
                className={s.formSelect}
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                required
              >
                {DOMAIN_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className={s.formGroup} style={{ marginBottom: 0 }}>
              <label htmlFor="enroll-certid" className={s.formLabel}>DBERT Certificate Identifier (If assigned)</label>
              <input
                id="enroll-certid"
                type="text"
                className={s.formInput}
                placeholder="e.g. CERT-DBERT-2026-DA-057"
                value={certId}
                onChange={(e) => setCertId(e.target.value)}
              />
              <span className={s.formHint}>Leave blank if enrolling directly for the upcoming cohort</span>
            </div>
          </div>

          {/* Step 02: Payment Gateway, QR Code, and 1-Tap Launchers */}
          <div className={s.sectionCard}>
            <div className={s.sectionHeader}>
              <div className={`${s.sectionIcon} ${s.iconAmber}`}>02</div>
              <div>
                <div className={s.sectionTitle}>Incubation Enrollment Gateway ({formattedPayable})</div>
                <div className={s.sectionSubtitle}>Official DBERT UPI Merchant QR & Direct Deep-Launchers</div>
              </div>
            </div>

            <div className={s.qrCard}>
              {/* Mobile-First Priority: 1-Tap UPI App Launchers First on Mobile */}
              {deviceType !== 'desktop' && (
                <div style={{ marginBottom: '16px', paddingBottom: '14px', borderBottom: '1px dashed var(--border-subtle)' }}>
                  <div className={s.intentTitle} style={{ marginTop: 0 }}>
                    ⚡ 1-Tap Mobile UPI Payment ({formattedPayable} · No Screenshot Needed)
                  </div>
                  <div className={s.intentGrid} style={{ marginBottom: '8px' }}>
                    <a
                      href={gpayUri}
                      className={`${s.intentBtn} ${s.intentGpay}`}
                      onClick={() => trackEvent('upi_launcher_click', { provider: 'gpay', amount: payableAmount })}
                    >
                      Google Pay
                    </a>
                    <a
                      href={phonepeUri}
                      className={`${s.intentBtn} ${s.intentPhonePe}`}
                      onClick={() => trackEvent('upi_launcher_click', { provider: 'phonepe', amount: payableAmount })}
                    >
                      PhonePe
                    </a>
                    <a
                      href={paytmUri}
                      className={`${s.intentBtn} ${s.intentPaytm}`}
                      onClick={() => trackEvent('upi_launcher_click', { provider: 'paytm', amount: payableAmount })}
                    >
                      Paytm
                    </a>
                    <a
                      href={genericUpiUri}
                      className={`${s.intentBtn} ${s.intentGeneric}`}
                      onClick={() => trackEvent('upi_launcher_click', { provider: 'default_upi', amount: payableAmount })}
                    >
                      Default UPI
                    </a>
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    Verified Payee: <strong>DBERT Admissions</strong> · Then copy your 12-digit UTR below.
                  </div>
                </div>
              )}

              {/* Embedded High-Res QR Code */}
              <div className={s.qrImageWrapper}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PRICING_CONFIG.qrCodePath}
                  alt="DBERT Official UPI Payment QR Code"
                  className={s.qrImage}
                  onError={(e) => {
                    // Fallback if primary path fails
                    (e.target as HTMLImageElement).src = PRICING_CONFIG.qrCodeFallback;
                  }}
                />
              </div>

              <div className={s.vpaBadge}>
                <code>{merchantVpa}</code>
                <button
                  type="button"
                  className={s.copyVpaBtn}
                  onClick={handleCopyVpa}
                >
                  {copiedVpa ? '✓ Copied' : 'Copy UPI ID'}
                </button>
              </div>

              <div>
                <button
                  type="button"
                  className={s.btnDownloadQr}
                  onClick={handleDownloadQr}
                  disabled={downloadingQr}
                >
                  {downloadingQr ? 'Preparing QR...' : '📥 Download High-Res Payment QR'}
                </button>
              </div>

              {deviceType === 'desktop' && (
                <>
                  {/* Desktop View: Mobile 1-Tap UPI Launchers */}
                  <div className={s.intentTitle}>
                    Mobile UPI Deep Launchers ({formattedPayable})
                  </div>

                  <div className={s.intentGrid} style={{ marginBottom: 0 }}>
                    <a
                      href={gpayUri}
                      className={`${s.intentBtn} ${s.intentGpay}`}
                      onClick={() => trackEvent('upi_launcher_click', { provider: 'gpay', amount: payableAmount })}
                    >
                      Google Pay
                    </a>
                    <a
                      href={phonepeUri}
                      className={`${s.intentBtn} ${s.intentPhonePe}`}
                      onClick={() => trackEvent('upi_launcher_click', { provider: 'phonepe', amount: payableAmount })}
                    >
                      PhonePe
                    </a>
                    <a
                      href={paytmUri}
                      className={`${s.intentBtn} ${s.intentPaytm}`}
                      onClick={() => trackEvent('upi_launcher_click', { provider: 'paytm', amount: payableAmount })}
                    >
                      Paytm
                    </a>
                    <a
                      href={genericUpiUri}
                      className={`${s.intentBtn} ${s.intentGeneric}`}
                      onClick={() => trackEvent('upi_launcher_click', { provider: 'default_upi', amount: payableAmount })}
                    >
                      Default UPI
                    </a>
                  </div>
                </>
              )}

              <div style={{ marginTop: '12px', fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'center', lineHeight: 1.45 }}>
                🔒 Payee: <strong>DBERT Admissions</strong> · MSME <code>UDYAM-UP-29-0109046</code> · Instant Support:{' '}
                <a href="https://wa.me/918192911360" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                  +91 81929 11360
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Step 03: Payment Confirmation & Submit */}
        <div className={`${s.sectionCard} ${s.stepThreeCard}`}>
          <div className={s.sectionHeader}>
            <div className={`${s.sectionIcon} ${s.iconEmerald}`}>03</div>
            <div>
              <div className={s.sectionTitle}>Payment Confirmation · 12-Digit UPI UTR</div>
              <div className={s.sectionSubtitle}>
                Complete the {formattedPayable} payment in Step 02 above, then enter your 12-digit UTR below to confirm your seat
              </div>
            </div>
          </div>

          <div className={s.utrBox} style={{ marginTop: 0 }}>
            <div className={s.formGroup}>
              <label htmlFor="enroll-utr" className={s.formLabel}>
                12-Digit UPI UTR / Transaction Reference <span className={s.requiredAsterisk}>*</span>
              </label>
              <input
                id="enroll-utr"
                type="text"
                className={s.formInput}
                placeholder="e.g. 679862090077 (12 numeric digits)"
                value={utrNumber}
                maxLength={20}
                onChange={(e) => setUtrNumber(e.target.value)}
                required
              />
            </div>

            <div className={s.formGroup} style={{ marginBottom: 0 }}>
              <label htmlFor="enroll-remarks" className={s.formLabel}>Additional Notes / Payment App Used</label>
              <textarea
                id="enroll-remarks"
                className={s.formTextarea}
                placeholder="e.g. Paid via GPay / PhonePe / Paytm..."
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
              />
            </div>
          </div>

          {submitError && (
            <div className={`${s.lookupAlert} ${s.lookupAlertError}`} style={{ marginTop: '16px' }}>
              {submitError}
            </div>
          )}

          <div style={{
            marginTop: '14px',
            marginBottom: '10px',
            padding: '10px 14px',
            borderRadius: '8px',
            background: 'var(--surface-raised)',
            border: '1px solid var(--border-subtle)',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.5
          }}>
            🛡️ <strong>Single-Use Human Verification:</strong> Money debited? Paste your unique 12-digit numeric UPI UTR above. Every UTR is reconciled once by human finance audit (duplicate UTR reuse is automatically rejected).
          </div>

          <button
            type="submit"
            className={s.btnSubmit}
            disabled={submitting}
          >
            {submitting ? 'Recording Submission...' : `Complete Enrollment & Verify Program Payment (${formattedPayable}) →`}
          </button>
        </div>
      </form>

      {/* Secondary Admissions Verification Support */}
      <div className={s.fallbackSection}>
        <div className={s.fallbackTitle}>Prefer WhatsApp Verification Support?</div>
        <p className={s.fallbackDesc}>
          If your bank app requires manual screenshot submission or you need immediate admissions assistance, you can submit your transaction proof directly to our admissions desk.
        </p>
        <a
          href={`https://wa.me/918192911360?text=${encodeURIComponent(`Hi Admissions Team, I am submitting my ${formattedPayable} incubation enrollment proof manually (Email: ${email || 'candidate'}).`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className={s.fallbackBtn}
        >
          Submit Proof to Admissions (+91 81929 11360) ↗
        </a>
      </div>

      {/* Hesitation Micro-Survey (Helps resolve doubts immediately and feeds Conversion AI) */}
      <div style={{ marginTop: '20px', padding: '16px 20px', borderRadius: '14px', border: '1px solid var(--border-subtle)', background: 'var(--surface-card)' }}>
        <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Pausing before payment? Tell us what would help you decide:
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[
            { key: 'prefer_499_deposit', label: 'Prefer ₹499 refundable deposit first' },
            { key: 'inspect_sample_pr', label: 'Want to inspect real PRs & sample certificate' },
            { key: 'unsure_track_fit', label: 'Unsure which track fits my level' },
            { key: 'upi_payment_help', label: 'UPI / UTR payment help' },
          ].map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => handleMicroSurvey(opt.key)}
              style={{
                padding: '7px 12px',
                borderRadius: '8px',
                border: surveyChoice === opt.key ? '1.5px solid var(--accent)' : '1px solid var(--border-subtle)',
                background: surveyChoice === opt.key ? 'var(--surface-raised)' : 'transparent',
                color: 'var(--text-primary)',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {surveyChoice && (
          <div style={{ marginTop: '10px', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            {surveyChoice === 'prefer_499_deposit' && (
              <span>
                Apply on{' '}
                <a href="https://lms.dbert.in/apply" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}>
                  lms.dbert.in/apply
                </a>{' '}
                for the selection-based ₹499 refundable LMS deposit track (<Link href="/refund" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>refund terms</Link>).
              </span>
            )}
            {surveyChoice === 'inspect_sample_pr' && (
              <span>
                Inspect live merged PRs at{' '}
                <Link href="/labs/opensource" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}>
                  /labs/opensource
                </Link>{' '}
                and a sample verified credential dossier at{' '}
                <Link href="/verify/CERT-DBERT-2026-DA-001" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}>
                  /verify/CERT-DBERT-2026-DA-001
                </Link>.
              </span>
            )}
            {surveyChoice === 'unsure_track_fit' && (
              <span>
                Take the 30-second diagnostic at{' '}
                <Link href="/learners/track-finder" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}>
                  /learners/track-finder
                </Link>{' '}
                or compare tracks at{' '}
                <Link href="/learners/courses" style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}>
                  /learners/courses
                </Link>.
              </span>
            )}
            {surveyChoice === 'upi_payment_help' && (
              <span>
                Use UPI ID <code>{merchantVpa}</code> or message Admissions on WhatsApp (<code>+91 81929 11360</code>) for quick UTR reconciliation.
              </span>
            )}
          </div>
        )}
      </div>

      {/* Program Guides & Transparency Links */}
      <div style={{ marginTop: '24px', padding: '18px 20px', borderRadius: '14px', border: '1px solid var(--border-subtle)', background: 'var(--surface-card)' }}>
        <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--accent-warm)', marginBottom: '10px' }}>
          Inspect Live Proof &amp; Transparency Guides Before Paying
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px 18px', fontSize: '0.88rem' }}>
          <Link
            href="/verify/CERT-DBERT-2026-DA-001"
            onClick={() => trackEvent('enroll_guide_click', { slug: 'sample-cert-da-001' })}
            style={{ color: 'var(--accent)', textDecoration: 'underline', fontWeight: 600 }}
          >
            Inspect Live Sample Certificate (CERT-DBERT-2026-DA-001) →
          </Link>
          <Link
            href="/labs/opensource"
            onClick={() => trackEvent('enroll_guide_click', { slug: 'labs-opensource-prs' })}
            style={{ color: 'var(--accent)', textDecoration: 'underline' }}
          >
            Inspect Merged GitHub PRs (@ainabhinavsharma) →
          </Link>
          <Link
            href="/blog/final-year-btech-bca-mca-2-month-verifiable-internship-certificate-india"
            onClick={() => trackEvent('enroll_guide_click', { slug: 'college-submission-2-6-months' })}
            style={{ color: 'var(--accent)', textDecoration: 'underline' }}
          >
            Final-Year B.Tech/BCA/MCA Guide (2–6 Months &amp; Onsite Option) →
          </Link>
          <Link
            href="/learners/track-finder"
            onClick={() => trackEvent('enroll_guide_click', { slug: 'track-finder-comparison' })}
            style={{ color: 'var(--accent)', textDecoration: 'underline' }}
          >
            Compare ₹1,999 Fellowship vs ₹4,999 Accelerate vs ₹7,999 Launchpad →
          </Link>
          <Link
            href="/blog/dbert-1999-program-non-refundable-value-breakdown"
            onClick={() => trackEvent('enroll_guide_click', { slug: 'dbert-1999-program-non-refundable-value-breakdown' })}
            style={{ color: 'var(--accent)', textDecoration: 'underline' }}
          >
            ₹1,999 Fee &amp; Non-Refundable Policy Breakdown →
          </Link>
        </div>
      </div>
    </div>
  );
}
