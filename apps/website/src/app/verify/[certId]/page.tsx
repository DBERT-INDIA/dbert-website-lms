import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CandidateProfileClient from './CandidateProfileClient';
import { getIssueYearMonth } from '@/lib/verification';
import { lookupVerifiedCertificate } from '@/lib/verifyServer';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ certId: string }>;
}): Promise<Metadata> {
  const { certId } = await params;
  const cert = await lookupVerifiedCertificate(certId);

  if (!cert) {
    return {
      title: 'Certificate Not Found',
      description: 'Verify official DBERT engineering and academic credentials.',
      robots: { index: false, follow: false },
    };
  }

  const title = `Pre-Vetted ${cert.domain} Engineer: ${cert.holderName}`;
  const desc = `Review verified evaluation rubrics, Turnitin originality, and production pull requests for ${cert.holderName} in ${cert.domain}. Score: ${cert.score || 84}/100. Ready for hire.`;
  const previewImg = cert.previewUrl ? `https://dbert.in${cert.previewUrl}` : 'https://dbert.in/targets12.png';

  return {
    title,
    description: desc,
    alternates: {
      canonical: `https://dbert.in/verify/${cert.certId}`,
    },
    openGraph: {
      title: `${cert.holderName} — Pre-Vetted ${cert.domain} Engineer | DBERT`,
      description: desc,
      url: `https://dbert.in/verify/${cert.certId}`,
      siteName: 'DBERT Pre-Vetted Talent Roster',
      images: [
        {
          url: previewImg,
          width: 1200,
          height: 630,
          alt: `DBERT Verified Dossier for ${cert.holderName}`,
        },
      ],
      type: 'profile',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: desc,
      images: [previewImg],
    },
  };
}

export default async function VerifiedCertificatePage({
  params,
}: {
  params: Promise<{ certId: string }>;
}) {
  const { certId } = await params;
  const cert = await lookupVerifiedCertificate(certId);

  if (!cert) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOccupationalCredential',
    name: `DBERT Certificate of Completion — ${cert.domain}`,
    credentialCategory:
      cert.certificateCategory === 'course'
        ? 'Applied Technical Course Credential'
        : 'Pre-Vetted Technical Internship',
    educationalLevel: 'Production Internship & Technical Incubation',
    recognizedBy: {
      '@type': 'Organization',
      name: 'DBERT Labs Industrial Training & Venture Studio',
      url: 'https://dbert.in',
    },
    about: {
      '@type': 'Person',
      name: cert.holderName,
      jobTitle: `${cert.domain} Engineer`,
      award: `${cert.score || 84}/100 Evaluation Grade ${cert.grade || 'A'}`,
    },
    description: `Verified technical credential in ${cert.domain}${cert.project ? ` on project ${cert.project}` : ''}.`,
  };

  const { year: issueYear, month: issueMonth } = getIssueYearMonth(cert.issueDate);
  const linkedInUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
    'DBERT Verified Engineer — ' + cert.domain
  )}&organizationName=DBERT&issueYear=${issueYear}&issueMonth=${issueMonth}&certUrl=${encodeURIComponent(
    `https://dbert.in/verify/${cert.certId}`
  )}&certId=${encodeURIComponent(cert.certId)}`;
  const whatsAppUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    `Review verified technical evaluation and production code dossier for ${cert.holderName} (${cert.domain}): https://dbert.in/verify/${cert.certId}`
  )}`;

  return (
    <div className="container pad-block">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <CandidateProfileClient
        cert={cert}
        repoInfo={cert.repoInfo}
        mentorUrl={cert.mentorProfile.githubUrl}
        linkedInUrl={linkedInUrl}
        whatsAppUrl={whatsAppUrl}
      />
    </div>
  );
}
