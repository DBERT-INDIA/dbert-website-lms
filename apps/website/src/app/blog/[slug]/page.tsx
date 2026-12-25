import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostMeta, getPostContent, getCoreBlogSlugsForBuild, inferAuthorType, inferCategory } from '@/lib/blog';
import AuthorBox from '@/components/blog/AuthorBox';
import AuthorDossierBox from '@/components/blog/AuthorDossierBox';
import StandardMarkdownRenderer from '@/components/blog/StandardMarkdownRenderer';
import ArticleSchema from '@/components/seo/ArticleSchema';
import HowToSchema from '@/components/seo/HowToSchema';
import Faq from '@/components/seo/Faq';
import CityProgramsNavigator from '@/components/blog/CityProgramsNavigator';
import HandNote from '@/components/ui/HandNote';
import TrackedLink from '@/components/ui/TrackedLink';
import AdSenseSlot from '@/components/ads/AdSenseSlot';
import { ADSENSE_SLOTS } from '@/lib/adsense';
import { GEO_CITIES, GEO_ROLES } from '@/data/geo_domains.config';
import publishedArticles from '@/data/published_articles.json';
import s from '../blog.module.css';

function hashSlug(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pickGeoLinksForSlug(slug: string, tags: string[], domain?: string) {
  const haystack = `${slug} ${tags.join(' ')} ${domain || ''}`.toLowerCase();
  let primaryRoleKey = 'ai-agent-development';
  if (haystack.includes('full-stack') || haystack.includes('saas') || haystack.includes('next')) primaryRoleKey = 'full-stack-development';
  else if (haystack.includes('data') || haystack.includes('nifty') || haystack.includes('analytics')) primaryRoleKey = 'data-analytics';
  else if (haystack.includes('python') || haystack.includes('qa') || haystack.includes('playwright') || haystack.includes('ocr') || haystack.includes('bot') || haystack.includes('fastapi')) primaryRoleKey = 'python-automation';
  else if (haystack.includes('vpc') || haystack.includes('cloud') || haystack.includes('devops') || haystack.includes('docker')) primaryRoleKey = 'devops-cloud';
  else if (haystack.includes('security') || haystack.includes('owasp') || haystack.includes('oauth')) primaryRoleKey = 'cybersecurity';
  else if (haystack.includes('ui') || haystack.includes('ux') || haystack.includes('design')) primaryRoleKey = 'ui-ux-design';
  else if (haystack.includes('mobile') || haystack.includes('flutter') || haystack.includes('android')) primaryRoleKey = 'mobile-app-development';
  else if (haystack.includes('ml') || haystack.includes('machine-learning') || haystack.includes('rag')) primaryRoleKey = 'machine-learning';
  else if (haystack.includes('marketing') || haystack.includes('seo') || haystack.includes('equity') || haystack.includes('startup')) primaryRoleKey = 'digital-marketing';

  const nonRemoteCities = Object.values(GEO_CITIES).filter((c) => c.slug !== 'remote');
  const h = hashSlug(slug);
  const rotatedCities = Array.from({ length: 4 }, (_, idx) => nonRemoteCities[(h + idx * 3) % nonRemoteCities.length]);

  const roleList = Object.values(GEO_ROLES);
  const recentPublications = (publishedArticles as Array<{ slug: string; title: string; author: string; domain: string; certId?: string }>)
    .filter((a) => a.slug !== slug && a.title && a.certId)
    .slice(0, 3);

  return {
    primaryRole: GEO_ROLES[primaryRoleKey] || roleList[0],
    allRoles: roleList,
    rotatedCities,
    recentPublications,
  };
}

export const dynamicParams = true;
export const revalidate = 86400;

export async function generateStaticParams() {
  const slugs = getCoreBlogSlugsForBuild();
  return slugs.map((slug) => ({ slug }));
}

interface BlogPostProps {
  params: Promise<{ slug: string }>;
}

async function fetchDynamicPost(slug: string) {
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
      const data = await res.json();
      if (data.status === 'success' && data.post) {
        return data.post;
      }
    } catch (err) {
      // Continue to next candidate
    }
  }
  return null;
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  let meta = getPostMeta(slug);

  if (!meta) {
    const dyn = await fetchDynamicPost(slug);
    if (dyn) {
      meta = {
        slug: dyn.slug,
        title: dyn.title,
        desc: dyn.desc,
        readTime: dyn.readTime || '5 min read',
        date: dyn.date,
        author: dyn.author,
        authorRole: dyn.authorRole,
        authorBio: dyn.authorBio || 'DBERT Engineering Fellow',
        tags: dyn.tags || ['Engineering', 'Research'],
        canonicalUrl: dyn.canonicalUrl,
        authorType: 'fellow',
        category: dyn.category || 'Fellow & Intern Spotlights',
        categorySlug: dyn.categorySlug || 'fellow-spotlights',
        domain: dyn.domain,
      };
    }
  }

  if (!meta) {
    return {
      title: 'Insight Not Found',
      description: 'The requested technical insight could not be located in our research archive.',
    };
  }

  return {
    title: meta.title,
    description: meta.desc,
    robots: meta.noindex ? { index: false, follow: true } : undefined,
    alternates: {
      canonical: `https://dbert.in/blog/${meta.slug}`,
      types: {
        'text/markdown': `https://dbert.in/md/blog/${meta.slug}`,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.desc,
      type: 'article',
      publishedTime: meta.date,
      authors: [meta.author],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  let meta = getPostMeta(slug);
  let isDynamic = false;
  let dynamicPost: any = null;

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
        authorType: dynamicPost.authorType || inferAuthorType(dynamicPost.author || '', dynamicPost.authorRole || ''),
        category: inferredCat.category,
        categorySlug: inferredCat.categorySlug,
        tags: dynamicPost.tags || ['Engineering', 'Technical Guide'],
        canonicalUrl: dynamicPost.canonicalUrl,
      };
    }
  }

  if (!meta) {
    notFound();
  }

  // Obtain clean markdown content (stripped of frontmatter)
  let markdownBody = '';
  if (isDynamic && dynamicPost) {
    markdownBody = dynamicPost.content_markdown || '';
  } else {
    markdownBody = getPostContent(slug) || '';
  }

  if (!markdownBody && !isDynamic) {
    notFound();
  }

  const mesh = pickGeoLinksForSlug(meta.slug, meta.tags || [], dynamicPost?.domain);

  return (
    <div className="container pad-block">
      <ArticleSchema
        title={meta.title}
        description={meta.desc}
        datePublished={meta.date}
        authorName={meta.author}
        slug={meta.slug}
        certId={dynamicPost?.certId}
        domain={dynamicPost?.domain}
      />
      {meta.howToSteps && meta.howToSteps.length > 0 && (
        <HowToSchema
          name={meta.title}
          description={meta.desc}
          slug={meta.slug}
          steps={meta.howToSteps}
        />
      )}
      <div className="measure">
        <div className={s.postHead}>
          <div className="stack-h justify-between align-center mb-2 flex-wrap gap-2">
            <div className="stack-h align-center gap-2 flex-wrap">
              <Link href={`/blog/category/${meta.categorySlug}`} className="tag-chip" style={{ borderColor: 'var(--border-accent)', color: 'var(--accent)', fontWeight: 700 }}>
                {meta.category}
              </Link>
              <span className={s.readTime}>{meta.readTime}</span>
            </div>
            <time dateTime={meta.date} className="faint-label">
              {meta.date}
            </time>
          </div>
          <h1 className={s.postTitle}>{meta.title}</h1>
          <p className={s.postDesc}>{meta.desc}</p>
          <div className="stack-h justify-between align-center flex-wrap gap-3">
            <div className={s.tagWrap}>
              {meta.tags &&
                meta.tags.map((tag, i) => (
                  <span key={i} className="tag-chip">
                    #{tag}
                  </span>
                ))}
            </div>
            <HandNote tone="blue">verified lab benchmark ✎</HandNote>
          </div>
        </div>

        {/* Dynamic Author Bento Dossier (Proof of Work) */}
        {isDynamic && dynamicPost && (
          <AuthorDossierBox
            name={dynamicPost.author}
            role={dynamicPost.authorRole}
            domain={dynamicPost.domain}
            certId={dynamicPost.certId}
            githubRepoUrl={dynamicPost.githubRepoUrl}
            liveDemoUrl={dynamicPost.liveDemoUrl}
            rubricScore={dynamicPost.rubricScore}
            stipendStatus={dynamicPost.stipendStatus}
            slug={meta.slug}
          />
        )}

        {/* Standardized, High-Contrast Reading Surface */}
        <article className={`${s.postBody} ${s.mdxContent}`}>
          {markdownBody ? (
            <StandardMarkdownRenderer
              content={markdownBody}
              titleToStrip={meta.title}
            />
          ) : (
            <p className="body-copy">Article content unavailable.</p>
          )}
        </article>

        {meta.faqs && meta.faqs.length > 0 && (
          <div style={{ marginTop: '2.5rem' }}>
            <Faq items={meta.faqs} heading="Frequently Asked Questions" id="blog-faq" />
          </div>
        )}

        <AdSenseSlot slotId={ADSENSE_SLOTS.blogBottom} variant="banner" />

        {isDynamic && dynamicPost ? (
          <AuthorDossierBox
            name={dynamicPost.author}
            role={dynamicPost.authorRole}
            domain={dynamicPost.domain}
            certId={dynamicPost.certId}
            githubRepoUrl={dynamicPost.githubRepoUrl}
            liveDemoUrl={dynamicPost.liveDemoUrl}
            rubricScore={dynamicPost.rubricScore}
            stipendStatus={dynamicPost.stipendStatus}
            slug={meta.slug}
          />
        ) : (
          <AuthorBox
            name={meta.author}
            role={meta.authorRole}
            bio={meta.authorBio}
          />
        )}

        {/* ── 18 Indian Tech Hubs Navigator (Launchpad, Accelerate, Internship & LMS Jobs) ── */}
        <CityProgramsNavigator currentRoleSlug={mesh.primaryRole.slug} articleSlug={meta.slug} />

        {/* ── High-Authority Trust Mesh & Ecosystem Cross-Linking ── */}
        <div style={{
          background: 'linear-gradient(135deg, var(--surface-card) 0%, var(--surface-raised) 100%)',
          border: '1.5px solid rgba(226, 185, 111, 0.3)',
          borderRadius: '16px',
          padding: '1.75rem',
          marginTop: '2.5rem',
          boxShadow: 'var(--elev-card-hover)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'var(--accent-warm)', fontSize: '0.8125rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
            Practical next steps for startup teams
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9375rem', lineHeight: '1.6', margin: '0 0 1.25rem' }}>
            Explore DBERT’s startup engineering services or review the public directory when your team needs technical support or hiring options. Check each page for its current scope and terms.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', borderTop: '1px solid var(--border-subtle)', paddingTop: '1.25rem' }}>
            <div style={{ background: 'var(--surface-tint)', border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '1.25rem' }}>
              <div style={{ color: 'var(--accent)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                For Startup Teams
              </div>
              <h2 style={{ color: 'var(--text-primary)', fontSize: '1.05rem', margin: '0 0 0.5rem', fontWeight: 700 }}>
                Plan and build your startup product
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', lineHeight: '1.5', margin: '0 0 1rem' }}>
                Review technical architecture, MVP, and product engineering support for your startup.
              </p>
              <TrackedLink
                href="/startups/services/technical"
                eventName="blog_cta_click"
                eventParams={{ slug: meta.slug, destination: '/startups/services/technical', label: 'startup_technical_services' }}
                style={{ color: 'var(--accent-warm)', fontSize: '0.8125rem', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                Explore startup technical services &rarr;
              </TrackedLink>
            </div>

            <div style={{ background: 'var(--surface-tint)', border: '1px solid var(--border-subtle)', borderRadius: '12px', padding: '1.25rem' }}>
              <div style={{ color: 'var(--ok)', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                For Tech Recruiters &amp; Employers
              </div>
              <h2 style={{ color: 'var(--text-primary)', fontSize: '1.05rem', margin: '0 0 0.5rem', fontWeight: 700 }}>
                Hire Pre-Vetted Fellows
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem', lineHeight: '1.5', margin: '0 0 1rem' }}>
                Discover engineers with verified code rubrics, live deployment URLs, and zero recruiter markup fees.
              </p>
              <TrackedLink
                href="/verify/directory"
                eventName="blog_cta_click"
                eventParams={{ slug: meta.slug, destination: '/verify/directory', label: 'browse_directory' }}
                style={{ color: 'var(--ok)', fontSize: '0.8125rem', fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
              >
                Browse Pre-Vetted Directory &rarr;
              </TrackedLink>
            </div>
          </div>
        </div>

        {/* ── 9-Domain Remote Courses, Regional Internships & Intern Publications Mesh ── */}
        {(() => {
          const mesh = pickGeoLinksForSlug(meta.slug, meta.tags || [], dynamicPost?.domain);
          return (
            <section
              aria-label="Remote Courses and Regional Internship Hubs"
              style={{
                background: 'var(--surface-card)',
                border: '1px solid var(--border-accent)',
                borderRadius: '16px',
                padding: '1.5rem',
                marginTop: '2rem',
              }}
            >
              <div style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.65rem' }}>
                Remote Online Courses &amp; Hosted Internship Tracks (All 11 Engineering Domains)
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6, margin: '0 0 1rem' }}>
                Looking for a structured remote online course with a live production internship? Explore our remote tracks and regional tech hubs:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.15rem' }}>
                {mesh.allRoles.map((role) => (
                  <TrackedLink
                    key={role.slug}
                    href={`/learners/courses/${role.slug}`}
                    eventName="blog_ecosystem_link_click"
                    eventParams={{ slug: meta.slug, targetType: 'remote_course', domain: role.slug }}
                    style={{
                      fontSize: '0.78rem',
                      padding: '0.35rem 0.7rem',
                      borderRadius: '999px',
                      background: 'var(--accent-soft)',
                      border: '1px solid var(--border-accent)',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                    }}
                  >
                    {role.title} Course
                  </TrackedLink>
                ))}
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem', marginBottom: '1rem' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  {mesh.primaryRole.title} — Remote &amp; City Internship Hubs
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem 1.1rem', fontSize: '0.84rem' }}>
                  <TrackedLink
                    href={`/internships/${mesh.primaryRole.slug}/remote`}
                    eventName="blog_ecosystem_link_click"
                    eventParams={{ slug: meta.slug, targetType: 'geo_internship', city: 'remote', domain: mesh.primaryRole.slug }}
                    style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                  >
                    Remote / Work From Home →
                  </TrackedLink>
                  {mesh.rotatedCities.map((city) => (
                    <TrackedLink
                      key={city.slug}
                      href={`/internships/${mesh.primaryRole.slug}/${city.slug}`}
                      eventName="blog_ecosystem_link_click"
                      eventParams={{ slug: meta.slug, targetType: 'geo_internship', city: city.slug, domain: mesh.primaryRole.slug }}
                      style={{ color: 'var(--accent)', textDecoration: 'underline' }}
                    >
                      {city.name} →
                    </TrackedLink>
                  ))}
                </div>
              </div>

              {mesh.recentPublications.length > 0 && (
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '1rem' }}>
                  <div style={{ color: 'var(--accent-warm)', fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                    Verified Intern-Published Case Studies
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.84rem' }}>
                    {mesh.recentPublications.map((pub) => (
                      <div key={pub.slug} style={{ color: 'var(--text-secondary)' }}>
                        <TrackedLink
                          href={`/blog/${pub.slug}`}
                          eventName="blog_ecosystem_link_click"
                          eventParams={{ slug: meta.slug, targetType: 'intern_publication', targetSlug: pub.slug }}
                          style={{ color: 'var(--text-primary)', textDecoration: 'underline', fontWeight: 600 }}
                        >
                          {pub.title}
                        </TrackedLink>{' '}
                        <span style={{ color: 'var(--text-muted)' }}>
                          — {pub.author} ({pub.domain} ·{' '}
                          <Link href={`/verify/${pub.certId}`} style={{ color: 'var(--ok)', textDecoration: 'underline' }}>
                            {pub.certId}
                          </Link>
                          )
                        </span>
                      </div>
                    ))}
                    <div style={{ marginTop: '0.25rem' }}>
                      <Link href="/fellows/verified" style={{ color: 'var(--accent-warm)', fontSize: '0.82rem', fontWeight: 700, textDecoration: 'none' }}>
                        Explore 135+ Verified Fellows &amp; Publications &rarr;
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </section>
          );
        })()}

        <div className={s.postFoot}>
          <Link href="/blog" className="accent-note">
            &larr; Back to AI Engineering Blog Index
          </Link>
        </div>
      </div>
    </div>
  );
}
