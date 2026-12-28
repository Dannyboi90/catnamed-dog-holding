# Learning-room brand layer

December 2026 · Candidate r4 · Presentation only

The four learning rooms (Negotiate Like a Cat, The Curious Cat, The Art of Holding a Room, and Dog's Salon) were built with their own palette and system fonts. This layer brings them into the site's brand without touching their content, scripts, routes, or privacy policy.

## What the layer is

One stylesheet, `/learning-media/learning-brand.css`, loaded after each room's own styles in all 80 room pages (four rooms, 20 editions). It:

- maps the rooms' existing color variables onto the brand tokens in `/field/brand.css`;
- sets Fraunces for titles and Inter for copy, with Noto faces for Arabic, Persian, and Urdu, and system faces for Devanagari and East Asian scripts, which the shipped fonts do not cover;
- restyles eyebrows, cards, quotes in Dog's voice, and controls (44 pixel minimum targets, visible borders, a 3 pixel sapphire focus ring);
- gives each room one accent color;
- reskins the room header and footer in ivory so the navigation group labels meet contrast, and makes the header shorter on phones.

## What changed in the pages

Each of the 80 pages gains three stylesheet links (`/field/fonts.css`, `/field/brand.css`, `/learning-media/learning-brand.css`) after the navigation stylesheet. Every `<img>` under `/learning-media/` now declares its real pixel width and height, and the two hero images above the fold load eagerly with high fetch priority. Nothing else in the markup differs.

The Content Security Policy is unchanged, including `connect-src 'none'` and `font-src 'self'`. No script was added or edited.

## Regenerating

`tools/apply-learning-brand.py` rebuilds the pages from a given commit and refuses to continue if anything other than the three links and the image attributes would change:

```sh
python3 -I tools/apply-learning-brand.py --repo . --ref <commit> --css learning-media/learning-brand.css --out <new empty folder outside the checkout>
```

It never writes into the checkout. Copy the output over the working tree to apply it.

## Known limits

- The salon mirror still draws its sample person and hair with canvas shapes in script. This layer cannot fix that; the art is a separate change.
- The brand fonts ship as TTF files. First load of a room now fetches them; converting to WOFF2 subsets is a follow-up.
- Local browser checks were run in Chrome only.

## Rolling back

Revert the commit that introduced this layer. The pages return to their previous markup and the stylesheet is removed.
