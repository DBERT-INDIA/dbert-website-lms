interface Bucket {
  count: number;
  resetAt: number;
}

const buckets = new Map<string, Bucket>();
let lastPrune = 0;

function pruneExpired(now: number) {
  if (now - lastPrune < 60_000 && buckets.size < 2000) return;
  lastPrune = now;
  for (const [k, v] of buckets.entries()) {
    if (v.resetAt <= now) buckets.delete(k);
  }
}

export function extractClientIp(request: Request): string {
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  const xff = request.headers.get('x-forwarded-for');
  if (xff) {
    const parts = xff.split(',').map((s) => s.trim()).filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }
  return 'unknown';
}

export function checkRateLimit(
  namespace: string,
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  pruneExpired(now);
  const fullKey = `${namespace}:${key}`;
  const current = buckets.get(fullKey);
  if (!current || current.resetAt <= now) {
    buckets.set(fullKey, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSec: 0 };
  }
  if (current.count >= maxRequests) {
    return { allowed: false, retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) };
  }
  current.count += 1;
  return { allowed: true, retryAfterSec: 0 };
}

export function isSameOriginMutation(request: Request): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // Non-browser curl/internal calls without Origin header
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const reqHost = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').toLowerCase();
    if (!reqHost) return false;
    return originHost === reqHost || originHost === 'dbert.in' || originHost === 'www.dbert.in';
  } catch {
    return false;
  }
}
