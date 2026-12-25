'use client';

import React, { useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, FileUp, Loader2, RefreshCw } from 'lucide-react';
import {
  CAREER_ROLES,
  INDIAN_STATES,
  REGIONAL_LANGUAGES,
  type CareerJobRoleKey,
} from '@/data/careersRoles';
import styles from './careers.module.css';

interface DuplicatePromptState {
  referenceCode: string;
  message: string;
}

export default function CareerApplyForm({ jobRole }: { jobRole: CareerJobRoleKey }) {
  const role = CAREER_ROLES[jobRole];
  const searchParams = useSearchParams();
  const pasteAreaRef = useRef<HTMLTextAreaElement | null>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(['Hindi']);
  const [otherLanguage, setOtherLanguage] = useState('');
  const [monthsExperience, setMonthsExperience] = useState('6');
  const [hasLaptopWifi, setHasLaptopWifi] = useState(true);
  const [flexibleShiftReady, setFlexibleShiftReady] = useState(true);
  const [expectedSalary, setExpectedSalary] = useState('₹10,000 – ₹12,000 / month + incentives');
  const [noticePeriod, setNoticePeriod] = useState('Immediate Joiner');
  const [pitchResponse, setPitchResponse] = useState('');

  const [usePasteMode, setUsePasteMode] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvText, setCvText] = useState('');

  const ctaSource =
    searchParams.get('src') ||
    searchParams.get('cta_source') ||
    searchParams.get('ref') ||
    'direct';
  const utmSource = searchParams.get('utm_source') || '';
  const utmMedium = searchParams.get('utm_medium') || '';
  const utmCampaign = searchParams.get('utm_campaign') || '';

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [duplicatePrompt, setDuplicatePrompt] = useState<DuplicatePromptState | null>(null);
  const [submittedRef, setSubmittedRef] = useState<{
    referenceCode: string;
    updated: boolean;
  } | null>(null);

  const toggleLanguage = (lang: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(lang) ? prev.filter((item) => item !== lang) : [...prev, lang]
    );
  };

  const monthsNum = parseInt(monthsExperience, 10);
  const isUnderSixMonths = Number.isFinite(monthsNum) && monthsNum < 6;

  const submitApplication = async (confirmUpdate = false) => {
    setErrorMsg('');
    if (!confirmUpdate) {
      setDuplicatePrompt(null);
    }

    if (selectedLanguages.length === 0 && !otherLanguage.trim()) {
      setErrorMsg('Please select at least one regional language or enter another regional language.');
      return;
    }
    if (!hasLaptopWifi || !flexibleShiftReady) {
      setErrorMsg('Please confirm laptop + broadband Wi-Fi and 4-hour flexible schedule readiness.');
      return;
    }
    if (!usePasteMode && !cvFile && cvText.trim().length < 50) {
      setErrorMsg('Please upload your CV (PDF, DOCX, PNG/JPG) or switch to paste resume text.');
      return;
    }
    if (usePasteMode && cvText.trim().length < 50 && !cvFile) {
      setErrorMsg('Please paste at least 50 characters of your resume text.');
      return;
    }

    setSubmitting(true);
    try {
      const form = new FormData();
      form.append('jobRole', jobRole);
      form.append('fullName', fullName.trim());
      form.append('email', email.trim());
      form.append('phone', phone.trim());
      form.append('city', city.trim());
      form.append('state', stateName);
      form.append('regionalLanguages', JSON.stringify(selectedLanguages));
      form.append('otherLanguage', otherLanguage.trim());
      form.append('monthsExperience', String(Math.max(0, Number.isFinite(monthsNum) ? monthsNum : 0)));
      form.append('hasLaptopWifi', String(hasLaptopWifi));
      form.append('flexibleShiftReady', String(flexibleShiftReady));
      form.append('expectedSalary', expectedSalary);
      form.append('noticePeriod', noticePeriod);
      form.append('pitchResponse', pitchResponse.trim());
      form.append('ctaSource', ctaSource);
      form.append('sourcePage', typeof window !== 'undefined' ? window.location.pathname : '');
      form.append('utmSource', utmSource);
      form.append('utmMedium', utmMedium);
      form.append('utmCampaign', utmCampaign);
      form.append('confirmUpdate', String(confirmUpdate));
      if (!usePasteMode && cvFile) {
        form.append('cvFile', cvFile);
      }
      if (cvText.trim()) {
        form.append('cvText', cvText.trim());
      }

      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        body: form,
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 409 && data.duplicate) {
        setDuplicatePrompt({
          referenceCode: data.referenceCode,
          message: data.message,
        });
        return;
      }

      if (res.status === 422 && data.code === 'SCANNED_QUOTA_FALLBACK') {
        setUsePasteMode(true);
        setErrorMsg(
          data.message ||
            'Our AI image OCR queue is currently busy. Please paste your resume text below to submit immediately.'
        );
        setTimeout(() => pasteAreaRef.current?.focus(), 60);
        return;
      }

      if (!res.ok || !data.success) {
        setErrorMsg(data.message || 'Could not process your application. Please check your details.');
        return;
      }

      setDuplicatePrompt(null);
      setSubmittedRef({
        referenceCode: data.referenceCode,
        updated: Boolean(data.updated),
      });
    } catch {
      setErrorMsg('Network error while submitting your application. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitApplication(false);
  };

  if (submittedRef) {
    return (
      <div className={styles.successCard}>
        <div className={styles.successIconWrap}>
          <CheckCircle2 size={24} aria-hidden="true" />
        </div>
        <h2 className={styles.formTitle}>
          {submittedRef.updated ? 'Application Updated' : 'Application Recorded'}
        </h2>
        <p className={styles.formSub}>
          Your profile and parsed resume details for <strong>{role.shortTitle}</strong> have been saved to our recruitment desk.
        </p>
        <div className={styles.refBadge}>{submittedRef.referenceCode}</div>
        <p className={styles.privacyFoot}>
          Keep this Reference ID for follow-ups. Shortlisted candidates are contacted directly via WhatsApp or phone for a quick mock pitch call.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.formCard} onSubmit={handleSubmit}>
      <div className={styles.formHeader}>
        <h2 className={styles.formTitle}>{role.ctaLabel}</h2>
        <p className={styles.formSub}>
          Direct 60-second application · No student login required. Your CV is converted directly into a structured profile for our hiring team.
        </p>
      </div>

      {errorMsg && <div className={styles.errorAlert}>{errorMsg}</div>}

      {duplicatePrompt && (
        <div className={styles.duplicateBox}>
          <div>{duplicatePrompt.message}</div>
          <div className={styles.duplicateActions}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={submitting}
              onClick={() => void submitApplication(true)}
            >
              <RefreshCw size={14} aria-hidden="true" />
              <span>Update with Newer CV</span>
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => setDuplicatePrompt(null)}
            >
              Keep Existing ({duplicatePrompt.referenceCode})
            </button>
          </div>
        </div>
      )}

      <div className={styles.fieldGroup}>
        <label htmlFor="career-fullname" className={styles.fieldLabel}>Full Name *</label>
        <input
          id="career-fullname"
          type="text"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Your full name"
          className={styles.input}
        />
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="career-email" className={styles.fieldLabel}>Email Address *</label>
          <input
            id="career-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={styles.input}
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="career-phone" className={styles.fieldLabel}>WhatsApp Mobile (10-digit) *</label>
          <input
            id="career-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98XXXXXXXX"
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="career-city" className={styles.fieldLabel}>Current City *</label>
          <input
            id="career-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., Pune / Chennai / Kolkata"
            className={styles.input}
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="career-state" className={styles.fieldLabel}>State *</label>
          <select
            id="career-state"
            required
            value={stateName}
            onChange={(e) => setStateName(e.target.value)}
            className={styles.select}
          >
            <option value="">Select State</option>
            {INDIAN_STATES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <span className={styles.fieldLabel}>
          Fluent Regional Languages (besides English) *
        </span>
        <div className={styles.langChipGrid}>
          {REGIONAL_LANGUAGES.map((lang) => {
            const active = selectedLanguages.includes(lang);
            return (
              <label
                key={lang}
                className={`${styles.langChip} ${active ? styles.langChipActive : ''}`}
              >
                <input
                  type="checkbox"
                  checked={active}
                  onChange={() => toggleLanguage(lang)}
                  className={styles.hiddenCheckbox}
                />
                <span>{lang}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="career-other-lang" className={styles.fieldLabel}>Other Regional Language (Optional)</label>
          <input
            id="career-other-lang"
            type="text"
            value={otherLanguage}
            onChange={(e) => setOtherLanguage(e.target.value)}
            placeholder="e.g., Kannada / Gujarati"
            className={styles.input}
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="career-exp" className={styles.fieldLabel}>
            Relevant Experience (Months) *
          </label>
          <input
            id="career-exp"
            type="number"
            min={0}
            max={240}
            required
            value={monthsExperience}
            onChange={(e) => setMonthsExperience(e.target.value)}
            className={styles.input}
          />
          {isUnderSixMonths && (
            <div className={styles.warnHint}>
              6+ months experience is preferred; applications under 6 months are flagged for manual review.
            </div>
          )}
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="career-salary" className={styles.fieldLabel}>Expected Monthly Base *</label>
          <select
            id="career-salary"
            value={expectedSalary}
            onChange={(e) => setExpectedSalary(e.target.value)}
            className={styles.select}
          >
            <option value="₹8,000 – ₹10,000 / month + incentives">₹8,000 – ₹10,000 / month + incentives</option>
            <option value="₹10,000 – ₹12,000 / month + incentives">₹10,000 – ₹12,000 / month + incentives</option>
            <option value="₹12,000 – ₹15,000 / month + incentives">₹12,000 – ₹15,000 / month + incentives</option>
          </select>
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="career-notice" className={styles.fieldLabel}>Joining Availability</label>
          <select
            id="career-notice"
            value={noticePeriod}
            onChange={(e) => setNoticePeriod(e.target.value)}
            className={styles.select}
          >
            <option value="Immediate Joiner">Immediate Joiner</option>
            <option value="Within 7 Days">Within 7 Days</option>
            <option value="Within 15 Days">Within 15 Days</option>
            <option value="Within 30 Days">Within 30 Days</option>
          </select>
        </div>
      </div>

      <div className={styles.checkGateList}>
        <label className={styles.checkGateRow}>
          <input
            type="checkbox"
            checked={hasLaptopWifi}
            onChange={(e) => setHasLaptopWifi(e.target.checked)}
            className={styles.checkInput}
          />
          <span>I have a working personal laptop and stable broadband Wi-Fi at home. *</span>
        </label>
        <label className={styles.checkGateRow}>
          <input
            type="checkbox"
            checked={flexibleShiftReady}
            onChange={(e) => setFlexibleShiftReady(e.target.checked)}
            className={styles.checkInput}
          />
          <span>
            I am available for 4 flexible hours/day (morning &amp; evening call/follow-up windows, 6 days/week). *
          </span>
        </label>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="career-pitch" className={styles.fieldLabel}>
          {role.pitchPromptLabel}
        </label>
        <textarea
          id="career-pitch"
          value={pitchResponse}
          onChange={(e) => setPitchResponse(e.target.value)}
          placeholder={role.pitchPromptPlaceholder}
          className={styles.textarea}
        />
      </div>

      <div className={styles.fieldGroup}>
        <div className={styles.cvModeHeader}>
          <label className={styles.fieldLabel}>
            {usePasteMode ? 'Paste Resume / CV Text *' : 'Upload CV / Resume (PDF, DOCX, JPG/PNG · Max 5 MB) *'}
          </label>
          <button
            type="button"
            className={styles.cvModeToggleBtn}
            onClick={() => setUsePasteMode((v) => !v)}
          >
            {usePasteMode ? 'Switch to File Upload' : 'Or Paste Resume Text'}
          </button>
        </div>

        {!usePasteMode ? (
          <label className={styles.dropzone}>
            <input
              type="file"
              accept=".pdf,.docx,.png,.jpg,.jpeg,.webp"
              className={styles.hiddenCheckbox}
              onChange={(e) => {
                const picked = e.target.files?.[0] || null;
                setCvFile(picked);
              }}
            />
            <FileUp size={20} aria-hidden="true" />
            <span className={styles.dropzoneTitle}>
              {cvFile ? 'Change CV file' : 'Click to upload your CV (PDF, DOCX, or Image)'}
            </span>
            <span className={styles.dropzoneSub}>
              Converted automatically into structured profile text for our hiring desk
            </span>
            {cvFile && (
              <span className={styles.fileSelectedBadge}>
                {cvFile.name} ({Math.max(1, Math.round(cvFile.size / 1024))} KB)
              </span>
            )}
          </label>
        ) : (
          <textarea
            ref={pasteAreaRef}
            value={cvText}
            onChange={(e) => setCvText(e.target.value)}
            placeholder="Paste your work experience, past companies, sales/counseling metrics, education, and languages..."
            className={`${styles.textarea} ${styles.textareaTall}`}
          />
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`btn btn-primary ${styles.submitBtn}`}
      >
        {submitting ? (
          <>
            <Loader2 size={17} aria-hidden="true" />
            <span>Converting CV &amp; Submitting...</span>
          </>
        ) : (
          <span>Submit Application</span>
        )}
      </button>

      <p className={styles.privacyFoot}>
        Your uploaded document is parsed into text directly for candidate evaluation — raw binary files are not stored.
      </p>
    </form>
  );
}
