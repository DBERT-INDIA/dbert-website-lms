import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogHowToStep {
  name: string;
  text: string;
  url?: string;
}

export interface BlogCategoryDef {
  slug: 'ai-engineering' | 'city-careers' | 'fellow-spotlights' | 'startups-legal' | 'career-guides';
  name: string;
  description: string;
  seoTitle: string;
  seoDesc: string;
}

export const BLOG_CATEGORIES: BlogCategoryDef[] = [
  {
    slug: 'ai-engineering',
    name: 'AI & Engineering',
    description: 'Production AI architecture, RAG pipelines, FastAPI microservices, vLLM benchmarks, and engineering deep-dives by DBERT Labs.',
    seoTitle: 'AI & Engineering Blogs India — RAG & FastAPI',
    seoDesc: 'Production AI architecture, RAG, LangGraph, FastAPI, and cloud engineering articles by DBERT Labs engineers.',
  },
  {
    slug: 'city-careers',
    name: 'City Careers & Salaries',
    description: 'City-by-city hiring demand, active companies, tech stacks, intern stipends, and fresher salary benchmarks across 223 Indian cities.',
    seoTitle: 'City-Wise Tech Jobs, Internships & Salaries 2027',
    seoDesc: 'Explore tech jobs, internships, required skills, and 2026/2027 salary benchmarks across 223 Indian cities and 11 engineering domains.',
  },
  {
    slug: 'fellow-spotlights',
    name: 'Fellow & Intern Spotlights',
    description: 'Real engineering builds, case studies, and verified sprint publications shipped by DBERT Incubation Fellows.',
    seoTitle: 'DBERT Fellow & Intern Engineering Spotlights',
    seoDesc: 'Read verified technical case studies and production project builds authored by DBERT Incubation Fellows.',
  },
  {
    slug: 'startups-legal',
    name: 'Startups & Legal',
    description: 'Indian startup term sheets, FAST vs SAFE agreements, ESOPs, cap tables, and venture governance insights for founders.',
    seoTitle: 'Startups, Equity & Legal Governance in India',
    seoDesc: 'Guides on Indian startup term sheets, equity, cap tables, SAFE/FAST agreements, and founder playbooks.',
  },
  {
    slug: 'career-guides',
    name: 'Career Guides',
    description: 'Interview preparation, ATS resume blueprints, salary negotiation, and engineering career roadmaps for Indian developers.',
    seoTitle: 'Tech Career, Resume & Interview Guides 2027',
    seoDesc: 'Actionable career roadmaps, ATS resume guides, and technical interview playbooks for Indian engineers.',
  },
];

export interface BlogPostMeta {
  slug: string;
  title: string;
  desc: string;
  readTime: string;
  date: string;
  author: string;
  authorRole: string;
  authorBio: string;
  authorType: 'staff' | 'fellow' | 'founder';
  category: string;
  categorySlug: string;
  domain?: string;
  tags: string[];
  canonicalUrl?: string;
  noindex?: boolean;
  faqs?: BlogFaqItem[];
  howToSteps?: BlogHowToStep[];
}

export function inferAuthorType(author: string, authorRole: string): 'staff' | 'fellow' | 'founder' {
  const hay = `${author} ${authorRole}`.toLowerCase();
  if (hay.includes('founder') || hay.includes('abhinav') || hay.includes('ceo') || hay.includes('venture')) return 'founder';
  if (hay.includes('fellow') || hay.includes('intern') || hay.includes('contributor')) return 'fellow';
  return 'staff';
}

export function inferCategory(input: {
  slug?: string;
  title?: string;
  tags?: string[];
  authorRole?: string;
  categorySlug?: string;
  category?: string;
}): { category: string; categorySlug: BlogCategoryDef['slug'] } {
  const bySlug = BLOG_CATEGORIES.find((c) => c.slug === input.categorySlug);
  if (bySlug) return { category: bySlug.name, categorySlug: bySlug.slug };
  const byName = BLOG_CATEGORIES.find((c) => c.name.toLowerCase() === (input.category || '').toLowerCase());
  if (byName) return { category: byName.name, categorySlug: byName.slug };

  const slug = (input.slug || '').toLowerCase();
  const hay = `${slug} ${input.title || ''} ${(input.tags || []).join(' ')} ${input.authorRole || ''}`.toLowerCase();
  if (slug.includes('jobs-internships-skills-salary-')) {
    return { category: 'City Careers & Salaries', categorySlug: 'city-careers' };
  }
  const roleLow = (input.authorRole || '').toLowerCase();
  if (roleLow.includes('fellow') || roleLow.includes('intern') || slug.includes('fellow-spotlight')) {
    return { category: 'Fellow & Intern Spotlights', categorySlug: 'fellow-spotlights' };
  }
  if (hay.includes('safe') || hay.includes('fast agreement') || hay.includes('term sheet') || hay.includes('esop') || hay.includes('cap table') || hay.includes('equity')) {
    return { category: 'Startups & Legal', categorySlug: 'startups-legal' };
  }
  if (hay.includes('salary') || hay.includes('resume') || hay.includes('ats') || hay.includes('interview') || hay.includes('roadmap')) {
    return { category: 'Career Guides', categorySlug: 'career-guides' };
  }
  return { category: 'AI & Engineering', categorySlug: 'ai-engineering' };
}

