import { expect, test } from '@playwright/test';
const editions=['en','ar','es','fr','it','pt','cs','hi','ur','ru','tr','de','fa','ko','ja','zh-hans','zh-hant','eo','la','tok'];
for(const locale of editions) {
 test(locale+' navigation grouping and mobile reachability', async ({page})=>{
  await page.setViewportSize({width:390,height:844});await page.goto(locale==='en'?'/':'/'+locale+'/');
  const nav=page.locator('header .cnd-structured-nav').first();
  for(const [group,count] of [['meet',2],['play',5],['learn',3]] as const){
   const menu=nav.locator('[data-cnd-group="'+group+'"]');await expect(menu.locator('a')).toHaveCount(count);
   await expect(menu.locator('div')).toBeHidden();await menu.locator('summary').click();await expect(menu.locator('div')).toBeVisible();
   const b=await menu.locator('div').boundingBox();expect(b).not.toBeNull();expect(b!.x).toBeGreaterThanOrEqual(0);expect(b!.x+b!.width).toBeLessThanOrEqual(391);
   await page.keyboard.press('Escape');await expect(menu.locator('div')).toBeHidden();
  }
  const footer=page.locator('.cnd-footer-nav').first();await expect(footer.locator('[data-cnd-group=play] a')).toHaveCount(5);
  const menuButton=page.locator('#paw-menu');await menuButton.click();const lab=page.locator('#paw-lab-link');await expect(lab).toBeVisible();await expect(lab).toHaveAttribute('href',/language-lab/);await lab.click({trial:true});await menuButton.click();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
 });
}
test('gallery lift matches page and desaturates only sibling project cards',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/');
 const links=page.locator('#creations>div>a');await links.nth(1).hover();await expect(links.nth(1)).toHaveCSS('border-radius','16px');await expect(links.nth(1)).toHaveCSS('filter','none');await expect(links.nth(0)).toHaveCSS('filter','grayscale(1)');
 expect(await links.nth(1).evaluate(e=>getComputedStyle(e).backgroundColor===getComputedStyle(document.body).backgroundColor)).toBeTruthy();
 await page.mouse.move(2,2);await page.keyboard.press('Tab');await links.nth(1).focus();await expect(links.nth(0)).toHaveCSS('filter','grayscale(1)');await expect(links.nth(1)).toHaveCSS('filter','none');
});
for (const code of ['zh-Hans','zh-Hant']) {
 test(code+' Language Lab footer and paw keep exact selected script', async ({page})=>{
  await page.setViewportSize({width:390,height:844});await page.goto('/'+code.toLowerCase()+'/');
  const footer=await page.locator('.cnd-lab-fallback').getAttribute('href');
  await page.locator('#paw-menu').click();const paw=await page.locator('#paw-lab-link').getAttribute('href');
  for (const href of [footer,paw]) {
   expect(href).not.toBeNull();const url=new URL(href!);expect(url.pathname).toBe('/language-lab/');
   expect(url.searchParams.get('lang')).toBe(code);expect(url.searchParams.get('sample')).toBe(code);
   await page.goto(url.pathname+url.search);await expect(page.locator('#study-choice')).toHaveValue(code);await expect(page.locator('html')).toHaveAttribute('lang',code);
  }
 });
}
for (const locale of editions) {
 for (const width of [320,390,1440]) {
  test(locale+' companion dock controls retain minimum hit targets at '+width, async({page})=>{
   await page.setViewportSize({width,height:844});await page.goto(locale==='en'?'/':'/'+locale+'/');
   const menu=page.locator('#paw-menu');await menu.focus();await page.keyboard.press('Enter');
   const controls=page.locator('#paw-stage .tools>button,#paw-lab-link,#paw-menu');await expect(controls).toHaveCount(5);
   const targets=await controls.evaluateAll(els=>els.map(e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {id:e.id,w:r.width,h:r.height,x:r.x,y:r.y,right:r.right,bottom:r.bottom,hit:e.contains(hit),label:e.getAttribute('aria-label')||e.textContent}}));
   for (const t of targets){expect(t.w,t.id).toBeGreaterThanOrEqual(44);expect(t.h,t.id).toBeGreaterThanOrEqual(44);expect(t.x,t.id).toBeGreaterThanOrEqual(0);expect(t.right,t.id).toBeLessThanOrEqual(width);expect(t.y,t.id).toBeGreaterThanOrEqual(0);expect(t.bottom,t.id).toBeLessThanOrEqual(844);expect(t.hit,t.id).toBeTruthy();expect(t.label,t.id).toBeTruthy();}
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
   await expect(page.locator('#paw-pause')).toBeFocused();
   for(const id of ['paw-sound','paw-hide','paw-lab-link']){await page.keyboard.press('Tab');await expect(page.locator('#'+id)).toBeFocused();}
   await page.keyboard.press('Escape');await expect(page.locator('#paw-stage .tools')).toBeHidden();await expect(menu).toBeFocused();
  });
 }
}
for(const locale of editions){
 test(locale+' Night Watch retains script-free CSP and native navigation',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.addInitScript(()=>{(window as any).navCsp=[];document.addEventListener('securitypolicyviolation',e=>(window as any).navCsp.push(e.violatedDirective));});
  const code=locale==='zh-hans'?'zh-Hans':locale==='zh-hant'?'zh-Hant':locale;
  await page.goto((locale==='en'?'':'/'+locale)+'/night-watch/');
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute('content',/script-src 'none'/);
  await expect(page.locator('script')).toHaveCount(0);
  const d=page.locator('header .cnd-structured-nav [data-cnd-group=play]');
  await expect(d.locator('a')).toHaveCount(5);await d.locator('summary').focus();await page.keyboard.press('Enter');await expect(d.locator('div')).toBeVisible();await page.keyboard.press('Enter');await expect(d.locator('div')).toBeHidden();
  await expect(page.locator('.cnd-lab-fallback')).toHaveAttribute('href',new RegExp('lang='+code+'&sample='+code));
  await expect(page.locator('video')).toHaveAttribute('controls','');
  expect(await page.evaluate(()=>(window as any).navCsp)).toEqual([]);
 });
}

