import type { Metadata } from 'next';
import { RemoteProgramLanding, buildRemoteDomainParams } from '@/components/remote/RemoteProgramLanding';
import { buildRemoteMetadata } from '@/lib/remoteProgramRoutes';

export const revalidate = 3600;
export const dynamicParams = true;

export function generateStaticParams() {
  return buildRemoteDomainParams();
}

export async function generateMetadata({ params }: { params: Promise<{ domain: string }> }): Promise<Metadata> {
  const { domain } = await params;
  return buildRemoteMetadata('internships', domain);
}

export default async function RemoteInternshipDomainPage({ params }: { params: Promise<{ domain: string }> }) {
  const { domain } = await params;
  return <RemoteProgramLanding kind="internships" domainSlug={domain} />;
}
