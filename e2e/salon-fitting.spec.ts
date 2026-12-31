import AxeBuilder from '@axe-core/playwright';
import { devices, expect, test, type Page } from '@playwright/test';

const editions = ['', 'ar/', 'cs/', 'es/', 'fr/', 'hi/', 'it/', 'pt/', 'ru/', 'ur/', 'tr/', 'de/', 'fa/', 'ko/', 'ja/', 'zh-hans/', 'zh-hant/', 'eo/', 'la/', 'tok/'];

// A pretend camera: a flat test pattern, red on its left half and blue on its right. No real camera or person is involved.
async function pretendCamera(page: Page, behavior: 'works' | 'slow' | 'NotAllowedError' | 'NotFoundError' | 'NotReadableError' | 'missing' = 'works') {
  await page.addInitScript(kind => {
    const log = { asked: 0, asks: [] as MediaStreamConstraints[], tracks: [] as MediaStreamTrack[] };
    (window as any).camera = log;
    const getUserMedia = async (asked: MediaStreamConstraints) => {
      log.asked++; log.asks.push(asked);
      if (kind.endsWith('Error')) throw new DOMException('test', kind);
      if (kind === 'slow') await new Promise(resolve => setTimeout(resolve, 700));
      const canvas = document.createElement('canvas'); canvas.width = 640; canvas.height = 480;
      const brush = canvas.getContext('2d')!;
      const draw = () => { brush.fillStyle = '#d02020'; brush.fillRect(0, 0, 320, 480); brush.fillStyle = '#2020d0'; brush.fillRect(320, 0, 320, 480); };
      draw(); setInterval(draw, 40);
      const stream = canvas.captureStream(25);
      log.tracks.push(...stream.getTracks());
      return stream;
    };
    Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: kind === 'missing' ? undefined : { getUserMedia, enumerateDevices: async () => [] } });
  }, behavior);
}
// The Linux build of WebKit has no camera and can't reliably show a pretend one, so there the live view is not tested.
const noCamera = 'WebKit on Linux has no camera';
const cameraOff = (page: Page) => page.evaluate(() => (window as any).camera.tracks.every((track: MediaStreamTrack) => track.readyState === 'ended'));
const pixel = (page: Page, id: string, x: number, y: number) => page.evaluate(([id, x, y]) => {
  const canvas = document.getElementById(id as string) as HTMLCanvasElement;
  return Array.from(canvas.getContext('2d')!.getImageData(Math.round(canvas.width * (x as number)), Math.round(canvas.height * (y as number)), 1, 1).data.slice(0, 3));
}, [id, x, y] as const);
const value = (page: Page, id: string) => page.locator(`#${id}`).evaluate(element => Number((element as HTMLInputElement).value));

test('a selfie goes from the button to the mirror, keeps the chosen look, and switches the camera off', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', noCamera);
  await pretendCamera(page);
  await page.goto('/salon/');
  expect(await page.evaluate(() => (window as any).camera.asked), 'nothing is asked before the button').toBe(0);
  await page.locator('#fit-tab-hair').click();
  await page.locator('#styles [data-style=bob]').click();
  await page.locator('#fit-tab-photo').click();
  await page.locator('#selfie').click();
  await expect(page.locator('#selfie-shoot')).toBeVisible();
  expect(await page.evaluate(() => (window as any).camera.asks[0].audio), 'no sound').toBe(false);
  await page.waitForTimeout(300);
  await page.locator('#selfie-shoot').click();
  await expect(page.locator('#selfie-use')).toBeFocused();
  // The picture matches the mirror view: blue, which the camera sees on its right, is on the left.
  const left = await pixel(page, 'selfie-still', .2, .5);
  expect(left[2]).toBeGreaterThan(left[0]);
  await page.locator('#selfie-use').click();
  await expect(page.locator('#selfie-room')).toBeHidden();
  await expect(page.locator('#fit-tab-hair')).toBeFocused();
  await expect(page.locator('#status')).toHaveText('Photograph ready. Adjust the fitting controls.');
  await expect(page.locator('#styles [data-style=bob]')).toHaveAttribute('aria-pressed', 'true');
  expect(await cameraOff(page)).toBe(true);
  const shown = await pixel(page, 'original', .2, .5);
  expect(shown[2]).toBeGreaterThan(150);
  expect(await page.evaluate(() => (document.getElementById('selfie-still') as HTMLCanvasElement).width), 'the camera window keeps no copy').toBe(1);
  await page.locator('#fit-tab-photo').click();
  await page.locator('#clear').click();
  await expect(page.locator('#clear')).toBeHidden();
  const cleared = await pixel(page, 'original', .2, .5);
  expect(cleared[2]).toBeLessThan(230);
  expect(Math.abs(cleared[2] - cleared[0])).toBeLessThan(60);
});

