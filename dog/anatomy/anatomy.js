// The Anatomy of One Dog: the trait pins, the breed picker and the copies example.
// Every text is already in the page, so this one script serves all editions and
// the page reads in full without it.
(() => {
  'use strict';

  const page = document.querySelector('main.anatomy');
  const folio = document.getElementById('folio');
  if (!page || !folio) return;

  // Ten languages read most of this site through a ?reading= address. This page has its own edition for each of them.
  const ownEditions = ['tr', 'de', 'fa', 'ko', 'ja', 'zh-hans', 'zh-hant', 'eo', 'la', 'tok'];
  const reading = (new URLSearchParams(location.search).get('reading') || '').toLowerCase();
  if (ownEditions.includes(reading) && !location.pathname.startsWith(`/${reading}/`)) {
    location.replace(`/${reading}/dog/anatomy/${location.hash}`);
    return;
  }

  const traitCards = [...page.querySelectorAll('[data-trait-card]')];
  const traitButtons = [...page.querySelectorAll('button[data-trait]')];
  const breedCards = [...page.querySelectorAll('[data-breed-card]')];
  const breedButtons = [...page.querySelectorAll('button[data-breed]')];
  const copyButtons = [...page.querySelectorAll('button[data-copies]')];
  const temperature = document.getElementById('temperature');
  const temperatureControls = document.getElementById('temperature-controls');
  const temperatureKey = document.getElementById('temperature-key');
  const traitAnnounce = document.getElementById('trait-announce');
  const breedAnnounce = document.getElementById('breed-announce');
  const foldResult = document.getElementById('fold-result');
  const pointResult = document.getElementById('point-result');

  // The traits drawn by the temperature-sensitive pigment enzyme.
  const temperatureTraits = new Set(['points', 'mask', 'seal', 'kitten']);
  let activeTrait = traitCards[0]?.dataset.traitCard;
  let showCooler = false;

  function spoken(container, selector) {
    return [...container.querySelectorAll(selector)]
      .map(node => node.textContent.replace(/\s+/g, ' ').trim())
      .filter(Boolean)
      .join(' ');
  }

  function showTemperature(state) {
    showCooler = state;
    folio.classList.toggle('thermal-on', showCooler && temperatureTraits.has(activeTrait));
    temperature.setAttribute('aria-pressed', String(showCooler));
    temperature.textContent = showCooler ? temperature.dataset.hide : temperature.dataset.show;
    temperatureKey.hidden = !showCooler;
  }

  function selectTrait(id, byReader) {
    const card = traitCards.find(item => item.dataset.traitCard === id);
    if (!card) return false;
    activeTrait = id;
    folio.dataset.trait = id;
    for (const item of traitCards) item.hidden = item !== card;
    for (const button of traitButtons) button.setAttribute('aria-pressed', String(button.dataset.trait === id));
    temperatureControls.hidden = !temperatureTraits.has(id);
    showTemperature(showCooler);
    if (byReader) {
      traitAnnounce.textContent = spoken(card, 'h3, p:not(.trait-sources)');
      card.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
    return true;
  }

  function selectBreed(id, byReader) {
    const card = breedCards.find(item => item.dataset.breedCard === id);
    if (!card) return false;
    for (const item of breedCards) item.hidden = item !== card;
    for (const button of breedButtons) button.setAttribute('aria-pressed', String(button.dataset.breed === id));
    if (byReader) breedAnnounce.textContent = spoken(card.querySelector('.breed-notes'), 'h3, p');
    return true;
  }

  function selectCopies(button) {
    for (const item of copyButtons) item.setAttribute('aria-pressed', String(item === button));
    foldResult.textContent = button.dataset.fold;
    pointResult.textContent = button.dataset.point;
  }

  // A link such as #trait-ears or #breed-birman opens that card.
  function followHash() {
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    const opened = id.startsWith('trait-') ? selectTrait(id.slice(6), false)
      : id.startsWith('breed-') ? selectBreed(id.slice(6), false)
      : false;
    if (opened) document.getElementById(id).scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  page.classList.add('is-live');
  for (const control of page.querySelectorAll('.trait-pins, .trait-selector, .breed-picker, .copy-picker, .copy-results')) {
    control.hidden = false;
  }
  selectTrait(activeTrait, false);
  selectBreed(breedCards[0]?.dataset.breedCard, false);

  for (const button of traitButtons) button.addEventListener('click', () => selectTrait(button.dataset.trait, true));
  for (const button of breedButtons) button.addEventListener('click', () => selectBreed(button.dataset.breed, true));
  for (const button of copyButtons) button.addEventListener('click', () => selectCopies(button));
  temperature.addEventListener('click', () => showTemperature(!showCooler));
  window.addEventListener('hashchange', followHash);
  followHash();
})();
