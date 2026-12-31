# Dog's Salon fitting controls and selfie camera

`learning-media/salon/fitting.js` and `fitting.css` are shared by all 20 Salon editions. Each edition's own script still draws the mirror. The shared script only operates that script's controls, so it holds no wording: every label and message is in the page, in the page's language.

## What each part does

- One tool is open at a time (photo, hair, accessories, makeup, brush, save). The page opens on hair. The mirror stays in view on desktops and phones, with Take a selfie, Let Dog choose, and Undo beside it.
- Accessories and makeup show one category at a time. The category names come from the page's own headings. Small counts show what is worn, and Remove all empties the open tool.
- Let Dog choose picks a hairstyle, a color, and a few accessories and makeup choices, never two things for the top of the head. It keeps every position and is one step to undo. The sentence it writes is built from the labels on the page.
- Hairstyles, accessories, and makeup show small portraits, made from the pictures in `layers/` and the page's own makeup drawing. The sheets are `thumbs-hair.webp`, `thumbs-accessories.webp`, and `thumbs-makeup.webp`, six by six, in page order. If a style is added, moved, or removed, both the order and the sheet must change together.
- Colors, filters, brush modes, and save formats are visible choices. The original lists stay in the page, hidden, and remain the source of truth.
- Every slider has minus and plus buttons and always runs left to right, also in right-to-left editions.
- Undo and Redo cover styles, colors, accessories, makeup, and positions. While the brush is open they act on brush strokes.
- The open layer can be dragged. The round handle resizes it, and turns the hair. On touch screens dragging stays opt-in, except while the brush is open; two fingers resize and turn.
- A chosen photo can be enlarged and moved, so a small or off-center face fits the hairstyles.
- The mirror and the saved pictures are drawn at twice the earlier size.
- Position sliders wait behind Fine-tune the fit. Dragging and the round handle do the same work.
- Save shows each format as the finished picture. The edition script draws it once for the file, the small print, and the share sheet; `fitting.js` asks for it with a `salon:picture` event.
- Share appears only on touch devices whose browser can share files. If the share sheet fails, the picture is downloaded instead.

## Makeup placement

The makeup drawing in the edition scripts is measured on the sample portrait. If the portrait changes, the makeup has to be measured again. A test checks that all 36 choices stay on the face.

## The selfie camera

The oval matches the face position of the sample portrait, so a face inside it meets the hairstyles without adjustment. The picture is mirrored for a front camera, as in the view, and handed to the page's existing photo check like any chosen file. See `privacy.md` for what the camera may do.

The edition scripts announce photo changes with a `salon:photo` event whose detail is `ready`, `refused`, or `cleared`.

## Tests

`e2e/salon-fitting.spec.ts` uses a pretend camera that shows two flat colors. The Linux build of WebKit has no camera, so the live view is not tested there. Check a real iPhone and a real Android phone before calling the camera verified on phones.
