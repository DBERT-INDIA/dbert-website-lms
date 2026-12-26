'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import TrackLeadCaptureForm, { DOMAIN_OPTIONS } from '@/components/forms/TrackLeadCaptureForm';

type SkillChoice = 'beginner' | 'intermediate' | 'project-ready';
type GoalChoice = 'paid-fellowship' | 'skill-building' | 'free-external-jobs';
type HoursChoice = '10-15' | '15+';

export default function TrackFinderClient() {
  const [skill, setSkill] = useState<SkillChoice>('project-ready');
  const [goal, setGoal] = useState<GoalChoice>('paid-fellowship');
  const [hours, setHours] = useState<HoursChoice>('10-15');
  const [domain, setDomain] = useState<string>('ai-agent-development');

  const recommendation = useMemo(() => {
    if (goal === 'free-external-jobs') {
      return {
        tierKey: 'external' as const,
        badge: 'ZERO-FEE EXTERNAL BOARD',
        title: 'LMS Curated External Internships & Jobs Board',
        price: '₹0 Direct External Links',
        reason:
          'You indicated you are strictly looking for external company postings rather than a paid mentored cohort. Browse our curated India student openings on LMS directly.',
        ctaLabel: 'Browse Curated Openings on LMS ↗',
        ctaHref: `https://lms.dbert.in/internships/${domain === 'data-analytics' ? 'data-analyst' : domain}`,
        external: true,
        formProgram: 'fellowship' as const,
      };
    }

    if (skill === 'beginner') {
      return {
        tierKey: 'launchpad' as const,
        badge: 'BEGINNER 0-TO-1 TRACK',
        title: 'DBERT Launchpad (2 Months · Guided Foundations)',
        price: '₹7,999 (7-day refund window)',
        reason:
          'Recommended because you are building core syntax, Git workflows, and foundational logic before tackling live production repositories.',
        ctaLabel: 'Explore DBERT Launchpad →',
        ctaHref: `/learners/launchpad/${domain}`,
        external: false,
        formProgram: 'launchpad' as const,
      };
    }

    if (skill === 'intermediate') {
      return {
        tierKey: 'accelerate' as const,
        badge: 'INTERMEDIATE APPLIED SPRINTS',
        title: 'DBERT Accelerate (2 Months · Industrial Sprints)',
        price: '₹4,999 (7-day refund window)',
        reason:
          'Recommended for builders who know the basics and need senior GitHub PR code reviews, RAG/API architecture drills, and structured debugging sprints.',
        ctaLabel: 'Explore DBERT Accelerate →',
        ctaHref: `/learners/accelerate/${domain}`,
        external: false,
        formProgram: 'accelerate' as const,
      };
    }

    return {
      tierKey: 'fellowship' as const,
      badge: 'PROJECT-READY PRODUCTION COHORT',
      title: 'DBERT Applied Incubation Fellowship (2 Months)',
      price: '₹1,999 all-inclusive (verified ₹499 credit applied only on lookup)',
      reason: `With ${hours} hrs/week and Git/stack readiness, you can immediately ship verified PRs on production repositories, pass Turnitin originality checks, and unlock a public /verify/directory dossier.`,
      ctaLabel: 'Confirm Fellowship Seat (₹1,999) →',
      ctaHref: `/enroll/1999?domain=${encodeURIComponent(domain)}`,
      external: false,
      formProgram: 'fellowship' as const,
    };
  }, [skill, goal, hours, domain]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '24px', alignItems: 'start' }}>
      <div className="card p-6">
        <h2 className="section-title text-xl mb-4">1. Answer 4 Quick Questions (30s)</h2>

        <div className="space-y-5 text-sm">
          <div>
            <label className="block font-semibold mb-2">Target Specialization Domain</label>
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="w-full p-2.5 rounded border border-subtle bg-transparent"
            >
              {DOMAIN_OPTIONS.map((opt) => (
                <option key={opt.slug} value={opt.slug}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div className="font-semibold mb-2">What is your primary goal right now?</div>
            <div className="grid gap-2">
              {[
                { key: 'paid-fellowship', label: 'Ship live venture repo PRs + get a verified dossier (₹1,999 Fellowship)' },
                { key: 'skill-building', label: 'Build coding foundations or architecture mastery with senior guidance (₹4,999–₹7,999)' },
                { key: 'free-external-jobs', label: 'Apply only to free/external partner company openings on LMS' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setGoal(opt.key as GoalChoice)}
                  className="text-left p-3 rounded border transition"
                  style={{
                    borderColor: goal === opt.key ? 'var(--accent)' : 'var(--border)',
                    background: goal === opt.key ? 'rgba(14,165,233,0.08)' : 'transparent',
                    fontWeight: goal === opt.key ? 600 : 400,
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-semibold mb-2">Current Coding Readiness</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {[
                { key: 'beginner', label: 'Beginner (0-to-1)' },
                { key: 'intermediate', label: 'Intermediate' },
                { key: 'project-ready', label: 'Project-Ready (Git + Stack)' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSkill(opt.key as SkillChoice)}
                  className="p-2.5 rounded border text-xs transition"
                  style={{
                    borderColor: skill === opt.key ? 'var(--accent)' : 'var(--border)',
                    background: skill === opt.key ? 'rgba(14,165,233,0.08)' : 'transparent',
                    fontWeight: skill === opt.key ? 600 : 400,
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-semibold mb-2">Weekly Hours Available</div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { key: '10-15', label: '10–15 hrs / week' },
                { key: '15+', label: '15+ hrs / week' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setHours(opt.key as HoursChoice)}
                  className="p-2.5 rounded border text-xs transition"
                  style={{
                    borderColor: hours === opt.key ? 'var(--accent)' : 'var(--border)',
                    background: hours === opt.key ? 'rgba(14,165,233,0.08)' : 'transparent',
                    fontWeight: hours === opt.key ? 600 : 400,
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 p-5 rounded-xl border" style={{ borderColor: 'var(--accent)', background: 'rgba(14,165,233,0.06)' }}>
          <div className="text-xs font-mono uppercase tracking-wider mb-1">{recommendation.badge}</div>
          <h3 className="text-lg font-bold mb-1">{recommendation.title}</h3>
          <div className="text-sm font-semibold mb-2">{recommendation.price}</div>
          <p className="text-sm text-muted mb-3 leading-relaxed">{recommendation.reason}</p>
          {recommendation.tierKey !== 'external' && (
            <p className="text-xs text-muted mb-4 leading-relaxed">
              ✓ 2 Months Core, Extendable Up to 6 Months · ✓ Starts 100% Remote (Onsite Optional After 2 Months) · ✓ Placement Assistance Provided
            </p>
          )}
          {recommendation.external ? (
            <a
              href={recommendation.ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              {recommendation.ctaLabel}
            </a>
          ) : (
            <Link href={recommendation.ctaHref} className="btn btn-primary btn-sm">
              {recommendation.ctaLabel}
            </Link>
          )}
        </div>
      </div>

      <div>
        <TrackLeadCaptureForm
          initialDomain={domain}
          initialProgram={recommendation.formProgram}
          title="Get Matched Syllabus & Confirm Cohort Eligibility"
          subtitle="Pre-qualified admission request for DBERT Launchpad, Accelerate, or Fellowship cohorts."
        />
      </div>
    </div>
  );
}
