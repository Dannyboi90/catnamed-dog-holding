# Site review, 29 December 2026

This page records what the functional review of catnamed.dog, Dog's Room, and the Atelier found, what was fixed, and how to undo each release.

The review covered 515 pages, 1,059 addresses, and 2,107 controls, in Chromium, Firefox, and WebKit. It tested the published versions of the day: main `597379b`, Dog's Room `2438121`, Atelier `0144e39`.

## What was found and fixed

| Finding | Who noticed it | Fix | Guarded by |
| --- | --- | --- | --- |
| The Atelier stayed blank until about 11 MB had loaded | Every Atelier visitor on a phone connection | Dog's portrait loads first, five pictures have lighter copies, and a status line speaks the page's language | Atelier `tests/browser.mjs` |
| Private notes came back after the Back button in WebKit | Safari visitors to the philosophers, public speaking, and Salon rooms | Private fields are emptied when the room starts | `e2e/regressions.spec.ts` |
| Footer links ran off the page from 768 to 1280 pixels | Inside Dog's Head readers | The footer menu may use a second line | `e2e/regressions.spec.ts` |
| Four Perseus source links per edition used a capital letter its server refuses | Philosophers readers | Corrected addresses | `test/site.test.mjs` |
| Nine home pages didn't name the ten newer languages | Search engines | All twenty editions are named on every home page | `test/site.test.mjs` |
| Two Atelier messages stayed in English in ten languages | Atelier visitors in those languages | Worded in all twenty editions | Atelier `tests/ecosystem.test.js` |
| Philosophers note boxes called the page a preview | Everyone writing a note | The box now says the note stays on the page and clears when you leave | `test/site.test.mjs` |
| The translation desk listed the retired Vitruvian page | Anyone checking translations | Phrases are filed under the page that shows them now | Checked by hand |
| Paint with Dog and Build with Dog kept their own top bar | Studio visitors | One shared header. The studio's switch and music sit inside the page | `test/site.test.mjs`, `e2e/regressions.spec.ts` |
| Some Esperanto, German, Turkish, and Persian phrases read like word-for-word drafts | Readers of those editions | Corrected in the shared word table | Checked by hand |
| Plate 01 lost the "official record" lines when the Vitruvian page retired | Measure of Dog readers | The four verdicts and the margin note are back, in all twenty notebooks | `test/site.test.mjs`, `e2e/regressions.spec.ts` |

Three more problems turned up while fixing these. All are fixed and tested.

- **All three sites:** a page that was already scrolled jumped back to the top when Daniel and Dog, the pixel companions, arrived. Their strip could also cover the control a keyboard visitor was on. The shared `paw/play.js` now keeps both the reader's place and the focused control in view.
- **Atelier:** a piece the visitor had moved jumped back after a language change on a slow connection.
- **Atelier:** a photo chosen while the page was still starting was lost.

## Releases

| Site | Pull request | To undo |
| --- | --- | --- |
| Main, first round | [#29](https://github.com/Dannyboi90/catnamed-dog-holding/pull/29) | Revert merge `3485ca2` |
| Main, second round | This change | Revert its merge commit |
| Atelier | [#16](https://github.com/Dannyboi90/dogs-atelier/pull/16) | Revert its merge commit |
| Dog's Room, shared word table | [#15](https://github.com/Dannyboi90/dogs-room/pull/15) | Revert merge `074c2d1` |
| Dog's Room, reader's place | [#16](https://github.com/Dannyboi90/dogs-room/pull/16) | Revert its merge commit |

## Notes for the next editor

- `paw/play.js` must stay identical on all three sites. To undo the reader's-place change, undo it on all three.
- Studio pages are generated. Edit `tools/box/`, run `node tools/box/build.cjs`, then run `python3 tools/reorganize-navigation.py .` to add the shared menu. Both steps are needed.
- `translations/index.html` holds a copy of the word table. After you change `locale/readings-v1.js`, update the copy too.
- Each Measure notebook has one inline script with its SHA-256 in the page's security policy. Any change to the script needs a new fingerprint.

## Not covered

- Real phones, Safari on Apple hardware, and screen readers.
- Review by native speakers. New and corrected wording in this round is AI-adapted.
- The macOS picture baseline for the home page, which needs a Mac to refresh.
