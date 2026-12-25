'use client';

import React, { useState } from 'react';

export default function GrievanceFormClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState('refund_or_utr');
  const [referenceId, setReferenceId] = useState('');
  const [summary, setSummary] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ticketId?: string; message?: string; error?: string } | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);
    try {
      const resp = await fetch('/api/grievance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, category, referenceId, summary }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setResult({ error: data.error || 'Submission failed.' });
      } else {
        setResult({ ticketId: data.ticketId, message: data.message });
        setSummary('');
      }
    } catch {
      setResult({ error: 'Network error submitting grievance. Please email support@dbert.in.' });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="p-6 rounded-2xl bg-[var(--surface-card)] border border-[var(--border-subtle)] space-y-4">
      <h2 className="text-xl font-bold text-[var(--text-primary)]">File a Tracked Grievance / Appeal</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block text-xs text-[var(--text-secondary)] space-y-1">
          <span>Full Name *</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-strong)] text-[var(--text-primary)] text-sm"
            placeholder="Your full name"
          />
        </label>
        <label className="block text-xs text-[var(--text-secondary)] space-y-1">
          <span>Registered Email *</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-strong)] text-[var(--text-primary)] text-sm"
            placeholder="you@example.com"
          />
        </label>
        <label className="block text-xs text-[var(--text-secondary)] space-y-1">
          <span>Phone / WhatsApp (Optional)</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-strong)] text-[var(--text-primary)] text-sm"
            placeholder="+91 ..."
          />
        </label>
        <label className="block text-xs text-[var(--text-secondary)] space-y-1">
          <span>Category *</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-strong)] text-[var(--text-primary)] text-sm"
          >
            <option value="refund_or_utr">₹499 Deposit Refund / UTR Reconciliation</option>
            <option value="stipend_or_pr_appeal">Milestone Incentive / GitHub PR Audit Appeal</option>
            <option value="certificate_verification">Certificate / Credential Verification Dispute</option>
            <option value="external_listing_or_policy">Misleading Claim / External Job Listing Report</option>
            <option value="privacy_dpdp">DPDP Act Data Deletion / Privacy Request</option>
          </select>
        </label>
      </div>

      <label className="block text-xs text-[var(--text-secondary)] space-y-1">
        <span>Reference ID (UTR / Cert ID / Submission ID — if applicable)</span>
        <input
          value={referenceId}
          onChange={(e) => setReferenceId(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-strong)] text-[var(--text-primary)] text-sm"
          placeholder="e.g., 12-digit UTR or CERT-DBERT-2026-..."
        />
      </label>

      <label className="block text-xs text-[var(--text-secondary)] space-y-1">
        <span>Detailed Facts &amp; Requested Resolution *</span>
        <textarea
          required
          minLength={15}
          rows={4}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[var(--surface-raised)] border border-[var(--border-strong)] text-[var(--text-primary)] text-sm"
          placeholder="Describe dates, payment/submission reference, and exact resolution sought (min 15 chars)."
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="px-5 py-2.5 rounded-lg bg-[var(--accent)] text-[var(--text-on-accent)] font-semibold text-sm hover:bg-[var(--accent-hover)] disabled:opacity-60 transition"
      >
        {submitting ? 'Logging Ticket...' : 'Submit Grievance Ticket'}
      </button>

      {result?.ticketId && (
        <div className="p-3 rounded-lg bg-[var(--ok-soft)] border border-[var(--ok-border)] text-[var(--ok)] text-sm font-medium">
          {result.message}
        </div>
      )}
      {result?.error && (
        <div className="p-3 rounded-lg bg-[var(--err-soft)] border border-[var(--err-border)] text-[var(--err)] text-sm font-medium">
          {result.error}
        </div>
      )}
    </form>
  );
}
