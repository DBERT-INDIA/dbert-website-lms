'use client';

import React, { useState } from 'react';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export default function SampleLabsCollaboratePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    organizationType: 'Academic',
    researchArea: 'Multi-Agent AI Systems',
    proposal: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch('/api/labs/collaborate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setSuccess(true);
      } else {
        const data = await res.json();
        setErrorMsg(data.error || 'Failed to submit proposal. Please verify required fields.');
      }
    } catch {
      setErrorMsg('Network error submitting proposal.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="§ 01 — Labs Partnership Proposal · Academic & Open Source"
        title="Collaborate with DBERT Labs on applied AI validation"
        description="Submit a joint research proposal, university dataset validation request, or open-weights benchmark collaboration directly to our Delhi NCR research board."
        primaryAction={{ label: 'Jump to proposal form', href: '#collab-form' }}
        secondaryAction={{ label: 'Browse Zenodo briefs', href: '/labs/publications' }}
        trustItems={['5-Day Board Review SLA', 'Open Science Policy', 'Academic & Industry']}
        visual={
          <ProductPreviewFrame
            headerLeft="labs/collaborate · submission scope"
            headerRight="5-day SLA"
            rows={[
              { label: 'Focus 01', value: 'Multi-Agent Orchestration & Routing', accent: true },
              { label: 'Focus 02', value: 'GGUF / AWQ Edge Model Compression' },
              { label: 'Focus 03', value: 'Deterministic RAG & Conformal Bounds' },
              { label: 'Partner Eligibility', value: 'Universities · Labs · OSS Contributors' },
            ]}
            codeLine="endpoint: POST /api/labs/collaborate"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Review SLA', value: '5 Days', sub: 'evaluated by research leads' },
          { label: 'Open publication', value: 'Zenodo DOI', sub: 'shared open artifacts supported' },
          { label: 'Compute tracks', value: 'GPU Pods', sub: 'joint LoRA validation sprints' },
          { label: 'Eligibility', value: 'Pan-India', sub: 'universities & independent labs' },
        ]}
      />

      <section id="collab-form" className={styles.section} aria-label="Research collaboration submission">
        <h2 className={styles.headingLg}>Submit Your Collaboration Proposal</h2>
        <div className={styles.frame} style={{ marginTop: '20px', maxWidth: '720px' }}>
          {success ? (
            <div style={{ padding: '16px 0' }}>
              <p className={styles.eyebrow}>Proposal Logged</p>
              <h3 className={styles.headingLg}>Research Proposal Received</h3>
              <p className={styles.subtitle}>
                Our research alignment board will inspect your methodology outline and reply within 5 business days.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {errorMsg ? (
                <p style={{ color: 'var(--accent)', fontSize: '0.9rem', fontWeight: 500 }}>
                  {errorMsg}
                </p>
              ) : null}

              <div>
                <label htmlFor="collab-name" className={styles.monoMeta}>Full Name *</label>
                <input
                  id="collab-name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Dr. / Eng. Name"
                  className={styles.input}
                  style={{ width: '100%', marginTop: '6px' }}
                />
              </div>

              <div>
                <label htmlFor="collab-email" className={styles.monoMeta}>Email Address *</label>
                <input
                  id="collab-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@institution.edu"
                  className={styles.input}
                  style={{ width: '100%', marginTop: '6px' }}
                />
              </div>

              <div>
                <label htmlFor="collab-org" className={styles.monoMeta}>Organization / University *</label>
                <input
                  id="collab-org"
                  name="organization"
                  required
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="University Lab or Research Team"
                  className={styles.input}
                  style={{ width: '100%', marginTop: '6px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                <div>
                  <label htmlFor="collab-org-type" className={styles.monoMeta}>Organization Type</label>
                  <select
                    id="collab-org-type"
                    name="organizationType"
                    value={formData.organizationType}
                    onChange={handleChange}
                    className={styles.input}
                    style={{ width: '100%', marginTop: '6px' }}
                  >
                    <option value="Academic">Academic / University Lab</option>
                    <option value="Industry">Enterprise R&D</option>
                    <option value="OpenSource">Open-Source Collective</option>
                    <option value="Independent">Independent Researcher</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="collab-area" className={styles.monoMeta}>Research Track</label>
                  <select
                    id="collab-area"
                    name="researchArea"
                    value={formData.researchArea}
                    onChange={handleChange}
                    className={styles.input}
                    style={{ width: '100%', marginTop: '6px' }}
                  >
                    <option value="Multi-Agent AI Systems">Multi-Agent AI Systems</option>
                    <option value="Model Quantization & Edge LLM">Model Quantization & Edge LLM</option>
                    <option value="Deterministic RAG & Verification">Deterministic RAG & Verification</option>
                    <option value="Quantitative Time-Series Calibration">Quantitative Time-Series Calibration</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="collab-proposal" className={styles.monoMeta}>Research Scope & Methodology *</label>
                <textarea
                  id="collab-proposal"
                  name="proposal"
                  required
                  rows={5}
                  value={formData.proposal}
                  onChange={handleChange}
                  placeholder="Outline hypothesis, dataset/hardware scope, and intended open deliverables..."
                  className={styles.input}
                  style={{ width: '100%', marginTop: '6px', height: 'auto', padding: '12px' }}
                />
              </div>

              <div>
                <button type="submit" disabled={loading} className={styles.primaryBtn}>
                  {loading ? 'Submitting Proposal...' : 'Submit Collaboration Proposal'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
