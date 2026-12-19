// Run from design/ after the one-time Playwright setup in README.md.
const assert = require('node:assert/strict');
const { join } = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

const url = pathToFileURL(join(__dirname, 'trace-android-test.html')).href;
const sizes = [[320, 568], [360, 640], [390, 844], [412, 915], [568, 320], [844, 390], [1200, 1024]];

async function check(browser, width, height) {
  const phone = width < 1000;
  const page = await browser.newPage({
    viewport: { width, height }, hasTouch: phone, isMobile: phone, reducedMotion: 'reduce',
    locale: 'en-US', timezoneId: 'Asia/Kolkata', offline: true,
  });
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('request', req => {
    if (/^https?:/.test(req.url())) errors.push('Unexpected network request');
  });
  page.setDefaultTimeout(5000);
  const first = selector => page.locator(selector).first();
  const click = selector => first(selector).click();
  const flow = key => click(`[data-flow="${key}"]`);
  const tab = name => click(`[data-tab="${name}"]`);
  const capture = async name => {
    assert(await page.evaluate(() => [...document.querySelectorAll('.screen, .scroll')]
      .every(el => el.scrollWidth <= el.clientWidth + 1)), name + ' horizontal overflow');
    if (width === 390 && process.argv.includes('--screenshots')) {
      await page.screenshot({ path: join(__dirname, 'reference', name + '.png') });
    }
  };

  try {
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('.phone').count(), phone ? 1 : 2);
    assert.equal(await first('.bar').isVisible(), !phone);
    if (phone) assert.equal(await first('.screen').evaluate(el => el.getBoundingClientRect().top), 0);
    await capture('welcome');

    // Exercise the cut-off independently of the frozen feed's exact mix.
    const counts = await page.evaluate(() => [0, 1, 7, 8, 9].map(n => {
      const items = Array.from({ length: n + 10 }, (_, i) =>
        ({ cat: 'AI', day: i < n ? editionDay : '2000-01-01', ts: i }));
      return topicStories('AI', items).length;
    }));
    assert.deepEqual(counts, [8, 9, 15, 8, 9]);

    await flow('signin');
    await flow('confirm');
    await click('[data-value="AI"]');
    await flow('apply');
    await flow('apply');
    await flow('apply');
    await capture('editorial');
    await click('.feature .save');
    await click('.feature .open');
    await capture('reader');
    await click('[data-action="sources"]');
    assert(await first('.sheet .credit').isVisible());
    await click('[data-action="close"]');
    await click('[data-action="back"]');
    await tab('Saved');
    assert(await first('.cell .marked').isVisible());
    await tab('Explore');
    await capture('explore');
    await click('[data-lane="Design"]');
    assert.equal(await first('section').locator('.older').count(), 1);
    await click('[data-lane="AI"]');
    assert.equal(await page.locator('.older').count(), 0);
    await tab('Profile');
    await capture('profile');
    if (phone) assert(await first('.profile #directions').isVisible());
    await click('#directions [data-mode="1"]');
    await tab('Home');
    await capture('immersive');
    assert(await first('.deck .marked').isVisible());
    const heights = await page.locator('.deck .open').evaluateAll(els => els.map(el => el.clientHeight));
    assert(heights.length > 1 && Math.min(...heights) > 0);
    await page.locator('.storyPages').evaluate(el => { el.scrollTop = el.clientHeight; });
    await page.waitForFunction(() => !document.querySelectorAll('.deck')[1].inert);
    await click('.deck:not([inert]) .controls .primary');
    await click('[data-action="back"]');

    await page.reload();
    await flow('guest');
    await tab('Profile');
    if (phone) {
      await click('#directions [data-mode="1"]');
      await click('#tools summary');
      await first('#hide').scrollIntoViewIfNeeded();
      const scroll = () => first('.profile').evaluate(el => el.scrollTop);
      const before = await scroll();
      await click('#hide');
      assert.equal(await scroll(), before);
      await click('#bigger');
      assert.equal(await first('#example').inputValue(), '');
      await page.selectOption('#example', '10');
      assert.equal(await first('.deck:not([inert])').getAttribute('data-story'), '10');
      assert.equal(await page.locator('.deck img').count(), 0);
      assert(await first('.large .deck:not([inert]) .primary').isVisible());
    }
    assert.deepEqual(errors, []);
    console.log(`${width}×${height} passed, ${heights.length} cards`);
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch();
  try {
    for (const [width, height] of sizes) await check(browser, width, height);
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
