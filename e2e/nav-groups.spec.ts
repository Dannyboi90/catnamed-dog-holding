import { expect, test } from '@playwright/test';
const editions=['en','ar','es','fr','it','pt','cs','hi','ur','ru','tr','de','fa','ko','ja','zh-hans','zh-hant','eo','la','tok'];
for(const locale of editions) {
 test(locale+' navigation grouping and mobile reachability', async ({page})=>{
  await page.setViewportSize({width:390,height:844});await page.goto(locale==='en'?'/':'/'+locale+'/');
  const nav=page.locator('header .cnd-structured-nav').first();
  for(const [group,count] of [['meet',3],['play',6],['learn',4]] as const){
   const menu=nav.locator('[data-cnd-group="'+group+'"]');await expect(menu.locator('a')).toHaveCount(count);
   await expect(menu.locator('div')).toBeHidden();await menu.locator('summary').click();await expect(menu.locator('div')).toBeVisible();
   const b=await menu.locator('div').boundingBox();expect(b).not.toBeNull();expect(b!.x).toBeGreaterThanOrEqual(0);expect(b!.x+b!.width).toBeLessThanOrEqual(391);
   await page.keyboard.press('Escape');await expect(menu.locator('div')).toBeHidden();
  }
  // Both open this language's own page; on the ten newer home pages the language script also adds its ?reading= mark.
  const prefix=locale==='en'?'':'/'+locale,opens=async(link:import('@playwright/test').Locator)=>new URL((await link.getAttribute('href'))!).pathname;
  expect(await opens(nav.locator('[data-cnd-group=meet] a').nth(2))).toBe(prefix+'/dog/anatomy/');
  expect(await opens(nav.locator('a.cnd-link[href*="/dog/vitruvian/"]'))).toBe(prefix+'/dog/vitruvian/measure/');
  expect(await opens(nav.locator('[data-cnd-group=learn] a').nth(3))).toBe(prefix+'/building-with-dog/');
  const footer=page.locator('.cnd-footer-nav').first();await expect(footer.locator('[data-cnd-group=play] a')).toHaveCount(6);await expect(footer.locator('[data-cnd-group=meet] a')).toHaveCount(3);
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
   const navTargets=await page.locator('header .cnd-structured-nav>details>summary,header .cnd-structured-nav>a,.cnd-footer-nav>details>summary,.cnd-footer-nav>a').evaluateAll(els=>els.filter(e=>e.getClientRects().length).map(e=>{const r=e.getBoundingClientRect();return {name:e.textContent,w:r.width,h:r.height}}));
   for(const t of navTargets){expect(t.w,t.name||undefined).toBeGreaterThanOrEqual(44);expect(t.h,t.name||undefined).toBeGreaterThanOrEqual(44);}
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
  await expect(d.locator('a')).toHaveCount(6);await d.locator('summary').focus();await page.keyboard.press('Enter');await expect(d.locator('div')).toBeVisible();await page.keyboard.press('Enter');await expect(d.locator('div')).toBeHidden();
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
  await expect(page.locator('.cnd-notebook-brand img')).toBeVisible();
  await expect(page.locator('.cnd-notebook-brand img')).toHaveAttribute('src',/^data:image\/svg\+xml;base64,/);
  expect(await page.locator('.cnd-notebook-brand img').evaluate((e:HTMLImageElement)=>e.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('script[src="/site-chrome/navigation-groups.js"],link[href="/site-chrome/navigation-groups.css"]')).toHaveCount(0);
  await expect(page.locator('.cnd-lab-fallback')).toHaveAttribute('href',new RegExp('lang='+code+'&sample='+code));
  expect(await page.evaluate(()=>({local:localStorage.length,session:sessionStorage.length}))).toEqual({local:0,session:0});
  const dl=page.waitForEvent('download');await page.locator('#copy').click();const download=await dl;
  const dest=testInfo.outputPath('measure-offline.html');await download.saveAs(dest);
  const {pathToFileURL}=await import('node:url');await page.goto(pathToFileURL(dest).href);
  await expect(page.locator('#shelf button')).toHaveCount(14);await expect(page.locator('.cnd-notebook-brand img')).toBeVisible();expect(await page.locator('.cnd-notebook-brand img').evaluate((e:HTMLImageElement)=>e.naturalWidth)).toBeGreaterThan(0);await page.locator('#b12').click();await page.locator('#opt').click();await expect(page.locator('#proof')).not.toBeEmpty();
  expect(external).toEqual([]);
 });
}

for(const [locale,width,theme] of [
 ['en',1440,'light'],['en',390,'light'],['ar',1440,'light'],['ar',390,'light'],['ru',390,'light'],['ja',390,'light'],['en',390,'dark'],['ar',390,'dark']
] as const){
 test(locale+' brand navigation '+theme+' '+width,async({page},info)=>{
  await page.setViewportSize({width,height:900});await page.emulateMedia({colorScheme:theme,reducedMotion:'reduce'});await page.goto(locale==='en'?'/':'/'+locale+'/');
  const nav=page.locator('header .cnd-structured-nav'),menu=nav.locator('[data-cnd-group=play]'),summary=menu.locator('summary'),panel=menu.locator('div');
  const closed=await summary.evaluate(e=>{let c=getComputedStyle(e),d=getComputedStyle(e.parentElement!),n=getComputedStyle(e.closest('nav')!);return {font:c.fontFamily,navFont:n.fontFamily,size:c.fontSize,weight:c.fontWeight,ink:c.color,height:e.getBoundingClientRect().height,border:d.borderTopWidth,padding:d.paddingTop,bg:d.backgroundColor}});
  expect(closed.font).toBe(closed.navFont);expect(closed.weight).toBe('600');expect(closed.height).toBeGreaterThanOrEqual(44);expect(closed.border).toBe('0px');expect(closed.padding).toBe('0px');expect(closed.bg).toBe('rgba(0, 0, 0, 0)');if(theme==='light')expect(closed.ink).toBe('rgb(49, 84, 190)');
  if(info.project.name==='chromium')await info.attach('header-closed-'+locale+'-'+width+'-'+theme,{body:await page.screenshot(),contentType:'image/png'});
  await summary.click();await expect(panel).toBeVisible();const pane=await panel.evaluate(e=>{let c=getComputedStyle(e),h=getComputedStyle(e.closest('header')!),r=e.getBoundingClientRect();return {bg:c.backgroundColor,headerBg:h.backgroundColor,color:c.color,radius:c.borderRadius,border:c.borderTopColor,width:r.width,left:r.left,right:r.right,inner:innerWidth,scroll:document.documentElement.scrollWidth}});
  expect(pane.bg).toBe(pane.headerBg);expect(pane.color).toBe(closed.ink);expect(pane.radius).toBe('10px');if(theme==='light')expect(pane.border).toBe('rgb(83, 49, 117)');if(width>1090){expect(pane.width).toBeGreaterThanOrEqual(280);expect(pane.width).toBeLessThanOrEqual(320)}expect(pane.left).toBeGreaterThanOrEqual(0);expect(pane.right).toBeLessThanOrEqual(width);expect(pane.scroll).toBeLessThanOrEqual(width+1);
  if(info.project.name==='chromium')await info.attach('header-open-'+locale+'-'+width+'-'+theme,{body:await page.screenshot(),contentType:'image/png'});
  await page.keyboard.press('Escape');await expect(summary).toBeFocused();
  const footer=page.locator('.cnd-footer-nav');await footer.scrollIntoViewIfNeeded();const f=footer.locator('[data-cnd-group=play]');await f.locator('summary').click();await expect(f.locator('div')).toBeVisible();const fbox=await f.locator('div').boundingBox();expect(fbox).not.toBeNull();expect(fbox!.x).toBeGreaterThanOrEqual(0);expect(fbox!.x+fbox!.width).toBeLessThanOrEqual(width+1);
  if(info.project.name==='chromium')await info.attach('footer-open-'+locale+'-'+width+'-'+theme,{body:await page.screenshot(),contentType:'image/png'});
 });
}
