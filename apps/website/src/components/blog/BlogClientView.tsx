'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import type { BlogPostMeta } from '@/lib/blog';
import AdSenseSlot from '@/components/ads/AdSenseSlot';
import { ADSENSE_SLOTS, isValidAdSlot } from '@/lib/adsense';
import s from '@/app/blog/blog.module.css';

const PRIMARY_CATEGORIES = [
  { slug: 'ai-engineering', name: 'AI & Engineering' },
  { slug: 'city-careers', name: 'City Careers & Salaries' },
  { slug: 'fellow-spotlights', name: 'Fellow & Intern Spotlights' },
  { slug: 'startups-legal', name: 'Startups & Legal' },
  { slug: 'career-guides', name: 'Career Guides' },
] as const;

const AUTHOR_TYPES = [
  { key: 'all', label: 'All Authors' },
  { key: 'staff', label: 'DBERT Staff' },
  { key: 'fellow', label: 'Fellows & Interns' },
  { key: 'founder', label: 'Founders' },
] as const;

interface BlogClientViewProps {
  initialArticles: BlogPostMeta[];
  initialCategory?: string;
}

export default function BlogClientView({ initialArticles, initialCategory = 'all' }: BlogClientViewProps) {
  const [articles, setArticles] = useState<BlogPostMeta[]>(initialArticles);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedAuthorType, setSelectedAuthorType] = useState<string>('all');
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const filterKey = `${searchQuery}|${selectedCategory}|${selectedAuthorType}|${selectedDomain}`;
  const [pageState, setPageState] = useState<{ key: string; page: number }>({
    key: filterKey,
    page: 1,
  });
  const page = pageState.key === filterKey ? pageState.page : 1;
  const setPage = (next: number | ((prev: number) => number)) =>
    setPageState((prev) => {
      const base = prev.key === filterKey ? prev.page : 1;
      return { key: filterKey, page: typeof next === 'function' ? next(base) : next };
    });
  const PAGE_SIZE = 24;

  React.useEffect(() => {
    let isMounted = true;
    async function syncDynamicArticles() {
      try {
        const res = await fetch('https://lms.dbert.in/api/public/blog-posts', {
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) return;
        const data = await res.json();
        if (data.status === 'success' && Array.isArray(data.posts) && data.posts.length > 0) {
          if (!isMounted) return;
          setArticles((prev) => {
            const existingSlugs = new Set(prev.map((a) => a.slug));
            const newPosts: BlogPostMeta[] = [];
            data.posts.forEach((p: any) => {
              if (!existingSlugs.has(p.slug)) {
                newPosts.push({
                  slug: p.slug,
                  title: p.title,
                  desc: p.desc || '',
                  readTime: p.readTime || '5 min read',
                  date: p.date || new Date().toISOString().split('T')[0],
                  author: p.author || 'DBERT Fellow',
                  authorRole: p.authorRole || 'Engineering Contributor',
                  authorBio: 'Technical publication by DBERT engineering contributor.',
                  authorType: 'fellow',
                  category: p.category || 'Fellow & Intern Spotlights',
                  categorySlug: p.categorySlug || 'fellow-spotlights',
                  domain: p.domain,
                  tags: Array.isArray(p.tags) ? p.tags : ['Engineering'],
                  canonicalUrl: p.canonicalUrl,
                });
              }
            });
            if (newPosts.length === 0) return prev;
            return [...newPosts, ...prev];
          });
        }
      } catch {
        // Fallback silently to pre-rendered articles
      }
    }
    syncDynamicArticles();
    return () => {
      isMounted = false;
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    articles.forEach((a) => {
      counts[a.categorySlug] = (counts[a.categorySlug] || 0) + 1;
    });
    return counts;
  }, [articles]);

  const allDomains = useMemo(() => {
    const set = new Set<string>();
    articles.forEach((a) => {
      if (a.domain) set.add(a.domain);
    });
    return Array.from(set).sort();
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((art) => {
      const matchesSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.desc.toLowerCase().includes(q) ||
        art.author.toLowerCase().includes(q);
      const matchesCategory = selectedCategory === 'all' || art.categorySlug === selectedCategory;
      const matchesAuthor = selectedAuthorType === 'all' || art.authorType === selectedAuthorType;
      const matchesDomain = selectedDomain === 'all' || art.domain === selectedDomain;
      return matchesSearch && matchesCategory && matchesAuthor && matchesDomain;
    });
  }, [articles, searchQuery, selectedCategory, selectedAuthorType, selectedDomain]);

  const featuredArticle = filteredArticles[0] || articles[0];
  const totalPages = Math.max(1, Math.ceil(filteredArticles.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pagedArticles = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredArticles.slice(start, start + PAGE_SIZE);
  }, [filteredArticles, safePage]);

  return (
    <div>
      {/* Featured Insight Card */}
      {featuredArticle && searchQuery === '' && selectedCategory === 'all' && selectedAuthorType === 'all' && (
        <div className="section-breath border-t border-line">
          <div className="doclabel mb-2">§ 02 — FEATURED RESEARCH PAPER</div>
          <div className="card card-lift my-4">
            <div className="stack-h justify-between align-center mb-2 flex-wrap gap-2">
              <div className="stack-h gap-2 align-center flex-wrap">
                <Link
                  href={`/blog/category/${featuredArticle.categorySlug}`}
                  className="tag-chip"
                  style={{ borderColor: 'var(--border-accent)', color: 'var(--accent)', fontWeight: 700 }}
                >
                  {featuredArticle.category}
                </Link>
                <span className="tag-chip">Featured Publication</span>
              </div>
              <span className={s.readTime}>{featuredArticle.readTime} &bull; {featuredArticle.date}</span>
            </div>
            <h2 className="my-2">
              <Link href={`/blog/${featuredArticle.slug}`}>
                {featuredArticle.title}
              </Link>
            </h2>
            <p className="body-copy max-w-3xl my-3">{featuredArticle.desc}</p>
            <div className="stack-h justify-between align-center mt-4 pt-3 border-t border-line flex-wrap gap-2">
              <div className={s.tagWrap}>
                {featuredArticle.tags.slice(0, 4).map((tag, i) => (
                  <span key={i} className="tag-chip">
                    #{tag}
                  </span>
                ))}
              </div>
              <Link href={`/blog/${featuredArticle.slug}`} className="btn btn-primary btn-sm">
                Read Publication &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="section-breath border-t border-line">
        <div className="stack-h justify-between align-center flex-wrap gap-4 mb-6">
          <div>
            <div className="doclabel mb-1">§ 03 — CATEGORIES, AUTHORS &amp; ARCHIVES</div>
            <h2>Browse by Category &amp; Track ({filteredArticles.length})</h2>
          </div>

          <div className="stack-h gap-3 align-center flex-wrap">
            {allDomains.length > 0 && (
              <select
                value={selectedDomain}
                onChange={(e) => setSelectedDomain(e.target.value)}
                className={s.searchInput}
                style={{ width: 'auto', paddingLeft: '0.85rem', paddingRight: '1.5rem' }}
                aria-label="Filter by engineering track"
              >
                <option value="all">All Engineering Tracks</option>
                {allDomains.map((dom) => (
                  <option key={dom} value={dom}>
                    {dom.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                  </option>
                ))}
              </select>
            )}

            <div className={s.searchWrap}>
              <Search size={16} className={s.searchIcon} />
              <input
                type="text"
                placeholder="Search research & guides..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={s.searchInput}
              />
            </div>
          </div>
        </div>

        {/* Primary Category Pills */}
        <div className="stack-h gap-2 flex-wrap mb-3">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`tag-chip ${s.filterBtn} ${selectedCategory === 'all' ? s.filterBtnActive : ''}`}
          >
            All Categories ({articles.length})
          </button>
          {PRIMARY_CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setSelectedCategory(cat.slug === selectedCategory ? 'all' : cat.slug)}
              className={`tag-chip ${s.filterBtn} ${selectedCategory === cat.slug ? s.filterBtnActive : ''}`}
            >
              {cat.name} ({categoryCounts[cat.slug] || 0})
            </button>
          ))}
        </div>

        {/* Author / User-Type Filter Tabs */}
        <div className="stack-h gap-2 flex-wrap mb-6">
          {AUTHOR_TYPES.map((at) => (
            <button
              key={at.key}
              type="button"
              onClick={() => setSelectedAuthorType(at.key)}
              className={`tag-chip ${s.filterBtn} ${selectedAuthorType === at.key ? s.filterBtnActive : ''}`}
            >
              {at.label}
            </button>
          ))}
        </div>

        {/* Article Grid */}
        {filteredArticles.length === 0 ? (
          <div className="card text-center p-8 my-6">
            <p className="body-copy">No articles found matching your current filters.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedAuthorType('all');
                setSelectedDomain('all');
              }}
              className="btn btn-outline btn-sm mt-3"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
          <div className={`${s.indexGrid} stagger-grid`}>
            {pagedArticles.map((art, idx) => (
              <React.Fragment key={art.slug}>
                <div className="card card-lift stack-between">
                  <div>
                    <div className="stack-h justify-between align-center mb-2 flex-wrap gap-1">
                      <Link
                        href={`/blog/category/${art.categorySlug}`}
                        className="tag-chip"
                        style={{ fontSize: '0.72rem' }}
                      >
                        {art.category}
                      </Link>
                      <time dateTime={art.date} className="faint-label">{art.date}</time>
                    </div>
                    <h3 className={s.cardTitle}>
                      <Link href={`/blog/${art.slug}`}>
                        {art.title}
                      </Link>
                    </h3>
                    <p className="body-copy mb-3 text-xs text-muted">{art.desc}</p>
                    <div className="faint-label mb-3" style={{ fontSize: '0.74rem' }}>
                      By {art.author} &bull; {art.readTime}
                    </div>
                    <div className={s.tagWrap}>
                      {art.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="tag-chip">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link href={`/blog/${art.slug}`} className="accent-label mt-4">
                    Read Technical Guide &rarr;
                  </Link>
                </div>
                {isValidAdSlot(ADSENSE_SLOTS.blogIndexCard) &&
                  pagedArticles.length >= 4 &&
                  (idx + 1) % 6 === 0 &&
                  idx < pagedArticles.length - 1 &&
                  idx < 18 && (
                    <AdSenseSlot
                      slotId={ADSENSE_SLOTS.blogIndexCard}
                      variant="card"
                    />
                  )}
              </React.Fragment>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="stack-h justify-between align-center flex-wrap gap-3 mt-8 pt-6 border-t border-line">
              <span className="faint-label">
                Page {safePage} of {totalPages} ({filteredArticles.length} articles)
              </span>
              <div className="stack-h gap-2">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="btn btn-outline btn-sm"
                >
                  &larr; Previous
                </button>
                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  className="btn btn-outline btn-sm"
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          )}
          </>
        )}
      </div>
    </div>
  );
}
