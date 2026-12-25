import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/machine-learning'), robots: { index: false, follow: false } };

export default function SampleMachineLearningCoursePage() {
  const track = getTrackBySlug('machine-learning');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
