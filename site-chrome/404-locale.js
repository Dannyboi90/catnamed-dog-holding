(() => {
  'use strict';

  const locales = new Set(['ar', 'cs', 'es', 'fr', 'hi', 'it', 'pt', 'ru', 'ur']);
  const segments = location.pathname.split('/').filter(Boolean);
  let locale = locales.has(segments[0]) ? segments[0] : null;

  if (segments[0] === 'inside-dogs-head') {
    locale = locales.has(segments[1])
      ? segments[1]
      : segments[1] === 'math' && locales.has(segments[2])
        ? segments[2]
        : null;
  }

  const readings = {"de":"de","tr":"tr","fa":"fa","zh-hans":"zh-Hans","zh-hant":"zh-Hant","ja":"ja","ko":"ko","la":"la","tok":"tok","eo":"eo"};
  const requested = segments[0] === 'inside-dogs-head' ? segments.slice(1,3).find(s => Object.hasOwn(readings,s)) : segments[0];
  const chosen = typeof location.search === 'string' ? new URLSearchParams(location.search).get('reading')?.toLowerCase() : null;
  const reading = requested && Object.hasOwn(readings,requested) ? requested : chosen;
  if (!locale && reading && Object.hasOwn(readings,reading) && location.pathname !== '/404.html') {
    location.replace('/404.html?reading=' + readings[reading]);
    return;
  }
  if (!locale || location.pathname === `/${locale}/404.html`) {
    return;
  }

  location.replace(`/${locale}/404.html`);
})();
