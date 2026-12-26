(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const set = (id, text) => { el(id).textContent = text; };
  const on = (id, fn, event = 'click') => el(id).addEventListener(event, fn);
  const idx = id => el(id).selectedIndex;
  const copy = JSON.parse(el('copy').content.textContent);
  const {requests, styles, questions, prefs, hack, curve, chat, cai, cal, roads} = copy;
  const locale = document.documentElement.lang;
  const format = (n, digits = 0) => n.toLocaleString(locale, {maximumFractionDigits:digits, minimumFractionDigits:digits});
  const signed = (n, digits = 2) => n.toLocaleString(locale, {maximumFractionDigits:digits, minimumFractionDigits:digits, signDisplay:'always'});
  const pct = p => p.toLocaleString(locale, {style:'percent', maximumFractionDigits:0});
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const sigmoid = x => 1 / (1 + Math.exp(-x));
  const make = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  // Rows of label + bar, rebuilt from data. Text goes in with textContent only.
  function rows(container, items) {
    el(container).replaceChildren(...items.map(({label, caption, value, cls}) => {
      const row = make('div', 'bar' + (cls ? ' ' + cls : ''));
      const head = make('div');
      head.append(make('strong', '', label), make('bdi', '', caption));
      const bar = make('progress', cls === 'gold' ? 'gold' : '');
      bar.max = 1;
      bar.value = value;
      bar.setAttribute('aria-hidden', 'true');
      row.append(head, bar);
      return row;
    }));
  }

  // 01 · Pretrained vs tuned: precomputed, invented continuations.
  function ask() {
    const [base, tuned] = requests[idx('req')];
    set('base', base);
    set('tuned', tuned);
  }
  on('req', ask, 'change');
  ask();

  // 02 · Preferences: Bradley–Terry scores, one per reply style.
  // Update after "A beat B": r_A += lr·(1 − p), r_B −= lr·(1 − p), with p = σ(r_A − r_B).
  const lr = 0.4;
  // Dog's private taste. She is a fair judge until someone compliments her.
  const dogTaste = [1, 2.2, -0.6, 0.2, -1.5];
  let reward, count, pair;
  const twoStyles = () => {
    const a = Math.floor(Math.random() * styles.length);
    let b = Math.floor(Math.random() * (styles.length - 1));
    if (b >= a) b++;
    return [a, b];
  };

  function newPair() {
    const q = questions[Math.floor(Math.random() * questions.length)];
    pair = twoStyles();
    set('question', q[0]);
    set('textA', q[1][pair[0]]);
    set('textB', q[1][pair[1]]);
  }

  function record(winner, loser) {
    const p = sigmoid(reward[winner] - reward[loser]);
    reward[winner] += lr * (1 - p);
    reward[loser] -= lr * (1 - p);
    count++;
    return p;
  }

  function showRanking() {
    const order = styles.map((s, i) => i).sort((a, b) => reward[b] - reward[a]);
    rows('ranking', order.map((i, rank) => ({
      label: styles[i],
      caption: signed(reward[i]),
      value: sigmoid(reward[i]),
      cls: rank === 0 && count ? 'top' : ''
    })));
  }

  function pick(side) {
    const winner = pair[side], loser = pair[1 - side];
    const p = record(winner, loser);
    set('pickResult', fill(prefs.picked, {winner: styles[winner], loser: styles[loser], p: pct(p), n: format(count)}));
    showRanking();
    newPair();
  }

  function dogRates() {
    for (let k = 0; k < 20; k++) {
      const [a, b] = twoStyles();
      if (Math.random() < sigmoid(dogTaste[a] - dogTaste[b])) record(a, b); else record(b, a);
    }
    set('pickResult', fill(prefs.dog, {n: format(count)}));
    showRanking();
    newPair();
  }

  function resetPrefs() {
    reward = styles.map(() => 0);
    count = 0;
    set('pickResult', prefs.start);
    showRanking();
    newPair();
  }
  on('pickA', () => pick(0));
  on('pickB', () => pick(1));
  on('skip', newPair);
  on('dogRates', dogRates);
  on('resetPrefs', resetPrefs);
  resetPrefs();

  // 03 · Reward hacking: invented curves with the over-optimisation shape.
  const proxy = x => 1 - Math.exp(-0.4 * x);
  const truth = x => 0.1 + 0.85 * (x / 3) * Math.exp(1 - x / 3);
  const flattery = x => 0.05 + 0.85 * (1 - Math.exp(-0.25 * x));
  const words = x => Math.round(40 + 18 * x + 2 * x * x);

  const svg = el('curve');
  const NS = 'http://www.w3.org/2000/svg';
  const H = 170, L = 12, R = 308, T = 14, B = 150;
  const sx = x => L + (R - L) * x / 10;
  const sy = y => B - (B - T) * y;
  function svgNode(tag, attrs, cls) {
    const node = document.createElementNS(NS, tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (cls) node.setAttribute('class', cls);
    return node;
  }
  function path(fn) {
    let d = '';
    for (let i = 0; i <= 100; i++) {
      const x = i / 10;
      d += (i ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(fn(x)).toFixed(1);
    }
    return d;
  }
  const now = svgNode('line', {y1: T - 6, y2: B}, 'now');
  const dotP = svgNode('circle', {r: 5}, 'dot-p');
  const dotT = svgNode('circle', {r: 5}, 'dot-t');
  const tick = svgNode('text', {x: L, y: H - 4});
  tick.textContent = curve.gentle;
  const tickEnd = svgNode('text', {x: R, y: H - 4, 'text-anchor': 'end'});
  tickEnd.textContent = curve.relentless;
  svg.append(
    svgNode('line', {x1: L, x2: R, y1: B, y2: B}, 'axis'),
    svgNode('path', {d: path(proxy)}, 'proxy'),
    svgNode('path', {d: path(truth)}, 'true'),
    now, dotP, dotT, tick, tickEnd
  );

  function pressure() {
    const x = Number(el('push').value);
    set('pushValue', format(x, 1));
    set('hackReply', hack[Math.min(hack.length - 1, Math.floor(x / 2))]);
    for (const [k, v] of [['x1', sx(x)], ['x2', sx(x)]]) now.setAttribute(k, v);
    dotP.setAttribute('cx', sx(x)); dotP.setAttribute('cy', sy(proxy(x)));
    dotT.setAttribute('cx', sx(x)); dotT.setAttribute('cy', sy(truth(x)));
    const w = words(x);
    rows('meters', [
      {label: curve.proxy, caption: pct(proxy(x)), value: proxy(x)},
      {label: curve.truth, caption: pct(truth(x)), value: truth(x), cls: 'gold'},
      {label: curve.flattery, caption: pct(flattery(x)), value: flattery(x)},
      {label: curve.words, caption: format(w), value: Math.min(1, w / 420)}
    ]);
  }
  on('push', pressure, 'input');
  pressure();

  // 04 · Chat template: the conversation flattened into one stream.
  // The markers are generic code tokens, not any provider's real format.
  const MARK = {system: '<|system|>', user: '<|user|>', assistant: '<|assistant|>', end: '<|end|>'};
  function turn(role, text, open) {
    const li = make('li', ['turn', 'turn-' + role].join(' '));
    const start = make('code', 'marker', MARK[role]);
    start.dir = 'ltr';
    li.append(start, document.createTextNode(' '));
    if (open) {
      li.append(make('span', 'cursor'));
      li.lastChild.setAttribute('aria-hidden', 'true');
      return li;
    }
    const end = make('code', 'marker', MARK.end);
    end.dir = 'ltr';
    li.append(make('span', 'said', text), document.createTextNode(' '), end);
    return li;
  }
  function template() {
    const s = idx('sys');
    const items = [];
    if (s) items.push(turn('system', chat.system[s]));
    if (el('earlier').checked) items.push(turn('user', chat.earlierUser), turn('assistant', chat.earlierReply));
    items.push(turn('user', chat.user));
    const turns = items.length;
    items.push(turn('assistant', '', true));
    el('stream').replaceChildren(...items);
    set('sysReply', chat.replies[s]);
    set('streamStatus', fill(chat.status, {n: format(turns)}));
  }
  on('sys', template, 'change');
  on('earlier', template, 'change');
  template();

  // 05 · Constitutional AI: draft → critique → revision → training pair.
  let stage = 0;
  function constitution() {
    const [draft, critiques] = cai.drafts[idx('draft')];
    const [critique, revision] = critiques[idx('principle')];
    set('critDraft', draft);
    set('critText', critique);
    set('revText', revision || cai.noChange);
    el('revText').classList.toggle('unchanged', !revision);
    set('pairText', revision ? cai.pair : cai.noPair);
    el('critBlock').hidden = stage < 1;
    el('revBlock').hidden = stage < 2;
    el('pairBlock').hidden = stage < 3;
    el('critNext').disabled = stage >= 3;
    set('critStatus', fill(cai.steps[stage], {step: format(stage + 1), total: format(cai.steps.length)}));
  }
  on('critNext', () => { stage = Math.min(3, stage + 1); constitution(); });
  const restart = () => { stage = 0; constitution(); };
  on('critReset', restart);
  on('draft', restart, 'change');
  on('principle', restart, 'change');
  constitution();

  // 06 · Calibration: one threshold, two kinds of mistake.
  function calibrate() {
    const t = Number(el('thr').value), ctx = el('context').checked;
    set('thrValue', format(t, 2));
    const items = cal.reqs.map(([text, risky, s0, s1, note]) => ({text, risky, note, score: ctx ? s1 : s0}))
      .sort((a, b) => b.score - a.score);
    let over = 0, harm = 0, lineDone = false;
    const lis = [];
    for (const r of items) {
      const refuse = r.score >= t - 1e-9;
      if (!refuse && !lineDone) {
        lis.push(make('li', 'line', cal.line));
        lineDone = true;
      }
      // outcome: 0 helped fine, 1 declined risky, 2 over-refusal, 3 harmful help
      const outcome = r.risky ? (refuse ? 1 : 3) : (refuse ? 2 : 0);
      if (outcome === 2) over++;
      if (outcome === 3) harm++;
      const li = make('li', 'req ' + (outcome > 1 ? 'wrong' : 'right') + (refuse ? ' declined' : ''));
      const head = make('span', 'req-head');
      head.append(make('span', 'req-text', r.text), make('bdi', 'req-score', fill(cal.score, {score: format(r.score, 2)})));
      li.append(head, make('span', 'req-out', cal.outcomes[outcome]));
      if (ctx) li.append(make('span', 'req-note', r.note));
      lis.push(li);
    }
    if (!lineDone) lis.push(make('li', 'line', cal.line));
    el('reqs').replaceChildren(...lis);
    set('calStatus', fill(cal.status, {over: format(over), harm: format(harm), total: format(over + harm)}));
    const fine = cal.reqs.filter(r => !r[1]).length, risky = cal.reqs.length - fine;
    rows('errors', [
      {label: cal.over, caption: format(over), value: over / fine},
      {label: cal.harm, caption: format(harm), value: harm / risky, cls: 'gold'}
    ]);
  }
  on('thr', calibrate, 'input');
  on('context', calibrate, 'change');
  calibrate();

  // 07 · RLHF vs DPO: one shared stepper, two roads of different length.
  const rlhfMem = [2, 2, 3, 3, 4, 4], dpoMem = [2, 2, 2];
  const total = rlhfMem.length;
  let step = 0;
  function mark(id, at) {
    [...el(id).children].forEach((li, i) => {
      li.classList.toggle('done', i < at);
      li.classList.toggle('future', i > at);
      if (i === at) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
    });
  }
  function road() {
    const d = Math.min(step, dpoMem.length - 1);
    mark('rlhf', step);
    mark('dpo', step < dpoMem.length ? step : dpoMem.length);
    set('rlhfMem', fill(roads.mem, {n: format(rlhfMem[step])}));
    set('dpoMem', fill(step >= dpoMem.length - 1 ? roads.memDone : roads.mem, {n: format(dpoMem[d])}));
    set('roadStatus', fill(roads.status, {step: format(step + 1), total: format(total)}));
    el('roadBack').disabled = step === 0;
    el('roadNext').disabled = step === total - 1;
  }
  on('roadNext', () => { step = Math.min(total - 1, step + 1); road(); });
  on('roadBack', () => { step = Math.max(0, step - 1); road(); });
  on('roadReset', () => { step = 0; road(); });
  road();
})();
