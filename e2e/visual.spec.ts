import { expect, test } from '@playwright/test';

test.beforeEach(async ({}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium', 'Visual baselines are maintained in Chromium.');
});

test('home visual baseline', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveScreenshot('home.png', {
    fullPage: true,
    animations: 'disabled',
    maxDiffPixelRatio: 0.01
  });
});

test('Arabic Vitruvian visual baseline', async ({ page }) => {
  await page.goto('/ar/dog/vitruvian/');
  await expect(page).toHaveScreenshot('vitruvian-ar.png', {
    fullPage: true,
    animations: 'disabled',
    maxDiffPixelRatio: 0.01
  });
});
