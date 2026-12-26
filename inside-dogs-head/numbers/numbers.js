(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const set = (id, text) => { el(id).textContent = text; };
  const on = (id, fn, event = 'click') => el(id).addEventListener(event, fn);
  const copy = JSON.parse(el('copy').content.textContent);
  const locale = document.documentElement.lang;
  const int = v => Math.round(v).toLocaleString(locale);
  const pct = p => p.toLocaleString(locale, {style:'percent', maximumFractionDigits:0});
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const make = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const cssVar = (node, name) => getComputedStyle(node).getPropertyValue(name).trim();
  // Perceived brightness 0..1, used to choose dark or light text on a coloured square.
  const light = (r, g, b) => (0.2126*r + 0.7152*g + 0.0722*b) / 255;

  // ---------- 01 Pixels ----------
  const img = el('srcDog');
  const view = el('pixCanvas');
  const vctx = view.getContext('2d');
  const grid = el('pixGrid');
  // Source pixels shown across the view at each zoom step. The view is always 4:5, like the photo.
  const widths = [600, 200, 80, 40, 16, 8, 4];
  const GRID = widths.length - 1;
  // Where to look, in photo pixels: an eye, the nose, the chest fur, the dark corner.
  const spots = [[192, 262], [247, 338], [300, 560], [540, 110]];
  const sliders = ['pxR', 'pxG', 'pxB'];
  let W = 0, H = 0, data = null, orig = null, off = null, octx = null;
  let rect = {x:0, y:0, w:0, h:0};
  let picked = null; // {x, y} in photo pixels
  const changed = new Set();

  function viewRect() {
    const w = widths[el('zoom').value | 0], h = Math.round(w * 1.25);
    const [fx, fy] = spots[el('focus').selectedIndex];
    return {w, h, x: clamp(Math.round(fx - w/2), 0, W - w), y: clamp(Math.round(fy - h/2), 0, H - h)};
  }
  function pixel(x, y) {
    const i = (y*W + x) * 4;
    return [data.data[i], data.data[i+1], data.data[i+2]];
  }
  function cellLabel(tpl, x, y) {
    const [r, g, b] = pixel(x, y);
    return fill(tpl, {x:int(x + 1), y:int(y + 1), r:int(r), g:int(g), b:int(b)});
  }
  function paintCell(btn, x, y) {
    const [r, g, b] = pixel(x, y);
    btn.style.backgroundColor = 'rgb(' + r + ',' + g + ',' + b + ')';
    btn.classList.toggle('on-dark', light(r, g, b) < 0.55);
    const lines = btn.children;
    lines[0].textContent = int(r);
    lines[1].textContent = int(g);
    lines[2].textContent = int(b);
    btn.setAttribute('aria-label', cellLabel(copy.pix.cell, x, y));
  }
  function buildGrid() {
    grid.replaceChildren();
    for (let y = rect.y; y < rect.y + rect.h; y++) {
      for (let x = rect.x; x < rect.x + rect.w; x++) {
        const btn = make('button');
        btn.type = 'button';
        btn.dataset.x = x;
        btn.dataset.y = y;
        btn.append(make('span'), make('span'), make('span'));
        btn.setAttribute('aria-pressed', picked && picked.x === x && picked.y === y ? 'true' : 'false');
        paintCell(btn, x, y);
        btn.addEventListener('click', () => pick(x, y));
        grid.append(btn);
      }
    }
  }
  function drawView() {
    vctx.imageSmoothingEnabled = rect.w >= W;
    vctx.clearRect(0, 0, view.width, view.height);
    vctx.drawImage(off, rect.x, rect.y, rect.w, rect.h, 0, 0, view.width, view.height);
  }
  function showPicked() {
    const active = !!picked && (el('zoom').value | 0) === GRID;
    sliders.forEach((id, c) => {
      const s = el(id);
      s.disabled = !active;
      const v = picked ? pixel(picked.x, picked.y)[c] : 0;
      s.value = v;
      set(id + 'v', active ? int(v) : '');
    });
    set('pixPicked', active ? cellLabel(copy.pix.picked, picked.x, picked.y) : copy.pix.nonePicked);
    set('pixHint', (el('zoom').value | 0) === GRID ? copy.pix.hintPick : copy.pix.hintZoom);
    set('pixEdits', fill(copy.pix.edits, {n:int(changed.size), total:int(W*H*3)}));
  }
  function pick(x, y) {
    picked = {x, y};
    grid.querySelectorAll('button').forEach(b => {
      b.setAttribute('aria-pressed', (+b.dataset.x === x && +b.dataset.y === y) ? 'true' : 'false');
    });
    showPicked();
  }
  function renderPixels() {
    if (!data) return;
    rect = viewRect();
    const z = el('zoom').value | 0;
    set('zoomValue', fill(copy.pix.zoomValue, {w:int(rect.w), h:int(rect.h)}));
    const vars = {w:int(rect.w), h:int(rect.h), px:int(rect.w*rect.h), n:int(rect.w*rect.h*3)};
    if (z === GRID) {
      const inside = picked && picked.x >= rect.x && picked.x < rect.x + rect.w && picked.y >= rect.y && picked.y < rect.y + rect.h;
      if (!inside) picked = {x: rect.x + 1, y: rect.y + 2};
      buildGrid();
      view.hidden = true;
      grid.hidden = false;
      set('pixView', fill(copy.pix.grid, vars));
    } else {
      grid.hidden = true;
      view.hidden = false;
      drawView();
      set('pixView', fill(copy.pix.view, vars));
    }
    showPicked();
  }
  function editPixel() {
    if (!picked) return;
    const i = (picked.y*W + picked.x) * 4;
    sliders.forEach((id, c) => {
      const v = el(id).value | 0;
      data.data[i + c] = v;
      set(id + 'v', int(v));
      if (v === orig[i + c]) changed.delete(i + c); else changed.add(i + c);
    });
    octx.putImageData(data, 0, 0, picked.x, picked.y, 1, 1);
    const btn = grid.querySelector('button[aria-pressed="true"]');
    if (btn) paintCell(btn, picked.x, picked.y);
    set('pixPicked', cellLabel(copy.pix.picked, picked.x, picked.y));
    set('pixEdits', fill(copy.pix.edits, {n:int(changed.size), total:int(W*H*3)}));
  }
  function loadPhoto() {
    W = img.naturalWidth;
    H = img.naturalHeight;
    off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    octx = off.getContext('2d', {willReadFrequently:true});
    octx.drawImage(img, 0, 0);
    data = octx.getImageData(0, 0, W, H);
    orig = new Uint8ClampedArray(data.data);
    set('pixSize', fill(copy.pix.size, {w:int(W), h:int(H), px:int(W*H), n:int(W*H*3)}));
    renderPixels();
  }
  on('zoom', renderPixels, 'input');
  on('focus', () => { picked = null; renderPixels(); }, 'change');
  sliders.forEach(id => on(id, editPixel, 'input'));
  on('pixReset', () => {
    if (!data) return;
    data.data.set(orig);
    octx.putImageData(data, 0, 0);
    changed.clear();
    renderPixels();
  });
  set('pixView', copy.pix.loading);
  if (img.complete && img.naturalWidth) loadPhoto();
  else img.addEventListener('load', loadPhoto, {once:true});

  // ---------- 02 Colour ----------
  // Targets from the house palette: fur, ice-blue eyes, navy night, gold moon.
  const targets = [[214, 172, 122], [174, 194, 255], [23, 42, 82], [243, 203, 120]];
  const mixIds = ['cR', 'cG', 'cB'];
  const hex = rgb => '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase();
  const target = () => targets[[0, 1, 2, 3].find(i => el('tgt' + i).checked) || 0];
  function colourLab() {
    const mix = mixIds.map(id => el(id).value | 0);
    const t = target();
    mixIds.forEach((id, i) => set(id + 'v', int(mix[i])));
    el('swTarget').style.backgroundColor = 'rgb(' + t.join(',') + ')';
    el('swMix').style.backgroundColor = 'rgb(' + mix.join(',') + ')';
    set('hex', hex(mix) + ' · rgb(' + mix.join(', ') + ')');
    const d = Math.hypot(mix[0] - t[0], mix[1] - t[1], mix[2] - t[2]);
    const band = d <= 8 ? 0 : d <= 30 ? 1 : d <= 90 ? 2 : 3;
    set('cStatus', fill(copy.colour.verdicts[band], {d:int(d)}));
  }
  mixIds.forEach(id => on(id, colourLab, 'input'));
  [0, 1, 2, 3].forEach(i => on('tgt' + i, colourLab, 'change'));
  on('cAnswer', () => {
    target().forEach((v, i) => { el(mixIds[i]).value = v; });
    colourLab();
  });
  colourLab();

  // ---------- 03 Sound ----------
  const rates = [1000, 2000, 4000, 8000, 11025, 16000, 22050, 44100];
  const depths = [1, 2, 3, 4, 6, 8, 12, 16];
  const tones = [[700, 0.5, 0], [2300, 0.3, 1], [5200, 0.14, 2]]; // hertz, loudness, phase
  const wave = t => tones.reduce((s, [f, a, ph]) => s + a*Math.sin(2*Math.PI*f*t + ph), 0);
  // Round a value in -1..1 to the nearest of 2^bits levels. Returns the stored integer and its value.
  function quantise(v, bits) {
    const levels = 2 ** bits;
    const i = clamp(Math.floor((v + 1) / 2 * levels), 0, levels - 1);
    return {n: i - levels/2, v: (i + 0.5) / levels * 2 - 1};
  }
  // A pretend can opener: the three tones ring after every click of the ratchet.
  const noise = n => { const s = Math.sin(n * 12.9898) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
  function canOpener(t) {
    const phase = t % 0.12;
    const ring = wave(t) * Math.exp(-phase * 14) * 0.8;
    const click = noise(Math.floor(t * 48000)) * Math.exp(-phase * 260) * 0.6;
    return clamp(ring + click, -1, 1);
  }
  const wctx = el('waveCanvas').getContext('2d');
  const SPAN = 0.004; // seconds shown
  function soundLab() {
    const rate = rates[el('rate').value | 0], bits = depths[el('bits').value | 0];
    const levels = 2 ** bits;
    set('rateValue', fill(copy.sound.rateValue, {n:int(rate)}));
    set('bitsValue', fill(copy.sound.bitsValue, {n:int(bits)}));
    set('soundStatus', fill(copy.sound.status, {rate:int(rate), bits:int(bits), levels:int(levels), nyq:int(rate/2)}));
    set('soundSize', fill(copy.sound.size, {bytes:int(rate*bits/8)}));

    const c = el('waveCanvas'), Wc = c.width, Hc = c.height, pad = 14;
    const X = t => t / SPAN * Wc;
    const Y = v => Hc/2 - v * (Hc/2 - pad);
    const ink = cssVar(c, '--muted'), gold = cssVar(c, '--gold'), rule = cssVar(c, '--rule');
    wctx.clearRect(0, 0, Wc, Hc);
    if (levels <= 16) {
      wctx.strokeStyle = rule;
      wctx.lineWidth = 1;
      for (let i = 0; i < levels; i++) {
        const y = Y((i + 0.5) / levels * 2 - 1);
        wctx.beginPath(); wctx.moveTo(0, y); wctx.lineTo(Wc, y); wctx.stroke();
      }
    }
    wctx.strokeStyle = ink;
    wctx.lineWidth = 1.5;
    wctx.beginPath();
    for (let px = 0; px <= Wc; px++) {
      const t = px / Wc * SPAN;
      if (px) wctx.lineTo(px, Y(wave(t))); else wctx.moveTo(px, Y(wave(t)));
    }
    wctx.stroke();

    const count = Math.floor(SPAN * rate) + 1;
    const stored = [];
    wctx.strokeStyle = gold;
    wctx.fillStyle = gold;
    wctx.lineWidth = 3;
    wctx.beginPath();
    for (let k = 0; k < count; k++) {
      const t = k / rate, q = quantise(wave(t), bits);
      stored.push(q.n);
      const x0 = X(t), x1 = Math.min(Wc, X((k + 1) / rate)), y = Y(q.v);
      if (k) wctx.lineTo(x0, y); else wctx.moveTo(x0, y);
      wctx.lineTo(x1, y);
    }
    wctx.stroke();
    if (count <= 90) {
      for (let k = 0; k < count; k++) {
        wctx.beginPath();
        wctx.arc(X(k / rate), Y(wave(k / rate)), 3.5, 0, 2*Math.PI);
        wctx.fill();
      }
    }
    el('samples').replaceChildren(...stored.slice(0, 12).map(n => make('bdi', '', n.toLocaleString(locale))));
  }
  on('rate', soundLab, 'input');
  on('bits', soundLab, 'input');
  soundLab();

  let audio = null, playing = null;
  function play(rough) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { set('soundPlay', copy.sound.noAudio); return; }
    try {
      audio = audio || new AC();
      if (audio.state === 'suspended') audio.resume();
      if (playing) { try { playing.stop(); } catch (e) { /* already stopped */ } }
      const sr = audio.sampleRate, len = Math.floor(sr * 1.5);
      const rate = rates[el('rate').value | 0], bits = depths[el('bits').value | 0];
      const buf = audio.createBuffer(1, len, sr), out = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        let t = i / sr;
        if (rough) t = Math.floor(t * rate) / rate;
        let v = canOpener(t);
        if (rough) v = quantise(v, bits).v;
        const fade = Math.min(1, i / 400, (len - i) / 400);
        out[i] = v * 0.3 * fade;
      }
      const src = audio.createBufferSource();
      src.buffer = buf;
      src.connect(audio.destination);
      src.start();
      playing = src;
      set('soundPlay', rough ? fill(copy.sound.playingLow, {rate:int(rate), bits:int(bits)}) : copy.sound.playingHigh);
    } catch (e) {
      set('soundPlay', copy.sound.noAudio);
    }
  }
  on('playLow', () => play(true));
  on('playHigh', () => play(false));

  // ---------- 04 Text ----------
  const enc = new TextEncoder();
  const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter(locale, {granularity:'grapheme'}) : null;
  const invisible = /[\p{Cf}\p{Z}\p{Cc}]/u, mark = /\p{M}/u;
  function glyph(ch) {
    if (ch === ' ') return '␠';
    if (mark.test(ch)) return '◌' + ch;
    if (invisible.test(ch)) return '◌';
    return ch;
  }
  function textLab() {
    const str = el('textIn').value;
    const points = Array.from(str);
    const rows = el('codeRows');
    rows.replaceChildren();
    let total = 0, first = null;
    points.forEach(ch => {
      const cp = ch.codePointAt(0), bytes = enc.encode(ch);
      total += bytes.length;
      if (first === null) first = bytes[0];
      const tr = make('tr');
      const g = make('td', 'glyph');
      g.append(make('bdi', '', glyph(ch)));
      const code = make('td');
      code.append(make('code', '', 'U+' + cp.toString(16).toUpperCase().padStart(4, '0')));
      const box = make('td');
      const strip = make('span', 'bytes');
      strip.dir = 'ltr';
      bytes.forEach(b => strip.append(make('bdi', '', int(b))));
      box.append(strip);
      tr.append(g, code, make('td', '', int(cp)), box);
      rows.append(tr);
    });
    if (!points.length) {
      set('textSummary', copy.text.empty);
      set('firstBits', copy.text.noBits);
      return;
    }
    const shown = seg ? Array.from(seg.segment(str)).length : points.length;
    set('textSummary', fill(copy.text.summary, {shown:int(shown), points:int(points.length), bytes:int(total)}));
    set('firstBits', first.toString(2).padStart(8, '0'));
  }
  on('textIn', textLab, 'input');
  document.querySelectorAll('button.sample').forEach(b => b.addEventListener('click', () => {
    el('textIn').value = b.dataset.sample;
    textLab();
  }));
  textLab();

  // ---------- 05 Prediction ----------
  // Moves: 0 wake, 1 stretch, 2 demand, 3 eat, 4 groom, 5 nap, 6 judge. Invented chances; each row sums to 1.
  const P = [
    [0, .8, .2, 0, 0, 0, 0],
    [0, 0, .7, 0, .3, 0, 0],
    [0, 0, 0, .65, 0, 0, .35],
    [0, 0, 0, 0, .6, .4, 0],
    [0, 0, 0, 0, 0, .75, .25],
    [.85, 0, .15, 0, 0, 0, 0],
    [0, 0, .5, 0, 0, .5, 0]
  ];
  const moves = copy.next.moves;
  const M = moves.length;
  let cur, counts, trail, rounds, youRight, modelRight;
  const draw = row => { let r = Math.random(), k = 0; while (k < M - 1 && r >= row[k]) { r -= row[k]; k++; } return k; };
  const total = row => row.reduce((s, v) => s + v, 0);
  function modelGuess(row) {
    if (!total(row)) return {move: Math.floor(Math.random() * M), shrug: true};
    let best = 0;
    row.forEach((v, i) => { if (v > row[best]) best = i; });
    return {move: best, shrug: false};
  }
  function bars(row, from, actual) {
    const box = el('modelBars');
    box.replaceChildren();
    const sum = total(row);
    set('modelHead', !sum ? fill(copy.next.empty, {move: moves[from]})
      : fill(actual === undefined ? copy.next.headNow : copy.next.headRound, {move: moves[from]}));
    moves.forEach((name, i) => {
      const p = sum ? row[i] / sum : 1 / M;
      const div = make('div', 'bar' + (i === actual ? ' actual' : ''));
      const head = make('p');
      const label = make('strong', '', name);
      head.append(label, ' ', make('bdi', '', fill(copy.next.bar, {count:int(row[i]), p:pct(p)})));
      if (i === actual) head.append(make('span', 'sr', copy.next.actual));
      const bar = make('progress', i === actual ? 'actual' : '');
      bar.max = 1;
      bar.value = p;
      bar.setAttribute('aria-hidden', 'true');
      div.append(head, bar);
      box.append(div);
    });
  }
  function showNow() {
    set('nowMove', fill(copy.next.now, {move: moves[cur]}));
    el('trail').replaceChildren(...trail.slice(-6).map(i => make('li', '', moves[i])));
  }
  function score() {
    set('nextScore', rounds ? fill(copy.next.score, {n:int(rounds), you:int(youRight), model:int(modelRight)}) : copy.next.start);
  }
  function guess(you) {
    const row = counts[cur].slice(), from = cur;
    const m = modelGuess(row);
    const actual = draw(P[cur]);
    rounds++;
    if (you === actual) youRight++;
    if (m.move === actual) modelRight++;
    const which = you === actual ? (m.move === actual ? 0 : 1) : (m.move === actual ? 2 : 3);
    set('nextResult', fill(copy.next.result[which], {actual: moves[actual], you: moves[you], model: moves[m.move]}));
    set('nextShrug', m.shrug ? fill(copy.next.shrug, {prev: moves[from]}) : '');
    counts[cur][actual]++;
    cur = actual;
    trail.push(cur);
    bars(row, from, actual);
    showNow();
    score();
  }
  function resetNext() {
    cur = 0;
    counts = Array.from({length: M}, () => new Array(M).fill(0));
    trail = [0];
    rounds = youRight = modelRight = 0;
    set('nextResult', '');
    set('nextShrug', '');
    showNow();
    bars(counts[cur], cur);
    score();
  }
  const guessBox = el('guesses');
  moves.forEach((name, i) => {
    const b = make('button', '', name);
    b.type = 'button';
    b.addEventListener('click', () => guess(i));
    guessBox.append(b);
  });
  on('nextFast', () => {
    for (let k = 0; k < 50; k++) {
      const nxt = draw(P[cur]);
      counts[cur][nxt]++;
      cur = nxt;
      trail.push(cur);
    }
    const seen = counts.reduce((s, row) => s + total(row), 0);
    set('nextResult', fill(copy.next.fast, {n:int(50), total:int(seen)}));
    set('nextShrug', '');
    showNow();
    bars(counts[cur], cur);
  });
  on('nextReset', resetNext);
  resetNext();
})();
