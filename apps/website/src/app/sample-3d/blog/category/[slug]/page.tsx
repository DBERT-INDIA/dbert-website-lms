import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import { notFound } from 'next/navigation';
import { BLOG_CATEGORIES, getAllBlogPostsWithDynamic } from '@/lib/blog';
import BlogClientView from '@/components/blog/BlogClientView';
import { UnslopHero, CtaBand } from '@/components/unslop/UnslopSections';
import styles from '@/components/unslop/unslop.module.css';

export const revalidate = 300;

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = BLOG_CATEGORIES.find((c) => c.slug === slug);
  return {
    title: cat ? `${cat.name} | DBERT Engineering Blog` : 'Category Not Found',
    description: cat?.seoDesc || 'DBERT Engineering Blog category.',
    robots: { index: false, follow: false },
  };
}

export default async function SampleBlogCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const cat = BLOG_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  const allPosts = await getAllBlogPostsWithDynamic();

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`Blog / Category / ${cat.slug}`}
        title={cat.name}
        description={cat.description}
        primaryAction={{ label: 'View all blog articles', href: '/blog' }}
        secondaryAction={{ label: 'Explore DBERT Labs', href: '/labs' }}
      />

      <section className={styles.section} aria-label="Switch blog category">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          <Link href="/blog" className={styles.secondaryBtn}>
            All Categories
          </Link>
          {BLOG_CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/blog/category/${c.slug}`}
              className={c.slug === cat.slug ? styles.primaryBtn : styles.secondaryBtn}
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section} aria-label="Filtered articles">
        <div className={styles.frame}>
          <BlogClientView initialArticles={allPosts} initialCategory={cat.slug} />
        </div>
      </section>

      <CtaBand
        eyebrow="Apply Concepts On Real Code"
        title="Join an applied cohort or explore pre-vetted engineers"
        subtitle="Turn benchmarks into production repositories verified on /verify."
        primaryAction={{ label: 'Browse 11 courses', href: '/learners/courses' }}
        secondaryAction={{ label: 'View directory', href: '/verify/directory' }}
      />
    </div>
  );
}
