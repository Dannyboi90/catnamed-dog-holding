import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const editions = {'en':'en-US','ar':'ar-SA','cs':'cs-CZ','de':'de','eo':'eo','es':'es-ES','fa':'fa','fr':'fr-FR','hi':'hi-IN','it':'it-IT','ja':'ja','ko':'ko','la':'la','pt':'pt-BR','ru':'ru-RU','tok':'tok','tr':'tr','ur':'ur-PK','zh-hans':'zh-Hans','zh-hant':'zh-Hant'};
const prefix = (locale:string) => locale === 'en' ? '' : '/' + locale;
const cues = ['00:00.000 --> 00:06.000','00:06.000 --> 00:13.000','00:13.000 --> 00:21.800','00:21.800 --> 00:31.500','00:31.500 --> 00:44.200','00:44.200 --> 00:51.500','00:51.500 --> 01:00.000'];

for (const [locale,tag] of Object.entries(editions)) {
  test(`Night Watch ${locale}: localized home, manual player, captions, reflow and privacy`, async ({page,request}, testInfo) => {
    const route=prefix(locale)+'/night-watch/';
    await page.setViewportSize({width:1440,height:900});
    await page.goto(prefix(locale)+'/');
    await expect(page.locator(`#creations a[href="https://catnamed.dog${route}"]`)).toHaveCount(1);
    const responses: string[] = [], errors: string[] = [];
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',r=>responses.push(r.url()));
    await page.goto(route);
    await page.evaluate(()=>document.fonts.ready);
    const html=page.locator('html'), video=page.locator('video');
    await expect(html).toHaveAttribute('lang', tag);
    await expect(html).toHaveAttribute('dir', ['ar','fa','ur'].includes(locale)?'rtl':'ltr');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(video).toHaveCount(1);
    await expect(video).toHaveAttribute('preload','none');
    expect(await video.evaluate((v:HTMLVideoElement)=>({autoplay:v.autoplay,paused:v.paused,time:v.currentTime}))).toEqual({autoplay:false,paused:true,time:0});
    await expect(video.locator('source')).toHaveAttribute('src','/night-watch/night-watch.mp4');
    await expect(video.locator('track')).toHaveCount(20);
    await expect(video.locator('track[default]')).toHaveCount(1);
    await expect(video.locator('track[default]')).toHaveAttribute('src',`/night-watch/${locale}.vtt`);
    expect(await video.evaluate((v:HTMLVideoElement)=>v.textTracks.length)).toBe(20);
    const trackResponse=await request.get(`/night-watch/${locale}.vtt`);
    expect(trackResponse.ok()).toBeTruthy();
    const track=await trackResponse.text();
    expect(track.startsWith('WEBVTT')).toBeTruthy();
    expect(track.split('-->').length-1).toBe(7);
    for(const cue of cues) expect(track).toContain(cue);
    await expect(page.locator('#night-advisory')).toBeVisible();
    await expect(page.locator('#night-description')).toBeVisible();
    const picker=page.locator('.cnd-language-picker');
    for(const width of [1440,390,320]) {
      await page.setViewportSize({width,height:width===1440?900:844});
      expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2)).toBeTruthy();
      await picker.locator('summary').click();
      await expect(picker.locator('a')).toHaveCount(20);
      await expect(picker.locator('a[aria-current="page"]')).toHaveAttribute('href',route);
      await expect.poll(()=>picker.locator('.dog-options').evaluate(el=>{const r=el.getBoundingClientRect();return r.left>=-2 && r.right<=innerWidth+2;}),{message:`Language menu overflow at ${width}px`}).toBeTruthy();
      await picker.locator('summary').click();
      if(testInfo.project.name==='chromium' && ['en','ar','ja','eo','la','tok'].includes(locale) && width!==320) {
        await testInfo.attach(`night-watch-${locale}-${width}`,{body:await page.screenshot({fullPage:true}),contentType:'image/png'});
      }
    }
    if(testInfo.project.name==='chromium'){
      const axe=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
      expect(axe.violations).toEqual([]);
    }
    expect(responses.filter(u=>!u.startsWith('http://127.0.0.1:4175/')&&!u.startsWith('data:')&&!u.startsWith('blob:'))).toEqual([]);
    // preload=none is a browser hint; an engine can obtain metadata. The video must never play or advance before explicit activation.
    expect(await video.evaluate((v:HTMLVideoElement)=>({autoplay:v.autoplay,paused:v.paused,time:v.currentTime}))).toEqual({autoplay:false,paused:true,time:0});
    expect(await page.evaluate(()=>({local:localStorage.length,session:sessionStorage.length}))).toEqual({local:0,session:0});
    expect(errors).toEqual([]);
  });
}

test('Night Watch representative real playback where engine supports the supplied MP4', async ({page},testInfo)=>{
  await page.goto(testInfo.project.name==='firefox'?'/ar/night-watch/':testInfo.project.name==='webkit'?'/ja/night-watch/':'/night-watch/');
  const video=page.locator('video');
  const support=await video.evaluate((v:HTMLVideoElement)=>v.canPlayType('video/mp4; codecs="avc1.64001f, mp4a.40.2"'));
  test.skip(!support,'Engine lacks H.264/AAC decode support in this CI image; signed-out Chrome playback is checked separately.');
  await video.evaluate(async(v:HTMLVideoElement)=>{v.muted=true; await v.play();});
  await expect.poll(()=>video.evaluate((v:HTMLVideoElement)=>v.currentTime),{timeout:20000}).toBeGreaterThan(.25);
  expect(await video.evaluate((v:HTMLVideoElement)=>({width:v.videoWidth,height:v.videoHeight,duration:v.duration}))).toEqual({width:1280,height:720,duration:60});
  await video.evaluate((v:HTMLVideoElement)=>v.pause());
  expect(await video.evaluate((v:HTMLVideoElement)=>v.paused)).toBeTruthy();
});
