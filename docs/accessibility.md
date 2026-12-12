# Accessibility

## Target

The public site targets WCAG 2.2 Level AA. Semantic HTML is preferred over ARIA. Decorative artwork is hidden from assistive technology, meaningful artwork has localized alternatives, and every page provides a skip link, one main heading, and a labeled main landmark.

## Current implementation

- Interactive actions use native buttons, links, `details`, range controls, and labeled selects.
- The Vitruvian margin button includes its visible `D01` or Arabic `د٠١` stamp in its accessible name.
- Named control collections expose `role="group"`.
- Meet Dog moves focus to the selected heading and scrolls the heading into view at every viewport width.
- Arabic and Urdu retain page-level right-to-left direction and isolate left-to-right formulas, ranges, and model names where needed.
- The Russian Meet Dog and Vitruvian titles can shrink and wrap at 320 CSS pixels.
- Motion and animation honor reduced-motion preferences.
- Focus indicators are visible and remain part of the normal tab order.

## Automated coverage

The repository tests enforce control characters, asset resolution, metadata, direction, label-in-name, group roles, focus behavior, 404 behavior, shared hashes, and key CSS reflow invariants.

The checks are source-level. They do not claim to replace screen-reader, browser zoom, color, keyboard, or assistive-technology testing.

## Release review

Before merging changes to user-facing HTML, CSS, or JavaScript:

1. Run `npm test`.
2. Use a keyboard-only pass at desktop and 320 CSS-pixel widths.
3. Verify visible focus is not obscured.
4. Test at 200 percent zoom and with browser text enlargement.
5. Check screen-reader names and dynamic status announcements for changed controls.
6. Confirm no horizontal overflow in every affected locale.
7. Review all localized text with the intended regional register.
