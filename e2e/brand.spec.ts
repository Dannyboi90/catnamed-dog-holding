import { expect, test } from '@playwright/test';
import { expectNoHorizontalOverflow } from './helpers';

const editions = ['', 'ar/', 'es/', 'fr/', 'it/', 'pt/', 'cs/', 'hi/', 'ur/', 'ru/', 'tr/', 'zh-hans/', 'zh-hant/', 'ja/', 'ko/', 'de/', 'fa/', 'la/', 'eo/', 'tok/'];
const pages = [
  // The studio header is ivory like every other page, so it uses the light wordmark too.
  { route: 'paint-with-dog/', logo: '#logo', asset: '/field/light.svg' },
  { route: 'build-with-dog/', logo: '#logo', asset: '/field/light.svg' },
  { route: 'salon/', logo: '.learning-brand', asset: '/field/light.svg' },
  // The learning-room brand layer gives all four rooms an ivory header, so each uses the light wordmark.
  { route: 'philosophers/', logo: '.learning-brand', asset: '/field/light.svg' },
  { route: 'negotiation/', logo: '.learning-brand', asset: '/field/light.svg' },
  { route: 'public-speaking/', logo: '.learning-brand', asset: '/field/light.svg' }
];

for (const { route, logo, asset } of pages) {
  test(`${route} shows the Dog wordmark in every edition`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 320, height: 700 });
    for (const edition of editions) {
      await page.goto('/' + edition + route, { waitUntil: 'domcontentloaded' });
      const brand = page.locator('header ' + logo).first();
      await expect(brand).toHaveCSS('background-image', new RegExp(asset.replace('.', '\\.')));
      await expect(brand).toHaveAccessibleName(/catnamed\.dog/);
      await expect(brand).toHaveAttribute('href', edition ? new RegExp('/' + edition + '$') : /^(https:\/\/catnamed\.dog)?\/$/);
      const box = (await brand.boundingBox())!;
      expect(box.height, edition + route).toBeGreaterThanOrEqual(44);
      expect(box.width, edition + route).toBeGreaterThanOrEqual(44);
      expect(box.x, edition + route).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, edition + route).toBeLessThanOrEqual(320);
      await expectNoHorizontalOverflow(page);
    }
  });
}

test('the wordmark falls back to readable text in forced colors', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Forced colors emulation is a Chromium check.');
  await page.emulateMedia({ forcedColors: 'active' });
  for (const [route, logo] of [['/paint-with-dog/', '#logo'], ['/salon/', '.learning-brand']]) {
    await page.goto(route);
    const brand = page.locator('header ' + logo).first();
    await expect(brand).toHaveCSS('background-image', 'none');
    await expect(brand).toHaveCSS('text-indent', '0px');
    expect((await brand.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
});
