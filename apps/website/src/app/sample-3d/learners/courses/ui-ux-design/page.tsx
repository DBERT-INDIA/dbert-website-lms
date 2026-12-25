import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/ui-ux-design'), robots: { index: false, follow: false } };

export default function SampleUiUxCoursePage() {
  const track = getTrackBySlug('ui-ux-design');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
