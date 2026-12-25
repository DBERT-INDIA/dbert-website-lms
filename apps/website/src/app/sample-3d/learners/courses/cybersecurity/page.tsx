import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/cybersecurity'), robots: { index: false, follow: false } };

export default function SampleCybersecurityCoursePage() {
  const track = getTrackBySlug('cybersecurity');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
