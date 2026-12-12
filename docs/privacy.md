# Privacy

## Data collection

The public site contains no analytics client, advertising tag, account system, cookie, form submission endpoint, service worker, or browser storage call.

Interactive demonstrations use checked-in text and local calculations. They do not call a live language model.

## Network behavior

Pages use a restrictive Content Security Policy with `connect-src 'none'`. The browser can load same-origin pages, scripts, styles, images, media, and fonts. It cannot make fetch, WebSocket, form, frame, or cross-origin data connections from the page.

External educational and source links navigate only after the visitor activates them. The referrer policy prevents the page URL from being sent as a referrer.

## Local interaction

The Vitruvian experiment can render a PNG in the visitor's browser and start a download. The image is not uploaded and is not retained after the page closes.

Inside Dog's Head memory demonstrations explain state and app controls with local UI only. They save nothing and send nothing outside the tab.

## Provider examples

The site links to provider documentation about tokenization, model limits, reasoning, embeddings, retrieval, and memory controls. Those external sites have their own privacy policies. Current provider settings and data controls remain the visitor's responsibility.
