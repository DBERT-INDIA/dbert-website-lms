import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import DynamicBlogReader from '@/components/blog/DynamicBlogReader';
import styles from '@/components/unslop/unslop.module.css';

export const metadata: Metadata = {
  title: 'Technical Publication — Engineering Insights | DBERT',
  description: 'Dynamic technical publication reader from DBERT Labs.',
  robots: { index: false, follow: false },
};

export default function SampleBlogReaderPage() {
  return (
    <div className={styles.page}>
      <section className={styles.section}>
        <div className={styles.frame}>
          <Suspense fallback={<p className={styles.monoMeta}>Loading publication...</p>}>
            <DynamicBlogReader />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
