import React from 'react';
import type { Metadata } from 'next';
import Link from '@/components/unslop/SampleLink';
import { notFound } from 'next/navigation';
import {
  getPostMeta,
  getPostContent,
  inferAuthorType,
  inferCategory,
} from '@/lib/blog';
import AuthorBox from '@/components/blog/AuthorBox';
import AuthorDossierBox from '@/components/blog/AuthorDossierBox';
import StandardMarkdownRenderer from '@/components/blog/StandardMarkdownRenderer';
import CityProgramsNavigator from '@/components/blog/CityProgramsNavigator';
import FaqLedger from '@/components/unslop/FaqLedger';
import { UnslopHero, CtaBand } from '@/components/unslop/UnslopSections';
import { GEO_ROLES } from '@/data/geo_domains.config';
import styles from '@/components/unslop/unslop.module.css';

export const dynamic = 'force-dynamic';

interface DynamicBlogPostRecord {
  slug: string;
  title: string;
  desc?: string;
  readTime?: string;
  date: string;
  author: string;
  authorRole: string;
  authorBio?: string;
  authorType?: 'founder' | 'staff' | 'fellow';
  categorySlug?: string;
  category?: string;
  tags?: string[];
  canonicalUrl?: string;
  content_markdown?: string;
  domain?: string;
  certId?: string;
  githubRepoUrl?: string;
  liveDemoUrl?: string;
  rubricScore?: number;
  stipendStatus?: string;
}

function pickPrimaryRoleSlug(slug: string, tags: string[], domain?: string): string {
  const haystack = `${slug} ${tags.join(' ')} ${domain || ''}`.toLowerCase();
  if (haystack.includes('full-stack') || haystack.includes('saas') || haystack.includes('next')) return 'full-stack-development';
  if (haystack.includes('data') || haystack.includes('nifty') || haystack.includes('analytics')) return 'data-analytics';
  if (haystack.includes('python') || haystack.includes('qa') || haystack.includes('playwright') || haystack.includes('ocr') || haystack.includes('fastapi')) return 'python-automation';
  if (haystack.includes('vpc') || haystack.includes('cloud') || haystack.includes('devops') || haystack.includes('docker')) return 'devops-cloud';
  if (haystack.includes('security') || haystack.includes('owasp') || haystack.includes('oauth')) return 'cybersecurity';
  if (haystack.includes('ui') || haystack.includes('ux') || haystack.includes('design')) return 'ui-ux-design';
  if (haystack.includes('mobile') || haystack.includes('flutter') || haystack.includes('android')) return 'mobile-app-development';
  if (haystack.includes('ml') || haystack.includes('machine-learning') || haystack.includes('rag')) return 'machine-learning';
  if (haystack.includes('marketing') || haystack.includes('seo') || haystack.includes('equity') || haystack.includes('startup')) return 'digital-marketing';
  return 'ai-agent-development';
}

