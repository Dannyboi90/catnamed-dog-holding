import { expect, test, type Page } from '@playwright/test';

async function prepareVisual(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({
    content: '#paw-stage,#paw-error{display:none!important}body:has(#paw-stage)::after{display:none!important}html:has(#paw-stage),body:has(#paw-stage){height:auto!important;overflow:visible!important}'
  });
}

test.beforeEach(async ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Visual baselines are maintained in Chromium.');
});

test('home visual baseline', async ({ page }) => {
  await page.goto('/');
  // Full-page capture must include off-screen lazy photos after new tiles extend the page.
  await page.locator('img[loading="lazy"]').evaluateAll(images =>
    Promise.all(images.map(async image => {
      const img = image as HTMLImageElement;
      img.loading = 'eager';
      await img.decode();
    }))
  );
  await prepareVisual(page);
  await expect(page).toHaveScreenshot('home.png', {
    fullPage: true,
    animations: 'disabled',
    maxDiffPixelRatio: 0.01
  });
});

test('Arabic Vitruvian visual baseline', async ({ page }) => {
  await page.goto('/ar/dog/vitruvian/');
  await prepareVisual(page);
  await expect(page).toHaveScreenshot('vitruvian-ar.png', {
    fullPage: true,
    animations: 'disabled',
    maxDiffPixelRatio: 0.01
  });
});
