import { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in';
  const sensitiveDisallow = [
    '/admin',
    '/login',
    '/api',
    '/enroll/299',
    '/enroll/balance',
    '/eroll',
    '/payment-return',
    '/verify/unlock',
    '/enroll/1999?*',
    '/enroll?*',
    '/verify?*',
  ];

  const adsenseBlockedDisallow = [
    '/admin',
    '/login',
    '/api',
    '/enroll',
    '/eroll',
    '/verify',
    '/portal',
    '/stipend',
    '/payment-return',
  ];

  const botAgents = [
    '*',
    'Mediapartners-Google',
    'Googlebot-Image',
    'OAI-SearchBot',
    'ChatGPT-User',
    'Claude-User',
    'Claude-SearchBot',
    'PerplexityBot',
    'Perplexity-User',
    'GPTBot',
    'ClaudeBot',
    'Google-Extended',
    'Applebot-Extended',
    'CCBot',
    'cohere-ai',
  ];

  return {
    rules: botAgents.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: userAgent === 'Mediapartners-Google' ? adsenseBlockedDisallow : sensitiveDisallow,
    })),
    sitemap: [
      `${baseUrl}/sitemap.xml`,
      'https://lms.dbert.in/sitemap.xml',
    ],
  };
}
