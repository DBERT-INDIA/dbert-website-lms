/**
 * Centralized Google AdSense configuration for dbert.in (apps/website).
 * Publisher ID and manual Ad Unit Slot IDs are unified here and overridable via NEXT_PUBLIC_* env vars.
 */

export const ADSENSE_PUBLISHER_ID =
  process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID || 'pub-5714066818023852';

export const ADSENSE_CLIENT =
  process.env.NEXT_PUBLIC_ADSENSE_CLIENT || `ca-${ADSENSE_PUBLISHER_ID}`;

export const ADSENSE_SLOTS = {
  /** DBERT-Blog-InArticle: fluid in-article ad rendered between written prose blocks */
  blogInArticle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_IN_ARTICLE || '7332102511',
  /** DBERT-Blog-Index-Card: fixed 300x250 card ad rendered between blog cards on /blog & /blog/category/[slug] */
  blogIndexCard: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_INDEX_CARD || '9575122479',
  /** DBERT-Blog-Bottom: responsive display ad rendered below blog post content */
  blogBottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BLOG_BOTTOM || '1295188106',
} as const;

export function isValidAdClient(client: string): boolean {
  return /^ca-pub-\d{16}$/.test(client) && client !== 'ca-pub-0000000000000000';
}

export function isValidAdSlot(slotId?: string): slotId is string {
  return Boolean(slotId && /^\d{8,14}$/.test(slotId));
}
