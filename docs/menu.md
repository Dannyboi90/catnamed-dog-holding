# The one menu

catnamed.dog, Dog's Room and the Atelier show the same menu in all twenty languages. It is defined once, in `site-chrome/menu.json`, and the three repositories hold identical copies of that file.

## Where the menu appears

- In the header and footer of every page.
- In `site-chrome/navigation-groups.js`. On this site the script relabels the groups for the reader's language. In Dog's Room and the Atelier it swaps in a whole menu.
- On this site, in the ready-made headers of `locale/lab-header.js`.

`menu.test.mjs` runs in all three repositories. It compares every one of these places with the definition and fails if a single entry, label, address or position differs. The Language Lab link in a footer is left out of the comparison because its address follows the page.

## Changing the menu

1. Change `site-chrome/menu.json`, then the pages and scripts, in all three repositories in one round.
2. Update the definition's fingerprint at the top of `menu.test.mjs` in all three.
3. Publish the main site first when a new entry opens a new page, so no menu points at a page that does not exist yet.
