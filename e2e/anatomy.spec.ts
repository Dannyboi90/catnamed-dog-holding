import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { expectNoHorizontalOverflow, locales, newerLocales, routeFor } from './helpers';

const traits = ['eyes', 'ears', 'coat', 'points', 'mask', 'seal', 'kitten', 'ruff'] as const;
const breeds = ['ragdoll', 'siamese', 'himalayan', 'fold', 'birman', 'balinese', 'foldlong'] as const;
const pigmentTraits = new Set<string>(['points', 'mask', 'seal', 'kitten']);

async function openAnatomy(page: import('@playwright/test').Page, locale: string | null = null) {
  await page.goto(routeFor(locale, 'anatomy'));
  await expect(page.locator('main.anatomy')).toHaveClass(/is-live/);
}

test('each trait opens from its pin on the plate or its button in the notebook', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await openAnatomy(page);
  await expect(page.locator('#trait-pins button')).toHaveCount(8);
  await expect(page.locator('[data-trait-card]:visible')).toHaveCount(1);

  for (const [index, trait] of traits.entries()) {
    const control = index % 2
      ? page.locator(`.trait-selector button[data-trait="${trait}"]`)
      : page.locator(`#trait-pins button[data-trait="${trait}"]`);
    await control.click();
    await expect(page.locator('[data-trait-card]:visible')).toHaveCount(1);
    await expect(page.locator(`#trait-${trait}`)).toBeVisible();
    await expect(page.locator(`#trait-${trait}`)).toBeInViewport();
    await expect(page.locator(`#trait-${trait} .proof`)).not.toBeEmpty();
    await expect(page.locator(`button[data-trait="${trait}"][aria-pressed="true"]`)).toHaveCount(2);
    await expect(page.locator('button[data-trait][aria-pressed="true"]')).toHaveCount(2);
    await expect(page.locator('#folio')).toHaveAttribute('data-trait', trait);
    await expect(page.locator('#trait-announce')).not.toBeEmpty();
    if (pigmentTraits.has(trait)) await expect(page.locator('#temperature')).toBeVisible();
    else await expect(page.locator('#temperature')).toBeHidden();
  }
  expect(pageErrors).toEqual([]);
});

test('the cooler-areas schematic belongs to the pigment traits only', async ({ page }) => {
  await openAnatomy(page);
  await page.locator('.trait-selector button[data-trait="points"]').click();
  const toggle = page.locator('#temperature');
  const closedLabel = await toggle.textContent();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#folio')).toHaveClass(/thermal-on/);
  await expect(page.locator('#temperature-key')).toBeVisible();
  await expect(toggle).not.toHaveText(closedLabel!);

  await page.locator('.trait-selector button[data-trait="coat"]').click();
  await expect(page.locator('#folio')).not.toHaveClass(/thermal-on/);
  await page.locator('.trait-selector button[data-trait="kitten"]').click();
  await expect(page.locator('#folio')).toHaveClass(/thermal-on/);
  await toggle.click();
  await expect(page.locator('#folio')).not.toHaveClass(/thermal-on/);
  await expect(page.locator('#temperature-key')).toBeHidden();
  await expect(toggle).toHaveText(closedLabel!);
});

test('the copies example and the breed comparison stay complete', async ({ page }) => {
  await openAnatomy(page);
  await page.locator('#inheritance summary').click();
  for (const copies of ['0', '2', '1']) {
    const button = page.locator(`button[data-copies="${copies}"]`);
    await button.click();
    await expect(button).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#fold-result')).toHaveText((await button.getAttribute('data-fold'))!);
    await expect(page.locator('#point-result')).toHaveText((await button.getAttribute('data-point'))!);
  }

  for (const breed of breeds) {
    await page.locator(`.breed-picker button[data-breed="${breed}"]`).click();
    await expect(page.locator('[data-breed-card]:visible')).toHaveCount(1);
    const card = page.locator(`#breed-${breed}`);
    await expect(card).toBeVisible();
    await expect(card.locator('tbody tr')).toHaveCount(6);
    await expect(card.locator('.breed-bust')).toHaveAttribute('aria-label', /.{20,}/);
    await expect(card.locator('.breed-bust')).toHaveCSS('background-image', /url\(/);
    await expect(page.locator('#breed-announce')).not.toBeEmpty();
  }
  await expect(page.locator('.all-table tbody tr')).toHaveCount(8);
  await expect(page.locator('.all-table thead th')).toHaveCount(7);
});

test('a link to one card opens that card', async ({ page }) => {
  await page.goto(`${routeFor(null, 'anatomy')}#breed-birman`);
  await expect(page.locator('main.anatomy')).toHaveClass(/is-live/);
  await expect(page.locator('#breed-birman')).toBeVisible();
  await expect(page.locator('#breed-ragdoll')).toBeHidden();
  await page.evaluate(() => { location.hash = '#trait-ruff'; });
  await expect(page.locator('#trait-ruff')).toBeVisible();
  await expect(page.locator('#trait-eyes')).toBeHidden();
});

test('the page reads in full without scripts', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  await page.goto(routeFor('ar', 'anatomy'));
  await expect(page.locator('[data-trait-card]:visible')).toHaveCount(8);
  await expect(page.locator('[data-breed-card]:visible')).toHaveCount(7);
  await expect(page.locator('#trait-pins')).toBeHidden();
  await expect(page.locator('.breed-picker')).toBeHidden();
  await expect(page.locator('.trait-ink')).toBeHidden();
  await expectNoHorizontalOverflow(page);
  await context.close();
});

