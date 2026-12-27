/**
 * verifyServer.ts — Shared Server-Side Verification & 499-Eligibility Helper
 *
 * Enforces:
 * 1. PostgreSQL `dbert_internship.intern_certificates` as primary truth, falling
 *    back strictly to verified records in `certificates_registry.json`.
 * 2. Complete purge/hiding of ALL provisional certificates from `/verify/[certId]`
 *    and `/api/verify`.
 * 3. Deterministic verification of ₹499 paid records before exposing ₹1,500 upgrade.
 */

import fs from 'fs';
import path from 'path';
import { Pool } from 'pg';
import { getDbertDataPath, readDbertJsonArray } from '@/lib/data-store';
import { getProjectRepoInfo, MENTOR_PROFILE, type ProjectRepoInfo } from '@/lib/verification';
import type { RegistryRecord } from '@/app/verify/[certId]/CandidateProfileClient';

export interface VerifiedPayload extends RegistryRecord {
  verified: boolean;
  programName: string;
  certificateCategory: 'fellowship' | 'course';
  repoInfo: ProjectRepoInfo;
  mentorProfile: {
    name: string;
    title: string;
    githubUrl: string;
    githubHandle: string;
  };
}

let pgPool: Pool | null = null;

function getPgPool(): Pool | null {
  if (pgPool) return pgPool;
  const connStr = process.env.PORTAL_DATABASE_URL || process.env.DATABASE_URL;
  if (!connStr) return null;
  try {
    pgPool = new Pool({ connectionString: connStr, max: 3, connectionTimeoutMillis: 2500 });
    return pgPool;
  } catch {
    return null;
  }
}

export function isProvisionalRecord(rec: { isProvisional?: boolean; status?: string; tier?: string } | null | undefined): boolean {
  if (!rec) return true;
  if (rec.isProvisional === true) return true;
  const st = String(rec.status || '').trim().toUpperCase();
  const tr = String(rec.tier || '').trim().toLowerCase();
  if (st === 'PROVISIONAL' || tr === 'provisional') return true;
  return false;
}

export function classifyCertificateCategory(certId: string): 'fellowship' | 'course' {
  return certId.trim().toUpperCase().startsWith('DBERT-C') ? 'course' : 'fellowship';
}

function enrichVerifiedRecord(rec: RegistryRecord): VerifiedPayload {
  const category = classifyCertificateCategory(rec.certId);
  return {
    ...rec,
    verified: true,
    isProvisional: false,
    certificateCategory: category,
    programName:
      category === 'course'
        ? `DBERT Applied Course Certification — ${rec.domain || 'Engineering'}`
        : `DBERT Technical Incubation — ${rec.domain || 'Engineering'}`,
    issueDate: rec.issueDate || '2026-11-04',
    signatory: rec.signatory || MENTOR_PROFILE.name,
    signatoryTitle: rec.signatoryTitle || MENTOR_PROFILE.title,
    organization: rec.organization || 'DBERT',
    verificationUrl: rec.verificationUrl || `https://dbert.in/verify/${encodeURIComponent(rec.certId)}`,
    status: rec.status || 'VERIFIED',
    repoInfo: getProjectRepoInfo(rec.project),
    mentorProfile: {
      name: rec.signatory || MENTOR_PROFILE.name,
      title: rec.signatoryTitle || MENTOR_PROFILE.title,
      githubUrl: MENTOR_PROFILE.githubUrl,
      githubHandle: MENTOR_PROFILE.githubHandle,
    },
  };
}

function lookupStaticVerifiedRegistry(certId: string): VerifiedPayload | null {
  try {
    const regPath = path.join(process.cwd(), 'src', 'data', 'certificates_registry.json');
    if (!fs.existsSync(regPath)) return null;
    const registry: Record<string, RegistryRecord> = JSON.parse(fs.readFileSync(regPath, 'utf8'));
    const matchKey = Object.keys(registry).find((k) => k.toLowerCase() === certId.toLowerCase());
    if (!matchKey) return null;
    const rec = registry[matchKey];
    if (isProvisionalRecord(rec)) return null;
    return enrichVerifiedRecord(rec);
  } catch (err) {
    console.error('Error reading verified registry:', err);
    return null;
  }
}

