# Learning artwork correction and provenance

December 2026 · Approved visual corrections

These three original AI-generated design images were reviewed by Daniel before the site update. The negotiation and webcam illustration use his previously approved Dog & Her Human character references; the salon image uses a fictional person. The legacy negotiation and webcam filenames remain stable for existing language editions, but the replacement images were generated using OpenAI image generation, not the services named in those filenames. The former artwork remains preserved in repository history.

| Public asset | Source draft PNG SHA-256 | Published JPEG SHA-256 | Intended use |
| --- | --- | --- | --- |
| /learning-media/negotiation/magnific-negotiation-review.jpg | 14b0cd20e618a5318f5c528679249a0856fa50f5d3389bc84f83dd515ee29a7a | 0ba8c67e2c0a0e4a3d1362b92ef16f3c7e6e0cbf3de134044d302e33113dc0d0 | Corrected Daniel and Dog negotiation illustration |
| /learning-media/public-speaking/adobe-webcam-comparison.jpg | 5f5700ab664ebd89d5a40833e21794b06aa52fd879b9658ba41986ec9702276e | 7af95ee3a1042be6c0a7f8c51c03d70ce897f8d5f03c1accddd61dee100c5954 | Illustrative meeting comparison; not evidence of participant emotion |
| /learning-media/salon/hair-direction-inspiration.jpg | 07b9a1bc167af2c034b1ed87ea7e718332f21517232d0ef94e1ec845e7aa7258 | c78a7e06266bb1bfa9d7f82edcbf61241684be197ea6bf2fbb6dce0d34fd9e94 | Explicitly labeled style inspiration, not current mirror output |

All three full compositions are retained, resized proportionally to 1440 pixels wide and encoded as progressive JPEGs. No new AI generation or paid service credits were used for this correction. No copyright-registration or ownership determination is made here. The source approval evidence and original masters are retained privately.

The salon's on-device illustrative fitting tool is unchanged. This image is a visual design example, not a preview of its generated results.

## 28 December 2026 · Likeness and ear corrections

Five published pictures were corrected and approved by Daniel on 28 December 2026. In four of them the human figure is now Daniel, the site's author, where the scene is meant to show him. In the webcam comparison only Dog's ears changed: they are folded in both camera tiles, as they are in life.

Each edit was generated with Magnific (Google Nano Banana 3 model) on Daniel's existing plan, with no purchase, trial, or upgrade, and was then blended into the published picture only inside the area around the person or the ears. Every pixel outside that area is the previously published picture's own pixel, which was checked by script for all five. Dog is unchanged except for the two pairs of ears. File names, pixel sizes, and formats are unchanged, and so are the alt texts.

| Public asset | Previous SHA-256 | Published SHA-256 | What changed |
| --- | --- | --- | --- |
| /learning-media/philosophers/aristotle-habit.webp | ca07ee2e15ff5820a76e7ef0eebf471cd9b7ad7fb94f0c9fcb13e9bbe7b5e5cc | f6ca356db0237818beb9ec93f309b370942e991769932903f1e0a80a78e3b877 | The caretaker in all three panels is now Daniel |
| /learning-media/philosophers/zhuangzi-two-windows.webp | 592e0b07993b0fda048df262d39bcbb8750e3299111254bb0825532f9fb93ed4 | f60d2cc1efb210e53efc9a6b0d581bf835f8a3b2ba4f22fd3274f586bdb11613 | The seated figure at the right edge is now Daniel |
| /learning-media/philosophers/socrates-counterexample.webp | 2b3c37b42e24f3b03f4618e076791c4654393cc6388881b2ec5aa1befa416288 | e369c077710e39cbcb4ae2000d0ebf253438c5bd3f12f12b0c06167798c5f75d | The hand and sleeve at the cupboard are now a man's hand and a navy knit sleeve |
| /learning-media/public-speaking/speaking-context-reveal.webp | b657e9a441ed07cb229856d9702f38ec5e9dbae29ea3bf3a70ac041f1cd195c8 | c3247f61337a958c5a258c35972fff3d1dd2483aaf4793ad7098922b51046893 | The presenter in both panels is now Daniel |
| /learning-media/public-speaking/adobe-webcam-comparison.jpg | 7af95ee3a1042be6c0a7f8c51c03d70ce897f8d5f03c1accddd61dee100c5954 | 2fdbca06e8dc8c69564589fc10fdd502b20938e0d898f228ecaef7d7dd4ec223 | Dog's ears are folded in both camera tiles; nothing else changed |

