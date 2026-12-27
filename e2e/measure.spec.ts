import { expect, test } from '@playwright/test';

for (const locale of ['en', 'ar']) {
  for (const width of [1440, 390, 320]) {
    test(`Measure of Dog ${locale} ${width}: all fourteen plates, proofs and local interactions`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
      await page.addInitScript(() => { Math.random = () => .8; });
      const errors: string[] = [], external: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => {
        if (!/^(http:\/\/127\.0\.0\.1:4175\/|data:|blob:)/.test(request.url())) external.push(request.url());
      });
      await page.goto((locale === 'ar' ? '/ar' : '') + '/dog/vitruvian/measure/');
      await expect(page.locator('#shelf button')).toHaveCount(14);
      const set = async (id: string, value: string) => {
        await page.locator('#' + id).evaluate((element, val) => {
          const input = element as HTMLInputElement; input.value = val;
          input.dispatchEvent(new Event('input', { bubbles: true }));
        }, value);
      };
      const click = (id: string) => page.locator('#' + id).click();
      const data = page.locator('#data');
      for (let i = 0; i < 14; i++) {
        await click('b' + i);
        await expect(page.locator('#title')).not.toBeEmpty();
        await page.locator('#why summary').click();
        await expect(page.locator('#proof')).not.toBeEmpty();
        if (i === 0) {
          for (const span of ['35', '50', '60']) { await set('span', span); await click('mark'); }
          await expect(page.locator('#span')).toBeDisabled(); await expect(data).toContainText('25');
        } else if (i === 1) { await click('all'); await expect(page.locator('.records > span')).toHaveCount(8); }
        else if (i === 2) { await click('exact'); await expect(data).toContainText('φ'); }
        else if (i === 3) { await click('gap'); await expect(data).toContainText('65 − 64 = 1'); }
        else if (i === 4) { await expect(data).toContainText('5 m'); await expect(data).toContainText('7 m'); await click('showCut'); await expect(data).toContainText('25'); }
        else if (i === 5) { await set('n', '10'); await click('spiral'); await expect(data).toContainText('55'); await expect(data).toContainText('89'); }
        else if (i === 6) { await click('tie'); await expect(data).toContainText('15.92'); }
        else if (i === 7) { await click('half'); await expect(data).toContainText('5'); }
        else if (i === 8) { await click('bias'); await click('box0'); await expect(page.locator('#diagram')).toContainText('66.7%'); await click('box1'); await expect(page.locator('#box2')).toBeDisabled(); }
        else if (i === 9) { await set('n', '20'); await click('clock'); await expect(data).toContainText('20 s'); }
        else if (i === 10) { await click('add'); await click('start0'); for (const k of [0,1,2,3,4,5,7,6]) await click('road'+k); await expect(data).toContainText('8'); }
        else if (i === 11) { await set('t', '50'); await expect(data).toContainText('0 m/s'); await expect(data).toContainText('9 m'); }
        else if (i === 12) { await click('opt'); await expect(data).toContainText('2,000'); }
        else { await click('silence'); await expect(data).toContainText('0'); }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBeTruthy();
      }
      await click('toc'); await expect(page.locator('#gallery button')).toHaveCount(14);
      await click('tile0'); await click('reset'); await expect(page.locator('#span')).toBeEnabled();
      expect(await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length }))).toEqual({local:0,session:0});
      expect(errors).toEqual([]); expect(external).toEqual([]);
    });
  }
}
