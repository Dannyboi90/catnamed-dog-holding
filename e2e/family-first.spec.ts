import { expect, test } from '@playwright/test';

for (const locale of ['en', 'ar']) {
  test('Family tree works on the first activation while scripts are pending - ' + locale, async ({page}) => {
    await page.setViewportSize({ width: 320, height: 680 });
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    // Delay every external script, including the old controller URL. Never wait
    // for load before exercising the same controls a visitor sees.
    let release!: () => void;
    const pending = new Promise<void>(resolve => { release = resolve; });
    let blocked = 0;
    await page.route('**/*.js*', async route => {
      blocked++;
      await pending;
      await route.continue();
    });
    const path = locale === 'en' ? '/dog/' : '/ar/dog/';
    const parent = locale === 'en' ? 'koala-junior' : 'charlie';
    const trigger = page.locator('button[data-key="' + parent + '"]');
    const panel = page.locator('#' + parent);
    const active = page.locator('#family .panel:visible');
    try {
      const fragment = locale === 'en' ? '#family' : '';
      await page.goto(path + fragment, { waitUntil: 'commit' });
      await expect(trigger).toBeVisible();
      await expect.poll(() => blocked).toBeGreaterThan(0);
      await expect(active).toHaveCount(1);
      await expect(active).toHaveId('dog');
      if (locale === 'ar') await trigger.press('Enter');
      else await trigger.locator('img').click();
      await expect(panel).toBeVisible({ timeout: 1500 });
      await expect(panel.locator('h2')).toBeFocused();
      await expect(trigger).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('#family button[aria-pressed="true"]')).toHaveCount(1);
      await expect(active).toHaveCount(1);
      await expect(page.locator('#paw-stage')).toHaveCount(0);
    } finally {
      release();
    }
    await page.waitForLoadState('load');
    await expect(active).toHaveId(parent);
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    await expect(panel.locator('h2')).toBeFocused();
    await expect(panel.locator('h2')).toBeInViewport({ ratio: 1 });
    await expect(panel.locator('.parent-photo-link')).toBeInViewport();
    await panel.locator('.parent-photo-link').click();
    await expect(page.locator('#parent-photo')).toHaveJSProperty('open', true);
    await expect(page.locator('#parent-photo summary')).toBeFocused();
    await page.locator('button[data-key="litter"]').press('Space');
    await expect(active).toHaveId('litter');
    await expect(page.locator('#litter h2')).toBeFocused();
    expect(errors).toEqual([]);
  });
}

test('Family tree remembers the latest choice if the stories arrive late', async ({ page }) => {
  await page.goto('/dog/#family');
  // Simulate a streamed response that has delivered the buttons but not the stories.
  const cards = await page.locator('#family .cards').evaluateHandle(element => {
    element.remove();
    return element;
  });
  await page.locator('button[data-key="charlie"]').click();
  await page.locator('button[data-key="koala-junior"]').click();
  await expect(page.locator('button[data-key="koala-junior"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('#family').evaluate((section, cards) => section.append(cards), cards);
  await expect(page.locator('#family .panel:visible')).toHaveId('koala-junior');
  await expect(page.locator('#koala-junior h2')).toBeFocused();
});
