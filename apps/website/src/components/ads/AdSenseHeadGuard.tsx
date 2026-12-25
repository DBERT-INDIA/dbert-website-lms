'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { ADSENSE_CLIENT, isValidAdClient } from '@/lib/adsense';

const ADSENSE_BLOCKED_PREFIXES = [
  '/enroll',
  '/eroll',
  '/verify',
  '/portal',
  '/stipend',
  '/admin',
  '/api',
];

export function isAdSenseAllowedPath(pathname: string | null | undefined): boolean {
  const path = (pathname || '/').toLowerCase();
  return !ADSENSE_BLOCKED_PREFIXES.some((prefix) => path.startsWith(prefix));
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
