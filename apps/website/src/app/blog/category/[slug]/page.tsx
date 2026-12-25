import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_CATEGORIES, getAllBlogPostsWithDynamic } from '@/lib/blog';
import BlogClientView from '@/components/blog/BlogClientView';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = BLOG_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) {
    return { title: 'Category Not Found' };
  }
  const url = `https://dbert.in/blog/category/${cat.slug}`;
  return {
    title: cat.seoTitle,
    description: cat.seoDesc,
    alternates: { canonical: url },
    openGraph: {
      title: cat.seoTitle,
      description: cat.seoDesc,
      url,
      type: 'website',
    },
  };
}

export default async function BlogCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const cat = BLOG_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  const allPosts = await getAllBlogPostsWithDynamic();
  const categoryPosts = allPosts.filter((p) => p.categorySlug === cat.slug);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: cat.name,
        description: cat.description,
        url: `https://dbert.in/blog/category/${cat.slug}`,
        numberOfItems: categoryPosts.length,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://dbert.in' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://dbert.in/blog' },
          { '@type': 'ListItem', position: 3, name: cat.name, item: `https://dbert.in/blog/category/${cat.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="section-subpage-hero">
        <div className="wrap">
          <div className="doclabel mb-2">
            <Link href="/blog">BLOG</Link> / CATEGORY / {cat.slug.toUpperCase()}
          </div>
          <h1>{cat.name}</h1>
          <p className="intro-copy max-w-3xl">{cat.description}</p>
          <div className="stack-h gap-2 flex-wrap mt-4">
            <Link href="/blog" className="tag-chip">All Categories</Link>
            {BLOG_CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/blog/category/${c.slug}`}
                className="tag-chip"
                style={c.slug === cat.slug ? { borderColor: 'var(--border-accent)', color: 'var(--accent)', fontWeight: 700 } : undefined}
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap pb-16">
        <BlogClientView initialArticles={allPosts} initialCategory={cat.slug} />
      </section>
    </>
  );
}
