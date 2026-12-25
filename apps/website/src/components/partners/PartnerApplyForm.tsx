'use client';

import React, { useState } from 'react';

interface PartnerApplyFormProps {
  defaultCity?: string;
  defaultCitySlug?: string;
  defaultState?: string;
}

export default function PartnerApplyForm({
  defaultCity = '',
  defaultCitySlug = '',
  defaultState = '',
}: PartnerApplyFormProps) {
  const [instituteName, setInstituteName] = useState('');
  const [instituteType, setInstituteType] = useState('Private Engineering / Tech College');
  const [city, setCity] = useState(defaultCity);
  const [state, setState] = useState(defaultState);
  const [cohortSize, setCohortSize] = useState('25');
  const [coordinatorName, setCoordinatorName] = useState('');
  const [coordinatorRole, setCoordinatorRole] = useState('Training & Placement Officer (TPO)');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; id?: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const res = await fetch('/api/partners/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          instituteName,
          instituteType,
          city,
          citySlug: defaultCitySlug,
          state,
          cohortSize: Number(cohortSize),
          coordinatorName,
          coordinatorRole,
          email,
          phone,
          website,
        }),
      });
      const data = await res.json();
      if (res.ok && data.status === 'success') {
        setResult({ ok: true, message: data.message, id: data.applicationId });
      } else {
        setResult({ ok: false, message: data.message || 'Submission failed. Please check your inputs.' });
      }
    } catch {
      setResult({ ok: false, message: 'Network error. Please retry or email partners@dbert.in.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card" style={{ padding: '1.75rem', border: '1px solid var(--border-strong)' }}>
      <div className="doclabel mb-2">FOUNDING 100 FEE-WAIVER APPLICATION</div>
      <h3 style={{ marginTop: 0, marginBottom: '0.5rem' }}>
        Apply as an Official DBERT Educational Partner{defaultCity ? ` in ${defaultCity}` : ''}
      </h3>
      <p className="body-copy" style={{ fontSize: '0.9rem', marginBottom: '1.25rem' }}>
        100% Institutional License Fee waived for the first 100 partners (minimum cohort: 10 students).
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
        <div>
          <label htmlFor="partner-institute-name" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>Institute / College Name *</label>
          <input id="partner-institute-name" required value={instituteName} onChange={(e) => setInstituteName(e.target.value)} placeholder="e.g. ABC Institute of Technology" style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }} />
        </div>
        <div>
          <label htmlFor="partner-institute-type" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>Institute Type *</label>
          <select id="partner-institute-type" value={instituteType} onChange={(e) => setInstituteType(e.target.value)} style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }}>
            <option>Private Engineering / Tech College</option>
            <option>Autonomous / Private University</option>
            <option>BCA / MCA / B.Sc IT Institute</option>
            <option>Polytechnic / Diploma Institute</option>
            <option>Coding &amp; Career Training Center</option>
          </select>
        </div>
        <div>
          <label htmlFor="partner-city" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>City *</label>
          <input id="partner-city" required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }} />
        </div>
        <div>
          <label htmlFor="partner-state" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>State *</label>
          <input id="partner-state" required value={state} onChange={(e) => setState(e.target.value)} placeholder="State" style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }} />
        </div>
        <div>
          <label htmlFor="partner-cohort-size" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>Annual Student Cohort (Min 10) *</label>
          <input id="partner-cohort-size" required type="number" min={10} value={cohortSize} onChange={(e) => setCohortSize(e.target.value)} style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }} />
        </div>
        <div>
          <label htmlFor="partner-coordinator-name" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>Coordinator / TPO Name *</label>
          <input id="partner-coordinator-name" required value={coordinatorName} onChange={(e) => setCoordinatorName(e.target.value)} placeholder="Full Name" style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }} />
        </div>
        <div>
          <label htmlFor="partner-coordinator-role" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>Designation *</label>
          <input id="partner-coordinator-role" required value={coordinatorRole} onChange={(e) => setCoordinatorRole(e.target.value)} style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }} />
        </div>
        <div>
          <label htmlFor="partner-email" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>Official Email *</label>
          <input id="partner-email" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tpo@college.edu.in" style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }} />
        </div>
        <div>
          <label htmlFor="partner-phone" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>WhatsApp / Phone *</label>
          <input id="partner-phone" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98XXXXXXXX" style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }} />
        </div>
        <div>
          <label htmlFor="partner-website" className="faint-label" style={{ display: 'block', marginBottom: '0.35rem' }}>Institute Website (Optional)</label>
          <input id="partner-website" value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://..." style={{ width: '100%', padding: '0.6rem 0.75rem', borderRadius: '8px', border: '1px solid var(--border-strong)', background: 'var(--surface-base)', color: 'var(--text-primary)' }} />
        </div>
      </div>

      <div style={{ marginTop: '1.25rem', display: 'flex', gap: '0.85rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <button type="submit" disabled={submitting} className="btn btn-primary">
          {submitting ? 'Submitting Application...' : 'Claim Founding Partner Fee Waiver →'}
        </button>
        <a href="https://wa.me/918192911360?text=Hi%20DBERT%20Team%2C%20we%20want%20to%20apply%20as%20an%20Educational%20Partner." target="_blank" rel="noopener noreferrer" className="btn btn-outline btn-sm">
          WhatsApp Institutional Desk
        </a>
      </div>

      {result && (
        <div
          style={{
            marginTop: '1rem',
            padding: '0.85rem 1rem',
            borderRadius: '10px',
            border: `1px solid ${result.ok ? 'var(--ok-border)' : 'var(--err-border)'}`,
            background: result.ok ? 'var(--ok-soft)' : 'var(--err-soft)',
            color: result.ok ? 'var(--ok)' : 'var(--err)',
            fontSize: '0.9rem',
          }}
        >
          {result.message}
        </div>
      )}
    </form>
  );
}
