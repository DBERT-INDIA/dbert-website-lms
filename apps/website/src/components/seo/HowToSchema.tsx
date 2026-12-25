import React from 'react';

export interface HowToStepItem {
  name: string;
  text: string;
  url?: string;
  image?: string;
}

interface HowToSchemaProps {
  name: string;
  description: string;
  slug: string;
  steps: HowToStepItem[];
  totalTime?: string;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in';

export default function HowToSchema({
  name,
  description,
  slug,
  steps,
  totalTime = 'PT10M',
}: HowToSchemaProps) {
  if (!steps || steps.length === 0) return null;

  const pageUrl = `${SITE_URL}/blog/${slug}`;

  const schemaJson = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name,
    description,
    totalTime,
    inLanguage: 'en-US',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    step: steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.name,
      text: s.text,
      url: s.url ? `${SITE_URL}${s.url}` : `${pageUrl}#step-${idx + 1}`,
      ...(s.image ? { image: s.image } : {}),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
    />
  );
}
