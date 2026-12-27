import { expect, test } from '@playwright/test';

const locales = ['en','ar','es','fr','it','pt','cs','hi','ur','ru','tr','zh-hans','zh-hant','ja','ko','de','fa','la','eo','tok'];
const normalize=(s:string)=>s.replace(/[٠-٩]/g,c=>String('0123456789'['٠١٢٣٤٥٦٧٨٩'.indexOf(c)])).replace(/[۰-۹]/g,c=>String('0123456789'['۰۱۲۳۴۵۶۷۸۹'.indexOf(c)])).replace(/[०-९]/g,c=>String('0123456789'['०१२३४५६७८९'.indexOf(c)])).replace(/[٬  ]/g,'').replace(/(\d)[, .](\d{3})(?!\d)/g,'$1$2').replace(/[٫,]/g,'.');
for (const locale of locales) {
  for (const width of locale==='en'||locale==='ar' ? [1440,390,320] : [390]) {
    test(`Measure of Dog ${locale} ${width}: all fourteen plates, proofs and local interactions`, async ({ page }) => {
      await page.setViewportSize({ width, height: width === 1440 ? 900 : 844 });
      await page.addInitScript(() => { Math.random = () => .8; });
      const errors: string[] = [], external: string[] = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => {
        if (!/^(http:\/\/127\.0\.0\.1:4175\/|data:|blob:)/.test(request.url())) external.push(request.url());
      });
      await page.goto((locale === 'en' ? '' : '/' + locale) + '/dog/vitruvian/measure/');
      await expect(page.locator('#shelf button')).toHaveCount(14);
      await expect(page.locator('.measure-languages a')).toHaveCount(20);
      await expect(page.locator('link[rel=alternate]')).toHaveCount(21);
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
          await expect(page.locator('#span')).toBeDisabled(); expect(normalize(await data.textContent()||'')).toContain('25');
        } else if (i === 1) { await click('all'); await expect(page.locator('.records > span')).toHaveCount(8); }
        else if (i === 2) { await click('exact'); expect(normalize(await data.textContent()||'')).toContain('φ'); }
        else if (i === 3) { await click('gap'); expect(normalize(await data.textContent()||'')).toContain('65 − 64 = 1'); }
        else if (i === 4) { expect(normalize(await data.textContent()||'')).toContain('5'); expect(normalize(await data.textContent()||'')).toContain('7'); await click('showCut'); expect(normalize(await data.textContent()||'')).toContain('25'); }
        else if (i === 5) { await set('n', '10'); await click('spiral'); expect(normalize(await data.textContent()||'')).toContain('55'); expect(normalize(await data.textContent()||'')).toContain('89'); }
        else if (i === 6) { await click('tie'); expect(normalize(await data.textContent()||'')).toContain('15.92'); }
        else if (i === 7) { await click('half'); expect(normalize(await data.textContent()||'')).toContain('5'); }
        else if (i === 8) { await click('bias'); await click('box0'); expect(normalize(await page.locator('#diagram').textContent()||'')).toContain('66.7'); await click('box1'); await expect(page.locator('#box2')).toBeDisabled(); }
        else if (i === 9) { await set('n', '20'); await click('clock'); expect(normalize(await data.textContent()||'')).toContain('20'); }
        else if (i === 10) { await click('add'); await click('start0'); for (const k of [0,1,2,3,4,5,7,6]) await click('road'+k); expect(normalize(await data.textContent()||'')).toContain('8'); }
        else if (i === 11) { await set('t', '50'); expect(normalize(await data.textContent()||'')).toContain('0'); expect(normalize(await data.textContent()||'')).toContain('9'); }
        else if (i === 12) { await click('opt'); expect(normalize(await data.textContent()||'')).toContain('2000'); }
        else { await click('silence'); expect(normalize(await data.textContent()||'')).toContain('0'); }
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2)).toBeTruthy();
      }
      await click('toc'); await expect(page.locator('#gallery button')).toHaveCount(14);
      await click('tile0'); await click('reset'); await expect(page.locator('#span')).toBeEnabled();
      expect(await page.evaluate(() => ({ local: localStorage.length, session: sessionStorage.length }))).toEqual({local:0,session:0});
      expect(errors).toEqual([]); expect(external).toEqual([]);
    });
  }
}
