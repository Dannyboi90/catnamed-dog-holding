# Shared source manifests

## Daniel and Dog companion

The shared companion, language, style and greeting files come from [Dannyboi90/dogs-atelier](https://github.com/Dannyboi90/dogs-atelier/commit/17a02810ec81f99f0708dc740d9eae5e30252379). The three sites use identical copies of the files below.

| Shared path | SHA-256 |
| --- | --- |
| paw/play.js | b501a34e2989006f22231e5dcd68ea9edbe219b7b44d84f5386f668bf6e961bb |
| paw/play.css | 1f5908016bb8afd159e5657d2ec196db401d2687ed2e79cafe4c9b4ab345cfe2 |
| locale/editions.js | c87ebc64ef43c89806127912496b7220cc102ece979eca1fd445a5ac3fb05b19 |
| field/site.css | 691f49db6cea83dc7b838d34dfa5517f5736abbf2d6cce1e4439b4fbb26e16f8 |
| field/hello.js | 53e7500ec99c3a21b5e2a35850dfbae3370c74f3b5f0eb960022aae287c18797 |

The site-specific accessibility integration is maintained separately in:

- `paw/play-a11y.js`
- `paw/play-a11y.css`

Every public HTML route loads the canonical CSS and script first, then the integration files. This preserves canonical ownership while enforcing locale-aware direction, focus contrast, label relationships, canvas hiding, repeated live announcements, and narrow-screen reading-lane behavior for Cat Named Dog.

The protected-hash test in `test/site.test.mjs` verifies the canonical bytes. The Playwright behavior suite verifies the resulting companion controls in Chromium, Firefox, and WebKit.
