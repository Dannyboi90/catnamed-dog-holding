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

  await page.getByLabel('Note').selectOption({ label: 'Current order' });
  await expect(page.getByRole('status').filter({ hasText: 'Answer · Cobalt silk' })).toBeVisible();
});

test('Inside Dog’s Head exposes tokenizer, context, RTL and memory controls', async ({ page }) => {
  await page.goto('/inside-dogs-head/');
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

test('interactive flows do not open unexpected native dialogs', async ({ page }) => {
  const dialogs: string[] = [];
  page.on('dialog', async dialog => {
    dialogs.push(dialog.message());
    await dialog.dismiss();
  });
  await page.goto('/inside-dogs-head/');
  await page.getByRole('button', { name: 'Start a fresh chat' }).click();
  await page.goto('/dog/vitruvian/');
  await page.getByRole('button', { name: 'D01 — Read the note in the margin' }).click();
  expect(dialogs).toEqual([]);
});