test('the camera is off after Close, Escape, Retake then Close, and a late permission', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', noCamera);
  await pretendCamera(page, 'slow');
  await page.goto('/salon/');
  await page.locator('#selfie').click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#selfie-room')).toBeHidden();
  await page.waitForTimeout(1000);
  expect(await page.evaluate(() => (window as any).camera.tracks.length), 'permission arrived after the window closed').toBe(1);
  expect(await cameraOff(page)).toBe(true);
  await expect(page.locator('#selfie')).toBeFocused();
  await page.locator('#selfie').click();
  await expect(page.locator('#selfie-shoot')).toBeVisible();
  await page.waitForTimeout(300);
  await page.locator('#selfie-shoot').click();
  await page.locator('#selfie-retake').click();
  await expect(page.locator('#selfie-shoot')).toBeVisible();
  expect(await cameraOff(page)).toBe(false);
  await page.locator('#selfie-close').click();
  expect(await cameraOff(page)).toBe(true);
});

test('the three-second timer counts, takes the picture, and can be stopped', async ({ page, browserName }) => {
  test.skip(browserName === 'webkit', noCamera);
  await pretendCamera(page);
  await page.goto('/salon/');
  await page.locator('#selfie').click();
  await page.locator('#selfie-timer').check();
  await page.locator('#selfie-shoot').click();
  await expect(page.locator('#selfie-count')).toHaveText('3');
  await page.locator('#selfie-shoot').click();
  await expect(page.locator('#selfie-count')).toBeHidden();
  await page.waitForTimeout(3300);
  await expect(page.locator('#selfie-use')).toBeHidden();
  await page.locator('#selfie-shoot').click();
  await expect(page.locator('#selfie-use')).toBeVisible({ timeout: 5000 });
});

for (const [kind, message, again] of [
  ['NotAllowedError', 'The camera is blocked.', true],
  ['NotFoundError', 'No camera was found', false],
  ['NotReadableError', 'The camera did not start.', true],
  ['missing', 'open the camera here', false]
] as const) {
  test(`a camera problem is explained: ${kind}`, async ({ page }) => {
    await pretendCamera(page, kind);
    await page.goto('/salon/');
    await page.locator('#selfie').click();
    await expect(page.locator('#selfie-status')).toContainText(message);
    await expect(page.locator('#selfie-again')).toBeVisible({ visible: again });
    await expect(page.locator('#selfie-shoot')).toBeHidden();
    await page.locator('#selfie-close').click();
    await expect(page.locator('#selfie-room')).toBeHidden();
  });
}

test('undo and redo cover style, color, accessories, and position', async ({ page }) => {
  await page.goto('/salon/');
  await page.locator('#fit-tab-hair').click();
  await page.locator('#styles [data-style=waves]').click();
  await page.locator('.swatches input[value="#aa4f37"]').check({ force: true });
  await page.locator('.field:has(#x) button').last().click();
  expect(await value(page, 'x')).toBe(2);
  await page.locator('#fit-tab-accessories').click();
  await page.locator('#acc-tiara').check();
  const undo = page.locator('#fit-undo'), redo = page.locator('#fit-redo');
  await undo.click();
  await expect(page.locator('#acc-tiara')).not.toBeChecked();
  await undo.click();
  expect(await value(page, 'x')).toBe(0);
  await undo.click();
  await expect(page.locator('#color')).toHaveValue('#392822');
  await expect(page.locator('.swatches input[value="#392822"]')).toBeChecked();
  await undo.click();
  await expect(page.locator('#styles [data-style=crop]')).toHaveAttribute('aria-pressed', 'true');
  await expect(undo).toHaveAttribute('aria-disabled', 'true');
  for (let i = 0; i < 4; i++) await redo.click();
  await expect(page.locator('#acc-tiara')).toBeChecked();
  await expect(page.locator('#styles [data-style=waves]')).toHaveAttribute('aria-pressed', 'true');
  expect(await value(page, 'x')).toBe(2);
  await expect(redo).toHaveAttribute('aria-disabled', 'true');
  await page.locator('#fit-tab-accessories').focus();
  await page.keyboard.press('Control+z');
  await expect(page.locator('#acc-tiara')).not.toBeChecked();
});

