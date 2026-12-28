# The Anatomy of One Dog

A closer look at Dog under Meet Dog: eight traits and seven look-alike breeds, each with what you see, how it works, and what it does not prove. It deepens the trait notes and the comparative study that began on The Vitruvian Dog.

## Routes

`/dog/anatomy/` in the ten Meet Dog editions: English, Arabic, Spanish, French, Italian, Portuguese, Czech, Hindi, Urdu and Russian (`/<edition>/dog/anatomy/`). Each edition has a canonical address, reciprocal language links, a sitemap entry and one link card in the "Explore Dog's world" section of its Meet Dog page.

## Files

- `dog/anatomy/index.html` and `<edition>/dog/anatomy/index.html`: one static page per edition. Every trait card, breed card and table is in the HTML.
- `dog/anatomy/anatomy.css`: additions on top of `dog/vitruvian/folio.css`, which the page also loads.
- `dog/anatomy/anatomy.js`: one script for all editions. It holds no text. It shows one card at a time, moves the highlight on the plate, toggles the cooler-areas schematic and opens a card named in the address (`#trait-ears`, `#breed-birman`).
- `dog/anatomy/assets/breed-studies-2.webp`: three breed studies (Birman, Balinese, long-haired Scottish Fold).
- The plate of Dog and the first four breed studies are the existing files in `dog/vitruvian/assets/`, unchanged.

## Content rules

- The four original traits and four original breeds reuse each edition's wording from The Vitruvian Dog. Each trait gains a "what it doesn't prove" line.
- Four traits are new (round face and mask, seal point, born pale, ruff and tail plume), as are three breeds, two table rows (build, origin), a side-by-side table and a short note on the fold.
- The note on the fold describes the breed. It is not a report on Dog's health, and the page says so.
- Care, diet, lifespan and temperament claims are left out on purpose. Nothing on the page is a record of Dog's own DNA, papers or kittenhood.
- Sources are linked beside the claims: UC Davis Veterinary Genetics Laboratory (colorpoint, fold, long hair), the Cat Fanciers' Association breed profiles, National Geographic (kitten color), Gandolfi and others 2016 (the fold variant) and UFAW (the welfare note).

## Editions and art

The new strings in the nine non-English editions are AI-assisted adaptations checked against the English source. They have not had a native-speaker review.

The three new breed studies are AI-assisted illustrations made to match the existing look-alikes sheet. They show one example cat each and are described in the page as illustrated examples, not photos.

## Privacy and behavior

The page keeps the Vitruvian policy: local files only, `connect-src 'none'`, no inline script, no storage, no tracking. Without scripts all eight traits and seven breeds are readable in sequence, the pins and pickers stay hidden, and the copies example is shown as a list.

## Tests

- `test/site.test.mjs`: "The Anatomy of One Dog has ten complete, linked, script-optional editions".
- `e2e/anatomy.spec.ts`: pins and buttons, the cooler-areas toggle, the copies example, all seven breeds, links to one card, reading without scripts, reflow and pin placement at 320, 390 and 1440 pixels.
- `e2e/helpers.ts` lists the route, so the loading and accessibility suites cover all ten editions.
