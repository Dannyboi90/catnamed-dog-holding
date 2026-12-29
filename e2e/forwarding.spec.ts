import { expect, test } from '@playwright/test';
import { locales, newerLocales } from './helpers';

// The Vitruvian Dog is Plate 01 of The Measure of Dog. Its old address must keep working for old links.
for (const locale of [null, ...locales]) {
  test(`${locale ?? 'en'} old Vitruvian address opens The Measure of Dog on Plate 01`, async ({ page }) => {
    const prefix = locale ? `/${locale}` : '';
    await page.goto(`${prefix}/dog/vitruvian/`);
    await expect(page).toHaveURL(`${prefix}/dog/vitruvian/measure/`);
    await expect(page.locator('#shelf button')).toHaveCount(14);
    await expect(page.locator('#shelf button').first()).toHaveClass(/\bnow\b/);
  });
}

for (const locale of newerLocales) {
  test(`${locale} old reading link opens that edition's own notebook`, async ({ page }) => {
    await page.goto(`/dog/vitruvian/?reading=${locale.replace('zh-han', 'zh-Han')}`);
    await expect(page).toHaveURL(`/${locale}/dog/vitruvian/measure/`);
    await expect(page.locator('#shelf button')).toHaveCount(14);
  });
}

test('the old address forwards without scripts, and Back does not trap the visitor', async ({ browser, page }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const plain = await context.newPage();
  await plain.goto('/ar/dog/vitruvian/');
  await expect(plain).toHaveURL('/ar/dog/vitruvian/measure/');
  await context.close();

  await page.goto('/dog/');
  await page.evaluate(() => { location.href = '/dog/vitruvian/'; });
  await expect(page).toHaveURL('/dog/vitruvian/measure/');
  await page.goBack();
  await expect(page).toHaveURL('/dog/');
});
