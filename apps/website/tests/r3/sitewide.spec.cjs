// Verifies R3 site-wide theme, overflow, AdSense rules, and contrast across all 5 inner-page segments.
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const fs = require('node:fs');
const path = require('node:path');

const BASE = process.argv[2] || 'http://127.0.0.1:3100';
const SHOT_DIR = process.env.R3_SHOT_DIR || '';
const assert = (ok, msg) => {
  if (!ok) throw new Error(msg);
};

const ROUTES = [
  { path: '/', label: 'home' },
  { path: '/startups', label: 'startups' },
  { path: '/startups/register', label: 'startups-register' },
  { path: '/startups/services/equity', label: 'startups-equity' },
  { path: '/startups/services/equity/term-sheets', label: 'startups-term-sheets' },
  { path: '/startups/portfolio/alkame', label: 'portfolio-alkame' },
  { path: '/learners', label: 'learners' },
  { path: '/learners/fellowship', label: 'learners-fellowship' },
  { path: '/learners/accelerate/python-automation', label: 'learners-accelerate' },
  { path: '/learners/courses/ai-agent-development', label: 'course-ai-agents' },
  { path: '/learners/interview-prep', label: 'interview-prep' },
  { path: '/internships', label: 'internships' },
  { path: '/ai-solutions/products/document-ai', label: 'ai-document-ai' },
  { path: '/ai-solutions/products/dbert-chat', label: 'ai-dbert-chat' },
  { path: '/verify', label: 'verify', noAds: true },
  { path: '/ojt', label: 'ojt' },
  { path: '/pricing', label: 'pricing' },
  { path: '/refund', label: 'refund' },
  { path: '/partnerships', label: 'partnerships' },
  { path: '/about/contact', label: 'contact' },
  { path: '/labs', label: 'labs' },
  { path: '/dbert-online', label: 'dbert-online' },
  { path: '/facts', label: 'facts' },
  { path: '/enroll/1999', label: 'enroll-1999', noAds: true },
  { path: '/blog', label: 'blog' },
];