test('dragging moves the open layer, the round handle resizes and turns it, and Escape puts it back', async ({ page }) => {
  await page.goto('/salon/');
  await page.locator('#fit-tab-hair').click();
  await page.locator('#preview').scrollIntoViewIfNeeded();
  const box = (await page.locator('#preview').boundingBox())!;
  const at = (x: number, y: number) => [box.x + box.width * x, box.y + box.height * y] as const;
  await page.mouse.move(...at(.5, .3)); await page.mouse.down(); await page.mouse.move(...at(.6, .4), { steps: 5 }); await page.mouse.up();
  expect(await value(page, 'x')).toBeGreaterThan(30);
  expect(await value(page, 'y')).toBeGreaterThan(38);
  await page.locator('#fit-undo').click();
  expect(await value(page, 'x')).toBe(0);
  Object.assign(box, await page.locator('#preview').boundingBox());
  const grip = (await page.locator('.fit-grip').boundingBox())!;
  const gx = grip.x + grip.width / 2, gy = grip.y + grip.height / 2;
  await page.mouse.move(gx, gy); await page.mouse.down(); await page.mouse.move(gx + 5, gy + 60, { steps: 6 }); await page.mouse.up();
  expect(await value(page, 'size')).toBeGreaterThan(115);
  expect(await value(page, 'angle')).toBeGreaterThan(5);
  const size = await value(page, 'size');
  Object.assign(box, await page.locator('#preview').boundingBox());
  await page.mouse.move(...at(.5, .3)); await page.mouse.down(); await page.mouse.move(...at(.3, .2), { steps: 4 });
  await expect.poll(() => value(page, 'x')).toBeLessThan(-30);
  await page.keyboard.press('Escape'); await page.mouse.up();
  expect(await value(page, 'x')).toBe(0);
  expect(await value(page, 'size')).toBe(size);
});

test('a chosen photo can be enlarged and moved under the hairstyle', async ({ page }) => {
  await page.goto('/salon/');
  const png = await page.evaluate(() => { const c = document.createElement('canvas'); c.width = 360; c.height = 440; const b = c.getContext('2d')!; b.fillStyle = '#20a020'; b.fillRect(0, 0, 360, 440); b.fillStyle = '#f0f000'; b.fillRect(0, 0, 36, 440); return c.toDataURL('image/png').split(',')[1]; });
  await expect(page.locator('#fit-photo')).toBeHidden();
  await page.locator('#photo').setInputFiles({ name: 'test.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') });
  await expect(page.locator('#fit-photo')).toBeVisible();
  expect((await pixel(page, 'original', .05, .5))[0]).toBeGreaterThan(200);
  await page.locator('#psize').fill('200');
  expect((await pixel(page, 'original', .05, .5))[0]).toBeLessThan(80);
  await page.locator('#px').fill('90');
  expect((await pixel(page, 'original', .05, .5))[0]).toBeGreaterThan(200);
});

test('the brush paints when its tool is open and undoes from the main button', async ({ page }) => {
  await page.goto('/salon/');
  await page.locator('#fit-tab-brush').click();
  await expect(page.locator('#brush-mode')).toHaveValue('paint');
  await page.locator('#brush-color').fill('#00ff00');
  await page.locator('#brush-opacity').fill('100');
  await page.locator('#preview').scrollIntoViewIfNeeded();
  const before = await pixel(page, 'preview', .5, .8), box = (await page.locator('#preview').boundingBox())!;
  await page.mouse.click(box.x + box.width / 2, box.y + box.height * .8);
  expect((await pixel(page, 'preview', .5, .8))[1]).toBeGreaterThan(200);
  await page.locator('#fit-undo').click();
  expect(await pixel(page, 'preview', .5, .8)).toEqual(before);
  await page.locator('#fit-tab-hair').click();
  await expect(page.locator('#brush-mode')).toHaveValue('off');
});

test('saved pictures are twice the old size', async ({ page }) => {
  await page.goto('/salon/');
  await page.locator('#fit-tab-save').click();
  for (const [frame, width, height] of [['plain', 720, 950], ['70s', 1040, 1330], ['reveal', 1040, 1330]] as const) {
    await page.locator(`.chips input[value="${frame}"]`).check({ force: true });
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#download').click()]);
    const { readFile } = await import('node:fs/promises');
    const file = await readFile((await download.path())!);
    expect([file.readUInt32BE(16), file.readUInt32BE(20)], frame).toEqual([width, height]);
  }
});

test('the tools work from the keyboard', async ({ page }) => {
  await page.goto('/salon/');
  await page.locator('#fit-tab-photo').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#fit-tab-hair')).toBeFocused();
  await expect(page.locator('#fit-panel-hair')).toBeVisible();
  await page.keyboard.press('End');
  await expect(page.locator('#fit-panel-save')).toBeVisible();
  await page.goto('/ar/salon/');
  await page.locator('#fit-tab-photo').focus();
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('#fit-tab-hair')).toBeFocused();
});

