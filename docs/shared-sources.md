# Shared source manifests

## Daniel and Dog companion

The shared companion, language, style and greeting files come from [Dannyboi90/dogs-atelier](https://github.com/Dannyboi90/dogs-atelier/commit/17a02810ec81f99f0708dc740d9eae5e30252379). The three sites use identical copies of the files below, with one exception: `locale/editions.js`.

| Shared path | SHA-256 |
| --- | --- |
| paw/play.js | 7351f816d282aa014444b408d4b7eaaf9114882c01872a91c809544d478e4c28 |
| paw/play.css | 1f5908016bb8afd159e5657d2ec196db401d2687ed2e79cafe4c9b4ab345cfe2 |
| locale/editions.js | c6ab39ea81ecde5a4b4930375db6c1bb4d58bc5b984ad139319e32c0e4d3e502 |
| field/site.css | 381dd135aa97e81265b96fb9e500adbaf18de825c60e3617771bf7a0d3a7d78b |
| field/hello.js | 53e7500ec99c3a21b5e2a35850dfbae3370c74f3b5f0eb960022aae287c18797 |

The language files differ on purpose. The main site covers more pages, so it keeps its own versions. Dog's Room and the Atelier share one version of each.

| Language file | Main site | Dog's Room and Atelier |
| --- | --- | --- |
| locale/editions.js | c6ab39ea81ecde5a4b4930375db6c1bb4d58bc5b984ad139319e32c0e4d3e502 | 693cbcc9884bcf5741acccfa996335fb869d34b8fb75b30e36cac3dfab579f30 |
| locale/readings-v1.js | 11b9ceb034caf97d61cf88b6ba984cfacd4cc642061c3b1b498b930bdf5d3774 | ca8019844de4931a8f3fb682a03f19ac83fc30c36aebde1b42d99e9e4bf7c32e |

These fingerprints were recorded on 29 December 2026.

The site-specific accessibility integration is maintained separately in:

- `paw/play-a11y.js`
- `paw/play-a11y.css`

Every public HTML route loads the canonical CSS and script first, then the integration files. This preserves canonical ownership while enforcing locale-aware direction, focus contrast, label relationships, canvas hiding, repeated live announcements, and narrow-screen reading-lane behavior for Cat Named Dog.

The protected-hash test in `test/site.test.mjs` verifies the canonical bytes. The Playwright behavior suite verifies the resulting companion controls in Chromium, Firefox, and WebKit.

## Brand wordmark and tab icon

Dog's head is the brand mark on all three sites. The main, Room and Atelier repositories hold identical copies of these files.

| Shared path | SHA-256 |
| --- | --- |
| field/light.svg | 8bdc579d210ed9020f0dadf9f57fe33c1b1549000f75afbf78d06e6d2c6dfb97 |
| field/dark.svg | 286a1b3f2683b41a1cfb36b4408e7da9bfad7aa9167d7307a2216f192ce4110c |
| favicon.svg | 4e82c6212797084ba0e40db66399e0bb35b1596dd8a23fec8bba03f2c537e7a1 |

Use `field/light.svg` on light headers and `field/dark.svg` on dark headers. Do not add a star or another symbol beside the name. Each Measure notebook embeds `field/light.svg` so it still works offline. After an approved change to that file, add the old SHA-256 to `superseded_wordmarks` in `tools/reorganize-navigation.py` and run the tool to update the notebooks.