test('Meet Dog leads to the anatomy page', async ({ page }) => {
  await page.goto('/dog/');
  await page.locator('#explore a[href="/dog/anatomy/"]').click();
  await expect(page).toHaveURL(/\/dog\/anatomy\/$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('The anatomy of one Dog.');
});

for (const locale of [null, 'ar', 'hi', 'ru'] as const) {
  for (const viewport of [{ width: 320, height: 568 }, { width: 390, height: 844 }, { width: 1440, height: 900 }]) {
    test(`${locale ?? 'en'} anatomy has no reflow and keeps its pins on the plate at ${viewport.width}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await openAnatomy(page, locale);
      await expectNoHorizontalOverflow(page);
      const pins = await page.evaluate(() => {
        const plate = document.getElementById('drawing')!.getBoundingClientRect();
        const boxes = [...document.querySelectorAll('#trait-pins button')].map(pin => pin.getBoundingClientRect());
        let outside = 0;
        let overlapping = 0;
        boxes.forEach((box, index) => {
          if (box.left < plate.left - 1 || box.right > plate.right + 1 || box.top < plate.top - 1 || box.bottom > plate.bottom + 1) outside++;
          for (const other of boxes.slice(index + 1)) {
            if (!(box.right <= other.left || other.right <= box.left || box.bottom <= other.top || other.bottom <= box.top)) overlapping++;
          }
        });
        return { count: boxes.length, outside, overlapping, smallest: Math.min(...boxes.map(box => Math.min(box.width, box.height))) };
      });
      expect(pins.count).toBe(8);
      expect(pins.outside).toBe(0);
      expect(pins.overlapping).toBe(0);
      expect(pins.smallest).toBeGreaterThanOrEqual(24);
      await page.locator('.breed-picker button[data-breed="foldlong"]').click();
      await expectNoHorizontalOverflow(page);
    });
  }
}

// The ten editions added on 29 December 2026: no reflow, working controls, their own words, and an automated accessibility scan.
for (const locale of newerLocales) {
  test(`${locale} anatomy works at phone width and passes an accessibility scan`, async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', error => pageErrors.push(error.message));
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await openAnatomy(page, locale);
      await expectNoHorizontalOverflow(page);
    }
    await expect(page.locator('html')).toHaveAttribute('dir', locale === 'fa' ? 'rtl' : 'ltr');
    await expect(page.getByRole('heading', { level: 1 })).not.toHaveText('The anatomy of one Dog.');
    await page.locator('#trait-pins button[data-trait="mask"]').click();
    await expect(page.locator('#trait-mask')).toBeVisible();
    await page.locator('.breed-picker button[data-breed="balinese"]').click();
    await expect(page.locator('#breed-balinese')).toBeVisible();
    await expect(page.locator('[data-breed-card]:visible')).toHaveCount(1);
    const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(scan.violations.map(violation => `${violation.id}: ${violation.nodes.length}`)).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
}

for (const locale of [null, ...locales, ...newerLocales]) {
  test(`${locale ?? 'en'} anatomy lists every edition, and each entry leads to a page of that edition`, async ({ page }) => {
    await openAnatomy(page, locale);
    const links = page.locator('header .cnd-language-picker a');
    const entries = () => links.evaluateAll(found => found.map(link => new URL((link as HTMLAnchorElement).href)).map(url => ({ path: url.pathname, reading: (url.searchParams.get('reading') ?? '').toLowerCase() })));
    for (const other of [null, ...locales, ...newerLocales]) {
      const own = routeFor(other, 'anatomy');
      await expect.poll(async () => (await entries()).some(entry => (entry.path === own && !entry.reading) || (other !== null && entry.path.endsWith('/dog/anatomy/') && entry.reading === other)), `${other ?? 'en'} is listed`).toBe(true);
    }
  });
}

for (const locale of newerLocales) {
  test(`a ${locale} reading link opens that edition's own Anatomy page`, async ({ page }) => {
    await page.goto(`/dog/anatomy/?reading=${locale.replace('zh-han', 'zh-Han')}#breed-birman`);
    await expect(page).toHaveURL(`/${locale}/dog/anatomy/#breed-birman`);
    await expect(page.locator('#breed-birman')).toBeVisible();
  });
}
