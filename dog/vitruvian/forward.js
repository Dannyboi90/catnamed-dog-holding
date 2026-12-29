// The Vitruvian Dog is Plate 01 of The Measure of Dog. Old links land on the notebook, in the reader's language.
(() => {
  const target = new URL(document.getElementById('next').href);
  const reading = (new URLSearchParams(location.search).get('reading') || '').toLowerCase();
  const newer = ['zh-hans', 'zh-hant', 'ja', 'ko', 'de', 'tr', 'fa', 'eo', 'la', 'tok'];
  if (newer.includes(reading) && target.pathname === '/dog/vitruvian/measure/') {
    target.pathname = '/' + reading + '/dog/vitruvian/measure/';
  }
  location.replace(target.href);
})();