test('every edition opens every tool at 320 px with no sideways scrolling, English spillover, or errors', async ({ page, browserName }) => {
  test.setTimeout(240_000);
  await pretendCamera(page);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/salon/');
  const english = await page.evaluate(() => [document.getElementById('selfie')!.textContent, document.getElementById('selfie-title')!.textContent, document.getElementById('selfie-room')!.dataset.denied]);
  for (const edition of editions) {
    await page.goto(`/${edition}salon/`);
    for (const tool of ['photo', 'hair', 'accessories', 'makeup', 'brush', 'save']) {
      await page.locator(`#fit-tab-${tool}`).click();
      await expect(page.locator(`#fit-panel-${tool}`), `${edition} ${tool}`).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${edition} ${tool}`).toBeLessThanOrEqual(0);
    }
    await page.locator('#fit-tab-photo').click();
    await page.locator('#selfie').click();
    if (browserName !== 'webkit') await expect(page.locator('#selfie-shoot'), edition).toBeVisible();
    expect(await page.locator('#selfie-room').evaluate(element => element.scrollWidth - element.clientWidth), edition).toBeLessThanOrEqual(0);
    if (edition) for (const [i, text] of (await page.evaluate(() => [document.getElementById('selfie')!.textContent, document.getElementById('selfie-title')!.textContent, document.getElementById('selfie-room')!.dataset.denied])).entries()) expect(text, edition).not.toBe(english[i]);
    await page.locator('#selfie-close').click();
  }
  expect(errors).toEqual([]);
});

for (const [name, route, size] of [['English on a desktop', '/salon/', { width: 1280, height: 800 }], ['Arabic on a phone', '/ar/salon/', { width: 390, height: 844 }]] as const) {
  test(`every tool and the camera window pass the automated accessibility checks: ${name}`, async ({ page, browserName }) => {
    test.setTimeout(120_000);
    await pretendCamera(page);
    await page.setViewportSize(size);
    await page.goto(route);
    const found: string[] = [];
    const check = async (where: string) => {
      const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      for (const violation of result.violations) found.push(`${where} ${violation.id}: ${violation.nodes.map(node => node.target.join(' ')).slice(0, 4).join(', ')}`);
    };
    for (const tool of ['photo', 'hair', 'accessories', 'makeup', 'brush', 'save']) { await page.locator(`#fit-tab-${tool}`).click(); await check(tool); }
    await page.locator('#fit-tab-photo').click();
    await page.locator('#selfie').click();
    if (browserName !== 'webkit') await expect(page.locator('#selfie-shoot')).toBeVisible();
    await check('camera');
    expect(found).toEqual([]);
  });
}

test('on a phone the mirror stays in view, and touch moves it only after direct editing is on', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'uses the Chromium touch protocol');
  const context = await browser.newContext({ ...devices['Pixel 7'], baseURL: 'http://127.0.0.1:4175' });
  const page = await context.newPage();
  await page.goto('/salon/');
  await page.locator('#fit-tab-hair').tap();
  await page.locator('#size').scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const box = (await page.locator('#preview').boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.height).toBeGreaterThan(250);
  const session = await context.newCDPSession(page);
  const touch = (type: 'touchStart' | 'touchMove' | 'touchEnd', points: number[][]) => session.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) });
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
  const swipe = async () => { await touch('touchStart', [[cx, cy]]); for (let i = 1; i <= 5; i++) await touch('touchMove', [[cx + i * 8, cy]]); await touch('touchEnd', []); await page.waitForTimeout(80); };
  await swipe();
  expect(await value(page, 'x')).toBe(0);
  await page.waitForTimeout(500); // a tap right after a swipe only stops the browser's glide
  await page.locator('#touch-edit').tap();
  await expect(page.locator('#touch-edit')).toBeChecked();
  await swipe();
  expect(await value(page, 'x')).toBeGreaterThan(30);
  // two fingers: spread and turn
  await touch('touchStart', [[cx - 40, cy]]); await touch('touchStart', [[cx - 40, cy], [cx + 40, cy]]);
  for (let i = 1; i <= 6; i++) await touch('touchMove', [[cx - 40 - i * 3, cy - i * 2], [cx + 40 + i * 3, cy + i * 2]]);
  await touch('touchEnd', []); await page.waitForTimeout(80);
  expect(await value(page, 'size')).toBeGreaterThan(130);
  expect(await value(page, 'angle')).toBeGreaterThan(5);
  await page.waitForTimeout(500);
  await page.locator('#fit-undo').tap();
  expect(await value(page, 'size')).toBe(100);
  await context.close();
});
