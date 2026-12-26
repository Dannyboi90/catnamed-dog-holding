(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const set = (id, text) => { el(id).textContent = text; };
  const on = (id, fn, event = 'click') => el(id).addEventListener(event, fn);
  const copy = JSON.parse(el('copy').content.textContent);
  const locale = document.documentElement.lang;
  const int = v => v.toLocaleString(locale);
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));

  // ---------- 01 Myth or not? ----------
  // Each belief carries Dog's verdict as data-dog: 0 myth, 1 partly true, 2 true.
  const beliefs = [...el('beliefs').querySelectorAll('.belief')];
  const answers = new Map();
  function mythTally(latest) {
    let agree = 0;
    answers.forEach((you, li) => { if (you === Number(li.dataset.dog)) agree++; });
    const total = beliefs.length, answered = answers.size;
    const vars = {answered:int(answered), total:int(total), agree:int(agree)};
    const tally = fill(answered === total ? copy.myth.done : copy.myth.tally, vars);
    set('mythStatus', latest ? latest + ' ' + tally : copy.myth.start);
  }
  beliefs.forEach(li => {
    const dog = Number(li.dataset.dog);
    li.querySelectorAll('input[type=radio]').forEach(input => {
      input.addEventListener('change', () => {
        const you = Number(input.value);
        answers.set(li, you);
        const line = fill(copy.myth.said, {dog:copy.verdicts[dog], you:copy.verdicts[you]});
        li.querySelector('.said').textContent = line;
        li.querySelector('.reveal').hidden = false;
        li.classList.toggle('agree', you === dog);
        li.classList.toggle('differ', you !== dog);
        mythTally(line);
      });
    });
  });
  mythTally('');

  // ---------- 02 Where is the AI? ----------
  // data-dog: 1 learned from examples, 2 follows rules a person wrote (the select's option index).
  const things = [...el('sorter').querySelectorAll('li')];
  let checked = false;
  function sortProgress() {
    let done = 0, learned = 0, rules = 0;
    things.forEach(li => {
      const v = li.querySelector('select').selectedIndex;
      if (v) done++;
      if (v === 1) learned++;
      if (v === 2) rules++;
    });
    set('sortStatus', done ? fill(copy.sort.progress, {done:int(done), total:int(things.length), learned:int(learned), rules:int(rules)}) : copy.sort.start);
  }
  function sortMark(li) {
    const v = li.querySelector('select').selectedIndex;
    const ok = v === Number(li.dataset.dog);
    li.classList.toggle('ok', checked && ok);
    li.classList.toggle('miss', checked && !ok);
    li.querySelector('.mark').textContent = checked ? copy.sort.marks[v === 0 ? 0 : ok ? 1 : 2] : '';
    li.querySelector('.why').hidden = !checked;
  }
  things.forEach(li => li.querySelector('select').addEventListener('change', () => {
    if (checked) sortMark(li);
    sortProgress();
  }));
  on('sortCheck', () => {
    checked = true;
    let right = 0, learned = 0, rules = 0;
    things.forEach(li => {
      const dog = Number(li.dataset.dog);
      if (li.querySelector('select').selectedIndex === dog) right++;
      if (dog === 1) learned++; else rules++;
      sortMark(li);
    });
    set('sortStatus', fill(copy.sort.score, {right:int(right), total:int(things.length), learned:int(learned), rules:int(rules)}));
  });
  on('sortReset', () => {
    checked = false;
    things.forEach(li => { li.querySelector('select').selectedIndex = 0; sortMark(li); });
    sortProgress();
  });
  sortProgress();

  // ---------- 03 How these notes work ----------
  let treats = 0;
  const treatLine = () => set('treatStatus', treats ? fill(copy.sample.treats, {n:int(treats)}) : copy.sample.none);
  const secretLine = () => {
    const text = el('secret').value;
    const n = typeof Intl.Segmenter === 'function'
      ? Array.from(new Intl.Segmenter(locale, { granularity: 'grapheme' }).segment(text)).length
      : Array.from(text).length;
    set('secretStatus', n ? fill(copy.sample.secret, {n:int(n)}) : copy.sample.secretNone);
  };
  on('treat', () => { treats++; treatLine(); });
  on('treatReset', () => { treats = 0; el('secret').value = ''; treatLine(); secretLine(); });
  on('secret', secretLine, 'input');
  treatLine();
  secretLine();

  // ---------- 04 Pick a path ----------
  // The routes live in the HTML; this only shows one and hides the rest.
  const routes = [...document.querySelectorAll('.route')];
  function showRoute() {
    const pick = el('pathPick').querySelector('input:checked');
    const i = pick ? Number(pick.value) : -1;
    routes.forEach((r, j) => { r.hidden = j !== i; });
    el('pathNone').hidden = i >= 0;
    set('pathStatus', i >= 0 ? fill(copy.path.route, {n:int(routes[i].children.length)}) : copy.path.start);
  }
  el('pathPick').addEventListener('change', showRoute);
  showRoute();

  // ---------- 05 The ten words ----------
  const cards = [...el('flips').querySelectorAll('li')];
  function flipCount() {
    const n = cards.filter(li => li.classList.contains('open')).length;
    set('flipStatus', fill(copy.flip.count, {n:int(n), total:int(cards.length)}));
  }
  function turn(li, open) {
    li.classList.toggle('open', open);
    li.querySelector('.face').setAttribute('aria-expanded', String(open));
    li.querySelector('.back').hidden = !open;
  }
  cards.forEach(li => li.querySelector('.face').addEventListener('click', () => {
    turn(li, !li.classList.contains('open'));
    flipCount();
  }));
  on('flipAll', () => { cards.forEach(li => turn(li, true)); flipCount(); });
  on('flipNone', () => { cards.forEach(li => turn(li, false)); flipCount(); });
  flipCount();
})();