export async function lookupVerifiedCertificate(certId: string): Promise<VerifiedPayload | null> {
  const cleanId = (certId || '').trim();
  if (!cleanId) return null;

  // 1. Query PostgreSQL `dbert_internship.intern_certificates` (single source of truth)
  const pool = getPgPool();
  if (pool) {
    try {
      const res = await pool.query(
        `
        SELECT c.cert_id, c.intern_id, c.course_title, c.issued_at, c.tier, c.email,
               COALESCE(a.name, ap.name, c.email, 'Verified Scholar') AS holder_name,
               COALESCE(a.college, ap.college, '') AS college,
               COALESCE(a.domain, ap.domain, c.course_title, 'Engineering') AS domain
        FROM dbert_internship.intern_certificates c
        LEFT JOIN dbert_internship.intern_accounts a
          ON (a.id = c.intern_id OR (c.email IS NOT NULL AND LOWER(a.email) = LOWER(c.email)))
        LEFT JOIN dbert_internship.applications ap
          ON (c.email IS NOT NULL AND LOWER(ap.email) = LOWER(c.email))
        WHERE LOWER(c.cert_id) = LOWER($1)
          AND LOWER(COALESCE(c.tier, '')) NOT IN ('provisional', 'pending', 'locked')
        ORDER BY c.id DESC
        LIMIT 1
        `,
        [cleanId]
      );
      if (res.rows.length > 0) {
        const row = res.rows[0];
        const staticMatch = lookupStaticVerifiedRegistry(row.cert_id);
        return enrichVerifiedRecord({
          ...(staticMatch || {}),
          certId: row.cert_id,
          internId: row.intern_id ? String(row.intern_id) : staticMatch?.internId,
          holderName: staticMatch?.holderName || row.holder_name,
          college: staticMatch?.college || row.college || undefined,
          domain: staticMatch?.domain || row.domain,
          issueDate: staticMatch?.issueDate || String(row.issued_at || '').slice(0, 10) || '2026-11-04',
          isProvisional: false,
          status: 'VERIFIED',
        });
      }
    } catch (err) {
      console.warn('[verifyServer cert lookup PG error]', err instanceof Error ? err.message : String(err));
    }
  }

  // 2. Fallback to verified records in `certificates_registry.json` (zero provisional fallback)
  return lookupStaticVerifiedRegistry(cleanId);
}

export async function verifyCandidatePaid499(params: {
  email?: string;
  certId?: string;
  internId?: string;
}): Promise<boolean> {
  const email = (params.email || '').trim().toLowerCase();
  const certId = (params.certId || '').trim().toLowerCase();
  const internId = (params.internId || '').trim().toLowerCase();
  if (!email && !certId && !internId) return false;

  // 1. Check PG `enrollments` and latest `intern_offer_letters` directly if pool is configured
  const pool = getPgPool();
  if (pool && email) {
    try {
      const r = await pool.query(
        `
        SELECT 1 FROM dbert_internship.enrollments e
        WHERE LOWER(e.email) = $1
          AND e.payment_status = 'Accepted'
          AND (
            COALESCE(e.deposit_paid, 0) = 1
            OR (COALESCE(e.amount_paid, 0) >= 499 AND COALESCE(e.amount_paid, 0) < 1999)
          )
        LIMIT 1
        `,
        [email]
      );
      if (r.rows.length > 0) return true;

      const o = await pool.query(
        `
        SELECT o.caution_deposit_status
        FROM dbert_internship.intern_offer_letters o
        JOIN dbert_internship.intern_accounts ia ON ia.id = o.intern_id
        WHERE LOWER(ia.email) = $1
        ORDER BY o.id DESC
        LIMIT 1
        `,
        [email]
      );
      if (
        o.rows.length > 0 &&
        String(o.rows[0]?.caution_deposit_status || '').trim().toUpperCase() === 'VERIFIED'
      ) {
        return true;
      }
    } catch (err) {
      console.warn('[verifyServer paid499 PG error]', err instanceof Error ? err.message : String(err));
    }
  }

  // 2. Check Portal internal lookup fallback (localhost:5001)
  if (email || certId || internId) {
    const q = email || certId || internId;
    try {
      const portalBase = process.env.PORTAL_INTERNAL_URL || 'http://127.0.0.1:5001';
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      const resp = await fetch(
        `${portalBase}/api/internal/enroll-lookup?q=${encodeURIComponent(q)}`,
        { signal: ctrl.signal, cache: 'no-store' }
      );
      clearTimeout(timer);
      if (resp.ok) {
        const data = await resp.json();
        if (data?.candidate?.hasPaid499 === true) return true;
      }
    } catch {
      // ignore offline portal timeout
    }
  }

  // 3. Check verified entries in course_enrollments_499.json
  try {
    const f499 = getDbertDataPath('course_enrollments_499.json');
    const items = readDbertJsonArray<any>(f499);
    const match = items.find((item) => {
      const st = String(item?.status || '').trim().toUpperCase();
      const amt = Number(item?.amountPaid || 0);
      if (!['VERIFIED', 'APPROVED', 'ACCEPTED'].includes(st) || amt < 499 || amt >= 1999) return false;
      const itemEmail = String(item?.email || '').trim().toLowerCase();
      return Boolean(email && itemEmail === email);
    });
    if (match) return true;
  } catch {
    // ignore
  }

  return false;
}
