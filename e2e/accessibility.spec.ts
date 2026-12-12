import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { publicRoutes } from './helpers';

for (const route of publicRoutes) {
  test(`${route.locale} ${route.route} has no automated WCAG 2.2 AA violations`, async ({ page }) => {
    await page.goto(route.path);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(result.violations).toEqual([]);
  });
}

test('skip links and disclosure navigation work from the keyboard', async ({ page }, testInfo) => {
  await page.goto('/dog/');
  await page.keyboard.press(testInfo.project.name === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();

  await page.goto('/');
  await page.getByText('Inside Dog’s Head', { exact: true }).first().focus();
  await page.keyboard.press('Enter');
});
