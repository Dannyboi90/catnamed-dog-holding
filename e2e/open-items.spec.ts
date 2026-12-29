import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

// Each check here guards something still open after the 29 December 2026 site review, fixed on 30 December.

const editions = ['', 'ar/', 'es/', 'fr/', 'it/', 'pt/', 'cs/', 'hi/', 'ur/', 'ru/', 'tr/', 'zh-hans/', 'zh-hant/', 'ja/', 'ko/', 'de/', 'fa/', 'la/', 'eo/', 'tok/'];

// A one-pixel lossless WebP, for engines that can't write one themselves.
const tinyWebp = Buffer.from('UklGRhoAAABXRUJQVlA4TA0AAAAvAAAAEAcQERGIiP4HAA==', 'base64');

for (const edition of ['', 'ar/', 'ja/']) {
  test(`the ${edition || 'English '}Salon refuses a photo that was cut short and takes a whole one`, async ({ page }) => {
    test.setTimeout(90_000);
    await page.goto(`/${edition}salon/`);
    // A synthetic striped picture. No visitor photo is involved.
    const encoded = await page.evaluate(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 600; canvas.height = 800;
      const brush = canvas.getContext('2d')!;
      for (let row = 0; row < 800; row += 4) { brush.fillStyle = `hsl(${row % 360} 70% ${30 + row % 50}%)`; brush.fillRect(0, row, 600, 4); }
      return { png: canvas.toDataURL('image/png').split(',')[1], jpeg: canvas.toDataURL('image/jpeg', .9).split(',')[1] };
    });
    const png = Buffer.from(encoded.png, 'base64'), jpeg = Buffer.from(encoded.jpeg, 'base64');
    const extra = Buffer.from('extra data some phones add after the picture');
    const choose = async (name: string, mimeType: string, buffer: Buffer) => {
      await page.locator('#photo').setInputFiles([]);
      await page.evaluate(() => { document.getElementById('status')!.textContent = ''; });
      await page.locator('#photo').setInputFiles({ name, mimeType, buffer });
      await expect(page.locator('#status')).not.toHaveText('');
      return page.locator('#status').textContent();
    };
    const ready = await choose('whole.png', 'image/png', png);
    expect(await choose('whole.jpg', 'image/jpeg', jpeg), 'whole JPEG').toBe(ready);
    expect(await choose('phone.jpg', 'image/jpeg', Buffer.concat([jpeg, extra])), 'JPEG with extra data').toBe(ready);
    expect(await choose('extra.png', 'image/png', Buffer.concat([png, extra])), 'PNG with extra data').toBe(ready);
    expect(await choose('whole.webp', 'image/webp', tinyWebp), 'whole WebP').toBe(ready);
    const refused = await choose('not-a-picture.png', 'image/png', Buffer.from('not a picture'));
    expect(refused).not.toBe(ready);
    for (const share of [.3, .6, .95]) {
      expect(await choose('cut.png', 'image/png', png.subarray(0, Math.floor(png.length * share))), `PNG cut at ${share}`).toBe(refused);
      expect(await choose('cut.jpg', 'image/jpeg', jpeg.subarray(0, Math.floor(jpeg.length * share))), `JPEG cut at ${share}`).toBe(refused);
    }
    expect(await choose('cut.webp', 'image/webp', tinyWebp.subarray(0, tinyWebp.length - 6)), 'WebP cut short').toBe(refused);
    // After a refusal the mirror takes a good photo again.
    expect(await choose('again.jpg', 'image/jpeg', jpeg)).toBe(ready);
  });
}

test('the notebook counts one thing as one thing', async ({ page }) => {
  test.setTimeout(120_000);
  const single: Record<string, RegExp> = { '': /1 tip$/, 'es/': /1 punta$/, 'fr/': /1 extrémité$/, 'it/': /1 punta$/, 'pt/': /1 ponta$/, 'de/': /1 Spitze$/, 'la/': /1 apex$/, 'eo/': /1 fino$/ };
  for (const [edition, wording] of Object.entries(single)) {
    await page.goto(`/${edition}dog/vitruvian/measure/#plate-08`);
    const plate = page.locator('button, a').filter({ hasText: /^\s*0?8\b/ }).first();
    await plate.click();
    await page.locator('#level').evaluate((slider: HTMLInputElement) => { slider.value = '0'; slider.dispatchEvent(new Event('input', { bubbles: true })); });
    await expect.poll(() => page.locator('#level').evaluate(slider => slider.getAttribute('aria-valuetext') || slider.parentElement!.textContent!.trim()), { message: edition || 'en' }).toMatch(wording);
  }
});

// The older accessibility checks only looked at light pages with folded sections closed. Unreadable dark-mode text hid behind that.
const kinds = ['/', '/ar/', '/dog/', '/dog/anatomy/', '/dog/vitruvian/measure/', '/inside-dogs-head/', '/inside-dogs-head/hello/', '/inside-dogs-head/basics/', '/inside-dogs-head/numbers/', '/inside-dogs-head/math/', '/inside-dogs-head/meaning/', '/inside-dogs-head/manners/', '/inside-dogs-head/agents/', '/inside-dogs-head/pictures/', '/language-lab/', '/translations/', '/companions/', '/paint-with-dog/', '/build-with-dog/', '/salon/', '/philosophers/', '/negotiation/', '/public-speaking/', '/night-watch/', '/ja/night-watch/'];
for (const colorScheme of ['light', 'dark'] as const) {
  test(`every kind of page passes the automated accessibility checks in ${colorScheme} mode with its folded sections open`, async ({ page }) => {
    test.setTimeout(240_000);
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    const found: string[] = [];
    for (const kind of kinds) {
      await page.goto(kind, { waitUntil: 'networkidle' });
      await page.evaluate(() => { for (const section of document.querySelectorAll<HTMLDetailsElement>('main details')) section.open = true; });
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      for (const violation of result.violations) found.push(`${kind} ${violation.id}: ${violation.nodes.map(node => node.target.join(' ')).slice(0, 4).join(', ')}`);
    }
    expect(found).toEqual([]);
  });
}

test('every Salon edition opens without errors after the photo check was added', async ({ page }) => {
  test.setTimeout(120_000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const edition of editions) {
    await page.goto(`/${edition}salon/`);
    await expect(page.locator('#styles button'), edition).toHaveCount(36);
  }
  expect(errors).toEqual([]);
});