The webcam row in the first table is superseded by the row above. Reference material and generation records are retained privately. No copyright-registration or ownership determination is made here. The earlier pictures remain preserved in repository history.

## 28 December 2026 · Webcam comparison alt text

The alt text of the webcam comparison figure still described an earlier picture ("a presenter in dim light"). It now describes the published picture, whose first view shows the presenter filmed from below against a bright window. The change is one clause of that figure's alt text on the public-speaking page in all 20 editions, approved by Daniel on 28 December 2026. The clause in the 19 other languages is an AI-assisted adaptation of the English and has not had native-speaker review. No picture, caption, script, or other text changed.

## 28 December 2026 · Salon photographic layers

The Salon's mirror now draws its 36 hairstyles and 36 accessories from photographic layers over a photographic sample portrait, approved by Daniel on 28 December 2026. This supersedes the statement in the first section that the Salon's fitting tool is unchanged. The fitting is still manual: each piece is placed by hand with the page's own controls, and the page does not analyze, upload, or keep a visitor's photo. The 36 hair colors are applied to the hair layer in the browser, and the 36 makeup choices are still drawn by the page.

All 73 pictures in /learning-media/salon/layers/ are AI-made: 36 hairstyles, 36 accessories, and one sample portrait. They were generated with Magnific (Google Nano Banana 3 model) on Daniel's existing plan, with no purchase, trial, or upgrade, from one fictional sample person. No real person was referenced. Each hairstyle and accessory was generated on that portrait, cut out against it as a transparent layer with a segmentation model as a cutting aid, and resized to 512 by 640 pixels as WebP. Shadows that an accessory cast on the sample person's skin were replaced with a faint neutral shadow. One hairstyle layer (wolf cut) had a faint stray line at the frame edge removed after approval; nothing else in it changed.

The page says what the sample is. Where the photographic sample shows, its note reads "AI-made sample · no real person", its label for screen readers says the same, and the first sentence under the mirror says the illustration was made in advance with AI on a fictional model. Those three strings changed in all 20 editions. The 19 other languages are AI-assisted adaptations of the English and have not had native-speaker review. When the layers cannot load, the page draws its earlier shapes and keeps their earlier wording.

The same release makes the photo input ask the browser to decode the whole file before accepting it. In Chromium-based browsers a photo file that is cut short is now refused with the existing "could not be decoded" message, where it was previously accepted and shown blank or partial. Firefox and WebKit still accept most such files and show them partial, as before (measured on 28 December 2026 with synthetic files in Firefox 162 and a Linux build of WebKit). Whole PNG, JPEG, and WebP files are accepted in all three.

| Published set | Files | Check |
| --- | --- | --- |
| /learning-media/salon/layers/ (all WebP files) | 73 files, 1,454,342 bytes | `sha256sum *.webp \| sha256sum` in that folder gives 51796cf7bf9df9efad4dbde03a6a6a7cdc9808ab02fad112da393b4443ee7803 |
| /learning-media/salon/layers/sample.webp | Sample portrait | SHA-256 88a1d931381ae812b8c57d2ed0ae21edd28c271a193fb871b1a178ea93dc39d5 |

Generation records, the full-size layers, and the wording table are retained privately. No copyright-registration or ownership determination is made here. The earlier Salon scripts remain preserved in repository history.

## 31 December 2026 · Salon thumbnail sheets

The Salon's hairstyle and accessory buttons show small portraits. They are the published layers placed on the published sample portrait, scaled down and joined into two sheets by script. Nothing new was generated and no credits were used.

| Published sheet | SHA-256 |
| --- | --- |
| /learning-media/salon/thumbs-hair.webp | daf3bc4e42d6379839ed6a60cd37c4bdcfc6b4c2f74dd9321b5639b6c60b9119 |
| /learning-media/salon/thumbs-accessories.webp | 33c79460d2234623b4553fd637572146be28d8d487d39fef773cfcd5a34d5b33 |

## 1 January 2027 · Salon makeup

The 36 makeup choices were drawn for an earlier, wider sample face, so lip colors covered only the upper lip and the contour fell beside the face. They are redrawn from measurements of the published sample portrait. The names, the count, and the color controls are unchanged. The makeup buttons now show small portraits: the Salon's own makeup drawing on the published sample portrait, cropped and joined into one sheet by script. Nothing was generated and no credits were used.

| Published sheet | SHA-256 |
| --- | --- |
| /learning-media/salon/thumbs-makeup.webp | a4ee2925bbdac87c110b0b0552e1defa5575da455c081242ecfc98029f7257f3 |