function normalizeFaqs(raw: unknown): BlogFaqItem[] | undefined {
  if (!Array.isArray(raw)) return undefined;
  const normalized = raw
    .map((item: any) => {
      const q = item?.question || item?.q;
      const a = item?.answer || item?.a;
      if (typeof q === 'string' && typeof a === 'string' && q.trim() && a.trim()) {
        return { question: q.trim(), answer: a.trim() };
      }
      return null;
    })
    .filter((x): x is BlogFaqItem => Boolean(x));
  return normalized.length > 0 ? normalized : undefined;
}

const BLOG_DIR = path.join(process.cwd(), 'src/content/blog');

/** Restores safe access to filesystem if directory hasn't been initialized yet. */
function ensureBlogDir() {
  if (!fs.existsSync(BLOG_DIR)) {
    fs.mkdirSync(BLOG_DIR, { recursive: true });
  }
}

/**
 * Retrieves metadata for all blog posts sorted by publishing date (newest first).
 * Uses gray-matter to parse MDX frontmatter cleanly at runtime/build without bundling heavy content strings.
 */
export function getAllPosts(): BlogPostMeta[] {
  ensureBlogDir();
  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith('.md') || file.endsWith('.mdx'));

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.mdx?$/, '');
    const filePath = path.join(BLOG_DIR, filename);
    const fileContents = fs.readFileSync(filePath, 'utf-8');
    const { data } = matter(fileContents);

    const author = data.author ?? 'DBERT Engineering';
    const authorRole = data.authorRole ?? 'AI Systems Staff';
    const tags = Array.isArray(data.tags) ? data.tags : [];
    const cat = inferCategory({
      slug,
      title: data.title,
      tags,
      authorRole,
      categorySlug: data.categorySlug,
      category: data.category,
    });

    return {
      slug,
      title: data.title ?? 'Untitled Insight',
      desc: data.desc ?? '',
      readTime: data.readTime ?? '5 min read',
      date: data.date ?? '2026-07-27',
      author,
      authorRole,
      authorBio: data.authorBio ?? 'Applied artificial intelligence research and incubation ecosystem.',
      authorType: data.authorType ?? inferAuthorType(author, authorRole),
      category: cat.category,
      categorySlug: cat.categorySlug,
      domain: data.domain,
      tags,
      canonicalUrl: data.canonicalUrl,
      noindex: Boolean(data.noindex),
      faqs: normalizeFaqs(data.faqs),
      howToSteps: Array.isArray(data.howToSteps) ? data.howToSteps : undefined,
    } as BlogPostMeta;
  });

  return posts.sort((a, b) => (new Date(b.date).getTime() - new Date(a.date).getTime()));
}

/**
 * Retrieves frontmatter metadata for an individual blog slug.
 */
export function getPostMeta(slug: string): BlogPostMeta | null {
  ensureBlogDir();
  const filePathMdx = path.join(BLOG_DIR, `${slug}.mdx`);
  const filePathMd = path.join(BLOG_DIR, `${slug}.md`);

  const filePath = fs.existsSync(filePathMdx)
    ? filePathMdx
    : fs.existsSync(filePathMd)
    ? filePathMd
    : null;

  if (!filePath) return null;

  const fileContents = fs.readFileSync(filePath, 'utf-8');
  const { data } = matter(fileContents);

  const author = data.author ?? 'DBERT Engineering';
  const authorRole = data.authorRole ?? 'AI Systems Staff';
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const cat = inferCategory({
    slug,
    title: data.title,
    tags,
    authorRole,
    categorySlug: data.categorySlug,
    category: data.category,
  });

  return {
    slug,
    title: data.title ?? 'Untitled Insight',
    desc: data.desc ?? '',
    readTime: data.readTime ?? '5 min read',
    date: data.date ?? '2026-07-27',
    author,
    authorRole,
    authorBio: data.authorBio ?? 'Applied artificial intelligence research and incubation ecosystem.',
    authorType: data.authorType ?? inferAuthorType(author, authorRole),
    category: cat.category,
    categorySlug: cat.categorySlug,
    domain: data.domain,
    tags,
    canonicalUrl: data.canonicalUrl,
    noindex: Boolean(data.noindex),
    faqs: normalizeFaqs(data.faqs),
    howToSteps: Array.isArray(data.howToSteps) ? data.howToSteps : undefined,
  } as BlogPostMeta;
}

