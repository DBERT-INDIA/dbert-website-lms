import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/python-automation'), robots: { index: false, follow: false } };

export default function SamplePythonAutomationCoursePage() {
  const track = getTrackBySlug('python-automation');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
