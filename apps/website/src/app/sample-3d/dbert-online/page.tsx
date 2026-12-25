import React from 'react';
import { pageMetadata } from '@/lib/seo';
import FaqLedger from '@/components/unslop/FaqLedger';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleColumns,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const metadata = pageMetadata('/dbert-online');

const faqList = [
  {
    question: 'Why did DBERT replace dbert.online with dbert.in?',
    answer:
      'DBERT unified its infrastructure under the sovereign Indian top-level domain (.in). As an MSME-registered venture studio operating from Delhi NCR, dbert.in represents our authoritative platform for startup incubation, software products, and developer fellowships.',
  },
  {
    question: 'Is dbert.online still active or operated by DBERT?',
    answer:
      'No. dbert.online is not the active platform anymore. All official operations, repositories, student dashboards, and partner services permanently transitioned to dbert.in and its subdomains (lms.dbert.in, api.dbert.in). Traffic to dbert.online 301-redirects to dbert.in.',
  },
  {
    question: 'Are internship certificates issued under dbert.online still valid?',
    answer:
      'Yes. All certificates, academic rubrics, and LORs issued during the dbert.online tenure remain 100% cryptographically authentic and verifiable at dbert.in/verify.',
  },
  {
    question: 'Where do registered students log into their LMS dashboard?',
    answer:
      'Interns and fellowship candidates log in at https://lms.dbert.in for sprint submissions, code reviews, and stipend tracking.',
  },
  {
    question: 'How can I ensure I am communicating with the authentic DBERT team?',
    answer:
      'All legitimate communications originate exclusively from @dbert.in or @dbert.info email addresses and our verified contact number (+91 89580 06294).',
  },
];

export default function SampleDbertOnlinePage() {
  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="Official Domain Migration Advisory · Rev 2026.2"
        title="DBERT.online is now DBERT.in"
        description="Official notice on the domain migration of Digital Blinc Education Research And Technology. dbert.online is not the active platform; all authoritative programs, SaaS tools, and credential registries live exclusively at dbert.in."
        primaryAction={{ label: 'Verify a credential on dbert.in', href: '/verify' }}
        secondaryAction={{ label: 'Audit MSME credentials', href: '/about/credentials' }}
        visual={
          <ProductPreviewFrame
            headerLeft="domain-authority · sovereign DNS ledger"
            headerRight="HTTP 301 Permanent"
            rows={[
              { label: 'Legacy Domain (Deprecated)', value: 'dbert.online (Retired)' },
              { label: 'Active Sovereign Domain', value: 'https://dbert.in', accent: true },
              { label: 'LMS Portal Subdomain', value: 'https://lms.dbert.in' },
              { label: 'Active MSME Entity', value: 'UDYAM-UP-29-0109046' },
            ]}
            codeLine="official emails: support@dbert.in · contactus@dbert.in"
          />
        }
      />

      <RuleColumns
        eyebrow="Platform continuity"
        title="What changed and what stays guaranteed"
        items={[
          {
            tag: '01 · Domain Redirect',
            title: '301 Permanent Consolidation',
            body: 'All legacy links targeting dbert.online permanently redirect to dbert.in so bookmarks and employer verifications continue working seamlessly.',
          },
          {
            tag: '02 · Credential Continuity',
            title: 'Legacy Certificates Valid',
            body: 'Every certificate UUID issued prior to migration remains 100% authentic and verifiable in our unified /verify database.',
          },
          {
            tag: '03 · Official Communications',
            title: 'Authorized Channels Only',
            body: 'Verify all emails come from @dbert.in / @dbert.info and check payment VPAs directly inside our official /enroll/1999 portal.',
          },
        ]}
      />

      <FaqLedger
        eyebrow="Migration FAQs"
        heading="Common domain & verification questions"
        items={faqList}
      />

      <CtaBand
        title="Verify credentials on our active sovereign platform"
        subtitle="Proceed directly to our verification engine or browse certified fellows."
        primaryAction={{ label: 'Open verification engine', href: '/verify' }}
        secondaryAction={{ label: 'Browse candidate directory', href: '/verify/directory' }}
      />
    </div>
  );
}
