import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/generative-ai'), robots: { index: false, follow: false } };

export default function SampleGenerativeAiCoursePage() {
  const track = getTrackBySlug('generative-ai');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
