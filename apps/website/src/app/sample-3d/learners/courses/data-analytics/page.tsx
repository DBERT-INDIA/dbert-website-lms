import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/data-analytics'), robots: { index: false, follow: false } };

export default function SampleDataAnalyticsCoursePage() {
  const track = getTrackBySlug('data-analytics');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
