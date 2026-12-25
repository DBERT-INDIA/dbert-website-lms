import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/digital-marketing'), robots: { index: false, follow: false } };

export default function SampleDigitalMarketingCoursePage() {
  const track = getTrackBySlug('digital-marketing');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
