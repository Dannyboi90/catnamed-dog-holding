import { expect, test } from '@playwright/test';

test('Meet Dog selection announces and focuses the story', async ({ page }) => {
  await page.goto('/dog/');
  await page.getByRole('button', { name: /Charlie Dad/ }).click();
  await expect(page.getByRole('heading', { name: 'Charlie', exact: true })).toBeFocused();
  await expect(page.getByRole('heading', { name: 'Charlie', exact: true })).toBeVisible();
});

test('Vitruvian note, range, comparison and reset controls work', async ({ page }) => {
  await page.goto('/dog/vitruvian/');
  await page.getByRole('button', { name: 'D01 — Read the note in the margin' }).click();
  await expect(page.getByText(/Revision: Ask the subject nicely/)).toBeVisible();

  await page.getByLabel(/Open the calipers/).fill('64');
  await page.getByRole('button', { name: 'Record measurement' }).click();
  await expect(page.getByRole('status').first()).toContainText(/units/);

  await page.getByRole('button', { name: 'Siamese', exact: true }).click();
  await expect(page.getByRole('heading', { name: /Same ink, sharper lines/ })).toBeVisible();
  await page.getByRole('button', { name: 'Explore her traits' }).click();
  await expect(page.getByRole('group', { name: 'Choose a trait' })).toBeVisible();
});

test('Math sampling, training and RAG controls update locally', async ({ page }) => {
  await page.goto('/inside-dogs-head/math/');
  await page.getByRole('button', { name: 'Draw one' }).click();
  await expect(page.getByRole('status').first()).not.toBeEmpty();

  await page.getByLabel('Target').selectOption({ label: 'the moon' });
  await page.getByRole('button', { name: 'Train one step' }).click();
  await expect(page.getByRole('status').filter({ hasText: /Loss/ })).toContainText('Loss');

  await page.getByRole('combobox', { name: /^Note/ }).selectOption({ label: 'Current order' });
  await expect(page.getByRole('status').filter({ hasText: 'Answer · Cobalt silk' })).toBeVisible();
});

test('Inside Dog’s Head exposes tokenizer, context, RTL and memory controls', async ({ page }) => {
  await page.goto('/inside-dogs-head/', { waitUntil: 'domcontentloaded' });
  await page.getByLabel('Show model tokens').check();
  await expect(page.getByText(/o200k_base/).first()).toBeVisible();
  await page.getByLabel('A kitten was rescued').check();
  await expect(page.getByText(/Likely sincere/)).toBeVisible();

  await page.getByLabel('Save Dog’s note: “Cobalt cushions only.”').check();
  await expect(page.getByLabel('Put the saved note on the desk')).toBeEnabled();
  await page.getByLabel('Put the saved note on the desk').check();
  await page.getByRole('button', { name: 'Start a fresh chat' }).click();
  await expect(page.getByLabel('Keep earlier chat')).not.toBeChecked();
  await expect(page.getByLabel('Put the saved note on the desk')).not.toBeChecked();
});

test('canonical companion controls remain accessible without unexpected dialogs', async ({ page }, testInfo) => {
  const dialogs: string[] = [];
  page.on('dialog', async dialog => {
    dialogs.push(dialog.message());
    await dialog.dismiss();
  });
  await page.goto('/inside-dogs-head/');
  await page.getByRole('button', { name: 'Start a fresh chat' }).click();

  const companion = page.locator('#paw-stage');
  await expect(companion).toBeAttached();
  await expect(page.locator('#paw-stage canvas')).toHaveCount(3);
  for (const canvas of await page.locator('#paw-stage canvas').all()) {
    await expect(canvas).toHaveAttribute('aria-hidden', 'true');
  }
  const menu = page.getByRole('button', { name: 'Daniel and Dog companion controls' });
  await expect(menu).toHaveAttribute('aria-controls', 'paw-tools');
  await menu.click();
  await expect(page.getByRole('group', { name: 'Daniel and Dog companion controls' })).toBeVisible();
  const sound = page.locator('#paw-sound');
  await expect(sound).toHaveAttribute('aria-label', 'Sound');
  await sound.dispatchEvent('click');
  await expect(sound).toHaveAttribute('aria-pressed', 'false');
  if (testInfo.project.name !== 'webkit') {
    await expect.poll(async () => page.evaluate(() =>
      JSON.parse(localStorage.getItem('catnamed-dog:paw:v1') || '{}').silent
    )).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  const dog = page.locator('#paw-dog');
  await menu.press('Shift+Tab');
  await expect(dog).toBeFocused();
  await expect(dog).toHaveCSS('visibility', 'visible');
  await expect(dog).toHaveCSS('opacity', '1');
  await expect(dog).not.toHaveCSS('box-shadow', 'none');

  await page.goto('/ar/dog/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#paw-stage')).toHaveAttribute('dir', 'rtl');
  await expect(page.locator('#paw-error small')).toHaveAttribute('lang', 'en');
  await page.setViewportSize({ width: 320, height: 568 });
  for (const id of ['paw-dan', 'paw-dog']) {
    const actor = page.locator('#' + id);
    await expect(actor).toHaveCSS('visibility', 'visible');
    await expect(actor).toHaveCSS('opacity', '1');
    await expect(actor).toBeInViewport({ ratio: 1 });
  }
  const rtlMenu = page.locator('#paw-menu');
  await rtlMenu.click();
  await expect(rtlMenu).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#paw-tools')).toBeVisible();
  await expect(page.locator('#paw-tools button').first()).toBeFocused();
  const overlaps = await page.evaluate(() => {
    const edge = document.body.getBoundingClientRect().bottom;
    const strip = document.getElementById('paw-stage')!.getBoundingClientRect();
    if (edge > strip.top + 1) return ['Page covered by companions'];
    const companion = [...document.querySelectorAll('#paw-stage .gear, #paw-stage .tools')]
      .filter(element => !element.hidden)
      .map(element => element.getBoundingClientRect());
    return [...document.querySelectorAll('button,input,select,summary,a')]
      .filter(element => !document.querySelector('#paw-stage')?.contains(element))
      .filter(element => element.getClientRects().length > 0)
      .filter(element => {
        const box = element.getBoundingClientRect();
        return companion.some(control =>
          control.left < box.right &&
          control.right > box.left &&
          control.top < Math.min(box.bottom, edge) &&
          control.bottom > box.top
        );
      })
      .map(element => `${element.tagName}:${element.textContent?.trim() || element.getAttribute('aria-label') || ''}`);
  });
  expect(overlaps).toEqual([]);

  await page.goto('/dog/vitruvian/', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'D01 — Read the note in the margin' }).click();
  expect(dialogs).toEqual([]);
});
