const withMDX = require('@next/mdx')({
  extension: /\.mdx?$/,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
  // Standalone mode creates a minimal standalone Node.js server bundle for EC2
  output: 'standalone',
  images: {
    formats: ['image/avif', 'image/webp'],
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/company/:slug/careers',
        destination: 'https://lms.dbert.in/company/:slug/careers',
        permanent: false,
      },
      {
        source: '/company/:slug/jobs',
        destination: 'https://lms.dbert.in/company/:slug/jobs',
        permanent: false,
      },
      {
        source: '/company/:slug',
        destination: 'https://lms.dbert.in/company/:slug/careers',
        permanent: false,
      },
      {
        source: '/insights/:slug*',
        destination: '/blog/:slug*',
        permanent: true,
      },
      {
        source: '/sitemap-lms.xml',
        destination: 'https://lms.dbert.in/sitemap.xml',
        permanent: true,
      },
      {
        source: '/verify/unlock',
        destination: '/enroll/1999',
        permanent: true,
      },
      {
        source: '/enroll/balance',
        destination: '/enroll/1999',
        permanent: true,
      },
      {
        source: '/eroll',
        destination: '/enroll/1999',
        permanent: true,
      },
      {
        source: '/courses',
        destination: '/learners/courses',
        permanent: true,
      },
      {
        source: '/courses/data-science',
        destination: '/learners/courses/data-analytics',
        permanent: true,
      },
      {
        source: '/courses/generative-ai-applied',
        destination: '/learners/courses/generative-ai',
        permanent: true,
      },
      {
        source: '/courses/backend-engineering',
        destination: '/learners/courses/full-stack-development',
        permanent: true,
      },
      {
        source: '/portfolio/:slug*',
        destination: '/startups/portfolio/:slug*',
        permanent: true,
      },
      {
        source: '/jobs',
        destination: 'https://lms.dbert.in/jobs',
        permanent: true,
      },
      {
        source: '/partners',
        destination: '/partners/educational',
        permanent: true,
      },
      {
        source: '/cohorts',
        destination: '/cohorts/aivara',
        permanent: true,
      },
      {
        source: '/fellows',
        destination: '/verify/directory',
        permanent: true,
      },
      {
        source: '/api/public/city-opportunities',
        destination: 'https://lms.dbert.in/api/public/city-opportunities',
        permanent: false,
      },
      {
        source: '/internships/gurgaon',
        destination: '/internships/gurugram',
        permanent: true,
      },
      {
        source: '/internships/:role/gurgaon',
        destination: '/internships/:role/gurugram',
        permanent: true,
      },
      {
        source: '/learners/courses/:slug/gurgaon',
        destination: '/learners/courses/:slug/gurugram',
        permanent: true,
      },
      {
        source: '/learners/jobs/gurgaon',
        destination: '/learners/jobs/gurugram',
        permanent: true,
      },
      {
        source: '/learners/jobs/:role/gurgaon',
        destination: '/learners/jobs/:role/gurugram',
        permanent: true,
      },
      {
        source: '/learners/accelerate/:slug/gurgaon',
        destination: '/learners/accelerate/:slug/gurugram',
        permanent: true,
      },
      {
        source: '/learners/launchpad/:slug/gurgaon',
        destination: '/learners/launchpad/:slug/gurugram',
        permanent: true,
      },
      {
        source: '/remote-internships/:domain/gurgaon',
        destination: '/remote-internships/:domain/gurugram',
        permanent: true,
      },
      {
        source: '/remote-jobs/:domain/gurgaon',
        destination: '/remote-jobs/:domain/gurugram',
        permanent: true,
      },
      {
        source: '/partners/educational/gurgaon',
        destination: '/partners/educational/gurugram',
        permanent: true,
      },
      {
        source: '/blog/null',
        destination: '/blog',
        permanent: false,
      },
      ...[
        'ai-agent-development',
        'generative-ai',
        'machine-learning',
        'python-automation',
        'full-stack-development',
        'data-analytics',
        'ui-ux-design',
        'devops-cloud',
        'mobile-app-development',
        'cybersecurity',
        'digital-marketing',
      ].flatMap((slug) => [
        {
          source: `/courses/${slug}`,
          destination: `/learners/courses/${slug}`,
          permanent: true,
        },
        {
          source: `/learners/fellowship/${slug}`,
          destination: `/learners/courses/${slug}`,
          statusCode: 301,
        },
        {
          source: `/learners/fellowship/${slug}/gurgaon`,
          destination: `/learners/courses/${slug}/gurugram`,
          statusCode: 301,
        },
        {
          source: `/learners/fellowship/${slug}/:city(remote|bengaluru|delhi-ncr|mumbai|pune|hyderabad|chennai|kolkata|ahmedabad|jaipur|lucknow|chandigarh|indore|coimbatore|kochi|bhubaneswar|noida|gurugram)`,
          destination: `/learners/courses/${slug}/:city`,
          statusCode: 301,
        },
      ]),
    ];
  },
};

module.exports = withMDX(nextConfig);
