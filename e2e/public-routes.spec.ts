import { expect, test } from '@playwright/test';
import { publicRoutes } from './helpers';

for (const route of publicRoutes) {
  test(`${route.locale} ${route.route} is loadable`, async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    const response = await page.goto(route.path);
    expect(response?.ok()).toBeTruthy();
    await expect(page).toHaveTitle(/.+/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    expect(pageErrors).toEqual([]);
  });
}
