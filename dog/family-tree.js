// Embedded at the start of #family by tools/build-name.mjs.
(() => {
  'use strict';

  const family = document.getElementById('family');
  let selected;
  let restore = false;
  const arriving = new MutationObserver(showSelection);

  function showSelection() {
    for (const node of family.querySelectorAll('button[data-key]')) {
      node.setAttribute('aria-pressed', String(node.dataset.key === selected));
    }
    for (const panel of family.querySelectorAll('.panel')) {
      panel.hidden = panel.id !== selected;
    }

    const target = document.getElementById(selected)?.querySelector('h2');
    if (!target) {
      // A photo can be clickable before its story arrives in the HTML.
      arriving.observe(family, { childList: true, subtree: true });
      return;
    }
    arriving.disconnect();
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'nearest', behavior: 'auto' });
  }

  // The companion bar changes the scroll container. Let the browser finish
  // its fragment jump and layout before restoring an early choice.
  if (document.readyState !== 'complete') {
    const loading = new AbortController();
    const options = { capture: true, passive: true, signal: loading.signal };
    for (const type of ['pointerdown', 'touchmove', 'wheel', 'keydown']) {
      window.addEventListener(type, () => { restore = false; }, options);
    }
    window.addEventListener('load', async () => {
      if (restore) {
        await document.fonts.ready;
        await new Promise(requestAnimationFrame);
        await new Promise(requestAnimationFrame);
      }
      loading.abort();
      if (restore && selected) showSelection();
    }, { once: true });
  }

  function revealParentPhoto() {
    const photo = document.getElementById('parent-photo');
    if (!photo) return;
    photo.open = true;
    photo.querySelector('summary').focus({ preventScroll: true });
    photo.scrollIntoView({ block: 'start' });
  }

  family.addEventListener('click', event => {
    const button = event.target.closest('button[data-key]');
    restore = !!button;
    if (button) {
      selected = button.dataset.key;
      showSelection();
    } else if (event.target.closest('.parent-photo-link') && location.hash === '#parent-photo') {
      // Following the same fragment twice does not fire hashchange.
      revealParentPhoto();
    }
  });

  window.addEventListener('hashchange', () => {
    if (location.hash === '#parent-photo') revealParentPhoto();
  });
  if (location.hash === '#parent-photo') {
    document.addEventListener('DOMContentLoaded', () => {
      if (!selected && location.hash === '#parent-photo') revealParentPhoto();
    }, { once: true });
  }
})();
