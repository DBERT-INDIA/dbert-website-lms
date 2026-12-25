import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/devops-cloud'), robots: { index: false, follow: false } };

export default function SampleDevopsCloudCoursePage() {
  const track = getTrackBySlug('devops-cloud');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
