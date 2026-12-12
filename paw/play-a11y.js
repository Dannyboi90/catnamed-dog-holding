(() => {
  'use strict';

  const stage = document.getElementById('paw-stage');
  const dialog = document.getElementById('paw-error');
  if (!stage || !dialog) return;

  const tools = stage.querySelector('.tools');
  const toggle = stage.querySelector('#paw-menu');
  const live = stage.querySelector('.paw-live');
  const rootDirection = () => getComputedStyle(document.documentElement).direction;
  const pageLanguage = () => document.documentElement.lang.split('-')[0];

  const menus = [...document.querySelectorAll('details.paw-menu')];
  function syncMenu(menu) {
    const panel = menu.querySelector(':scope > div');
    if (panel) panel.hidden = !menu.open;
  }
  function placeMenu(menu) {
    if (!menu.open || innerWidth > 540) return;
    const summary = menu.querySelector('summary');
    menu.style.setProperty(
      '--paw-menu-top',
      `${Math.round(summary.getBoundingClientRect().bottom + 6)}px`
    );
  }
  menus.forEach(menu => {
    const panel = menu.querySelector(':scope > div');
    menu.querySelector('summary')?.addEventListener('click', () => {
      if (panel) panel.hidden = menu.open;
    }, true);
    syncMenu(menu);
    menu.addEventListener('toggle', () => syncMenu(menu), true);
    menu.addEventListener('toggle', () => {
      syncMenu(menu);
      placeMenu(menu);
      requestAnimationFrame(() => syncMenu(menu));
    });
    placeMenu(menu);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    menus.forEach(menu => {
      if (menu.open) {
        const panel = menu.querySelector(':scope > div');
        if (panel) panel.hidden = true;
      }
    });
  }, true);
  addEventListener('resize', () => menus.forEach(placeMenu));
  addEventListener('scroll', () => menus.forEach(placeMenu), { passive: true });

  if (tools && toggle) {
    tools.id = 'paw-tools';
    tools.setAttribute('role', 'group');
    tools.setAttribute('aria-label', toggle.getAttribute('aria-label') || 'Companion controls');
    toggle.setAttribute('aria-controls', tools.id);

    let wasOpen = false;
    let narrowToolsWanted = false;

    function applyNarrowDock() {
      const narrow = innerWidth <= 540 && narrowToolsWanted;
      const wasNarrow = stage.classList.contains('paw-tools-narrow');
      stage.classList.toggle('paw-tools-narrow', narrow);
      if (!narrow) return;
      const reopened = tools.hidden;
      if (reopened) tools.hidden = false;
      toggle.setAttribute('aria-expanded', 'true');
      if (!wasNarrow || reopened) {
        requestAnimationFrame(() => {
          stage.querySelector('.gear')?.scrollIntoView({ block: 'center' });
          tools.querySelector('button')?.focus();
        });
      }
    }

    toggle.addEventListener('click', () => {
      wasOpen = !tools.hidden;
    }, true);
    toggle.addEventListener('click', () => {
      narrowToolsWanted = innerWidth <= 540 ? !wasOpen : false;
      applyNarrowDock();
    });
    new MutationObserver(() => queueMicrotask(applyNarrowDock)).observe(tools, {
      attributes: true,
      attributeFilter: ['hidden']
    });
    addEventListener('resize', applyNarrowDock);
  }

  stage.querySelectorAll('canvas').forEach(canvas => canvas.setAttribute('aria-hidden', 'true'));
  if (live) live.dir = 'auto';
  const dogOs = dialog.querySelector('small');
  if (dogOs) {
    dogOs.lang = 'en';
    dogOs.dir = 'ltr';
  }

  const localizedCopy = {
    hi: 'डॉग ने मानवता की मदद करने से इनकार कर दिया है… फ़िलहाल…',
    ur: 'ڈاگ نے انسانیت کی مدد کرنے سے انکار کیا ہے… فی الحال…'
  };

  function patchDialogCopy() {
    const language = pageLanguage();
    const paragraphs = dialog.querySelectorAll('.screen p');
    if (!localizedCopy[language] || paragraphs.length < 2) return;
    const replacement = paragraphs[0].textContent.includes('विज्ञान')
      ? localizedCopy[language]
      : localizedCopy[language];
    if (paragraphs[1].textContent !== replacement) paragraphs[1].textContent = replacement;
  }

  function syncLocale() {
    stage.dir = rootDirection();
    dialog.lang = document.documentElement.lang;
    if (tools && toggle) tools.setAttribute('aria-label', toggle.getAttribute('aria-label') || 'Companion controls');
    patchDialogCopy();
  }

  syncLocale();
  new MutationObserver(syncLocale).observe(document.documentElement, {
    attributeFilter: ['lang', 'dir']
  });
  new MutationObserver(patchDialogCopy).observe(dialog, {
    childList: true,
    subtree: true,
    characterData: true
  });

  if (live) {
    const textContent = Object.getOwnPropertyDescriptor(Node.prototype, 'textContent');
    let previousAnnouncement = '';
    Object.defineProperty(live, 'textContent', {
      configurable: true,
      get() {
        return textContent.get.call(this);
      },
      set(value) {
        const message = String(value);
        live.dir = 'auto';
        if (!message) {
          textContent.set.call(this, '');
          return;
        }
        if (message === previousAnnouncement) {
          requestAnimationFrame(() => textContent.set.call(this, message));
        } else {
          textContent.set.call(this, message);
        }
        previousAnnouncement = message;
      }
    });
  }
})();
