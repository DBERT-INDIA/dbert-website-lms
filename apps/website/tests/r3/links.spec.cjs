// Verifies all 36 track x subject links + Code Review + Studio + Ecosystem links at 1366 and 390.
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const BASE = process.argv[2] || 'http://127.0.0.1:3100';
const assert = (v, msg) => {
  if (!v) throw new Error(msg);
};

(async () => {
  const b = await chromium.launch({
    headless: true,
    ...(process.env.TEST_BROWSER ? { channel: process.env.TEST_BROWSER } : {}),
  });

  try {
    for (const [width, height] of [
      [1366, 768],
      [390, 844],
    ]) {
      const p = await b.newPage({ viewport: { width, height }, reducedMotion: 'no-preference' });
      const errors = [];
      p.on('pageerror', (e) => errors.push(e.message));
      await p.route(/^https:\/\/(www\.googletagmanager\.com|pagead2\.googlesyndication\.com|www\.google-analytics\.com)/, (route) =>
        route.abort()
      );
      p.setDefaultTimeout(10000);

      await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForTimeout(500);

      // Verify in-page anchor targets exist
      const invalidAnchors = await p.evaluate(() =>
        [...document.querySelectorAll('#r3-home a[href^="#"]')]
          .filter((a) => document.querySelectorAll(a.hash).length !== 1)
          .map((a) => a.getAttribute('href'))
      );
      assert(!invalidAnchors.length, 'invalid hash anchors: ' + invalidAnchors.join(', '));

      // Verify scroll reveals unlock all sections cleanly
      await p.evaluate(async () => {
        const step = (y) =>
          new Promise((resolve) => {
            window.scrollTo({ top: y, behavior: 'instant' });
            requestAnimationFrame(() => requestAnimationFrame(resolve));
          });
        for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight * 0.48) {
          await step(y);
        }
      });
      await p.waitForTimeout(900);

      const invisible = await p.evaluate(() =>
        Array.from(document.querySelectorAll('#r3-home h2, #r3-home [id="story"], #r3-home [id="step"]')).filter(
          (el) => el.getClientRects().length && Number(getComputedStyle(el).opacity) < 0.9
        ).length
      );
      assert(invisible === 0, 'some scrolled elements remained invisible');

      // Verify 36 track x subject links + HTTP 200 status on server
      await p.locator('[data-aim="learner"]').first().click();
      const verifiedUrls = new Set();
      for (const t of ['launchpad', 'accelerate', 'fellowship']) {
        await p.locator(`[data-track="${t}"]`).first().click();
        const vals = await p.evaluate(() => Array.from(document.querySelectorAll('#subject option'), (o) => o.value));
        for (const val of vals) {
          await p.selectOption('#subject', val);
          const link = await p.locator('#programme-link').getAttribute('href');
          const expected = '/learners/' + (val && t === 'fellowship' ? 'courses' : t) + (val ? '/' + val : '');
          assert(link === expected, `${link} mismatch ${expected}`);
          verifiedUrls.add(link);
        }
      }
      assert(verifiedUrls.size === 36, `expected 36 unique learner URLs, got ${verifiedUrls.size}`);

      // Verify all unique internal links on #r3-home return HTTP < 400
      const internalHrefs = await p.evaluate(() =>
        Array.from(
          new Set(
            [...document.querySelectorAll('#r3-home a[href^="/"]')]
              .map((a) => a.getAttribute('href'))
              .filter(Boolean)
          )
        )
      );
      for (const href of [...verifiedUrls, ...internalHrefs]) {
        const res = await p.request.get(BASE + href);
        assert(res.status() < 400, `dead internal route ${href} returned ${res.status()}`);
      }

      assert(!errors.length, errors.join(' / '));
      console.log(`36 learner URLs + ${internalHrefs.length} homepage internal links verified HTTP 200 at ${width}`);
      await p.close();
    }
    console.log('PASS');
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
