'use client';

import React, { useMemo, useState } from 'react';
import {
  Copy,
  Download,
  MessageCircle,
  RefreshCw,
  Save,
  X,
} from 'lucide-react';
import {
  CTA_SOURCE_LABELS,
  PARTNERSHIP_INQUIRY_STAGES,
  REGIONAL_LANGUAGES,
  TELECALLING_CRM_STAGES,
} from '@/data/careersRoles';
import s from '../admin.module.css';
import r from './recruitment.module.css';

export interface CareerAppRecord {
  id: string;
  referenceCode: string;
  jobRole: string;
  jobCode: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  regionalLanguages: string[];
  otherLanguage: string | null;
  monthsExperience: number;
  experienceFlag: string | null;
  hasLaptopWifi: boolean;
  flexibleShiftReady: boolean;
  expectedSalary: string;
  noticePeriod: string | null;
  pitchResponse: string | null;
  ctaSource: string;
  sourcePage: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  cvFileName: string | null;
  cvMimeType: string | null;
  cvText: string;
  aiStatus: string;
  aiModelUsed: string | null;
  aiFitScore: number;
  aiFitRating: string;
  aiSummary: string | null;
  aiStrengths: string[];
  aiRedFlags: string[];
  extractedExperienceMonths: number | null;
  extractedCompanies: string[];
  extractedRoles: string[];
  extractedSkills: string[];
  extractedLanguages: string[];
  extractedEducation: string | null;
  extractedAchievements: string[];
  crmStage: string;
  assignedCluster: string | null;
  crmNotes: string | null;
  reviewedBy: string | null;
  reviewedAt: string | null;
  createdAt: string;
}

export interface PartnershipInquiryRecord {
  id: string;
  referenceCode: string;
  instituteName: string;
  contactName: string;
  designation: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  instituteType: string;
  studentStrength: string | null;
  preferredModel: string;
  message: string | null;
  ctaSource: string;
  crmStage: string;
  crmNotes: string | null;
  createdAt: string;
}

type ActiveTab = 'TELECALLING' | 'INSTITUTE_PARTNERSHIP' | 'INQUIRIES';

