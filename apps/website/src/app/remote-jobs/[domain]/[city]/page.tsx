import type { Metadata } from 'next';
import { RemoteProgramLanding } from '@/components/remote/RemoteProgramLanding';
import { buildRemoteMetadata } from '@/lib/remoteProgramRoutes';

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateMetadata({ params }: { params: Promise<{ domain: string; city: string }> }): Promise<Metadata> {
  const { domain, city } = await params;
  return buildRemoteMetadata('jobs', domain, city);
}

export default async function RemoteJobCityPage({ params }: { params: Promise<{ domain: string; city: string }> }) {
  const { domain, city } = await params;
  return <RemoteProgramLanding kind="jobs" domainSlug={domain} citySlug={city} />;
}
