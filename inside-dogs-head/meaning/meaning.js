(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const set = (id, text) => { el(id).textContent = text; };
  const on = (id, fn, event = 'change') => el(id).addEventListener(event, fn);
  const copy = JSON.parse(el('copy').content.textContent);
  const locale = document.documentElement.lang;
  const fmt = (n, d = 2) => n.toLocaleString(locale, {minimumFractionDigits:d, maximumFractionDigits:d});
  const int = n => n.toLocaleString(locale, {maximumFractionDigits:0});
  const idNum = n => n.toLocaleString(locale, {useGrouping:false});
  const pct = p => p.toLocaleString(locale, {style:'percent', maximumFractionDigits:0});
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  let lister = null;
  try { lister = new Intl.ListFormat(locale, {type:'conjunction'}); } catch (e) { lister = null; }
  const list = items => (lister ? lister.format(items) : items.join(', '));
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (name, attrs) => {
    const n = document.createElementNS(NS, name);
    Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
    return n;
  };
  const make = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  // Invented four-dimensional words: [soft, tasty, scary, cozy], each from −1 to 1.
  // x and y are a hand-drawn flattening for map 01. Group only picks the dot colour.
  // Labels come from copy.words in the same order.
  const WORDS = [
    ['box',       [-0.3,-0.8,-0.5, 0.8], 47, 30, 'cozy'],
    ['bed',       [ 0.8,-0.8,-0.8, 1.0], 16, 20, 'cozy'],
    ['castle',    [-0.4,-0.8,-0.2, 0.6], 58, 18, 'cozy'],
    ['nap',       [ 0.6,-0.6,-0.9, 1.0], 10, 33, 'cozy'],
    ['bath',      [-0.2,-0.9, 0.9,-0.6], 86, 50, 'scary'],
    ['tuna',      [ 0.1, 1.0,-0.6,-0.1], 13, 76, 'food'],
    ['milk',      [ 0.3, 0.8,-0.5, 0.2], 26, 68, 'food'],
    ['moon',      [ 0.2, 0.1,-0.3, 0.4], 33, 50, 'play'],
    ['vacuum',    [-0.8,-0.9, 1.0,-0.9], 85, 87, 'scary'],
    ['sunbeam',   [ 0.7,-0.5,-0.9, 0.9], 27, 29, 'cozy'],
    ['cushion',   [ 0.9,-0.8,-0.7, 0.8], 26, 11, 'cozy'],
    ['vet',       [-0.6,-0.6, 0.9,-0.8], 81, 70, 'scary'],
    ['carrier',   [-0.5,-0.8, 0.8,-0.2], 71, 61, 'scary'],
    ['bag',       [-0.2,-0.6,-0.2, 0.5], 54, 41, 'play'],
    ['ribbon',    [ 0.4,-0.7,-0.6,-0.2], 44, 60, 'play'],
    ['mouse',     [ 0.2, 0.4,-0.3,-0.4], 36, 72, 'play'],
    ['keyboard',  [-0.3,-0.8,-0.4, 0.3], 60, 50, 'play'],
    ['purr',      [ 0.7,-0.3,-0.9, 0.8], 18, 44, 'cozy'],
    ['hiss',      [-0.7,-0.7, 0.9,-0.5], 70, 81, 'scary'],
    ['treat',     [ 0.2, 1.0,-0.7, 0.1], 21, 88, 'food'],
    ['cardboard', [-0.6,-0.8,-0.4, 0.1], 68, 31, 'play'],
    ['velvet',    [ 0.9,-0.8,-0.6, 0.3], 37, 20, 'cozy']
  ];
  const EXTRA = {betrayal:[-0.5,-0.8, 0.8,-0.9]};
  const IDS = WORDS.map(w => w[0]).concat(Object.keys(EXTRA));
  const label = id => copy.words[IDS.indexOf(id)] || id;
  const vec = Object.assign(Object.fromEntries(WORDS.map(w => [w[0], w[1]])), EXTRA);
  const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
  const len = a => Math.sqrt(dot(a, a));
  const cos = (a, b) => dot(a, b) / ((len(a) * len(b)) || 1);
  const ranked = (v, skip = []) => WORDS
    .filter(w => !skip.includes(w[0]))
    .map(w => [w[0], cos(v, w[1])])
    .sort((p, q) => q[1] - p[1]);
  const cosText = v => fill(copy.cos, {v:fmt(v)});

  function options(id, ids, value) {
    const s = el(id);
    s.replaceChildren(...ids.map(w => { const o = make('option', '', label(w)); o.value = w; return o; }));
    s.value = value;
  }
  function bars(id, rows) {
    [...el(id).children].forEach((row, i) => {
      row.querySelector('strong').textContent = rows[i][0];
      row.querySelector('bdi').textContent = rows[i][1];
      row.querySelector('progress').value = Math.max(0, rows[i][2]);
    });
  }
  const mapIds = WORDS.map(w => w[0]);

  // 01 · Map
  const svg = el('map');
  let picked = 'box';
  function draw() {
    const w = svg.clientWidth || 600;
    const h = Math.round(w * (w < 480 ? 0.95 : 0.7));
    const pad = 28;
    const px = x => pad + (x / 100) * (w - pad * 2);
    const py = y => pad + (y / 100) * (h - pad * 2);
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    svg.setAttribute('height', h);
    while (svg.lastChild && svg.lastChild.nodeName !== 'title') svg.lastChild.remove();
    const near = ranked(vec[picked], [picked]).slice(0, 3).map(r => r[0]);
    const me = WORDS.find(r => r[0] === picked);
    near.forEach(name => {
      const n = WORDS.find(r => r[0] === name);
      svg.append(svgEl('line', {class:'link', x1:px(me[2]), y1:py(me[3]), x2:px(n[2]), y2:py(n[3])}));
    });
    WORDS.forEach(([name,, x, y, group]) => {
      const g = svgEl('g', {class: name === picked ? 'picked' : near.includes(name) ? 'near' : 'dim'});
      const right = x < 78;
      const t = svgEl('text', {class:'word', x:px(x) + (right ? 12 : -12), y:py(y) + 4, 'text-anchor':right ? 'start' : 'end'});
      t.textContent = label(name);
      g.append(svgEl('circle', {class:'dot ' + group, cx:px(x), cy:py(y), r:name === picked ? 9 : 7}), t);
      g.addEventListener('click', () => { el('word').value = name; pick(); });
      svg.append(g);
    });
  }
  function pick() {
    picked = el('word').value;
    const near = ranked(vec[picked], [picked]).slice(0, 3);
    set('pickedWord', label(picked));
    el('neighbours').replaceChildren(...near.map(([name, score]) => {
      const row = make('div', 'bar');
      const top = make('div');
      top.append(make('strong', '', label(name)), make('bdi', '', cosText(score)));
      const p = make('progress');
      p.max = 1; p.value = Math.max(0, score); p.setAttribute('aria-hidden', 'true');
      row.append(top, p);
      return row;
    }));
    set('mapLabel', fill(copy.mapLabel, {word:label(picked), list:list(near.map(n => label(n[0])))}));
    draw();
  }
  options('word', mapIds, 'box');
  on('word', pick);

  // 02 · Arithmetic
  function arithmetic() {
    const [a, b, c] = ['a', 'b', 'c'].map(id => el(id).value);
    const r = vec[a].map((x, i) => x - vec[b][i] + vec[c][i]);
    const top = ranked(r, el('inputs').checked ? [] : [a, b, c]);
    set('sum', fill(copy.sum, {a:label(a), b:label(b), c:label(c), d:label(top[0][0])}));
    set('runners', fill(copy.runners, {best:label(top[0][0]), score:fmt(top[0][1]),
      second:label(top[1][0]), s2:fmt(top[1][1]), third:label(top[2][0]), s3:fmt(top[2][1])}));
    el('dims').replaceChildren(...copy.dims.map((d, i) => {
      const row = make('div', 'dim-row');
      const track = make('div', 'track');
      const bar = make('div', 'fill');
      const v = Math.max(-2, Math.min(2, r[i]));
      const w = Math.abs(v) / 2 * 50;
      bar.style.width = w + '%';
      bar.style.insetInlineStart = (v < 0 ? 50 - w : 50) + '%';
      bar.classList.toggle('neg', v < 0);
      track.append(bar);
      row.append(make('b', '', d), track, make('span', '', (r[i] > 0 ? '+' : '') + fmt(r[i], 1)));
      return row;
    }));
    const vars = {};
    copy.dims.forEach((d, i) => { vars['d' + i] = d; vars['v' + i] = fmt(r[i], 1); });
    set('dimsText', fill(copy.dimsText, vars));
  }
  options('a', mapIds, 'box'); options('b', mapIds, 'cardboard'); options('c', mapIds, 'velvet');
  ['a', 'b', 'c', 'inputs'].forEach(id => on(id, arithmetic));
  arithmetic();

  // 03 · Search. Note text comes from copy.notes in the same order.
  const NOTES = [
    [ 0.8,-0.7,-0.6, 0.7], [ 0.5,-0.5,-0.9, 1.0], [ 0.4,-0.7,-0.6, 0.8], [-0.6,-0.7, 0.9,-0.6],
    [-0.7,-0.8, 1.0,-0.8], [ 0.1, 1.0,-0.6, 0.0], [ 0.1, 0.6,-0.4, 0.1], [ 0.3,-0.6,-0.5,-0.2],
    [-0.3,-0.5, 0.8, 0.1], [ 0.2, 0.9,-0.5,-0.1]
  ];
  const lower = s => s.toLocaleLowerCase(locale);
  const STOP = new Set(lower(copy.stopwords).split(/\s+/));
  const UNSPACED = /[\u0e00-\u0e7f\u3040-\u30ff\u3400-\u9fff]/;
  const terms = s => lower(s).replace(/[’']/g, '').split(/[^\p{L}\p{M}\p{N}]+/u).filter(t => t && !STOP.has(t));
  // Scripts written without spaces: compare overlapping two-character pieces instead of whole clauses.
  const kwTerms = s => terms(s).flatMap(t => {
    if (!UNSPACED.test(t) || t.length < 3) return [t];
    const g = [];
    for (let i = 0; i < t.length - 1; i++) g.push(t.slice(i, i + 2));
    return g;
  });
  const near4 = (t, u) => t === u || (t.length >= 4 && u.length >= 4 && (t.startsWith(u) || u.startsWith(t)));
  // Each lexicon line in copy lists everyday words that point at one anchor word.
  const ANCHORS = ['nap', 'tuna', 'vet', 'ribbon', 'cushion', 'sunbeam', 'bed', 'box', 'milk', 'vacuum', 'carrier', 'mouse', 'treat'];
  const LEX = new Map();
  mapIds.forEach(id => LEX.set(lower(label(id)), vec[id]));
  copy.lexicon.forEach((line, i) => lower(line).split(/\s+/).filter(Boolean).forEach(t => LEX.set(t, vec[ANCHORS[i]])));
  function queryVector(q) {
    const qt = terms(q);
    const hits = [];
    LEX.forEach((v, k) => {
      if (qt.some(t => near4(t, k)) || (UNSPACED.test(q) && lower(q).includes(k))) hits.push(v);
    });
    return hits.length ? hits.reduce((s, v) => s.map((x, i) => x + v[i]), [0, 0, 0, 0]) : null;
  }
  function results(id, rows, none) {
    const box = el(id);
    if (!rows.length) { box.replaceChildren(make('li', 'none', none)); return; }
    box.replaceChildren(...rows.map(([text, note]) => {
      const li = make('li');
      li.append(make('strong', '', text), make('span', '', note));
      return li;
    }));
  }
  function search() {
    const q = el('query').value.trim() || el('preset').selectedOptions[0].textContent;
    const qt = [...new Set(kwTerms(q))];
    const kw = copy.notes.map((n, i) => {
      const nt = kwTerms(n);
      return [i, qt.filter(t => nt.some(u => near4(t, u))).length];
    }).filter(p => p[1] > 0).sort((p, r) => r[1] - p[1]).slice(0, 3);
    results('keyword', kw.map(([i, n]) => [copy.notes[i], fill(copy.kwCount, {n:int(n)})]), copy.kwNone);
    const qv = queryVector(q);
    const sem = qv ? NOTES.map((n, i) => [i, cos(qv, n)]).sort((p, r) => r[1] - p[1]).slice(0, 3) : [];
    results('semantic', sem.map(([i, s]) => [copy.notes[i], cosText(s)]), copy.semNone);
  }
  on('preset', () => { el('query').value = ''; search(); });
  on('query', search, 'input');
  search();

  // 04 · Lookup table. Invented token IDs and eight-number rows.
  const LOOK = [[3934], [18233], [13281], [46970], [5059, 3377], [403, 3934, 278]];
  const ROWS = {
    3934:  [ 0.4,-0.7, 0.1, 0.8,-0.2, 0.5,-0.6, 0.3],
    18233: [ 0.9,-0.5, 0.0, 0.7,-0.4, 0.6,-0.7, 0.1],
    13281: [-0.6, 0.8, 0.7,-0.5, 0.3,-0.4, 0.6,-0.2],
    46970: [ 0.2, 0.1,-0.8, 0.3, 0.9, 0.0,-0.3, 0.6],
    5059:  [ 0.1,-0.4, 0.3, 0.2,-0.6, 0.7, 0.2,-0.5],
    3377:  [-0.2,-0.3, 0.5, 0.1,-0.7, 0.4, 0.3,-0.4],
    403:   [ 0.0, 0.3, 0.2,-0.6, 0.1,-0.3, 0.5, 0.0],
    278:   [ 0.1, 0.0,-0.1, 0.2, 0.0, 0.1, 0.2,-0.3]
  };
  const HISS8 = [-0.7, 0.6, 0.8,-0.4, 0.2,-0.6, 0.7, 0.1];
  const level = v => (Math.abs(v) < 0.05 ? 'cell z' : 'cell ' + (v > 0 ? 'p' : 'n') + Math.min(4, Math.ceil(Math.abs(v) * 4)));
  function strip(id, rowId, values) {
    const row = make('div', 'strip');
    row.append(make('span', 'row-id', fill(copy.rowLabel, {id:idNum(rowId)})));
    const cells = make('div', 'cells');
    values.forEach(v => cells.append(make('span', level(v), fmt(v, 1))));
    row.append(cells);
    el(id).append(row);
  }
  function lookup() {
    const i = Number(el('lookWord').value);
    const [word, ...pieces] = copy.lookup[i];
    const ids = LOOK[i];
    el('tokens').replaceChildren(...ids.map((t, k) => {
      const li = make('li', 'token');
      li.append(make('span', 'piece', pieces[k] || word), make('span', 'id', idNum(t)));
      return li;
    }));
    el('rows').replaceChildren();
    ids.forEach(t => strip('rows', t, ROWS[t]));
    set('lookStatus', fill(copy.lookStatus, {word, n:int(ids.length), ids:list(ids.map(idNum))}));
  }
  el('lookWord').replaceChildren(...copy.lookup.map((entry, i) => { const o = make('option', '', entry[0]); o.value = i; return o; }));
  on('lookWord', lookup);
  lookup();

  function context() {
    const s = el('ctxSentence').selectedIndex;
    const target = s ? HISS8 : ROWS[18233];
    const after = ROWS[3934].map((x, k) => Math.max(-1, Math.min(1, Math.round((0.45 * x + 0.55 * target[k]) * 10) / 10)));
    el('ctxBefore').replaceChildren(); el('ctxAfter').replaceChildren();
    strip('ctxBefore', 3934, ROWS[3934]);
    strip('ctxAfter', 3934, after);
    const toCushion = cos(after, ROWS[18233]), toHiss = cos(after, HISS8);
    bars('ctxBars', [[fill(copy.ctxBar, {word:label('cushion')}), cosText(toCushion), toCushion],
      [fill(copy.ctxBar, {word:label('hiss')}), cosText(toHiss), toHiss]]);
    set('ctxStatus', fill(copy.ctxStatus, {word:label(toCushion > toHiss ? 'cushion' : 'hiss')}));
  }
  on('ctxSentence', context);
  context();

  // 05 · Flattening. Real axes, a small fixed nudge so dots do not stack.
  const flat = el('flat');
  copy.dims.forEach((d, i) => {
    ['xDim', 'yDim'].forEach(id => { const o = make('option', '', d); o.value = i; el(id).append(o); });
  });
  el('xDim').value = 0; el('yDim').value = 1;
  options('flatWord', mapIds, 'box');
  const nudge = i => ((i * 37) % 7 - 3) * 0.022;
  function flatten() {
    const x = Number(el('xDim').value), y = Number(el('yDim').value), me = el('flatWord').value;
    const v = vec[me];
    const d2 = id => Math.hypot(vec[id][x] - v[x], vec[id][y] - v[y]);
    const flatNear = mapIds.filter(id => id !== me).sort((a, b) => d2(a) - d2(b) || cos(v, vec[b]) - cos(v, vec[a])).slice(0, 3);
    const fullNear = ranked(v, [me]).slice(0, 3).map(r => r[0]);
    const w = flat.clientWidth || 600, h = Math.round(w * (w < 480 ? 0.95 : 0.7)), pad = 34;
    const px = a => pad + ((a + 1) / 2) * (w - pad * 2);
    const py = a => h - pad - ((a + 1) / 2) * (h - pad * 2);
    flat.setAttribute('viewBox', `0 0 ${w} ${h}`);
    flat.setAttribute('height', h);
    while (flat.lastChild && flat.lastChild.nodeName !== 'title') flat.lastChild.remove();
    flat.append(svgEl('line', {class:'axis', x1:pad, y1:py(0), x2:w - pad, y2:py(0)}),
      svgEl('line', {class:'axis', x1:px(0), y1:pad, x2:px(0), y2:h - pad}));
    const ax = svgEl('text', {class:'axis-name', x:w - pad, y:py(0) + 18, 'text-anchor':'end'});
    ax.textContent = copy.dims[x];
    const ay = svgEl('text', {class:'axis-name', x:px(0) - 8, y:pad - 10, 'text-anchor':'end'});
    ay.textContent = copy.dims[y];
    flat.append(ax, ay);
    const pos = id => { const i = mapIds.indexOf(id); return [px(vec[id][x] + nudge(i)), py(vec[id][y] + nudge(i + 3))]; };
    const [mx, my] = pos(me);
    flatNear.forEach(id => { const [nx, ny] = pos(id); flat.append(svgEl('line', {class:'link', x1:mx, y1:my, x2:nx, y2:ny})); });
    const tags = [];
    WORDS.forEach(([id,,,, group]) => {
      const [cx, cy] = pos(id);
      const shown = id === me || flatNear.includes(id) || fullNear.includes(id);
      const g = svgEl('g', {class: id === me ? 'picked' : shown ? 'near' : 'dim'});
      if (fullNear.includes(id)) g.append(svgEl('circle', {class:'ring', cx, cy, r:13}));
      g.append(svgEl('circle', {class:'dot ' + group, cx, cy, r:id === me ? 9 : 6}));
      if (shown) tags.push({id, g, cx, cy, right:cx < w * 0.7});
      g.addEventListener('click', () => { el('flatWord').value = id; flatten(); });
      flat.append(g);
    });
    // Greedy label placement: push a label down until it clears the ones already placed.
    const placed = [];
    tags.sort((a, b) => (b.id === me) - (a.id === me) || a.cy - b.cy).forEach(tag => {
      const t = svgEl('text', {class:'word', x:tag.cx + (tag.right ? 15 : -15), y:tag.cy + 4, 'text-anchor':tag.right ? 'start' : 'end'});
      t.textContent = label(tag.id);
      tag.g.append(t);
      const box = () => t.getBBox();
      const hit = b => placed.some(o => b.x < o.x + o.width && o.x < b.x + b.width && b.y < o.y + o.height && o.y < b.y + b.height);
      let y = tag.cy + 4, tries = 0;
      while (hit(box()) && tries++ < 12) { y += 15; t.setAttribute('y', y); }
      placed.push(box());
    });
    set('flatLabel', fill(copy.flatLabel, {x:copy.dims[x], y:copy.dims[y], word:label(me)}));
    set('flatStatus', fill(copy.flatStatus, {word:label(me), flat:list(flatNear.map(label)), full:list(fullNear.map(label))}));
    set('flatAgree', fill(copy.flatAgree, {n:int(flatNear.filter(id => fullNear.includes(id)).length)}));
    set('flatNote', x === y ? copy.flatSame : '');
  }
  ['xDim', 'yDim', 'flatWord'].forEach(id => on(id, flatten));

  // 06 · Bias. Which words share a sentence with "vet" in each invented diary.
  const DIARIES = [
    [['treat', 'nap', 'cushion'], ['tuna'], ['milk'], ['purr'], ['treat', 'treat']],
    [['carrier', 'betrayal'], ['hiss'], ['bath', 'betrayal'], ['carrier'], ['vacuum']]
  ];
  function bias() {
    const c = el('corpus').selectedIndex;
    const texts = c === 2 ? copy.corpusTreats.concat(copy.corpusBetrayal) : c ? copy.corpusBetrayal : copy.corpusTreats;
    const company = c === 2 ? DIARIES[0].concat(DIARIES[1]) : DIARIES[c];
    el('diary').replaceChildren(...texts.map(t => make('li', '', t)));
    const counts = new Map();
    company.flat().forEach(id => counts.set(id, (counts.get(id) || 0) + 1));
    el('company').replaceChildren(...[...counts].sort((a, b) => b[1] - a[1])
      .map(([id, n]) => make('li', 'token', fill(copy.company, {word:label(id), n:int(n)}))));
    const all = company.flat();
    const v = all.reduce((s, id) => s.map((x, i) => x + vec[id][i] / all.length), [0, 0, 0, 0]);
    const toTreat = cos(v, vec.treat), toHiss = cos(v, vec.hiss);
    bars('biasBars', [[fill(copy.biasBar, {word:label('treat')}), cosText(toTreat), toTreat],
      [fill(copy.biasBar, {word:label('hiss')}), cosText(toHiss), toHiss]]);
    const near = ranked(v, ['vet']).slice(0, 3).map(r => label(r[0]));
    set('biasStatus', fill(copy.biasStatus[c], {list:list(near)}));
  }
  on('corpus', bias);
  bias();

  // 07 · Retrieval. Invented question vectors and an answer key of useful notes.
  const QUESTIONS = [
    [[-0.4,-0.6, 0.7,-0.2], [3, 8]],
    [[0.15, 0.9,-0.5, 0.05], [5, 9]],
    [[0.6,-0.6,-0.7, 0.8], [1, 2]],
    [[0.35,-0.65,-0.5,-0.3], [7]]
  ];
  function retrieve() {
    const [qv, useful] = QUESTIONS[el('retrQ').selectedIndex];
    const k = Number(el('topk').value), bar = Number(el('thresh').value);
    set('topkValue', int(k));
    set('threshValue', fmt(bar));
    const order = NOTES.map((n, i) => [i, cos(qv, n)]).sort((p, r) => r[1] - p[1]);
    const rows = order.map(([i, s], rank) => {
      const sent = rank < k && s >= bar;
      const good = useful.includes(i);
      return {i, s, sent, good, tag: sent ? (good ? 0 : 1) : (good ? 2 : 3)};
    });
    el('retrList').replaceChildren(...rows.map(r => {
      const li = make('li', 'tag' + r.tag);
      const meta = make('span');
      meta.append(make('b', '', copy.tags[r.tag]), make('bdi', '', cosText(r.s)));
      li.append(make('strong', '', copy.notes[r.i]), meta);
      return li;
    }));
    const sent = rows.filter(r => r.sent).length, found = rows.filter(r => r.tag === 0).length;
    const noise = rows.filter(r => r.tag === 1).length, missed = rows.filter(r => r.tag === 2).length;
    set('retrStatus', sent ? fill(copy.retrStatus, {sent:int(sent), found:int(found), useful:int(useful.length), missed:int(missed), noise:int(noise)}) : copy.retrNone);
    set('retrPR', sent ? fill(copy.retrPR, {p:pct(found / sent), r:pct(found / useful.length)}) : fill(copy.retrPRNone, {r:pct(0)}));
  }
  on('retrQ', retrieve);
  ['topk', 'thresh'].forEach(id => on(id, retrieve, 'input'));
  retrieve();

  // Maps redraw on resize; the first observation also does the first draw.
  const widths = new WeakMap();
  let scheduled = 0;
  const watch = new ResizeObserver(entries => {
    let changed = false;
    for (const entry of entries) {
      const width = Math.round(entry.contentRect.width);
      if (widths.get(entry.target) !== width) {
        widths.set(entry.target, width);
        changed = true;
      }
    }
    // Setting an SVG height also triggers an observation. Only redraw on width changes.
    if (changed && !scheduled) scheduled = requestAnimationFrame(() => {
      scheduled = 0;
      draw();
      flatten();
    });
  });
  watch.observe(svg); watch.observe(flat);
  pick(); flatten();
})();
