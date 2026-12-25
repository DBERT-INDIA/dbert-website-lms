import type { Metadata } from 'next';
import { UnslopRemoteDirectory } from '@/components/unslop/UnslopRemoteProgramPage';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Remote AI & Engineering Internships Across India | DBERT',
  description:
    'Browse 2-month remote internships across 11 engineering tracks and 222 Indian cities with verified GitHub PR workflows.',
  robots: { index: false, follow: false },
};

export default function SampleRemoteInternshipsDirectoryPage() {
  return <UnslopRemoteDirectory kind="internships" />;
}