function csvCell(val: unknown): string {
  const str = String(val ?? '').replace(/"/g, '""');
  const safe = /^[=+\-@]/.test(str) ? `'${str}` : str;
  return `"${safe}"`;
}

function scoreBadgeClass(score: number): string {
  if (score >= 75) return r.scoreStrong;
  if (score >= 50) return r.scoreModerate;
  return r.scoreWeak;
}

export default function RecruitmentCrmClient({
  initialApplications,
  initialInquiries,
}: {
  initialApplications: CareerAppRecord[];
  initialInquiries: PartnershipInquiryRecord[];
}) {
  const [applications, setApplications] = useState<CareerAppRecord[]>(initialApplications);
  const [inquiries, setInquiries] = useState<PartnershipInquiryRecord[]>(initialInquiries);
  const [activeTab, setActiveTab] = useState<ActiveTab>('TELECALLING');

  const [searchQuery, setSearchQuery] = useState('');
  const [stageFilter, setStageFilter] = useState('ALL');
  const [langFilter, setLangFilter] = useState('ALL');
  const [minScoreFilter, setMinScoreFilter] = useState('0');
  const [ctaFilter, setCtaFilter] = useState('ALL');
  const [onlyUnder6m, setOnlyUnder6m] = useState(false);

  const [selectedApp, setSelectedApp] = useState<CareerAppRecord | null>(null);
  const [selectedInquiry, setSelectedInquiry] = useState<PartnershipInquiryRecord | null>(null);

  const [editStage, setEditStage] = useState('');
  const [editCluster, setEditCluster] = useState('');
  const [editNotes, setEditNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [reparsing, setReparsing] = useState(false);
  const [toast, setToast] = useState<{ kind: 'ok' | 'err'; msg: string } | null>(null);

  const teleApps = useMemo(
    () => applications.filter((a) => a.jobRole === 'TELECALLING'),
    [applications]
  );
  const partnerApps = useMemo(
    () => applications.filter((a) => a.jobRole === 'INSTITUTE_PARTNERSHIP'),
    [applications]
  );

  const roleApps = activeTab === 'TELECALLING' ? teleApps : partnerApps;

  const ctaCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const app of roleApps) {
      const key = app.ctaSource || 'direct';
      counts[key] = (counts[key] || 0) + 1;
    }
    return counts;
  }, [roleApps]);

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const minScore = parseInt(minScoreFilter, 10) || 0;
    return roleApps.filter((app) => {
      if (stageFilter !== 'ALL' && app.crmStage !== stageFilter) return false;
      if (ctaFilter !== 'ALL' && (app.ctaSource || 'direct') !== ctaFilter) return false;
      if (app.aiFitScore < minScore) return false;
      if (onlyUnder6m && app.experienceFlag !== 'UNDER_6M') return false;
      if (langFilter !== 'ALL') {
        const allLangs = [
          ...app.regionalLanguages,
          ...(app.otherLanguage ? [app.otherLanguage] : []),
          ...app.extractedLanguages,
        ].map((l) => l.toLowerCase());
        if (!allLangs.some((l) => l.includes(langFilter.toLowerCase()))) return false;
      }
      if (q) {
        const hay = [
          app.fullName,
          app.email,
          app.phone,
          app.city,
          app.state,
          app.referenceCode,
          app.cvText,
          ...app.extractedCompanies,
          ...app.extractedSkills,
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [roleApps, stageFilter, ctaFilter, minScoreFilter, onlyUnder6m, langFilter, searchQuery]);

  const filteredInquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((inq) => {
      if (stageFilter !== 'ALL' && inq.crmStage !== stageFilter) return false;
      if (q) {
        const hay = [
          inq.instituteName,
          inq.contactName,
          inq.email,
          inq.phone,
          inq.city,
          inq.state,
          inq.referenceCode,
          inq.message || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [inquiries, stageFilter, searchQuery]);

  const openAppDrawer = (app: CareerAppRecord) => {
    setSelectedInquiry(null);
    setSelectedApp(app);
    setEditStage(app.crmStage);
    setEditCluster(app.assignedCluster || '');
    setEditNotes(app.crmNotes || '');
    setToast(null);
  };

  const openInquiryDrawer = (inq: PartnershipInquiryRecord) => {
    setSelectedApp(null);
    setSelectedInquiry(inq);
    setEditStage(inq.crmStage);
    setEditCluster('');
    setEditNotes(inq.crmNotes || '');
    setToast(null);
  };

  const handleSaveApp = async () => {
    if (!selectedApp) return;
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch('/api/admin/recruitment', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recordType: 'application',
          id: selectedApp.id,
          crmStage: editStage,
          assignedCluster: editCluster,
          crmNotes: editNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Update failed');
      }
      const updated: CareerAppRecord = data.application;
      setApplications((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setSelectedApp(updated);
      setToast({ kind: 'ok', msg: 'CRM status & notes saved.' });
    } catch (err) {
      setToast({
        kind: 'err',
        msg: err instanceof Error ? err.message : 'Failed to save changes',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReparseAi = async () => {
    if (!selectedApp) return;
    setReparsing(true);
    setToast(null);
    try {
      const res = await fetch('/api/admin/recruitment/reparse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: selectedApp.id }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'AI re-parse failed');
      }
      const updated: CareerAppRecord = data.application;
      setApplications((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setSelectedApp(updated);
      setToast({
        kind: 'ok',
        msg: `Re-parsed (${updated.aiStatus}) · Score: ${updated.aiFitScore}/100`,
      });
    } catch (err) {
      setToast({
        kind: 'err',
        msg: err instanceof Error ? err.message : 'Failed to re-run AI parse',
      });
    } finally {
      setReparsing(false);
    }
  };

  const handleSaveInquiry = async () => {
    if (!selectedInquiry) return;
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch('/api/admin/recruitment', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recordType: 'inquiry',
          id: selectedInquiry.id,
          crmStage: editStage,
          crmNotes: editNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Update failed');
      }
      const updated: PartnershipInquiryRecord = data.inquiry;
      setInquiries((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setSelectedInquiry(updated);
      setToast({ kind: 'ok', msg: 'Partnership inquiry saved.' });
    } catch (err) {
      setToast({
        kind: 'err',
        msg: err instanceof Error ? err.message : 'Failed to save changes',
      });
    } finally {
      setSaving(false);
    }
  };

  const exportCsv = () => {
    if (activeTab === 'INQUIRIES') {
      const headers = ['Ref', 'Institute', 'Contact', 'Designation', 'Email', 'Phone', 'City', 'State', 'Model', 'Stage', 'Created'];
      const rows = filteredInquiries.map((inq) => [
        inq.referenceCode,
        inq.instituteName,
        inq.contactName,
        inq.designation,
        inq.email,
        inq.phone,
        inq.city,
        inq.state,
        inq.preferredModel,
        inq.crmStage,
        inq.createdAt,
      ]);
      const csv = [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `dbert_institute_inquiries_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
      return;
    }

    const headers = [
      'Ref',
      'Role',
      'Name',
      'Email',
      'Phone',
      'City',
      'State',
      'Languages',
      'ExpMonths',
      'AiScore',
      'AiRating',
      'CtaSource',
      'Stage',
      'Cluster',
      'Created',
    ];
    const rows = filteredApps.map((app) => [
      app.referenceCode,
      app.jobRole,
      app.fullName,
      app.email,
      app.phone,
      app.city,
      app.state,
      app.regionalLanguages.join('; '),
      app.monthsExperience,
      app.aiFitScore,
      app.aiFitRating,
      app.ctaSource,
      app.crmStage,
      app.assignedCluster || '',
      app.createdAt,
    ]);
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dbert_${activeTab.toLowerCase()}_crm_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const whatsappUrlForApp = (app: CareerAppRecord) => {
    const roleName =
      app.jobRole === 'INSTITUTE_PARTNERSHIP'
        ? 'Institutional Lead Gen & Partnership Executive (223 Cities)'
        : 'EdTech Curriculum Telecalling Counselor (WFH)';
    const msg = `Hi ${app.fullName.split(' ')[0]}, we reviewed your DBERT application (${app.referenceCode}) for ${roleName}. Are you available for a quick 10-minute screening & mock pitch call today?`;
    return `https://wa.me/91${app.phone}?text=${encodeURIComponent(msg)}`;
  };

  const whatsappUrlForInquiry = (inq: PartnershipInquiryRecord) => {
    const msg = `Hello ${inq.contactName}, thank you for submitting ${inq.instituteName}'s partnership inquiry (${inq.referenceCode}) for DBERT's 223-City Authorized Study Center program. When is a good time for a 15-min discovery call?`;
    return `https://wa.me/91${inq.phone}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div>
      {/* Pipeline Role Tabs */}
      <div className={s.buttonTabs}>
        <button
          type="button"
          onClick={() => {
            setActiveTab('TELECALLING');
            setStageFilter('ALL');
            setCtaFilter('ALL');
          }}
          className={`btn ${activeTab === 'TELECALLING' ? 'btn-primary' : 'btn-outline'} ${s.buttonTab}`}
        >
          EdTech Telecalling (Role 1) <span className={s.tabCount}>({teleApps.length})</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('INSTITUTE_PARTNERSHIP');
            setStageFilter('ALL');
            setCtaFilter('ALL');
          }}
          className={`btn ${activeTab === 'INSTITUTE_PARTNERSHIP' ? 'btn-primary' : 'btn-outline'} ${s.buttonTab}`}
        >
          Institute Partnerships (Role 2) <span className={s.tabCount}>({partnerApps.length})</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('INQUIRIES');
            setStageFilter('ALL');
            setCtaFilter('ALL');
          }}
          className={`btn ${activeTab === 'INQUIRIES' ? 'btn-primary' : 'btn-outline'} ${s.buttonTab}`}
        >
          Institute Inquiries (/partnerships) <span className={s.tabCount}>({inquiries.length})</span>
        </button>
      </div>

      {activeTab !== 'INQUIRIES' && (
        <>
          <div className={r.crmStatsRow}>
            <div className={r.crmStatCard}>
              <div className={r.crmStatVal}>{roleApps.length}</div>
              <div className={r.crmStatLbl}>Total Applicants</div>
            </div>
            <div className={r.crmStatCard}>
              <div className={r.crmStatVal}>
                {roleApps.filter((a) => a.aiFitScore >= 75).length}
              </div>
              <div className={r.crmStatLbl}>Strong Fit (75+)</div>
            </div>
            <div className={r.crmStatCard}>
              <div className={r.crmStatVal}>
                {roleApps.filter((a) => a.crmStage === 'New').length}
              </div>
              <div className={r.crmStatLbl}>Unreviewed (New)</div>
            </div>
            <div className={r.crmStatCard}>
              <div className={r.crmStatVal}>
                {roleApps.filter((a) => a.crmStage === 'Shortlisted' || a.crmStage === 'Mock Call').length}
              </div>
              <div className={r.crmStatLbl}>Shortlisted / Mock Call</div>
            </div>
          </div>

          <div className={r.ctaStrip}>
            <span className={r.ctaStripLabel}>CTA Attribution:</span>
            <button
              type="button"
              onClick={() => setCtaFilter('ALL')}
              className={`${r.ctaPill} ${ctaFilter === 'ALL' ? r.ctaPillActive : ''}`}
            >
              All Sources ({roleApps.length})
            </button>
            {Object.entries(ctaCounts).map(([srcKey, cnt]) => (
              <button
                key={srcKey}
                type="button"
                onClick={() => setCtaFilter(srcKey)}
                className={`${r.ctaPill} ${ctaFilter === srcKey ? r.ctaPillActive : ''}`}
              >
                {CTA_SOURCE_LABELS[srcKey] || srcKey} ({cnt})
              </button>
            ))}
          </div>
        </>
      )}

      {/* Filters & Export */}
      <div className={r.filterGrid}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            activeTab === 'INQUIRIES'
              ? 'Search institute, contact, city, ref...'
              : 'Search name, city, company, skill, or full CV text...'
          }
          className={r.searchInput}
        />

        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
          className={r.filterSelect}
        >
          <option value="ALL">All Stages</option>
          {(activeTab === 'INQUIRIES' ? PARTNERSHIP_INQUIRY_STAGES : TELECALLING_CRM_STAGES).map(
            (st) => (
              <option key={st} value={st}>
                {st}
              </option>
            )
          )}
        </select>

        {activeTab !== 'INQUIRIES' && (
          <>
            <select
              value={minScoreFilter}
              onChange={(e) => setMinScoreFilter(e.target.value)}
              className={r.filterSelect}
            >
              <option value="0">All AI Fit Scores</option>
              <option value="75">75+ Strong Fit</option>
              <option value="50">50+ Moderate+</option>
            </select>

            <button
              type="button"
              onClick={() => setOnlyUnder6m((v) => !v)}
              className={`${r.ctaPill} ${onlyUnder6m ? r.ctaPillActive : ''}`}
            >
              &lt;6m Flag Only
            </button>
          </>
        )}

        <button type="button" onClick={exportCsv} className="btn btn-outline btn-sm">
          <Download size={14} aria-hidden="true" />
          <span>Export CSV</span>
        </button>
      </div>

      {activeTab !== 'INQUIRIES' && (
        <div className={r.langChipBar}>
          <button
            type="button"
            onClick={() => setLangFilter('ALL')}
            className={`${r.ctaPill} ${langFilter === 'ALL' ? r.ctaPillActive : ''}`}
          >
            All Languages
          </button>
          {REGIONAL_LANGUAGES.map((lang) => (
            <button
              key={lang}
              type="button"
              onClick={() => setLangFilter(lang)}
              className={`${r.ctaPill} ${langFilter === lang ? r.ctaPillActive : ''}`}
            >
              {lang}
            </button>
          ))}
        </div>
      )}

      {/* Data Table */}
      <div className={`card ${s.scrollCard}`}>
        {activeTab !== 'INQUIRIES' ? (
          <table className={s.leadsTable}>
            <thead>
              <tr>
                <th className="cell">Fit</th>
                <th className="cell">Candidate</th>
                <th className="cell">Languages &amp; Location</th>
                <th className="cell">Parsed Summary &amp; Skills</th>
                <th className="cell">CTA Source</th>
                <th className="cell">CRM Stage</th>
                <th className="cell">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredApps.length === 0 && (
                <tr>
                  <td colSpan={7} className={s.emptyRow}>
                    No applications match the active filters.
                  </td>
                </tr>
              )}
              {filteredApps.map((app) => (
                <tr key={app.id}>
                  <td className="cell-sm">
                    <span className={`${r.scoreBadge} ${scoreBadgeClass(app.aiFitScore)}`}>
                      {app.aiFitScore}/100
                    </span>
                    <div className={r.cellSub}>{app.aiFitRating}</div>
                    {app.experienceFlag === 'UNDER_6M' && (
                      <span className={r.warnTag}>&lt;6m Exp Flag</span>
                    )}
                    {app.aiStatus === 'fallback' && (
                      <span className={r.fallbackTag}>Fallback Parse</span>
                    )}
                  </td>
                  <td className="cell-sm">
                    <div className={r.cellPrimary}>{app.fullName}</div>
                    <div className={r.cellSub}>{app.email}</div>
                    <div className={r.cellSub}>
                      +91 {app.phone} · {app.monthsExperience}m exp
                    </div>
                  </td>
                  <td className="cell-sm">
                    <div className={r.chipList}>
                      {app.regionalLanguages.map((lang) => (
                        <span key={lang} className={r.miniChip}>
                          {lang}
                        </span>
                      ))}
                      {app.otherLanguage && (
                        <span className={r.miniChip}>{app.otherLanguage}</span>
                      )}
                    </div>
                    <div className={r.cellSub}>
                      {app.city}, {app.state}
                    </div>
                  </td>
                  <td className="cell-sm">
                    <div>{app.aiSummary || 'CV text extracted — open CRM card.'}</div>
                    {app.extractedCompanies.length > 0 && (
                      <div className={r.cellSub}>
                        Past: {app.extractedCompanies.slice(0, 3).join(', ')}
                      </div>
                    )}
                  </td>
                  <td className="cell-sm">
                    <span className={r.miniChip}>
                      {CTA_SOURCE_LABELS[app.ctaSource] || app.ctaSource}
                    </span>
                    <div className={r.cellSub}>{app.referenceCode}</div>
                  </td>
                  <td className="cell-sm">
                    <span className={s.statusChip}>{app.crmStage}</span>
                    {app.assignedCluster && (
                      <div className={r.cellSub}>{app.assignedCluster}</div>
                    )}
                  </td>
                  <td className="cell-sm">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => openAppDrawer(app)}
                    >
                      Open CRM
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className={s.leadsTable}>
            <thead>
              <tr>
                <th className="cell">Ref &amp; Date</th>
                <th className="cell">Institute</th>
                <th className="cell">Decision Maker</th>
                <th className="cell">City &amp; Strength</th>
                <th className="cell">Model</th>
                <th className="cell">Stage</th>
                <th className="cell">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredInquiries.length === 0 && (
                <tr>
                  <td colSpan={7} className={s.emptyRow}>
                    No institutional partnership inquiries yet.
                  </td>
                </tr>
              )}
              {filteredInquiries.map((inq) => (
                <tr key={inq.id}>
                  <td className="cell-sm">
                    <div className={r.cellPrimary}>{inq.referenceCode}</div>
                    <div className={r.cellSub}>
                      {new Date(inq.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="cell-sm">
                    <div className={r.cellPrimary}>{inq.instituteName}</div>
                    <div className={r.cellSub}>{inq.instituteType}</div>
                  </td>
                  <td className="cell-sm">
                    <div className={r.cellPrimary}>
                      {inq.contactName} ({inq.designation})
                    </div>
                    <div className={r.cellSub}>
                      {inq.email} · +91 {inq.phone}
                    </div>
                  </td>
                  <td className="cell-sm">
                    <div>
                      {inq.city}, {inq.state}
                    </div>
                    <div className={r.cellSub}>{inq.studentStrength || '-'}</div>
                  </td>
                  <td className="cell-sm">{inq.preferredModel}</td>
                  <td className="cell-sm">
                    <span className={s.statusChip}>{inq.crmStage}</span>
                  </td>
                  <td className="cell-sm">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => openInquiryDrawer(inq)}
                    >
                      Manage
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Candidate CRM Slide-Over Drawer */}
      {selectedApp && (
        <div className={r.drawerBackdrop}>
          <div className={r.drawerPanel}>
            <div className={r.drawerHeader}>
              <div>
                <h2 className={r.drawerTitle}>{selectedApp.fullName}</h2>
                <div className={r.cellSub}>
                  {selectedApp.referenceCode} · {selectedApp.jobCode} · Applied{' '}
                  {new Date(selectedApp.createdAt).toLocaleDateString()}
                </div>
              </div>
              <button
                type="button"
                className={r.drawerCloseBtn}
                aria-label="Close CRM drawer"
                onClick={() => setSelectedApp(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {toast && (
              <div className={toast.kind === 'ok' ? r.toastOk : r.toastErr}>{toast.msg}</div>
            )}

            <section className={r.drawerSection}>
              <h3 className={r.drawerSectionTitle}>AI Screening Score &amp; Fit Assessment</h3>
              <div className={r.actionBar}>
                <span className={`${r.scoreBadge} ${scoreBadgeClass(selectedApp.aiFitScore)}`}>
                  Fit Score: {selectedApp.aiFitScore}/100 · {selectedApp.aiFitRating}
                </span>
                <span className={r.miniChip}>
                  Parser: {selectedApp.aiStatus} ({selectedApp.aiModelUsed || 'n/a'})
                </span>
                {selectedApp.experienceFlag === 'UNDER_6M' && (
                  <span className={r.warnTag}>&lt;6 Months Exp Flag</span>
                )}
              </div>
              <p className={r.cellSub}>{selectedApp.aiSummary}</p>

              {selectedApp.aiStrengths.length > 0 && (
                <div>
                  <span className={r.kvLabel}>Strengths</span>
                  <div className={r.chipList}>
                    {selectedApp.aiStrengths.map((st) => (
                      <span key={st} className={r.miniChip}>
                        + {st}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedApp.aiRedFlags.length > 0 && (
                <div>
                  <span className={r.kvLabel}>Red Flags / Gaps</span>
                  <div className={r.chipList}>
                    {selectedApp.aiRedFlags.map((rf) => (
                      <span key={rf} className={r.warnTag}>
                        ! {rf}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className={r.actionBar}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  disabled={reparsing}
                  onClick={() => void handleReparseAi()}
                >
                  <RefreshCw size={14} aria-hidden="true" />
                  <span>{reparsing ? 'Re-parsing via Gemini Pool...' : 'Re-run AI Parse'}</span>
                </button>
                <a
                  href={whatsappUrlForApp(selectedApp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Mock Call Invite</span>
                </a>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => void navigator.clipboard?.writeText(selectedApp.phone)}
                >
                  <Copy size={14} aria-hidden="true" />
                  <span>Copy Phone</span>
                </button>
              </div>
            </section>

            <section className={r.drawerSection}>
              <h3 className={r.drawerSectionTitle}>Structured CRM Profile</h3>
              <div className={r.kvGrid}>
                <div>
                  <span className={r.kvLabel}>Contact</span>
                  <span className={r.kvValue}>
                    +91 {selectedApp.phone} · {selectedApp.email}
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>Location</span>
                  <span className={r.kvValue}>
                    {selectedApp.city}, {selectedApp.state}
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>Declared vs Extracted Exp</span>
                  <span className={r.kvValue}>
                    {selectedApp.monthsExperience}m declared /{' '}
                    {selectedApp.extractedExperienceMonths ?? '?'}m parsed
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>Expected Salary &amp; Notice</span>
                  <span className={r.kvValue}>
                    {selectedApp.expectedSalary} ({selectedApp.noticePeriod || 'N/A'})
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>Languages</span>
                  <span className={r.kvValue}>
                    {[...selectedApp.regionalLanguages, selectedApp.otherLanguage]
                      .filter(Boolean)
                      .join(', ')}
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>Education</span>
                  <span className={r.kvValue}>
                    {selectedApp.extractedEducation || 'Not extracted'}
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>Past Companies</span>
                  <span className={r.kvValue}>
                    {selectedApp.extractedCompanies.join(', ') || 'None parsed'}
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>CTA Source</span>
                  <span className={r.kvValue}>
                    {CTA_SOURCE_LABELS[selectedApp.ctaSource] || selectedApp.ctaSource}
                  </span>
                </div>
              </div>

              {selectedApp.extractedSkills.length > 0 && (
                <div>
                  <span className={r.kvLabel}>Extracted Skills</span>
                  <div className={r.chipList}>
                    {selectedApp.extractedSkills.map((sk) => (
                      <span key={sk} className={r.miniChip}>
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {selectedApp.pitchResponse && (
                <div>
                  <span className={r.kvLabel}>Applicant Sales / Partnership Pitch</span>
                  <p className={r.kvValue}>{selectedApp.pitchResponse}</p>
                </div>
              )}
            </section>

            <section className={r.drawerSection}>
              <h3 className={r.drawerSectionTitle}>CRM Stage, Cluster &amp; Call Notes</h3>
              <label htmlFor="crm-stage-select" className={r.kvLabel}>Pipeline Stage</label>
              <select
                id="crm-stage-select"
                value={editStage}
                onChange={(e) => setEditStage(e.target.value)}
                className={r.clusterInput}
              >
                {TELECALLING_CRM_STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              <label htmlFor="crm-cluster-input" className={r.kvLabel}>
                Assigned 223-City Cluster / Territory (Optional)
              </label>
              <input
                id="crm-cluster-input"
                type="text"
                value={editCluster}
                onChange={(e) => setEditCluster(e.target.value)}
                placeholder="e.g., Tamil Nadu Tier-2 Cluster / Pune-Nagpur"
                className={r.clusterInput}
              />

              <label htmlFor="crm-notes-area" className={r.kvLabel}>Internal Call &amp; Mock Pitch Notes</label>
              <textarea
                id="crm-notes-area"
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Log screening call impression, language fluency check, and next follow-up date..."
                className={r.notesArea}
              />

              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={saving}
                onClick={() => void handleSaveApp()}
              >
                <Save size={14} aria-hidden="true" />
                <span>{saving ? 'Saving...' : 'Save CRM Update'}</span>
              </button>
            </section>

            <section className={r.drawerSection}>
              <h3 className={r.drawerSectionTitle}>
                Converted CV Text ({selectedApp.cvFileName || 'resume.txt'})
              </h3>
              <pre className={r.cvTextViewer}>{selectedApp.cvText}</pre>
            </section>
          </div>
        </div>
      )}

      {/* Institute Inquiry Slide-Over Drawer */}
      {selectedInquiry && (
        <div className={r.drawerBackdrop}>
          <div className={r.drawerPanel}>
            <div className={r.drawerHeader}>
              <div>
                <h2 className={r.drawerTitle}>{selectedInquiry.instituteName}</h2>
                <div className={r.cellSub}>
                  {selectedInquiry.referenceCode} · {selectedInquiry.city},{' '}
                  {selectedInquiry.state}
                </div>
              </div>
              <button
                type="button"
                className={r.drawerCloseBtn}
                aria-label="Close inquiry drawer"
                onClick={() => setSelectedInquiry(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {toast && (
              <div className={toast.kind === 'ok' ? r.toastOk : r.toastErr}>{toast.msg}</div>
            )}

            <section className={r.drawerSection}>
              <h3 className={r.drawerSectionTitle}>Institute Contact Details</h3>
              <div className={r.kvGrid}>
                <div>
                  <span className={r.kvLabel}>Decision Maker</span>
                  <span className={r.kvValue}>
                    {selectedInquiry.contactName} ({selectedInquiry.designation})
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>Phone &amp; Email</span>
                  <span className={r.kvValue}>
                    +91 {selectedInquiry.phone} · {selectedInquiry.email}
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>Type &amp; Strength</span>
                  <span className={r.kvValue}>
                    {selectedInquiry.instituteType} ({selectedInquiry.studentStrength || 'N/A'})
                  </span>
                </div>
                <div>
                  <span className={r.kvLabel}>Preferred Model</span>
                  <span className={r.kvValue}>{selectedInquiry.preferredModel}</span>
                </div>
              </div>
              {selectedInquiry.message && (
                <p className={r.cellSub}>Message: {selectedInquiry.message}</p>
              )}
              <div className={r.actionBar}>
                <a
                  href={whatsappUrlForInquiry(selectedInquiry)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp Partner Follow-Up</span>
                </a>
              </div>
            </section>

            <section className={r.drawerSection}>
              <h3 className={r.drawerSectionTitle}>Partnership Pipeline Stage &amp; Notes</h3>
              <select
                value={editStage}
                onChange={(e) => setEditStage(e.target.value)}
                className={r.clusterInput}
              >
                {PARTNERSHIP_INQUIRY_STAGES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
              <textarea
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                placeholder="Log discovery call notes, proposal sent status, and MoU follow-up..."
                className={r.notesArea}
              />
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={saving}
                onClick={() => void handleSaveInquiry()}
              >
                <Save size={14} aria-hidden="true" />
                <span>{saving ? 'Saving...' : 'Save Inquiry Update'}</span>
              </button>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
