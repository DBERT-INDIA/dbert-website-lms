import type { Metadata } from 'next';
import LaunchpadSampleClient from './LaunchpadSampleClient';

export const metadata: Metadata = {
  title: 'Sample 3D Launchpad',
  description:
    'Unslopped 3D sample of DBERT Launchpad — all 11 0-to-1 domain tracks, weekly sprints, production GitHub repositories, and UPI enrollment.',
  alternates: { canonical: 'https://dbert.in/sample-3d/launchpad' },
};

export default function Sample3DLaunchpadPage() {
  return <LaunchpadSampleClient />;
}
