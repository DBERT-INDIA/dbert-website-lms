import type { Metadata } from 'next';
import React from 'react';
import { ADSENSE_CLIENT, isValidAdClient } from '@/lib/adsense';

export const metadata: Metadata = isValidAdClient(ADSENSE_CLIENT)
  ? {
      other: {
        'google-adsense-account': ADSENSE_CLIENT,
      },
    }
  : {};

export default function BlogSectionLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
