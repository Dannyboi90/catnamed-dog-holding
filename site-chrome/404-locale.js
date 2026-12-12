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

  if (!locale || location.pathname === `/${locale}/404.html`) {
    return;
  }

  location.replace(`/${locale}/404.html`);
})();
