import type { Metadata } from 'next';
import { RemoteProgramDirectory } from '@/components/remote/RemoteProgramLanding';
import { buildRemoteDirectoryMetadata } from '@/lib/remoteProgramRoutes';

export const revalidate = 3600;
export const metadata: Metadata = buildRemoteDirectoryMetadata('internships');

export default function RemoteInternshipsDirectoryPage() {
  return <RemoteProgramDirectory kind="internships" />;
}
