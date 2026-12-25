'use client';

import React, { useRef, useState } from 'react';
import styles from './homeR3.module.css';
import { ArrowIcon } from './R3Icons';
import { trackEvent } from '@/lib/analytics';

export default function FounderBriefForm() {
  const [who, setWho] = useState('');
  const [need, setNeed] = useState('');
  const [test, setTest] = useState('');
  const [startupName, setStartupName] = useState('');
  const [founderName, setFounderName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [stage, setStage] = useState('Idea');
  const [domain, setDomain] = useState('AI / LLM Automation');
  const [consent, setConsent] = useState(false);

  const [statusMsg, setStatusMsg] = useState('Draft stays on this device unless you submit.');
  const [statusTone, setStatusTone] = useState<'neutral' | 'error' | 'ok'>('neutral');
  const [copiedText, setCopiedText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const whoRef = useRef<HTMLInputElement | null>(null);
  const needRef = useRef<HTMLInputElement | null>(null);
  const testRef = useRef<HTMLInputElement | null>(null);
  const resultRef = useRef<HTMLTextAreaElement | null>(null);

  const resetNotice = () => {
    setCopiedText('');
    setStatusTone('neutral');
    setStatusMsg('Draft stays on this device unless you submit.');
  };

  const handleCopyBrief = async () => {
    const prompts = [
      { value: who.trim(), ref: whoRef },
      { value: need.trim(), ref: needRef },
      { value: test.trim(), ref: testRef },
    ];
    const missing = prompts.find((item) => !item.value);
    if (missing) {
      setStatusTone('error');
      setStatusMsg('Complete all three brief prompts to copy your brief.');
      missing.ref.current?.focus();
      return;
    }

    const formatted = [
      `First users — ${who.trim()}`,
      `Problem — ${need.trim()}`,
      `First test — ${test.trim()}`,
    ].join('\n');

    setCopiedText(formatted);
    try {
      await navigator.clipboard.writeText(formatted);
      setStatusTone('ok');
      setStatusMsg('Brief copied to clipboard. Nothing has been sent.');
    } catch {
      setStatusTone('neutral');
      setStatusMsg('Copy the selected text below to use your brief.');
      window.setTimeout(() => resultRef.current?.select(), 0);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (who.trim().length < 3 || need.trim().length < 5 || test.trim().length < 5) {
      setStatusTone('error');
      setStatusMsg('Please fill in all three project brief prompts (min 5 characters).');
      return;
    }
    if (startupName.trim().length < 2 || founderName.trim().length < 2) {
      setStatusTone('error');
      setStatusMsg('Please enter your startup name and founder name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatusTone('error');
      setStatusMsg('Please enter a valid work email address.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 10) {
      setStatusTone('error');
      setStatusMsg('Please enter a valid 10-digit contact phone number.');
      return;
    }
    if (!city.trim()) {
      setStatusTone('error');
      setStatusMsg('Please enter your city.');
      return;
    }
    if (!consent) {
      setStatusTone('error');
      setStatusMsg('Please confirm consent so our engineering team can review your brief.');
      return;
    }

    setIsSubmitting(true);
    setStatusTone('neutral');
    setStatusMsg('Submitting startup brief...');

    const description = `First users: ${who.trim()}\nFirst testable change: ${test.trim()}`;
    const challengeStmt = `Where users get stuck: ${need.trim()} | Initial test scope: ${test.trim()}`;

    try {
      const res = await fetch('/api/startups/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          startupName: startupName.trim(),
          founderName: founderName.trim(),
          email: email.trim().toLowerCase(),
          phone: phone.trim(),
          city: city.trim(),
          stage,
          domain,
          teamSize: '1-5',
          servicesNeeded: ['Engineering MVP', 'Technical Co-Founder / Equity'],
          description,
          challengeStmt,
          consent: true,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.success) {
        setStatusTone('error');
        setStatusMsg(data?.error || 'Could not submit brief. Please check your fields.');
        trackEvent('startup_brief_submit', { status: 'error' });
        return;
      }

      setStatusTone('ok');
      setStatusMsg(`Startup brief saved (Ref: ${data.id}). Our engineering team reviews applications within 5 working days.`);
      trackEvent('startup_brief_submit', { status: 'success' });
    } catch {
      setStatusTone('error');
      setStatusMsg('Network error while submitting brief. You can copy your brief or retry.');
      trackEvent('startup_brief_submit', { status: 'network_error' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <details className={styles.briefDetails}>
      <summary>Write a short project brief</summary>
      <form className={styles.briefBody} onSubmit={handleSubmit} noValidate>
        <label className={styles.briefField}>
          <span>Who needs this?</span>
          <input
            ref={whoRef}
            id="who"
            placeholder="e.g. Teachers at a small school"
            maxLength={130}
            value={who}
            onChange={(e) => {
              setWho(e.target.value);
              resetNotice();
            }}
          />
        </label>

        <label className={styles.briefField}>
          <span>Where do they get stuck?</span>
          <input
            ref={needRef}
            id="need"
            placeholder="e.g. They mark the same tests by hand"
            maxLength={180}
            value={need}
            onChange={(e) => {
              setNeed(e.target.value);
              resetNotice();
            }}
          />
        </label>

        <label className={styles.briefField}>
          <span>What could you test first?</span>
          <input
            ref={testRef}
            id="test"
            placeholder="e.g. A marking tool for one class"
            maxLength={180}
            value={test}
            onChange={(e) => {
              setTest(e.target.value);
              resetNotice();
            }}
          />
        </label>

        <div className={styles.briefGrid}>
          <label className={styles.briefField}>
            <span>Startup / Project name</span>
            <input
              id="brief-startup"
              placeholder="e.g. Gradeline"
              maxLength={150}
              value={startupName}
              onChange={(e) => setStartupName(e.target.value)}
            />
          </label>

          <label className={styles.briefField}>
            <span>Founder name</span>
            <input
              id="brief-founder"
              placeholder="e.g. Aarav Mehta"
              maxLength={150}
              value={founderName}
              onChange={(e) => setFounderName(e.target.value)}
            />
          </label>

          <label className={styles.briefField}>
            <span>Work email</span>
            <input
              id="brief-email"
              type="email"
              placeholder="founder@startup.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className={styles.briefField}>
            <span>Phone / WhatsApp</span>
            <input
              id="brief-phone"
              type="tel"
              placeholder="+91 98XXXXXXXX"
              maxLength={30}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>

          <label className={styles.briefField}>
            <span>City</span>
            <input
              id="brief-city"
              placeholder="e.g. Delhi NCR"
              maxLength={100}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </label>

          <label className={styles.briefField}>
            <span>Current stage</span>
            <select id="brief-stage" value={stage} onChange={(e) => setStage(e.target.value)}>
              <option value="Idea">Idea</option>
              <option value="MVP">MVP</option>
              <option value="Early Revenue">Early Revenue</option>
              <option value="Scaling">Scaling</option>
            </select>
          </label>
        </div>

        <label className={styles.briefField}>
          <span>Primary domain</span>
          <select id="brief-domain" value={domain} onChange={(e) => setDomain(e.target.value)}>
            <option value="AI / LLM Automation">AI / LLM Automation</option>
            <option value="EdTech">EdTech</option>
            <option value="FinTech">FinTech</option>
            <option value="B2B SaaS">B2B SaaS</option>
            <option value="HealthTech / Civic">HealthTech / Civic</option>
            <option value="Other Technology">Other Technology</option>
          </select>
        </label>

        <label className={styles.briefConsent}>
          <input
            id="brief-consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
          />
          <span>I agree to submit this startup brief to DBERT for incubation review.</span>
        </label>

        <div className={styles.briefActions}>
          <button type="submit" id="brief-submit" className={styles.cta} disabled={isSubmitting}>
            <span>{isSubmitting ? 'Submitting...' : 'Submit startup brief'}</span>
            <ArrowIcon className={styles.ico} />
          </button>
          <button type="button" id="copy" className={styles.textlink} onClick={handleCopyBrief}>
            <span>Copy brief</span>
            <ArrowIcon className={styles.ico} />
          </button>
        </div>

        <small
          id="status"
          role="status"
          className={`${styles.briefStatus} ${
            statusTone === 'error'
              ? styles.briefStatusError
              : statusTone === 'ok'
                ? styles.briefStatusOk
                : ''
          }`}
        >
          {statusMsg}
        </small>

        <textarea
          ref={resultRef}
          id="result"
          aria-label="Your brief"
          className={styles.briefPreview}
          hidden={!copiedText}
          readOnly
          value={copiedText}
        />
      </form>
    </details>
  );
}
