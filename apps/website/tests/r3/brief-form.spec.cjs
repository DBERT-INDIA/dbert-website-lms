// Verifies FounderBriefForm local Copy Brief privacy + POST /api/startups/register contract.
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const BASE = process.argv[2] || 'http://127.0.0.1:3100';
const assert = (ok, msg) => {
  if (!ok) throw new Error(msg);
};

(async () => {
  const b = await chromium.launch({
    headless: true,
    ...(process.env.TEST_BROWSER ? { channel: process.env.TEST_BROWSER } : {}),
  });

  try {
    const p = await b.newPage({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' });
    const outboundTracking = [];
    const registerPayloads = [];

    await p.route(/^https:\/\/(www\.googletagmanager\.com|pagead2\.googlesyndication\.com|www\.google-analytics\.com)/, (route) => {
      outboundTracking.push(route.request().url());
      return route.abort();
    });

    await p.route('**/api/startups/register', async (route) => {
      const req = route.request();
      registerPayloads.push(JSON.parse(req.postData() || '{}'));
      await route.fulfill({
        status: 201,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, id: 'pilot_test_startup_001' }),
      });
    });

    await p.goto(BASE + '/', { waitUntil: 'domcontentloaded' });
    await p.locator('#founding details summary').click();

    // 1. Copy brief must work strictly offline with zero /api/startups/register requests
    await p.fill('#who', 'Clinic receptionists');
    await p.fill('#need', 'Manual patient follow-up spreadsheets');
    await p.fill('#test', 'Automated reminder workflow for one clinic');
    await p.click('#copy');

    const previewVal = await p.inputValue('#result');
    assert(previewVal.includes('First users — Clinic receptionists'), 'Copy brief preview missing');
    assert(registerPayloads.length === 0, 'Copy brief triggered unexpected API submission');

    // 2. Submitting without consent or contact details must block submission
    await p.click('#brief-submit');
    assert(registerPayloads.length === 0, 'Submitted without required founder fields');
    assert((await p.locator('#status').textContent()).includes('startup name'), 'Missing validation status message');

    // 3. Complete DB fields + consent and submit
    await p.fill('#brief-startup', 'ClinicPulse');
    await p.fill('#brief-founder', 'Test Founder');
    await p.fill('#brief-email', 'founder@example.com');
    await p.fill('#brief-phone', '+919876543210');
    await p.fill('#brief-city', 'Delhi NCR');
    await p.check('#brief-consent');
    await p.click('#brief-submit');

    await p.waitForFunction(() => (document.getElementById('status')?.textContent || '').includes('pilot_test_startup_001'));
    assert(registerPayloads.length === 1, 'Expected 1 POST to /api/startups/register');
    const sent = registerPayloads[0];
    assert(sent.startupName === 'ClinicPulse', 'startupName mismatch');
    assert(sent.description.includes('Clinic receptionists'), 'description missing first-users prompt');
    assert(sent.challengeStmt.includes('Manual patient follow-up spreadsheets'), 'challengeStmt missing need prompt');
    assert(sent.consent === true, 'consent flag not sent');

    // Ensure zero PII leaked in blocked tracking URLs
    for (const url of outboundTracking) {
      assert(!url.includes('ClinicPulse') && !url.includes('founder@example.com'), 'PII leaked into tracking URL: ' + url);
    }

    console.log('Copy brief privacy + /api/startups/register payload verified');
    console.log('PASS');
  } finally {
    await b.close();
  }
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
