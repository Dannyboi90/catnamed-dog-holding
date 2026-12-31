# Privacy

## Data collection

The public site contains no analytics client, advertising tag, account system, cookie, form submission endpoint, or service worker.

The Daniel and Dog companion stores only three local interface preferences (paused, silent, and hidden) under the browser-local key `catnamed-dog:paw:v1`. This data stays on the visitor's device, contains no personal data, and can be removed through the browser's site-data controls.

Interactive demonstrations use checked-in text and local calculations. They do not call a live language model.

## Network behavior

Pages use a restrictive browser rule called a Content Security Policy. Its `connect-src 'none'` setting stops background network requests. The browser can load pages, scripts, styles, images, media, and fonts from this site. It cannot send page data to another site, open embedded frames, submit forms, or make background requests and persistent connections.

External educational and source links navigate only after the visitor activates them. The referrer policy prevents the page URL from being sent as a referrer.

## Local interaction

The Measure of Dog can render an image file in the visitor's browser and start a download. The image is not uploaded and is not retained after the page closes.

Dog's Salon can use a chosen photo or a selfie. The camera is requested only when the visitor presses Take a selfie, for picture only and never for sound. It is switched off when the picture is used, when the camera window is closed, when the tab is hidden, and when the visitor leaves, including when permission arrives after the window was closed. The picture is drawn in the page, is not uploaded or stored, and is cleared by Clear photo or by leaving. There is no face detection: the oval in the camera window is a fixed drawing.

On phones and tablets that support it, the Salon's Share button hands the finished picture to the device's own share sheet, which also offers to save it. It opens only when the visitor presses the button. The page sends nothing itself, and what happens next is up to the app the visitor picks. The small prints beside the save formats are drawn in the page and wiped with the photo.

Private notes in the philosophers and public speaking rooms, and the Salon postcard title, stay on the page. The room empties them when it starts and when the visitor leaves, because some browsers put typed text back after the Back button.

Inside Dog's Head memory demonstrations explain state and app controls with local interface elements only. They save nothing and send nothing outside the tab.

## Provider examples

The site links to provider documentation about how text is split for a model, context limits, reasoning, numeric text representations, document lookup, and memory controls. Those external sites have their own privacy policies. Current provider settings and data controls remain the visitor's responsibility.
