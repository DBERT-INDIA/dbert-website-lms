import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk } from 'next/font/google'
import './globals.css'
import Script from 'next/script'
import MegaMenu from '@/components/layout/MegaMenu'
import Footer from '@/components/layout/Footer'
import ThemeSetter from '@/components/layout/ThemeSetter'
import { ColorModeProvider } from '@/components/layout/ColorModeProvider'
import RevealObserver from '@/components/ui/RevealObserver'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import ScrollProgress from '@/components/ui/ScrollProgress'
import BackToTop from '@/components/ui/BackToTop'
import WhatsAppWidget from '@/components/ui/WhatsAppWidget'
import AttendanceHeartbeat from '@/components/analytics/AttendanceHeartbeat'
import TrafficAttributionTracker from '@/components/analytics/TrafficAttributionTracker'
import AdSenseHeadGuard from '@/components/ads/AdSenseHeadGuard'
import { GA_MEASUREMENT_ID } from '@/lib/analytics'
import { ADSENSE_CLIENT, isValidAdClient } from '@/lib/adsense'

/* Hybrid Ink & Signal Vermilion typefaces: Instrument Serif display + Space Grotesk UI + JetBrains Mono. */
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-serif-src',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-space-src',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  preload: false,
  variable: '--font-jetbrains-src',
})

const fontVariables = `${instrumentSerif.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in'),
  title: {
    default: 'DBERT — AI Incubation Platform for Startups & Learners',
    template: '%s | DBERT'
  },
  description: "India's AI-powered incubation platform. Startup support, paid internships, AI consultation, and custom LLM training.",
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'DBERT',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'DBERT - AI Venture Studio & Educational Hub'
      }
    ]
  },
  alternates: {
    canonical: './',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-color-mode="daylight" className={fontVariables} suppressHydrationWarning>
      <head>
        {/* Pre-paint Daylight/Nightlight initializer to prevent FOIT */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var m=localStorage.getItem('dbert_color_mode');document.documentElement.setAttribute('data-color-mode',(m==='nightlight'||m==='daylight')?m:'daylight');}catch(e){document.documentElement.setAttribute('data-color-mode','daylight');}})();`,
          }}
        />
        {/* Authoritative Global LLM Corpus Index (per-page Markdown alternates are emitted via page metadata) */}
        <link rel="alternate" type="text/plain" title="DBERT Global LLM Index (llms.txt)" href="/llms.txt" />

        {/* Google AdSense ownership meta tag (SSR) without executing adsbygoogle.js on blocked checkout/verify/admin routes */}
        {isValidAdClient(ADSENSE_CLIENT) && (
          <meta name="google-adsense-account" content={ADSENSE_CLIENT} />
        )}

        {/* GA4 Telemetry (G-MN7ME9X518) — load afterInteractive so fast clicks & AI referrals record cleanly */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              page_path: window.location.pathname,
              send_page_view: true
            });
          `}
        </Script>
        {/* Universal Cross-Domain Referral Attribution Script */}
        <Script id="dbert-referral-capture" strategy="afterInteractive">
          {`
            (function() {
              try {
                var m = window.location.search.match(/[?&]ref=([A-Za-z0-9_-]{3,40})/);
                if (m) {
                  var code = m[1];
                  var d = new Date(); d.setTime(d.getTime() + 30 * 864e5);
                  var isDbert = window.location.hostname.indexOf('dbert.in') !== -1;
                  var domain = isDbert ? ';domain=.dbert.in' : '';
                  document.cookie = 'dbert_ref=' + encodeURIComponent(code) + ';expires=' + d.toUTCString() + ';path=/' + domain + ';SameSite=Lax' + (window.location.protocol === 'https:' ? ';Secure' : '');
                  if (window.localStorage) {
                    localStorage.setItem('dbert_ref', code);
                    localStorage.setItem('dbert_ref_exp', d.getTime().toString());
                  }
                }
              } catch (e) {}
            })();
          `}
        </Script>
        <Script id="org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Digital Blinc Education Research And Technology",
          "alternateName": "DBERT",
          "url": process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in',
          "logo": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in'}/logo.svg`,
          "founder": {
            "@type": "Person",
            "name": "Abhinav Sharma",
            "jobTitle": "Founder, CTO & Principal AI Architect",
            "url": `${process.env.NEXT_PUBLIC_SITE_URL || 'https://dbert.in'}/about/team`,
            "sameAs": [
              "https://github.com/ainabhinavsharma",
              "https://dbert.in",
              "https://www.linkedin.com/company/dbert",
              "https://www.youtube.com/@dbert-india"
            ]
          },
          "sameAs": [
            "https://www.linkedin.com/company/dbert",
            "https://www.youtube.com/@dbert-india",
            "https://github.com/DBERT-INDIA",
            "https://github.com/ainabhinavsharma"
          ],
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Delhi NCR (Noida / Ghaziabad)",
            "addressRegion": "Uttar Pradesh",
            "postalCode": "201301",
            "addressCountry": "IN"
          },
          "contactPoint": [
            {
              "@type": "ContactPoint",
              "telephone": "+918958006294",
              "contactType": "customer support",
              "email": "support@dbert.in",
              "availableLanguage": ["English", "Hindi"]
            },
            {
              "@type": "ContactPoint",
              "telephone": "+918192911360",
              "contactType": "admissions",
              "email": "contactus@dbert.in",
              "availableLanguage": ["English", "Hindi"]
            }
          ]
        }) }} />
      </head>
      <body>
        <ColorModeProvider>
          <AdSenseHeadGuard />
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <ThemeSetter />
          <RevealObserver />
          <ScrollProgress />
          <Breadcrumbs />
          <div className="app-shell">
            <MegaMenu />
            
            <main id="main-content" className="app-main">
              {children}
            </main>

            <Footer />
            <BackToTop />
            <WhatsAppWidget />
            <AttendanceHeartbeat />
            <TrafficAttributionTracker />
          </div>
        </ColorModeProvider>
      </body>
    </html>
  )
}
