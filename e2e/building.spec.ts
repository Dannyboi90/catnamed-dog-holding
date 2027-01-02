import {test,expect} from '@playwright/test';
const ids='en ar es fr it pt cs hi ur ru tr de fa ko ja zh-hans zh-hant eo la tok'.split(' ');
const prefix=(id:string)=>id==='en'?'/':'/'+id+'/';
for (const id of ids) test('Building with Dog: shared navigation / '+id, async ({page})=>{
 const path=prefix(id)+'building-with-dog/';
 await page.setViewportSize({width:390,height:844});
 await page.goto(path+'#sql/04');
 await expect(page.locator('#list [aria-current]')).toContainText('04');
 for (const area of ['header','footer']){
  const nav=page.locator(area+' [data-cnd-group=learn]');
  await expect(nav.locator('a')).toHaveCount(4);
  await nav.locator('summary').click();
  await expect(nav.locator('a').last()).toBeVisible();
  expect(new URL(await nav.locator('a').last().evaluate((a:HTMLAnchorElement)=>a.href)).pathname).toBe(path);
  const box=await nav.locator('div').boundingBox();expect(box!.x).toBeGreaterThanOrEqual(-1);expect(box!.x+box!.width).toBeLessThanOrEqual(391);
  await nav.locator('summary').focus();await page.keyboard.press('Escape');await expect(nav.locator('div')).toBeHidden();
  await expect(page.locator(area+' [data-cnd-group=play] a[href*="/build-with-dog/"]')).toHaveCount(1);
 }
 const picker=page.locator('header .cnd-language-picker');
 await expect(picker.locator('.dog-options')).toHaveCount(1);
 await picker.locator('summary').click();
 const hrefs=await picker.locator('a[href*="/building-with-dog/"]').evaluateAll(as=>as.map(a=>(a as HTMLAnchorElement).href));
 expect(hrefs.sort()).toEqual(ids.map(i=>'https://catnamed.dog'+prefix(i)+'building-with-dog/#sql/04').sort());
 await picker.locator('summary').click();await page.locator('#paw-menu').click();
 await expect(page.locator('#paw-lab-link')).toBeVisible();await page.keyboard.press('Escape');
 await page.locator('#actions button').last().click();await expect(page.locator('#explain .step')).toHaveCount(3);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBeTruthy();
});
