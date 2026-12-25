'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { INDIAN_STATES } from '@/data/careersRoles';
import styles from '@/components/careers/careers.module.css';

export default function PartnershipInquiryForm() {
  const searchParams = useSearchParams();

  const [instituteName, setInstituteName] = useState('');
  const [contactName, setContactName] = useState('');
  const [designation, setDesignation] = useState('Director / Principal');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [stateName, setStateName] = useState('');
  const [instituteType, setInstituteType] = useState('Coaching / Training Center');
  const [studentStrength, setStudentStrength] = useState('100 – 500 Students');
  const [preferredModel, setPreferredModel] = useState('Authorized Study Center');
  const [message, setMessage] = useState('');

  const ctaSource = searchParams.get('src') || 'partnerships_page';
  const utmSource = searchParams.get('utm_source') || '';
  const utmMedium = searchParams.get('utm_medium') || '';
  const utmCampaign = searchParams.get('utm_campaign') || '';

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [refCode, setRefCode] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/partnerships/inquire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instituteName,
          contactName,
          designation,
          email,
          phone,
          city,
          state: stateName,
          instituteType,
          studentStrength,
          preferredModel,
          message,
          ctaSource,
          utmSource,
          utmMedium,
          utmCampaign,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        setErrorMsg(data.message || 'Could not submit inquiry. Please verify your inputs.');
        return;
      }
      setRefCode(data.referenceCode);
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (refCode) {
    return (
      <div className={styles.successCard}>
        <div className={styles.successIconWrap}>
          <CheckCircle2 size={24} aria-hidden="true" />
        </div>
        <h2 className={styles.formTitle}>Partnership Inquiry Logged</h2>
        <p className={styles.formSub}>
          Thank you for connecting with DBERT’s 223-City Institutional Partnership Desk.
        </p>
        <div className={styles.refBadge}>{refCode}</div>
        <p className={styles.privacyFoot}>
          Our partnership team will follow up with custom city-tier licensing &amp; study center details.
        </p>
      </div>
    );
  }

  return (
    <form className={styles.formCard} onSubmit={handleSubmit}>
      <div className={styles.formHeader}>
        <h2 className={styles.formTitle}>Request Institutional Partnership Deck</h2>
        <p className={styles.formSub}>
          For institute owners, college directors, and training center heads seeking DBERT Authorized Study Center licensing.
        </p>
      </div>

      {errorMsg && <div className={styles.errorAlert}>{errorMsg}</div>}

      <div className={styles.fieldGroup}>
        <label htmlFor="ptr-inst-name" className={styles.fieldLabel}>Institute / College Name *</label>
        <input
          id="ptr-inst-name"
          type="text"
          required
          value={instituteName}
          onChange={(e) => setInstituteName(e.target.value)}
          placeholder="Name of your institute or college"
          className={styles.input}
        />
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="ptr-contact" className={styles.fieldLabel}>Contact Person Name *</label>
          <input
            id="ptr-contact"
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Your full name"
            className={styles.input}
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="ptr-designation" className={styles.fieldLabel}>Designation *</label>
          <input
            id="ptr-designation"
            type="text"
            required
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            placeholder="Director / Principal / Owner"
            className={styles.input}
          />
        </div>
      </div>

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="ptr-email" className={styles.fieldLabel}>Official Email *</label>
          <input
            id="ptr-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="director@institute.in"
            className={styles.input}
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="ptr-phone" className={styles.fieldLabel}>Phone / WhatsApp *</label>
          <input
            id="ptr-phone"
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
          <label htmlFor="ptr-city" className={styles.fieldLabel}>City *</label>
          <input
            id="ptr-city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g., Nagpur / Coimbatore"
            className={styles.input}
          />
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="ptr-state" className={styles.fieldLabel}>State *</label>
          <select
            id="ptr-state"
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

      <div className={styles.fieldRow}>
        <div className={styles.fieldGroup}>
          <label htmlFor="ptr-type" className={styles.fieldLabel}>Institution Type *</label>
          <select
            id="ptr-type"
            value={instituteType}
            onChange={(e) => setInstituteType(e.target.value)}
            className={styles.select}
          >
            <option value="Coaching / Training Center">Coaching / Training Center</option>
            <option value="Engineering College">Engineering College</option>
            <option value="Degree / Polytechnic">Degree / Polytechnic College</option>
            <option value="Skill Academy">Computer &amp; Skill Academy</option>
          </select>
        </div>
        <div className={styles.fieldGroup}>
          <label htmlFor="ptr-model" className={styles.fieldLabel}>Preferred Model *</label>
          <select
            id="ptr-model"
            value={preferredModel}
            onChange={(e) => setPreferredModel(e.target.value)}
            className={styles.select}
          >
            <option value="Authorized Study Center">Authorized Study Center (Franchise)</option>
            <option value="Curriculum Licensing">9-Domain Curriculum Licensing</option>
            <option value="Campus Incubation Hub">Campus Incubation &amp; Fellowship Tie-Up</option>
          </select>
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="ptr-strength" className={styles.fieldLabel}>Annual Student Strength</label>
        <select
          id="ptr-strength"
          value={studentStrength}
          onChange={(e) => setStudentStrength(e.target.value)}
          className={styles.select}
        >
          <option value="Under 100 Students">Under 100 Students</option>
          <option value="100 – 500 Students">100 – 500 Students</option>
          <option value="500 – 1,500 Students">500 – 1,500 Students</option>
          <option value="1,500+ Students">1,500+ Students</option>
        </select>
      </div>

      <div className={styles.fieldGroup}>
        <label htmlFor="ptr-message" className={styles.fieldLabel}>Notes / Questions (Optional)</label>
        <textarea
          id="ptr-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your current batches, labs, or target programs..."
          className={styles.textarea}
        />
      </div>

      <button type="submit" disabled={submitting} className={`btn btn-primary ${styles.submitBtn}`}>
        {submitting ? (
          <>
            <Loader2 size={17} aria-hidden="true" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <span>Request Partnership Proposal</span>
        )}
      </button>
    </form>
  );
}
