import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import db from '@/lib/db';
import { pageMetadata } from '@/lib/seo';
import { verifyAdminSession } from '@/lib/adminAuth';
import s from '../admin.module.css';
import RecruitmentCrmClient, {
  type CareerAppRecord,
  type PartnershipInquiryRecord,
} from './RecruitmentCrmClient';

export const metadata = pageMetadata('/admin/recruitment');
export const dynamic = 'force-dynamic';

export default async function AdminRecruitmentPage() {
  const auth = await verifyAdminSession();
  if (!auth.ok) {
    redirect('/admin/login');
  }

  const [rawApps, rawInquiries] = await Promise.all([
    db.careerJobApplication.findMany({
      orderBy: [{ aiFitScore: 'desc' }, { createdAt: 'desc' }],
    }),
    db.institutePartnershipInquiry.findMany({
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  const serializedApps: CareerAppRecord[] = rawApps.map((app) => ({
    ...app,
    reviewedAt: app.reviewedAt ? app.reviewedAt.toISOString() : null,
    createdAt: app.createdAt.toISOString(),
  }));

  const serializedInquiries: PartnershipInquiryRecord[] = rawInquiries.map((inq) => ({
    ...inq,
    createdAt: inq.createdAt.toISOString(),
  }));

  return (
    <div className={`container ${s.page}`}>
      <div className={s.pageHead}>
        <div>
          <h1 className={s.pageTitle}>Recruitment &amp; 223-City Partnerships CRM</h1>
          <p className={s.pageSub}>
            AI-converted candidate CRM cards (zero raw CV files), CTA source attribution, and institutional partnership inquiries.
          </p>
        </div>
        <div className={s.headActions}>
          <Link href="/admin/leads" className="btn btn-outline btn-sm">
            Leads Dashboard
          </Link>
          <Link href="/admin/cohort-applications" className="btn btn-outline btn-sm">
            Aivara Cohort
          </Link>
          <form action="/api/admin/logout" method="POST">
            <button type="submit" className="btn btn-outline btn-sm">
              Logout
            </button>
          </form>
        </div>
      </div>

      <RecruitmentCrmClient
        initialApplications={serializedApps}
        initialInquiries={serializedInquiries}
      />
    </div>
  );
}
