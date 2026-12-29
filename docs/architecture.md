# Architecture

## Model

The repository is a dependency-free static site. Each route is an HTML document with colocated or shared CSS and JavaScript. GitHub Pages serves these files without a bundler, framework, API, database, or server-rendering layer.

The public content has five route families:

1. Home.
2. Meet Dog.
3. The Anatomy of One Dog, and The Measure of Dog with The Vitruvian Dog as its Plate 01.
4. Inside Dog's Head.
5. The Math of Mischief.

Each family is maintained in English and nine localized editions.

## Shared and localized files

The shared site chrome is stored in `site-chrome/`. Language direction, fonts, and language-picker treatment are stored in `locale/`.

The folio CSS and artwork are shared from `dog/vitruvian/`. The ten old Vitruvian Dog pages at that address forward to The Measure of Dog in the same language; `dog/vitruvian/forward.js` also honors old `?reading=` links.

Inside Dog's Head shares `data.js`, `evidence.js`, `lab.js`, `desk.js`, `lab.css`, and the Math engine. Each localized UI file supplies localized labels and explanatory copy.

The Math pages embed immutable copy templates that define the ten scenes and 120 tokenized lists. The shared `math.js` performs all probability, training, and context-budget calculations.

## 404 routing

GitHub Pages may serve the root `404.html` when a nonexistent path begins with a locale prefix. `site-chrome/404-locale.js` recognizes the first path segment and redirects known locales to their translated `404.html`. English and unknown locale prefixes stay on the English page.

## Security and privacy boundaries

Pages set a restrictive Content Security Policy. Scripts and styles are same-origin, outbound connections are disabled, referrers are not sent, and form or frame submission is disabled.

All interactive demonstrations run in the browser with checked-in data. There is no model endpoint, analytics client, external storage adapter, cookie, or service worker. The companion persists only its paused, silent, and hidden interface preferences in browser-local storage.

## Navigation and metadata

The menu is defined once, in `site-chrome/menu.json`, for all three sites. See `docs/menu.md`.

Each public route has localized page metadata and Open Graph metadata. Language alternatives use their full locale tags, including `en-US`. Public pages request indexing; localized 404 pages request omission from search indexes.

The site intentionally preserves its public URLs, canonical URLs, CNAME, artwork references, and external educational citations.