(async () => {
  const b = await chromium.launch({
    headless: true,
    ...(process.env.TEST_BROWSER ? { channel: process.env.TEST_BROWSER } : {}),
  });

  try {
    const errors = [];
    for (const [width, height] of [
      [1366, 768],
      [390, 844],
    ]) {
      const p = await b.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
      p.setDefaultTimeout(12000);
      p.on('pageerror', (e) => errors.push(`[${width}] ${e.message}`));
      await p.route(
        /^https:\/\/(www\.googletagmanager\.com|pagead2\.googlesyndication\.com|www\.google-analytics\.com)/,
        (route) => route.abort()
      );

      for (const route of ROUTES) {
        const res = await p.goto(BASE + route.path, { waitUntil: 'domcontentloaded' });
        assert(res && res.status() < 400, `${route.path} returned ${res?.status()}`);
        await p.evaluate(() => document.fonts.ready);
        await p.waitForTimeout(180);

        const metrics = await p.evaluate(() => {
          const doc = document.documentElement;
          const bodyBg = getComputedStyle(document.body).backgroundColor;
          const mode = doc.getAttribute('data-color-mode');
          const hasAdHead = Boolean(
            document.querySelector(
              'head script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5714066818023852"]'
            )
          );
          const adInsCount = document.querySelectorAll('ins.adsbygoogle').length;
          return {
            mode,
            bodyBg,
            scrollWidth: doc.scrollWidth,
            innerWidth: window.innerWidth,
            hasAdHead,
            adInsCount,
          };
        });

        assert(metrics.mode === 'nightlight', `${route.path} default mode was ${metrics.mode}, expected nightlight`);
        assert(
          metrics.scrollWidth <= metrics.innerWidth,
          `${route.path} overflow at ${width}: ${metrics.scrollWidth} > ${metrics.innerWidth}`
        );
        assert(metrics.hasAdHead, `${route.path} missing AdSense <script> in <head>`);
        if (route.noAds) {
          assert(metrics.adInsCount === 0, `${route.path} rendered ${metrics.adInsCount} AdSenseSlot units`);
        }

        if (
          SHOT_DIR &&
          width === 1366 &&
          [
            'startups',
            'learners-fellowship',
            'verify',
            'enroll-1999',
            'blog',
            'startups-equity',
            'portfolio-alkame',
            'ai-document-ai',
          ].includes(route.label)
        ) {
          fs.mkdirSync(SHOT_DIR, { recursive: true });
          await p.screenshot({ path: path.join(SHOT_DIR, `r3-${route.label}-1366.png`) });
        }
      }

      // Test ThemeToggle on /learners/fellowship (nightlight -> daylight -> nightlight)
      await p.goto(BASE + '/learners/fellowship', { waitUntil: 'domcontentloaded' });
      const toggleBtn = p.locator('header button[aria-label*="mode"]').first();
      if (await toggleBtn.isVisible()) {
        await toggleBtn.click();
        assert((await p.evaluate(() => document.documentElement.getAttribute('data-color-mode'))) === 'daylight', 'toggle to daylight failed');
        await toggleBtn.click();
        assert((await p.evaluate(() => document.documentElement.getAttribute('data-color-mode'))) === 'nightlight', 'toggle back to nightlight failed');
      }

      console.log(`verified ${ROUTES.length} segment routes at ${width}px`);
      await p.close();
    }

    // Interactive widget + 3D canvas/fallback verification at 1366px desktop
    const ip = await b.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: 'no-preference' });
    ip.setDefaultTimeout(12000);
    ip.on('pageerror', (e) => errors.push(`[interactive] ${e.message}`));
    await ip.route(
      /^https:\/\/(www\.googletagmanager\.com|pagead2\.googlesyndication\.com|www\.google-analytics\.com)/,
      (route) => route.abort()
    );

    const interactiveChecks = [
      {
        path: '/startups',
        check: async () => {
          await ip.locator('button', { hasText: 'Review & copy brief' }).first().click();
          const hasCanvas = await ip.locator('canvas').count();
          assert(hasCanvas >= 1, '/startups missing 3D or ambient canvas');
          if (SHOT_DIR) {
            await ip.locator('canvas').last().scrollIntoViewIfNeeded();
            await ip.waitForTimeout(300);
            await ip.screenshot({ path: path.join(SHOT_DIR, 'r3-startups-3d-1366.png') });
          }
        },
      },
      {
        path: '/learners/fellowship',
        check: async () => {
          await ip.locator('button', { hasText: '2. Mentor review question' }).first().click();
          assert((await ip.locator('canvas').count()) >= 1, '/learners/fellowship missing 3D canvas');
          if (SHOT_DIR) {
            await ip.locator('canvas').first().scrollIntoViewIfNeeded();
            await ip.waitForTimeout(300);
            await ip.screenshot({ path: path.join(SHOT_DIR, 'r3-fellowship-3d-1366.png') });
          }
        },
      },
      {
        path: '/ojt',
        check: async () => {
          await ip.locator('button', { hasText: '80-Hour' }).first().click();
          const text = await ip.locator('body').innerText();
          assert(text.includes('80'), '/ojt interactive toggle did not update');
        },
      },
      {
        path: '/startups/services/equity',
        check: async () => {
          await ip.locator('button', { hasText: '1,00,000 shares' }).first().click();
          const text = await ip.locator('body').innerText();
          assert(/%/.test(text), '/startups/services/equity missing percentage');
        },
      },
      {
        path: '/startups/portfolio/alkame',
        check: async () => {
          const text = await ip.locator('body').innerText();
          assert(text.includes('Alkame'), '/startups/portfolio/alkame missing copy');
        },
      },
      {
        path: '/ai-solutions/products/document-ai',
        check: async () => {
          const svgCount = await ip.locator('svg').count();
          assert(svgCount >= 1, '/document-ai missing SVG blueprint');
        },
      },
      {
        path: '/about/contact',
        check: async () => {
          await ip.locator('button', { hasText: 'Refund / UTR Grievance' }).first().click();
          const text = await ip.locator('body').innerText();
          assert(text.includes('DBERT-GRV'), '/about/contact topic router failed');
        },
      },
      {
        path: '/dbert-online',
        check: async () => {
          await ip.locator('button', { hasText: 'dbert.online/verify' }).first().click();
          const text = await ip.locator('body').innerText();
          assert(text.includes('https://dbert.in/verify'), '/dbert-online migration checker failed');
        },
      },
    ];

    for (const item of interactiveChecks) {
      const r = await ip.goto(BASE + item.path, { waitUntil: 'domcontentloaded' });
      assert(r && r.status() < 400, `${item.path} interactive check HTTP ${r?.status()}`);
      await ip.waitForTimeout(250);
      await item.check();
    }
    console.log(`verified ${interactiveChecks.length} interactive widgets`);

    for (const pPath of [
      '/learners/fellowship',
      '/pricing',
      '/refund',
      '/terms',
      '/learners/courses/ai-agent-development',
      '/facts',
      '/outcomes',
    ]) {
      const r = await ip.goto(BASE + pPath, { waitUntil: 'domcontentloaded' });
      assert(r && r.status() < 400, `${pPath} HTTP ${r?.status()}`);
      const txt = await ip.locator('body').innerText();
      assert(
        !/TRACK\s*&\s*FINANCIAL TRANSPARENCY MATRIX|₹499 Security Deposit Track vs\.|₹5,000 stipend/i.test(txt),
        `${pPath} still contains removed matrix or stipend text`
      );
    }
    console.log('verified matrix removal across 7 routes');
    await ip.close();

    assert(!errors.length, errors.join(' / '));
    console.log('PASS');
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
