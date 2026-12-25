import type { Metadata } from 'next';
import { UnslopRemoteDirectory } from '@/components/unslop/UnslopRemoteProgramPage';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Remote Tech & AI Jobs Across India | DBERT',
  description:
    'Browse remote engineering roles across 11 technical domains backed by audited Git portfolios and verified partner startups.',
  robots: { index: false, follow: false },
};

export default function SampleRemoteJobsDirectoryPage() {
  return <UnslopRemoteDirectory kind="jobs" />;
}
