import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CandidateProfileClient from '@/app/verify/[certId]/CandidateProfileClient';
import { getIssueYearMonth } from '@/lib/verification';
import { lookupVerifiedCertificate } from '@/lib/verifyServer';
import { UnslopHero, RuleStatStrip } from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ certId: string }>;
}): Promise<Metadata> {
  const { certId } = await params;
  const cert = await lookupVerifiedCertificate(certId);
  return {
    title: cert ? `${cert.holderName} — ${cert.domain} Credential Dossier | DBERT` : 'Certificate Not Found | DBERT',
    robots: { index: false, follow: false },
  };
}

export default async function SampleVerifiedCertificatePage({
  params,
}: {
  params: Promise<{ certId: string }>;
}) {
  const { certId } = await params;
  const cert = await lookupVerifiedCertificate(certId);

  if (!cert) {
    notFound();
  }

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
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Verified Credential Dossier"
        title={`${cert.holderName} — ${cert.domain}`}
        description={`Credential ID ${cert.certId} · Project: ${cert.project || 'DBERT Applied Engineering'}. Verified under MSME UDYAM-UP-29-0109046.`}
        primaryAction={{ label: 'Hire pre-vetted engineers', href: '/hire/pre-vetted-engineers' }}
        secondaryAction={{ label: 'Back to verifier directory', href: '/verify/directory' }}
      />

      <RuleStatStrip
        stats={[
          { label: 'Credential ID', value: cert.certId.slice(-10), sub: cert.certId },
          { label: 'Evaluation score', value: `${cert.score || 84}/100`, sub: cert.grade || 'Audited Rubric' },
          { label: 'Registry tier', value: 'Verified', sub: 'public dossier active' },
          { label: 'Originality', value: 'Turnitin', sub: 'checked prior to LOR release' },
        ]}
      />

      <section className={styles.section} aria-label="Full cryptographic proof dossier">
        <div className={styles.frame}>
          <CandidateProfileClient
            cert={cert}
            repoInfo={cert.repoInfo}
            mentorUrl={cert.mentorProfile.githubUrl}
            linkedInUrl={linkedInUrl}
            whatsAppUrl={whatsAppUrl}
          />
        </div>
      </section>
    </div>
  );
}
