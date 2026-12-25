import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/full-stack-development'), robots: { index: false, follow: false } };

export default function SampleFullStackCoursePage() {
  const track = getTrackBySlug('full-stack-development');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
