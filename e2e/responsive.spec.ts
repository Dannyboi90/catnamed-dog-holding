import { expect, test } from '@playwright/test';
import { expectNoHorizontalOverflow, locales, routeFor } from './helpers';

const viewports = [
  { width: 320, height: 568, label: '320 portrait' },
  { width: 375, height: 667, label: '375 portrait' },
  { width: 390, height: 844, label: '390 portrait' },
  { width: 430, height: 932, label: '430 portrait' },
  { width: 768, height: 1024, label: '768 tablet portrait' },
  { width: 1024, height: 768, label: '1024 landscape' },
  { width: 1440, height: 900, label: '1440 desktop' },
  { width: 1920, height: 1080, label: '1920 desktop' },
  { width: 844, height: 390, label: '844 phone landscape' }
] as const;

for (const locale of locales) {
  for (const viewport of viewports) {
    test(`${locale} Vitruvian has no reflow at ${viewport.label}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto(routeFor(locale, 'vitruvian'));
      await expectNoHorizontalOverflow(page);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    });
  }
}

for (const locale of ['ar', 'ru', 'ur']) {
  for (const viewport of viewports) {
    test(`${locale} Meet Dog has no reflow at ${viewport.label}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto(routeFor(locale, 'meet'));
      await expectNoHorizontalOverflow(page);
    });
  }
}
