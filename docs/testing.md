# Testing

The repository uses the Node.js test runner for source-level checks and Playwright with axe for browser testing.

## Test command

```sh
npm test
```

The suite in `test/site.test.mjs` covers:

- Resolution of local scripts, styles, images, links, and the favicon.
- Titles, descriptions, Open Graph metadata, canonical URLs, language tags, and indexing state.
- Locale-aware 404 routing and the existence of translated 404 documents.
- The old Vitruvian Dog addresses forwarding to The Measure of Dog, RTL CSS, and narrow-viewport wrapping.
- One menu: every page and script against `site-chrome/menu.json` (`test/menu.test.mjs`).
- Meet Dog focus visibility and grid shrink behavior.
- Localized breed names and Arabic, Urdu, French, Hindi, and Italian mixed-direction content.
- Required AI education claims and official-source links in all ten Math editions.
- Rejection of control bytes below `0x20`, except tab, line feed, and carriage return.
- Protected hashes for `paw`, tokenizer data, Math calculations, and all ten embedded Math copy templates.
- Shared asset references for the folio.

## CI entry point

```sh
npm run check
```

The command runs the same Node test suite. GitHub Actions uses `npm ci` and this entry point in `.github/workflows/site-check.yml`.

## Browser suite

Install the lockfile dependencies and Playwright engines:

```sh
npm ci
npx playwright install
```

Run the browser suite:

```sh
npm run test:e2e
```

The suite contains 708 engine-tagged checks:

- All 60 public documents in Chromium, Firefox, and WebKit.
- Axe WCAG 2.0, 2.1, and 2.2 AA-tag checks for every public document.
- Meet Dog, Anatomy, forwarding, Math, tokenizer, memory, disclosure, and native-dialog behavior.
- Reflow checks at 320, 375, 390, 430, 768, 1024, 1440, and 1920 pixels plus landscape phone dimensions.
- Arabic, Hindi, Urdu, Russian, and Italian direction and localization behavior.
- Two Chromium visual baselines per supported development platform: the home page and Arabic Anatomy page. The Anatomy baseline exists for Linux; a Mac creates its own on the first run.

All three Playwright engines are installed in CI with `npx playwright install --with-deps`. Local runs require matching browser binaries. WebKit follows the macOS Safari keyboard preference for Option plus Tab when navigating links by keyboard; the test uses that engine-specific sequence.

## Manual checks

Automated checks do not replace visual or assistive-technology review. Before release:

1. Preview English, Arabic, Hindi, Russian, and Urdu routes.
2. Verify the 320 CSS-pixel layout on the Russian Meet Dog and Anatomy pages.
3. Complete a keyboard pass through skip links, family-tree controls, disclosure menus, and Anatomy controls.
4. Confirm dynamic status text in a screen reader.
5. Open each localized 404 route and an invalid path beneath a known locale.
6. Compare artwork and canonical URLs with the accepted release.

## Baseline updates

Run `npm run test:e2e:visual -- --update-snapshots` only after a visual change has been reviewed. Commit the resulting platform-specific PNG files under `e2e/visual-baselines/<platform>/`. Visual captures wait for fonts and exclude the dynamic companion and its reserved spacer.
