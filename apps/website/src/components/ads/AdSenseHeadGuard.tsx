'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { ADSENSE_CLIENT, isValidAdClient } from '@/lib/adsense';

// Strict allowlist per source_of_truth.json (blog & informational guides only).
const ADSENSE_ALLOWED_PREFIXES = ['/blog'];
const ADSENSE_ALLOWED_EXACT = new Set([
  '/dbert-online',
  '/facts',
  '/faq',
  '/qa',
]);

export function isAdSenseAllowedPath(pathname: string | null | undefined): boolean {
  const raw = (pathname || '/').toLowerCase();
  const path = raw.length > 1 ? raw.replace(/\/+$/, '') : raw;
  if (ADSENSE_ALLOWED_EXACT.has(path)) return true;
  return ADSENSE_ALLOWED_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export default function AdSenseHeadGuard() {
  const pathname = usePathname();
  if (!isValidAdClient(ADSENSE_CLIENT) || !isAdSenseAllowedPath(pathname)) {
    return null;
  }

  return (
    <Script
      id="dbert-adsense-loader"
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
