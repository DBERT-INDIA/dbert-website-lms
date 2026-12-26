// Adapted R3 regression & smoke suite for the integrated Next.js homepage at http://127.0.0.1:3100/
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const fs = require('node:fs');
const path = require('node:path');

const BASE = process.argv[2] || 'http://127.0.0.1:3100';
const SHOT_DIR = process.env.R3_SHOT_DIR || '';
const assert = (ok, msg) => {
  if (!ok) throw new Error(msg);
};

const modes = ['Founders & engineers', 'AI & automation', 'Learning at DBERT'];
const projects = [
  ['Gayatri AI', 'Offline tutoring', '/startups/portfolio/gayatri-ai'],
  ['Alkame', 'Exchange time zones', '/startups/portfolio/alkame'],
  ['Dhanvee', 'Monthly repayments', '/startups/portfolio/dhanvee'],
];

(async () => {
  const b = await chromium.launch({
    headless: true,
    ...(process.env.TEST_BROWSER ? { channel: process.env.TEST_BROWSER } : {}),
  });

  try {
    const errors = [];
    for (const width of [1366, 390, 320, 768, 1024, 1440, 1920]) {
      const height = width < 500 ? 844 : width === 768 ? 1024 : width > 1400 ? 960 : 768;
      const p = await b.newPage({
        viewport: { width, height },
        reducedMotion: width === 1366 ? 'no-preference' : 'reduce',
      });
      p.setDefaultTimeout(12000);
      p.on('pageerror', (e) => errors.push(`[${width}] pageerror: ${e.message}`));

      // Block outbound third-party telemetry/ads during automated verification
      await p.route(/^https:\/\/(www\.googletagmanager\.com|pagead2\.googlesyndication\.com|www\.google-analytics\.com)/, (route) =>
        route.abort()
      );

      await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForSelector('#r3-home');

      const read = async (s) => (await p.locator(s).first().textContent())?.trim() || '';
      const click = async (s) => p.locator(s).first().click();
      const attr = async (s, k) => p.locator(s).first().getAttribute(k);

      const pixels = () =>
        p.locator('#silk').evaluate((el) => {
          const ctx = el.getContext('2d');
          const c = ctx.getImageData(0, 0, el.width, el.height).data;
          let v = 0;
          for (let i = 28; i < c.length; i += 132) v = (v * 31 + c[i] + c[i + 3]) >>> 0;
          return v;
        });

      const isFounder = async () =>
        (await attr('[data-aim="founder"]', 'aria-pressed')) === 'true' &&
        (await p.locator('#founding').isVisible()) &&
        (await p.locator('#learning').isHidden()) &&
        (await attr('#programme-link', 'href')) === '/startups' &&
        (await attr('#programmes', 'aria-labelledby')) === 'founder-title';

      assert(await isFounder(), 'founder not first at ' + width);
      assert((await read('#scene-name')) === modes[0], 'first scene mismatch at ' + width);

      const overflowCheck = await p.evaluate(() => ({
        docOverflow: document.documentElement.scrollWidth > window.innerWidth,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        captionRight: document.getElementById('scene-name')?.getBoundingClientRect().right || 0,
        prevLeft: document.getElementById('prev')?.getBoundingClientRect().left || 0,
      }));
      assert(!overflowCheck.docOverflow, `horizontal overflow at ${width}: ${overflowCheck.scrollWidth} > ${overflowCheck.innerWidth}`);
      assert(overflowCheck.captionRight < overflowCheck.prevLeft, `caption collides with prev button at ${width}`);

      if (width === 1366 || width === 390) {
        if (width === 390) {
          assert((await attr('#motion', 'title')) === 'Play animation', 'reduced motion did not start paused on 390');
          await click('#motion');
        }
        const one = await pixels();
        await p.waitForTimeout(450);
        assert(one !== (await pixels()), 'canvas appeared frozen while running at ' + width);

        if (width === 1366) {
          for (const val of [modes[1], modes[2], modes[0]]) {
            await p.waitForFunction((name) => document.getElementById('scene-name')?.textContent === name, val, {
              timeout: 18000,
            });
          }
          console.log('automatic 3-scene sequence confirmed on 1366');
        }

        await click('#motion');
        const stop = await pixels();
        await p.waitForTimeout(450);
        assert(stop === (await pixels()), 'pause failed at ' + width);

        await click('#next');
        assert((await read('#scene-name')) === modes[1], 'next failed');
        await click('#next');
        assert((await read('#scene-name')) === modes[2], 'D mark scene failed');
        await click('#prev');
        assert((await read('#scene-name')) === modes[1], 'previous failed');

        await p.emulateMedia({ reducedMotion: 'reduce' });
        await p.waitForTimeout(170);

        await click('[data-learn]');
        assert(await p.locator('#learning').isVisible(), 'direct learner card did not open learning panel');
        await click('[data-track="accelerate"]');
        await p.selectOption('#subject', 'python-automation');
        assert(
          (await attr('#programme-link', 'href')) === '/learners/accelerate/python-automation',
          'wrong accelerate subject href'
        );

        await click('[data-founder]');
        assert(await isFounder(), 'Build a product card did not switch back to founder');

        await click('details summary');
        await p.fill('#who', 'First users');
        await p.fill('#need', 'Example need');
        await p.fill('#test', 'Test action');
        await click('[data-aim="learner"]');
        await click('[data-aim="founder"]');
        assert((await p.inputValue('#who')) === 'First users', 'lost brief state across switch');

        for (const n of [1, 2, 0]) {
          await click(`[data-project="${n}"]`);
          const [name, caption, href] = projects[n];
          assert(
            (await read('#ventures [role="img"] > span')) === name &&
              (await read('#ventures [role="img"] > span:last-of-type')) === caption &&
              (await attr('#story a', 'href')) === href &&
              ((await attr('#ventures [role="img"]', 'aria-label')) || '').startsWith(name),
            'project mismatch ' + name
          );
        }

        if (SHOT_DIR) {
          fs.mkdirSync(SHOT_DIR, { recursive: true });
          await p.evaluate(() => window.scrollTo(0, 0));
          await p.waitForTimeout(250);
          await p.screenshot({ path: path.join(SHOT_DIR, `r3-hero-${width}.png`) });
          await p.locator('#programmes').scrollIntoViewIfNeeded();
          await p.waitForTimeout(250);
          await p.screenshot({ path: path.join(SHOT_DIR, `r3-programmes-${width}.png`) });
        }
      }

      await p.close();
      console.log('checked', width);
    }

    // Script-disabled fallback check
    const noJsPage = await b.newPage({ javaScriptEnabled: false, viewport: { width: 1280, height: 780 } });
    await noJsPage.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    const hasBackupSvg = (await noJsPage.locator('#hero-stage svg path').count()) > 0;
    const hasFounderVisible = await noJsPage.locator('#founding').isVisible();
    const hasDiagram = (await noJsPage.locator('#diagram path').count()) > 0;
    const hasAdSenseMeta = await noJsPage.evaluate(() =>
      Boolean(
        document.querySelector('meta[name="google-adsense-account"][content="ca-pub-5714066818023852"]')
      )
    );
    const hasAdSenseScriptOnHome = await noJsPage.evaluate(() =>
      Boolean(
        document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')
      )
    );
    const hasNoIndex = await noJsPage.evaluate(() =>
      Boolean(document.querySelector('meta[name="robots"][content*="noindex"]'))
    );

    assert(hasBackupSvg, 'script-free D silhouette missing');
    assert(hasFounderVisible, 'script-free founder panel hidden');
    assert(hasDiagram, 'script-free project artwork missing');
    assert(hasAdSenseMeta, 'AdSense account meta tag missing from SSR <head>');
    assert(!hasAdSenseScriptOnHome, 'AdSense script leaked onto non-allowlisted homepage');
    assert(!hasNoIndex, 'prototype noindex leaked into production homepage');

    await noJsPage.close();
    console.log('script-free fallback, AdSense meta allowlist, and noindex exclusion verified');
    assert(!errors.length, errors.join(' / '));
    console.log('PASS');
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