/**
 * Core non-programmatic + featured blog slugs pre-rendered at build time
 * so EC2 builds stay fast while dynamicParams/ISR serves all 2,500+ blogs cleanly.
 */
export function getCoreBlogSlugsForBuild(): string[] {
  return getBlogSlugs().filter(
    (slug) => !slug.includes('-jobs-internships-skills-salary-') || slug.includes('-bengaluru-2026') || slug.includes('-delhi-ncr-2026') || slug.includes('-remote-2026')
  );
}

/**
 * Lists all valid blog slugs for static parameter building and XML sitemap generation.
 */
export function getBlogSlugs(): string[] {
  ensureBlogDir();
  const staticSlugs = fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx?$/, ''));

  // Read published articles from synchronized JSON registry
  const dynamicSlugs: string[] = [];
  try {
    const publishedPath = path.join(process.cwd(), 'src/data/published_articles.json');
    if (fs.existsSync(publishedPath)) {
      const published = JSON.parse(fs.readFileSync(publishedPath, 'utf-8'));
      if (Array.isArray(published)) {
        published.forEach((p: any) => {
          if (p.slug) dynamicSlugs.push(p.slug);
        });
      }
    }
  } catch (err) {
    // Graceful fallback
  }

  const fallbackSlugs = [
    'architecting-gayatri-exam-portal-production-ai-agent-develop',
    'architecting-gayatri-exam-portal-production-ai-agent-development',
  ];

  return Array.from(new Set([...staticSlugs, ...dynamicSlugs, ...fallbackSlugs]));
}

/**
 * Retrieves the raw markdown content for an individual blog post, with YAML frontmatter stripped.
 */
export function getPostContent(slug: string): string | null {
  ensureBlogDir();
  const filePathMdx = path.join(BLOG_DIR, `${slug}.mdx`);
  const filePathMd = path.join(BLOG_DIR, `${slug}.md`);

  const filePath = fs.existsSync(filePathMdx)
    ? filePathMdx
    : fs.existsSync(filePathMd)
    ? filePathMd
    : null;

  if (!filePath) return null;

  const fileContents = fs.readFileSync(filePath, 'utf-8');
  const { content } = matter(fileContents);
  return content;
}

/**
 * Retrieves combined static + dynamic LMS blog posts for server-rendered listings.
 */
export async function getAllBlogPostsWithDynamic(): Promise<BlogPostMeta[]> {
  const staticPosts = getAllPosts();
  try {
    const res = await fetch('https://lms.dbert.in/api/public/blog-posts', {
      headers: { Accept: 'application/json' },
      next: { revalidate: 120 },
      signal: AbortSignal.timeout(3500),
    });
    if (res.ok) {
      const data = await res.json();
      if (data.status === 'success' && Array.isArray(data.posts) && data.posts.length > 0) {
        const existingSlugs = new Set(staticPosts.map((p) => p.slug));
        const dynamicPosts: BlogPostMeta[] = [];
        data.posts.forEach((p: any) => {
          if (p && typeof p.slug === 'string' && p.slug.trim() && p.slug !== 'null' && !existingSlugs.has(p.slug)) {
            const dynAuthor = p.author || 'DBERT Fellow';
            const dynRole = p.authorRole || 'Engineering Contributor';
            const dynTags = Array.isArray(p.tags) ? p.tags : ['Engineering', 'Technical Guide'];
            const dynCat = inferCategory({
              slug: p.slug,
              title: p.title,
              tags: dynTags,
              authorRole: dynRole,
              categorySlug: p.categorySlug || 'fellow-spotlights',
              category: p.category || 'Fellow & Intern Spotlights',
            });
            dynamicPosts.push({
              slug: p.slug,
              title: p.title,
              desc: p.desc || '',
              readTime: p.readTime || '5 min read',
              date: p.date || '2026-11-01',
              author: dynAuthor,
              authorRole: dynRole,
              authorBio: 'Technical publication by DBERT engineering contributor.',
              authorType: 'fellow',
              category: dynCat.category,
              categorySlug: dynCat.categorySlug,
              domain: p.domain,
              tags: dynTags,
              canonicalUrl: p.canonicalUrl,
            });
          }
        });
        return [...dynamicPosts, ...staticPosts].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
      }
    }
  } catch (err) {
    // Graceful fallback to static posts if offline or during build
  }
  return staticPosts;
}
