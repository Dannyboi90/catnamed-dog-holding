# Dog’s translation desk

[Download the offline reader](https://raw.githubusercontent.com/Dannyboi90/catnamed-dog-holding/70e43b567ba362e013353b61830f2fd3da14cedc/translations/Translation-Desk.html) and open the saved HTML file in a browser. It contains the text and works offline. The JSON files are the editable source. The reader is a snapshot.

## Coverage

The English inventory has 1,208 unique strings and fragments from the home page, family, illustrated biology page, the two science lessons, Dog's Room, the Atelier, Dress Your Pet, the song transcript and related scripts. Repeated strings share an entry. The inventory is a snapshot. Dynamically assembled messages, images, text painted on canvas and alternate states need an in-context pass. The ten current language routes are untouched.

| Draft | Retained | Flagged for closer review |
| --- | ---: | ---: |
| [zh-Hans](zh-Hans.json) | 1208 | 56 |
| [zh-Hant](zh-Hant.json) | 1208 | 122 |
| [ja](ja.json) | 1208 | 94 |
| [ko](ko.json) | 1208 | 43 |
| [de](de.json) | 1208 | 29 |
| [tr](tr.json) | 1208 | 44 |
| [fa](fa.json) | 1208 | 31 |
| [eo](eo.json) | 1208 | 47 |
| [la](la.json) | 75 | 0 |
| [tok](tok.json) | 75 | 0 |

The eight complete inventories contain machine drafts with manual edits. Every entry still needs editorial review in context. The checks flag obvious risks such as names, numbers, length, repetition and missing endings. A flag count of zero for a partial language only applies to retained lines. Latin and Toki Pona have 75 retained entries each, including the home page. Their wider automatic translations were rejected for meaning loss. Keep lyrics aligned with the original transcript and preserve literal examples and token IDs in the language lesson.

## Other readings

The reader also offers seven playful renderings of the English inventory. Meow, pirate, stage English, LOLcat and emoji hints use simple substitutions. Binary encodes UTF-8 bytes. Morse preserves unsupported symbols in brackets. These are experiments. Ancient Egyptian, Old Norse, Klingon, Sindarin, High Valyrian, Wakandan and Aurebesh do not have full editions. Keep the last two as script studies until a suitable mapping and reusable fonts have been verified.

## Provenance

- Public source sites [Home](https://catnamed.dog/), [Room](https://room.catnamed.dog/), [Atelier](https://studio.catnamed.dog/).
- [First translation run](https://github.com/Dannyboi90/catnamed-dog-holding/actions/runs/49034456115) and [second pass](https://github.com/Dannyboi90/catnamed-dog-holding/actions/runs/49034989408) used [Meta NLLB-200 distilled 600M](https://huggingface.co/facebook/nllb-200-distilled-600M) via [a CTranslate2 conversion](https://huggingface.co/mydubber-org/nllb-200-distilled-600M-ct2-int8). The weights have a noncommercial license and are excluded from this repository.
- No visitor data or private reference photos were included. No release has been made from this branch.
