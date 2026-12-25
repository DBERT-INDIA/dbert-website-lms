import type { Metadata } from 'next';
import { RemoteProgramLanding } from '@/components/remote/RemoteProgramLanding';
import { buildRemoteMetadata } from '@/lib/remoteProgramRoutes';

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ domain: string; city: string }> }): Promise<Metadata> {
  const { domain, city } = await params;
  return buildRemoteMetadata('internships', domain, city);
}

export default async function RemoteInternshipCityPage({ params }: { params: Promise<{ domain: string; city: string }> }) {
  const { domain, city } = await params;
  return <RemoteProgramLanding kind="internships" domainSlug={domain} citySlug={city} />;
}
