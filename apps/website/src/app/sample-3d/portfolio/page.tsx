import type { Metadata } from 'next';
import PortfolioSampleClient, { type StartupCaseStudy } from './PortfolioSampleClient';

export const metadata: Metadata = {
  title: 'Sample 3D Venture Portfolio',
  description:
    'Unslopped 3D sample of DBERT incubated startup portfolio — Alkame Inc., Cognitive Solutions, Digital Blaize, Gayatri AI, and Dhanvee.',
  alternates: { canonical: 'https://dbert.in/sample-3d/portfolio' },
};

const STARTUPS: StartupCaseStudy[] = [
  {
    name: 'Alkame Inc.',
    linkText: 'alkameinc.info',
    url: 'https://alkameinc.info/',
    slug: 'alkame',
    sector: 'Fintech & Market Intelligence',
    challenge:
      'Required a resilient pipeline to ingest, parse, and analyze real-time market signals across 6,300+ listed stocks simultaneously.',
    contribution:
      'DBERT architected a high-throughput streaming message-bus using Redis streams, Kafka, and pgvector database indices to store semantic signal vectors.',
    outcome:
      'Achieved sub-100ms signal latency across thousands of concurrent tickers, enabling dynamic vector search over historical transaction patterns.',
    metrics: '₹1.2Cr Seed Raised | Sub-100ms Latency | 6,300+ Stocks',
    stack: 'Redis · Kafka · pgvector',
  },
  {
    name: 'Cognitive Solutions',
    linkText: 'cognitivesolutions.co.in',
    url: 'https://cognitivesolutions.co.in/',
    slug: 'cognitive-solutions',
    sector: 'Robotics & Computer Vision',
    challenge:
      'Struggled to train and evaluate computer vision models for automated robotic joint alignment under varying factory floor conditions.',
    contribution:
      'DBERT configured localized GPU nodes on-premises, optimized training datasets pipelines, and trained custom PyTorch weights models.',
    outcome:
      'Robotic vision models achieved 98.4% alignment precision across simulated factory runs, cutting hardware downtime by 40%.',
    metrics: '98.4% Precision | 40% Downtime Reduction | Bootstrapped',
    stack: 'On-Prem GPU · PyTorch Weights',
  },
  {
    name: 'Digital Blaize',
    linkText: 'digitalblaize.in',
    url: 'https://digitalblaize.in/',
    slug: 'digital-blaize',
    sector: 'Enterprise AI & Upskilling',
    challenge:
      'Needed a scalable, secure, and offline-first internal onboarding platform to train and review junior developer squads on production code.',
    contribution:
      'DBERT configured containerized development sandboxes and deployed DBERT_AI local weights to automate code audits and progress checks.',
    outcome:
      'Halved engineer onboarding timelines, allowing junior squads to push verified, compliant features to production repos within 15 days.',
    metrics: '15-Day Onboarding | 50% Time Saved | Enterprise Contract',
    stack: 'Containers · DBERT_AI Local',
  },
  {
    name: 'Gayatri AI',
    linkText: 'github.com/Gayatri-Education',
    url: 'https://github.com/Gayatri-Education/Gayatri-AI',
    slug: 'gayatri-ai',
    sector: 'EdTech & Open Source',
    challenge:
      'Aims to distribute lightweight multi-agent educational simulations to local schools operating with limited internet bandwidth.',
    contribution:
      'DBERT co-developed open-source local orchestration modules, allowing schools to run multi-agent scripts on offline PC systems.',
    outcome:
      'Launched offline agent simulators deployed across local schools, enabling students to learn prompt setups without API costs.',
    metrics: '10+ Schools Deployed | ₹0 API Costs | Open Source',
    stack: 'Offline Multi-Agent · Open Source',
  },
  {
    name: 'Dhanvee',
    linkText: 'dhanvee.info',
    url: 'https://dhanvee.info/',
    slug: 'dhanvee',
    sector: 'Fintech & People-First Lending',
    challenge:
      'Borrowers and retail lenders needed a transparent, jargon-free P2P lending beta with instant EMI clarity, explainable credit scoring, and a structured engineering & growth talent pipeline across 7 Indian tech hubs.',
    contribution:
      'DBERT co-architected the Next.js 15 + Drizzle ORM + PostgreSQL platform, built the interactive AI credit simulator and beta onboarding workflows, and integrated a 4-track internship pipeline with DBERT LMS.',
    outcome:
      'Shipped a full-stack fintech beta (dhanvee.info / dhanvee.online) with live borrower/lender journeys, 28 city-role landing pages, and active candidate sourcing on lms.dbert.in.',
    metrics: '4 Live Role Tracks | 7 Hub Cities | AI Credit Simulator',
    stack: 'Next.js 15 · Drizzle · PostgreSQL',
  },
];

export default function Sample3DPortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'DBERT Incubated Venture Portfolio & Pre-Vetted Engineering Squads',
            url: 'https://dbert.in/sample-3d/portfolio',
            publisher: {
              '@type': 'Organization',
              name: 'DBERT — Digital Blinc Education Research and Technology',
              url: 'https://dbert.in',
            },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: STARTUPS.map((st, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                name: st.name,
                url: `https://dbert.in/startups/portfolio/${st.slug}`,
              })),
            },
          }),
        }}
      />
      <PortfolioSampleClient startups={STARTUPS} />
    </>
  );
}
