# Cat Named Dog

Cat Named Dog is a static, multilingual site for Dog, AI curiosities, and small web experiments. GitHub Pages serves the files directly from this repository; there is no application server or production build step.

## Public site

- [Cat Named Dog home page](https://catnamed.dog/)
- [Meet Dog](https://catnamed.dog/dog/)
- [The Anatomy of One Dog](https://catnamed.dog/dog/anatomy/)
- [The Measure of Dog](https://catnamed.dog/dog/vitruvian/measure/), which opens with The Vitruvian Dog as Plate 01
- [Inside Dog's Head](https://catnamed.dog/inside-dogs-head/)
- [The Math of Mischief](https://catnamed.dog/inside-dogs-head/math/)

The five content routes are available in English, Arabic, Czech, Spanish, French, Hindi, Italian, Portuguese (Brazil), Russian, and Urdu.

## Local development

The site requires no runtime package installation. Use a static server so root-relative asset and redirect paths behave as deployed:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`.

Run the dependency-free regression suite with:

```sh
npm test
```

Run the same checks through the documented CI entry point with:

```sh
npm run check
```

Run the 708 Playwright checks across Chromium, Firefox, and WebKit with:

```sh
npm run test:e2e
```

Install the browser binaries once with:

```sh
npx playwright install
```

Node.js 20 or newer is required for the test commands.

## Repository map

- `index.html` and locale directories contain the landing pages and the localized Meet Dog, Anatomy and Measure of Dog pages.
- `inside-dogs-head/` contains the language lab, its localized editions, shared tokenizer data, and the Math of Mischief experiments.
- `site-chrome/` and `locale/` contain shared styles, fonts, language assets, and the locale-aware 404 router.
- `dog/vitruvian/` contains the shared folio stylesheet and artwork, the notebook in `measure/`, and a page that forwards the old Vitruvian Dog address to it.
- `site-chrome/menu.json` defines the one menu used by this site, Dog's Room and the Atelier. See `docs/menu.md`.
- `test/` and `scripts/` contain source-level repository verification.
- `e2e/` contains browser route, accessibility, interaction, responsive, and visual regression tests.
- `docs/` contains architecture and operating guidance.

## Protected content

The tokenized language dataset, Math calculation script, ten Math copy templates, artwork, URLs, Content Security Policy, privacy model, and `paw/play.js` plus `paw/play.css` are protected by regression checks. Changes to those surfaces require explicit ownership and a corresponding review.

## Documentation

- [Architecture](docs/architecture.md)
- [Build and local preview](docs/build.md)
- [Testing](docs/testing.md)
- [Accessibility](docs/accessibility.md)
- [Localization](docs/localization.md)
- [Privacy](docs/privacy.md)
- [Recovery](docs/recovery.md)
- [Deployment](docs/deployment.md)
- [Shared source manifests](docs/shared-sources.md)
- [Site review, 29 December 2026](docs/site-review-2026-12-29.md)

## License and assets

Font license files are included alongside their font assets. Artwork and page copy belong to the project; do not replace URLs or artwork without the corresponding editorial and accessibility review.
