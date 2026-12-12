/* Run against the local public build with an installed playwright-core module. */
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const root = path.resolve(__dirname, '..');
  const output = path.join(root, 'artifacts');
  fs.mkdirSync(output, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true,
  });
  const base = process.env.SITE_URL || 'http://127.0.0.1:4173';
  const errors = [];
  const results = [];
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  page.on('pageerror', error => errors.push(error.message));

  // Render a real share image so social crawlers do not depend on SVG support.
  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(`<!doctype html><html lang="ko"><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;width:1200px;height:630px;background:#f4f4f1;color:#20201e;font-family:"Malgun Gothic",sans-serif;padding:65px 75px;position:relative;overflow:hidden}.label{font-size:17px;letter-spacing:4px;color:#64645f}.title{font-size:85px;letter-spacing:-6px;line-height:1.3;margin:60px 0 0;font-weight:700}.title b{font-weight:900}.footer{position:absolute;left:75px;right:75px;bottom:50px;border-top:1px solid #bdbdb4;padding-top:24px;display:flex;justify-content:space-between;font-size:24px}.name{font-weight:800}.mark{position:absolute;right:55px;top:100px;font-size:220px;color:#e4e4dd;font-weight:900;z-index:0}.copy{position:relative;z-index:1}</style><div class="mark">∑</div><div class="copy"><div class="label">HOONMATH · MATHEMATICS</div><div class="title">생각의 깊이를<br><b>더하다.</b></div></div><div class="footer"><span class="name">최서훈 수학</span><span>목동 예섬학원 · 고등수학</span></div></html>`);
  await page.screenshot({ path: path.join(root, 'assets/images/og-image.png') });

  for (const width of [320, 360, 375, 390, 430, 600, 768, 800, 801, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto(base, { waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
    await page.evaluate(() => document.fonts.ready);
    const dimensions = await page.evaluate(() => ({ viewport: innerWidth, body: document.body.scrollWidth, document: document.documentElement.scrollWidth }));
    assert.ok(dimensions.body <= width + 1 && dimensions.document <= width + 1, `Horizontal overflow at ${width}: ${JSON.stringify(dimensions)}`);
    assert.equal(await page.locator('h1').count(), 1);
    assert.ok(await page.locator('.portrait').evaluate(img => img.complete && img.naturalWidth > 0));
    if (width <= 800) {
      const menu = page.getByRole('button', { name: '메뉴', exact: true });
      await menu.click();
      assert.equal(await menu.getAttribute('aria-expanded'), 'true');
      const menuBounds = await page.locator('#main-nav').boundingBox();
      assert.ok(menuBounds.x >= 0 && menuBounds.x + menuBounds.width <= width + 1);
      await page.locator('#main-nav a[href="#materials"]').click();
      assert.equal(await menu.getAttribute('aria-expanded'), 'false');
    }
    await page.getByRole('button', { name: '수능 학습', exact: true }).click();
    assert.equal(await page.locator('.material:visible').count(), 2);
    await page.locator('.material:visible [data-lightbox]').first().click();
    assert.equal(await page.locator('dialog').evaluate(el => el.open), true);
    await page.getByRole('button', { name: '다음 교재', exact: true }).click();
    assert.match(await page.locator('#lightbox-caption').textContent(), /기출백서/);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('dialog').evaluate(el => el.open), false);
    await page.getByRole('button', { name: '전체', exact: true }).click();
    assert.equal(await page.locator('.material:visible').count(), 6);
    await page.locator('summary').first().click();
    assert.equal(await page.locator('details').first().evaluate(el => el.open), true);
    assert.equal(await page.locator('a[href="tel:01071856712"]').count() >= 1, true);
    await page.evaluate(() => { window.scrollTo({top: 0, behavior: 'instant'}); });
    if ([390, 1440].includes(width)) await page.screenshot({ path: path.join(output, `homepage-${width}.png`), fullPage: true });
    results.push({ width, overflow: false, menu: width <= 800 ? 'passed' : 'desktop', gallery: 'passed', faq: 'passed' });
  }

  const internalLinks = await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.getAttribute('href')));
  for (const link of internalLinks) assert.ok(await page.locator(link).count() > 0, `Missing section ${link}`);
  for (const resource of ['/robots.txt', '/sitemap.xml', '/assets/images/choi-seohoon.webp', '/assets/favicon.svg']) {
    assert.equal((await page.request.get(base + resource)).status(), 200, resource);
  }
  const structured = await page.locator('script[type="application/ld+json"]').textContent();
  assert.equal(JSON.parse(structured)['@graph'][2].name, '최서훈');
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute('href'), 'https://hoonmath.github.io/');
  assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'), 'index, follow, max-image-preview:large');
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    assert.equal((await page.goto(base + '/student/')).status(), 200);
    assert.match(await page.locator('meta[name="robots"]').getAttribute('content'), /noindex/);
    assert.equal(await page.locator('form,input[type="password"]').count(), 0, 'Unconnected portal must not collect credentials');
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
    if (width === 390) await page.screenshot({ path: path.join(output, 'student-390.png'), fullPage: true });
  }
  const noJsContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const noJsPage = await noJsContext.newPage();
  await noJsPage.goto(base);
  assert.equal(await noJsPage.locator('.material:visible').count(), 6);
  assert.ok(await noJsPage.locator('#main-nav').isVisible());
  assert.ok(await noJsPage.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await noJsContext.close();
  assert.deepEqual(errors, [], 'Browser exceptions');
  fs.writeFileSync(path.join(output, 'checks.json'), JSON.stringify({ results, studentPage: 'passed', seo: 'passed', withoutJavaScript: 'passed', browserErrors: errors }, null, 2));
  console.log(JSON.stringify({ results, studentPage: 'passed', seo: 'passed', withoutJavaScript: 'passed', browserErrors: errors }, null, 2));
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
