import { NextResponse } from 'next/server';
import db from '@/lib/db';
import {
  classifyCertificateCategory,
  lookupVerifiedCertificate,
} from '@/lib/verifyServer';
import { getProjectRepoInfo, MENTOR_PROFILE } from '@/lib/verification';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const certId = (
      searchParams.get('certid') ||
      searchParams.get('certId') ||
      searchParams.get('id') ||
      ''
    ).trim();

    if (!certId) {
      return NextResponse.json({ error: 'Missing certificate ID parameter' }, { status: 400 });
    }

    // 1. Authoritative lookup (PG intern_certificates + verified registry; provisional certs strictly purged/hidden)
    const verifiedRecord = await lookupVerifiedCertificate(certId);
    if (verifiedRecord) {
      return NextResponse.json(verifiedRecord, { status: 200 });
    }

    // 2. Fallback to Prisma Certificate table (only verified records)
    try {
      const certificate = await db.certificate.findUnique({
        where: { certificateId: certId },
      });
      if (certificate && certificate.verified) {
        return NextResponse.json(
          {
            verified: true,
            isProvisional: false,
            certificateCategory: classifyCertificateCategory(certificate.certificateId),
            certId: certificate.certificateId,
            holderName: certificate.holderName,
            programName: certificate.programName,
            domain: certificate.domain,
            issueDate: certificate.issueDate,
            repoInfo: getProjectRepoInfo(certificate.domain ?? undefined),
            mentorProfile: {
              name: MENTOR_PROFILE.name,
              title: MENTOR_PROFILE.title,
              githubUrl: MENTOR_PROFILE.githubUrl,
              githubHandle: MENTOR_PROFILE.githubHandle,
            },
          },
          { status: 200 }
        );
      }
    } catch {
      // Prisma fallback optional
    }

    // 3. Fallback: Query LMS portal /api/verify (skip if provisional)
    const lmsUrl = process.env.NEXT_PUBLIC_LMS_URL || 'https://lms.dbert.in';
    try {
      const lmsRes = await fetch(`${lmsUrl}/api/verify?certId=${encodeURIComponent(certId)}`, {
        next: { revalidate: 60 },
      });
      if (lmsRes.ok) {
        const lmsData = await lmsRes.json();
        const tier = String(lmsData?.tier || '').toLowerCase();
        if (lmsData?.verified && !lmsData?.isProvisional && tier !== 'provisional') {
          return NextResponse.json(
            {
              ...lmsData,
              isProvisional: false,
              certificateCategory: classifyCertificateCategory(lmsData.certId || certId),
            },
            { status: 200 }
          );
        }
      }
    } catch {
      // LMS fetch fallback optional
    }

    return NextResponse.json({ verified: false, error: 'Certificate ID not found' }, { status: 404 });
  } catch (err) {
    console.error('Certificate verification API error:', err);
    return NextResponse.json({ error: 'Failed to verify certificate' }, { status: 500 });
  }
}
