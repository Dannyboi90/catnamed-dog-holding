# Localization

## Supported editions

The site uses one English source route and nine localized route prefixes:

| Language | Locale | Prefix | Direction |
| --- | --- | --- | --- |
| English | `en-US` | none | left to right |
| Arabic | `ar-SA` | `ar/` | right to left |
| Czech | `cs-CZ` | `cs/` | left to right |
| Spanish | `es-ES` | `es/` | left to right |
| French | `fr-FR` | `fr/` | left to right |
| Hindi | `hi-IN` | `hi/` | left to right |
| Italian | `it-IT` | `it/` | left to right |
| Portuguese (Brazil) | `pt-BR` | `pt/` | left to right |
| Russian | `ru-RU` | `ru/` | left to right |
| Urdu | `ur-PK` | `ur/` | right to left |

## Source of truth

English defines behavior and factual scope. Each localized page is independently reviewable HTML rather than a runtime translation layer. Localized Vitruvian and Inside Dog's Head scripts preserve the same interaction logic while translating names, labels, and status messages.

Language alternatives and `hreflang` values must use the full locale tags. Do not change route directories or public URLs when editing copy.

## Editorial rules

- Preserve the intended regional voice: Saudi Najdi and Qasimi framing in Arabic, respectful Hindi, natural European-language register, and Pakistani Urdu.
- Translate user-facing control names, titles, descriptions, and dynamic announcements together.
- Keep product names, formulas, identifiers, model names, and the `o200k_base` encoder in left-to-right isolated text inside right-to-left documents.
- Localize numeral display only when it improves the edition. Do not convert numeric values in calculations or source URLs.
- Keep the 120 tokenized Math story entries byte-stable unless their own data source and review explicitly change.
- Preserve jokes, Dog's voice, artwork descriptions, and the relationship between visible and accessible names.

## Responsive and direction checks

Long localized titles must wrap. Use logical CSS properties such as `border-inline-start`, `padding-inline-start`, and `text-align:start`. A range control representing a physical left-to-right scale needs explicit `dir="ltr"` in right-to-left editions.

Run `npm test` after any localized edit. Follow with visual review at desktop and 320 CSS-pixel widths for Arabic, Russian, and Urdu.
