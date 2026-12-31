# Dog's Salon fitting controls and selfie camera

`learning-media/salon/fitting.js` and `fitting.css` are shared by all 20 Salon editions. Each edition's own script still draws the mirror. The shared script only operates that script's controls, so it holds no wording: every label and message is in the page, in the page's language.

## What each part does

- One tool is open at a time (photo, hair, accessories, makeup, brush, save). The mirror stays in view on desktops and phones.
- Hairstyles and accessories show small portraits, cut from the pictures in `layers/`. The two sheets are `thumbs-hair.webp` and `thumbs-accessories.webp`, six by six, in page order. If a style is added, moved, or removed, both the order and the sheet must change together.
- Colors, filters, brush modes, and save formats are visible choices. The original lists stay in the page, hidden, and remain the source of truth.
- Every slider has minus and plus buttons and always runs left to right, also in right-to-left editions.
- Undo and Redo cover styles, colors, accessories, makeup, and positions. While the brush is open they act on brush strokes.
- The open layer can be dragged. The round handle resizes it, and turns the hair. On touch screens dragging stays opt-in, except while the brush is open; two fingers resize and turn.
- A chosen photo can be enlarged and moved, so a small or off-center face fits the hairstyles.
- The mirror and the saved pictures are drawn at twice the earlier size.

## The selfie camera

The oval matches the face position of the sample portrait, so a face inside it meets the hairstyles without adjustment. The picture is mirrored for a front camera, as in the view, and handed to the page's existing photo check like any chosen file. See `privacy.md` for what the camera may do.

The edition scripts announce photo changes with a `salon:photo` event whose detail is `ready`, `refused`, or `cleared`.

## Tests

`e2e/salon-fitting.spec.ts` uses a pretend camera that shows two flat colors. The Linux build of WebKit has no camera, so the live view is not tested there. Check a real iPhone and a real Android phone before calling the camera verified on phones.
