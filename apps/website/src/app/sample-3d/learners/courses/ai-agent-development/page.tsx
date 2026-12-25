import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import { getTrackBySlug } from '@/data/courses.config';
import UnslopCourseTrackPage from '@/components/unslop/UnslopCourseTrackPage';

export const metadata = { ...pageMetadata('/learners/courses/ai-agent-development'), robots: { index: false, follow: false } };

export default function SampleAIAgentCoursePage() {
  const track = getTrackBySlug('ai-agent-development');
  if (!track) notFound();
  return <UnslopCourseTrackPage track={track} />;
}
