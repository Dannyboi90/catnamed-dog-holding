# Build and local preview

## Prerequisites

- Python 3 for a local static file server.
- Node.js 20 or newer for repository checks.
- Playwright browser binaries for end-to-end testing.
- A web browser for visual, keyboard, and responsive review.

The site has no runtime package dependencies, transpilation step, or generated production bundle. Playwright and axe are development-only test dependencies.

## Preview

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/`. Use a static server rather than opening HTML files directly. Root-relative favicon, font, script, and 404 paths only behave correctly when served from an origin.

## Checks

Run all Node tests:

```sh
npm test
```

Run the CI entry point:

```sh
npm run check
```

The checks do not install packages or modify source files.

Install locked development dependencies and browser engines:

```sh
npm ci
npx playwright install
```

Run the complete browser matrix:

```sh
npm run test:e2e
```

## What is not built

Do not generate replacement HTML, minified scripts, artwork, token data, or localized copy during release preparation. Source files are the deployed artifacts. Replace `paw/play.js` or `paw/play.css` only with reviewed canonical bytes recorded in [Shared source manifests](shared-sources.md); never reformat those files locally.
