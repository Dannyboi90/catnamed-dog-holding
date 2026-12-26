import { test, expect } from '@playwright/test';

test('Dog’s brush suggestion reveals artwork and undo removes the saved stroke', async ({page}) => {
  const audio: string[] = [];
  page.on('request',r=>{if (r.url().endsWith('.mp3')) audio.push(r.url())});
  await page.goto('/paint-with-dog/');
  await page.locator('#openPaint').click();
  await page.waitForFunction(()=>document.querySelector<HTMLCanvasElement>('#art')!
    .getContext('2d')!.getImageData(2,2,1,1).data[3]===255);
  await page.locator('#paint .try').click();
  const marks=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('catnamed.dog:box:1')!).books[0].lines);
  await expect(page.locator('#tips button')).toHaveCount(6);
  await expect(page.locator('#tips button').last()).toHaveAttribute('aria-pressed','true');
  await page.locator('#art').click();
  expect((await marks())[0].kind).toEqual(5);
  await page.locator('#undo').click();
  expect(await marks()).toHaveLength(0);
  await page.locator('#redo').click();
  expect(await marks()).toHaveLength(1);
  expect(audio).toEqual([]);
  await page.locator('#paint .soundBtn').click();
  await expect(page.locator('#effects')).toHaveAttribute('aria-pressed','true');
  await page.locator('#paint .soundBtn').click();
  await expect(page.locator('#effects')).toHaveAttribute('aria-pressed','false');
});
