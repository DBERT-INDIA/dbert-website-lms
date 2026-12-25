import React from 'react';
import type { Metadata } from 'next';
import UnslopAcceleratePage from '@/components/unslop/UnslopAcceleratePage';

export const metadata: Metadata = {
  title: 'DBERT Accelerate — Applied Intermediate Engineering Sprints | DBERT',
  description:
    'Applied 2-month intermediate sprints across all 11 engineering tracks (₹4,999) with senior PR reviews and Fellowship readiness.',
  robots: { index: false, follow: false },
};

export default function SampleAccelerateIndexPage() {
  return <UnslopAcceleratePage />;
}