test('Language Lab footer follows annex locale and playful reading sample', async({page})=>{
 await page.goto('/language-lab/?lang=ar&sample=ar');
 await expect(page.locator('html')).toHaveAttribute('lang','ar');
 await expect(page.locator('.cnd-lab-fallback')).toHaveText('مختبر اللغة');
 await expect(page.locator('.cnd-lab-fallback')).toHaveAttribute('href',/lang=ar&sample=ar/);
 await page.goto('/dog/?reading=pirate');
 await expect(page.locator('html')).toHaveAttribute('data-reading','pirate');
 await expect(page.locator('.cnd-lab-fallback')).toHaveAttribute('href',/lang=en&sample=pirate/);
});

for(const locale of editions) {
 test(locale+' Measure navigation stays self-contained in offline notebook',async({page},testInfo)=>{
  const code=locale==='zh-hans'?'zh-Hans':locale==='zh-hant'?'zh-Hant':locale;
  const external:string[]=[];page.on('request',request=>{if(!/^(http:\/\/127\.0\.0\.1:4175\/|data:|blob:|file:)/.test(request.url()))external.push(request.url());});
  await page.goto((locale==='en'?'':'/'+locale)+'/dog/vitruvian/measure/');
  await expect(page.locator('#shelf button')).toHaveCount(14);
  await expect(page.locator('script[src="/site-chrome/navigation-groups.js"],link[href="/site-chrome/navigation-groups.css"]')).toHaveCount(0);
  await expect(page.locator('.cnd-lab-fallback')).toHaveAttribute('href',new RegExp('lang='+code+'&sample='+code));
  expect(await page.evaluate(()=>({local:localStorage.length,session:sessionStorage.length}))).toEqual({local:0,session:0});
  const dl=page.waitForEvent('download');await page.locator('#copy').click();const download=await dl;
  const dest=testInfo.outputPath('measure-offline.html');await download.saveAs(dest);
  const {pathToFileURL}=await import('node:url');await page.goto(pathToFileURL(dest).href);
  await expect(page.locator('#shelf button')).toHaveCount(14);await page.locator('#b12').click();await page.locator('#opt').click();await expect(page.locator('#proof')).not.toBeEmpty();
  expect(external).toEqual([]);
 });
}
