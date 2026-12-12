# Shared source manifests

## Daniel and Dog companion

The canonical companion files come from the public `Dannyboi90/dogs-atelier` repository at commit `313827eca28862ae4b8ef280477a476dc171c6fd`.

| Local path | Canonical path | SHA-256 |
| --- | --- | --- |
| `paw/play.js` | `paw/play.js` | `dd48a7b5c617c55823b1b7e187206a0b0817f5b07e4ca4a6456ddcf615cf978f` |
| `paw/play.css` | `paw/play.css` | `1f5908016bb8afd159e5657d2ec196db401d2687ed2e79cafe4c9b4ab345cfe2` |

The two canonical files must remain byte-identical to that source commit. Do not edit, sort, format, minify, or append to them locally.

The site-specific accessibility integration is maintained separately in:

- `paw/play-a11y.js`
- `paw/play-a11y.css`

Every public HTML route loads the canonical CSS and script first, then the integration files. This preserves canonical ownership while enforcing locale-aware direction, focus contrast, label relationships, canvas hiding, repeated live announcements, and narrow-screen reading-lane behavior for Cat Named Dog.

The protected-hash test in `test/site.test.mjs` verifies the canonical bytes. The Playwright behavior suite verifies the resulting companion controls in Chromium, Firefox, and WebKit.