async function fetchDynamicPost(slug: string): Promise<DynamicBlogPostRecord | null> {
  const trySlugs = [slug];
  if (slug.endsWith('-development')) {
    trySlugs.push(slug.replace(/-development$/, '-develop'));
  } else if (slug.endsWith('-develop')) {
    trySlugs.push(slug.replace(/-develop$/, '-development'));
  }

  for (const s of trySlugs) {
    try {
      const res = await fetch(`https://lms.dbert.in/api/public/blog-posts/${s}`, {
        next: { revalidate: 300 },
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) continue;
      const data = (await res.json()) as { status?: string; post?: DynamicBlogPostRecord };
      if (data.status === 'success' && data.post) {
        return data.post;
      }
    } catch {
      // Fallback safely
    }
  }
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getPostMeta(slug);
  if (meta) {
    return {
      title: `${meta.title} | DBERT Blog`,
      description: meta.desc,
      robots: { index: false, follow: false },
    };
  }
  const dynamicPost = await fetchDynamicPost(slug);
  return {
    title: dynamicPost ? `${dynamicPost.title} | DBERT Blog` : 'Article Not Found | DBERT',
    description: dynamicPost?.desc || 'DBERT engineering briefing.',
    robots: { index: false, follow: false },
  };
}

export default async function SampleBlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let meta = getPostMeta(slug);
  let isDynamic = false;
  let dynamicPost: DynamicBlogPostRecord | null = null;

  if (!meta) {
    dynamicPost = await fetchDynamicPost(slug);
    if (dynamicPost) {
      isDynamic = true;
      const inferredCat = inferCategory({
        slug: dynamicPost.slug,
        title: dynamicPost.title,
        tags: dynamicPost.tags,
        authorRole: dynamicPost.authorRole,
        categorySlug: dynamicPost.categorySlug,
        category: dynamicPost.category,
      });
      meta = {
        slug: dynamicPost.slug,
        title: dynamicPost.title,
        desc: dynamicPost.desc || '',
        readTime: dynamicPost.readTime || '5 min read',
        date: dynamicPost.date,
        author: dynamicPost.author,
        authorRole: dynamicPost.authorRole,
        authorBio: dynamicPost.authorBio || 'DBERT Engineering Fellow',
        authorType:
          dynamicPost.authorType ||
          inferAuthorType(dynamicPost.author || '', dynamicPost.authorRole || ''),
        category: inferredCat.category,
        categorySlug: inferredCat.categorySlug,
        tags: dynamicPost.tags || ['Engineering', 'Technical Guide'],
        canonicalUrl: dynamicPost.canonicalUrl,
      };
    }
  }

  if (!meta) notFound();

  const markdownBody =
    isDynamic && dynamicPost ? dynamicPost.content_markdown || '' : getPostContent(slug) || '';
  if (!markdownBody && !isDynamic) notFound();

  const primaryRoleSlug = pickPrimaryRoleSlug(meta.slug, meta.tags || [], dynamicPost?.domain);
  const resolvedRole = GEO_ROLES[primaryRoleSlug] ? primaryRoleSlug : 'ai-agent-development';

  return (
    <div className={styles.page}>
      <UnslopHero
        eyebrow={`${meta.category} · ${meta.readTime} · ${meta.date}`}
        title={meta.title}
        description={meta.desc}
        primaryAction={{ label: 'Back to blog archive', href: '/blog' }}
        secondaryAction={{ label: `Category: ${meta.category}`, href: `/blog/category/${meta.categorySlug}` }}
        trustItems={(meta.tags || []).slice(0, 3)}
      />

      {isDynamic && dynamicPost ? (
        <section className={styles.section} aria-label="Fellow author credential dossier">
          <div className={styles.frame}>
            <AuthorDossierBox
              name={dynamicPost.author}
              role={dynamicPost.authorRole}
              domain={dynamicPost.domain || 'AI & Software Engineering'}
              certId={dynamicPost.certId || ''}
              githubRepoUrl={dynamicPost.githubRepoUrl}
              liveDemoUrl={dynamicPost.liveDemoUrl}
              rubricScore={dynamicPost.rubricScore}
              stipendStatus={dynamicPost.stipendStatus}
              slug={meta.slug}
            />
          </div>
        </section>
      ) : null}

      <section className={styles.section} aria-label="Full engineering article">
        <article className={styles.frame}>
          {markdownBody ? (
            <StandardMarkdownRenderer content={markdownBody} titleToStrip={meta.title} />
          ) : (
            <p className={styles.subtitle}>Article content unavailable.</p>
          )}
        </article>
      </section>

      {meta.faqs && meta.faqs.length > 0 ? (
        <FaqLedger eyebrow="Article FAQ" heading="Key takeaways & questions" items={meta.faqs} />
      ) : null}

      <section className={styles.section} aria-label="Author credit and city navigation">
        <div className={styles.frame}>
          <AuthorBox name={meta.author} role={meta.authorRole} bio={meta.authorBio} />
        </div>
        <div style={{ marginTop: '20px' }} className={styles.frame}>
          <CityProgramsNavigator currentRoleSlug={resolvedRole} articleSlug={meta.slug} />
        </div>
        <div style={{ marginTop: '16px' }}>
          <Link href="/blog" className={styles.quietLink}>
            <span>Browse all articles</span>
          </Link>
        </div>
      </section>

      <CtaBand
        eyebrow="Put Architecture Into Practice"
        title="Build on live production repositories or audit verified talent"
        subtitle="Explore our 11 technical tracks or browse the 465+ verified fellows directory."
        primaryAction={{ label: 'Explore 11 courses', href: '/learners/courses' }}
        secondaryAction={{ label: 'Browse pre-vetted directory', href: '/verify/directory' }}
      />
    </div>
  );
}
