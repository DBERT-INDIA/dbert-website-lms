import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import { getAllBlogPostsWithDynamic, BLOG_CATEGORIES } from '@/lib/blog';
import BlogClientView from '@/components/blog/BlogClientView';
import {
  UnslopHero,
  ProductPreviewFrame,
  RuleStatStrip,
  CtaBand,
} from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const revalidate = 300;

export const metadata: Metadata = {
  title: 'AI Engineering Blog India — Benchmarks & Case Studies | DBERT',
  description:
    'In-depth architectural breakdowns, empirical vLLM cost analyses, term sheets, and Indian AI engineering benchmarks authored by DBERT practitioners.',
  robots: { index: false, follow: false },
};

export default async function SampleBlogIndexPage() {
  const articles = await getAllBlogPostsWithDynamic();

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow="§ 01 — Technical Insights & Engineering Briefs"
        title="AI engineering blog backed by empirical benchmarks"
        description="Deep architectural breakdowns, Indian GPU unit economics, SAFE/FAST equity notes, and system tutorials written directly by practicing Delhi NCR systems builders."
        primaryAction={{ label: 'Explore technical publications', href: '/labs/publications' }}
        secondaryAction={{ label: 'Browse open-source repos', href: '/labs/opensource' }}
        trustItems={[`${articles.length}+ Published Articles`, 'Zero Fluff Policy', 'Reproducible Benchmarks']}
        visual={
          <ProductPreviewFrame
            headerLeft="editorial · engineering briefings"
            headerRight="Peer-audited"
            rows={[
              { label: 'Architecture', value: 'vLLM · pgvector · Hybrid RAG pipelines', accent: true },
              { label: 'Founder Notes', value: 'FAST vs SAFE Indian equity & term sheets' },
              { label: 'Venture Proof', value: 'Alkame · Dhanvee · Cognitive · Blaize' },
              { label: 'Hiring Data', value: 'India salary bands across 11 tracks' },
            ]}
            codeLine="policy: authored directly by studio engineers & verified alumni"
          />
        }
      />

      <RuleStatStrip
        stats={[
          { label: 'Archive volume', value: `${articles.length}`, sub: 'technical briefs & benchmarks' },
          { label: 'Categories', value: `${BLOG_CATEGORIES.length}`, sub: 'AI systems, startups & careers' },
          { label: 'Authorship', value: '100%', sub: 'verified practitioners & fellows' },
          { label: 'Reader sync', value: 'Live MDX', sub: 'static + dynamic lms.dbert.in feed' },
        ]}
      />

      <section className={styles.section} aria-label="Blog category filters">
        <p className={styles.eyebrow}>Browse By Editorial Category</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '12px' }}>
          <Link href="/blog" className={styles.primaryBtn}>
            All Categories ({articles.length})
          </Link>
          {BLOG_CATEGORIES.map((cat) => (
            <Link key={cat.slug} href={`/blog/category/${cat.slug}`} className={styles.secondaryBtn}>
              {cat.name}
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-label="Interactive articles archive">
        <div className={styles.frame}>
          <BlogClientView initialArticles={articles} />
        </div>
      </section>

      <CtaBand
        eyebrow="Read With Verification Context"
        title="Inspect author credentials or explore active startup case studies"
        subtitle="Every benchmark cites reproducible architecture specs and verifiable engineering teams."
        primaryAction={{ label: 'Meet engineering team', href: '/about/team' }}
        secondaryAction={{ label: 'View venture portfolio', href: '/startups/portfolio' }}
      />
    </div>
  );
}
