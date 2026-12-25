// Verifies WCAG contrast inside #r3-home across both Daylight and Nightlight ColorMode states.
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const BASE = process.argv[2] || 'http://127.0.0.1:3100';

(async () => {
  const b = await chromium.launch({
    headless: true,
    ...(process.env.TEST_BROWSER ? { channel: process.env.TEST_BROWSER } : {}),
  });

  try {
    const errors = [];
    for (const [width, height, colorMode] of [
      [1366, 768, 'daylight'],
      [390, 844, 'nightlight'],
      [1440, 900, 'nightlight'],
      [375, 812, 'daylight'],
    ]) {
      const p = await b.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
      p.on('pageerror', (e) => errors.push(e.message));
      await p.route(/^https:\/\/(www\.googletagmanager\.com|pagead2\.googlesyndication\.com|www\.google-analytics\.com)/, (route) =>
        route.abort()
      );

      await p.addInitScript((mode) => {
        try {
          window.localStorage.setItem('dbert_color_mode', mode);
        } catch {}
      }, colorMode);

      await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
      await p.evaluate(() => document.fonts.ready);
      await p.waitForSelector('#r3-home');
      await p.addStyleTag({
        content:
          '#r3-home *{ -webkit-text-fill-color:transparent!important } #r3-home *::placeholder{ -webkit-text-fill-color:transparent!important }',
      });

      for (const state of ['learner', 'founder']) {
        await p.evaluate((st) => {
          if (st === 'learner') document.querySelector('[data-aim="learner"]').click();
          if (st === 'founder') {
            document.querySelector('[data-aim="founder"]').click();
            const d = document.querySelector('#founding details');
            if (d) d.open = true;
            document.querySelector('#advance')?.click();
            document.querySelector('[data-project="1"]')?.click();
          }
          window.scrollTo(0, 0);
        }, state);

        await p.waitForTimeout(150);
        const img = await p.screenshot({ type: 'png', fullPage: true });
        const score = await p.evaluate(async ({ base }) => {
          const i = new Image();
          i.src = 'data:image/png;base64,' + base;
          await i.decode();
          const c = document.createElement('canvas');
          c.width = i.width;
          c.height = i.height;
          const ct = c.getContext('2d');
          ct.drawImage(i, 0, 0);
          const buf = ct.getImageData(0, 0, i.width, i.height).data;
          const lum = (rgb) =>
            rgb
              .slice(0, 3)
              .map((n) => n / 255)
              .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
              .reduce((m, v, j) => m + [0.2126, 0.7152, 0.0722][j] * v, 0.05);

          const root = document.getElementById('r3-home');
          const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
          const checks = [];
          let node;

          function check(el, txt, r, color) {
            if (r.width < 2 || r.height < 1 || r.y < 0) return;
            const matches = color.match(/\d+/g);
            if (!matches) return;
            const fg = lum(matches.map(Number));
            let worst = 50;
            let wbg = null;
            for (const yy of [0.33, 0.5, 0.67]) {
              for (const xx of [0.11, 0.24, 0.41, 0.53, 0.67, 0.82, 0.93]) {
                const x = Math.floor(r.x + r.width * xx);
                const y = Math.floor(r.y + r.height * yy);
                if (x < 0 || y < 0 || x >= i.width || y >= i.height) continue;
                const j = (y * i.width + x) * 4;
                const bg = [buf[j], buf[j + 1], buf[j + 2]];
                const L = lum(bg);
                const ratio = Math.max(L, fg) / Math.min(L, fg);
                if (ratio < worst) {
                  worst = ratio;
                  wbg = bg;
                }
              }
            }
            if (worst < 49) checks.push([+worst.toFixed(2), txt.trim().slice(0, 28), color, wbg]);
          }

          while ((node = walker.nextNode())) {
            const el = node.parentElement;
            const txt = node.textContent || '';
            if (!txt.trim() || el.closest('script,style,svg,select,option,textarea') || !el.getClientRects().length) continue;
            const r = document.createRange();
            r.selectNodeContents(node);
            for (const rect of r.getClientRects()) check(el, txt, rect, getComputedStyle(el).color);
          }

          for (const el of root.querySelectorAll('input:not([type="checkbox"]),select,textarea')) {
            if (el.getClientRects().length) {
              check(
                el,
                el.placeholder || 'selector',
                el.getBoundingClientRect(),
                getComputedStyle(el, el.placeholder ? '::placeholder' : null).color
              );
            }
          }

          const sorted = [...checks].sort((a, b) => a[0] - b[0]);
          return {
            count: checks.length,
            low: checks.filter((x) => x[0] < 4.5).slice(0, 8),
            min: sorted[0] || [21, 'none'],
          };
        }, { base: img.toString('base64') });

        console.log(width, colorMode, state, score.count, score.min[0], score.min[1], JSON.stringify(score.low));
        if (score.low.length) errors.push(`contrast failure on ${width} ${colorMode} ${state}`);
      }

      await p.close();
    }

    if (errors.length) {
      console.error('issues', errors);
      process.exitCode = 1;
    } else {
      console.log('PASS');
    }
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
