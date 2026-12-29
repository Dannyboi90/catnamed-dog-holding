import { expect, test } from '@playwright/test';
import { expectNoHorizontalOverflow } from './helpers';

// Each check here guards something the 29 December 2026 site review found and fixed.

const editions = ['', 'ar/', 'es/', 'fr/', 'it/', 'pt/', 'cs/', 'hi/', 'ur/', 'ru/', 'tr/', 'zh-hans/', 'zh-hant/', 'ja/', 'ko/', 'de/', 'fa/', 'la/', 'eo/', 'tok/'];

for (const width of [320, 390, 768, 1280]) {
  test(`the studio shares the site header in every edition at ${width}`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.setViewportSize({ width, height: 800 });
    for (const edition of editions) {
      await page.goto(`/${edition}build-with-dog/`, { waitUntil: 'domcontentloaded' });
      await expect(page.locator('header')).toHaveCount(1);
      await expect(page.locator('header nav')).toHaveCount(1);
      for (const id of ['homeNav', 'paintNav', 'worldNav', 'music']) {
        const control = page.locator('#' + id);
        const box = (await control.boundingBox())!;
        expect(box.x, edition + id).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width, edition + id).toBeLessThanOrEqual(width);
        expect(await control.evaluate(element => element.scrollWidth <= element.clientWidth + 1), edition + id).toBe(true);
      }
      await expectNoHorizontalOverflow(page);
    }
  });
}

test('the studio switch, music, menu and language all work from the page', async ({ page }) => {
  await page.goto('/paint-with-dog/');
  await expect(page.locator('#homeNav')).toHaveAttribute('aria-current', 'page');
  await page.locator('#paintNav').click();
  await expect(page.locator('#paint')).toBeVisible();
  await page.locator('#worldNav').click();
  await expect(page).toHaveURL(/\/build-with-dog\/$/);
  await expect(page.locator('#world')).toBeVisible();
  await page.locator('#music').click();
  await expect(page.locator('#musicPanel')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#musicPanel')).toBeHidden();
  const play = page.locator('header [data-cnd-group=play]');
  await play.locator('summary').click();
  await expect(play.locator('a').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await page.locator('#languages').selectOption('de');
  await expect(page).toHaveURL(/\/de\/build-with-dog\/$/);
});

for (const [route, fields] of [
  ['/philosophers/', '.pv2-reflect textarea'],
  ['/public-speaking/', '[data-dsp-script]'],
  ['/salon/', '#postcard-title']
] as const) {
  test(`private text on ${route} is gone after leaving and coming back`, async ({ page }) => {
    await page.goto(route);
    const field = page.locator(fields).first();
    await field.evaluate(element => { for (let up = element.parentElement; up; up = up.parentElement) if (up instanceof HTMLDetailsElement) up.open = true; });
    await field.evaluate(element => {
      (element as HTMLInputElement).value = 'A private thought';
      element.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await page.goto('/dog/');
    await page.goBack();
    await expect(field).toHaveValue('');
    await page.waitForTimeout(500);
    await expect(field).toHaveValue('');
  });
}

for (const width of [768, 1024, 1280]) {
  test(`the footer menu on Inside Dog's Head stays on the page at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const route of ['/inside-dogs-head/hello/', '/inside-dogs-head/numbers/de/', '/inside-dogs-head/agents/ru/', '/inside-dogs-head/basics/ar/']) {
      await page.goto(route);
      const outside = await page.locator('footer a').evaluateAll(links => links.filter(link => link.checkVisibility()).filter(link => {
        const box = link.getBoundingClientRect();
        return box.left < -1 || box.right > document.documentElement.clientWidth + 1;
      }).map(link => link.textContent));
      expect(outside, route).toEqual([]);
      await expectNoHorizontalOverflow(page);
    }
  });
}

for (const [name, spans, verdict] of [
  ['wide', [60, 62, 70], 0], ['narrow', [50, 40, 30], 1], ['steady', [45, 50, 55], 2], ['scattered', [15, 50, 90], 3]
] as const) {
  test(`Plate 01 closes with its official record for ${name} readings`, async ({ page }) => {
    await page.goto('/dog/vitruvian/measure/');
    await expect(page.locator('#data .verdict s')).toHaveText('Hold the subject still.');
    for (const span of spans) {
      await page.locator('#span').evaluate((slider, value) => {
        (slider as HTMLInputElement).value = String(value);
        slider.dispatchEvent(new Event('input', { bubbles: true }));
      }, span);
      await page.locator('#mark').click();
    }
    await expect(page.locator('#data .verdict b')).toHaveText([
      'The subject has made herself wider on purpose.',
      'The subject declined to be standardized.',
      'My best estimate is one Dog.',
      'Dog has confiscated the calipers.'
    ][verdict]);
  });
}

for (const route of ['/', '/dog/', '/ar/dog/', '/inside-dogs-head/hello/']) {
  test(`${route} keeps the reader's place when the companions arrive`, async ({ page }) => {
    let arrive = () => {};
    const held = new Promise<void>(resolve => { arrive = resolve; });
    await page.route('**/paw/play.js*', async request => { await held; await request.continue(); });
    await page.goto(route, { waitUntil: 'commit' });
    await page.waitForFunction(() => document.body && document.documentElement.scrollHeight > innerHeight + 350);
    await page.evaluate(() => scrollTo({ top: 300, behavior: 'instant' }));
    await page.waitForFunction(() => scrollY > 250);
    arrive();
    await page.waitForFunction(() => document.querySelector('#paw-stage') && document.readyState === 'complete');
    const place = await page.evaluate(() => Math.max(scrollY, document.body.scrollTop));
    expect(Math.abs(place - 300)).toBeLessThanOrEqual(30);
  });
}
