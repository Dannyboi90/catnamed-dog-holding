(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const set = (id, text) => { el(id).textContent = text; };
  const on = (id, fn, event = 'click') => el(id).addEventListener(event, fn);
  const copy = JSON.parse(el('copy').content.textContent);
  const locale = document.documentElement.lang;
  const pct = p => p.toLocaleString(locale, {style:'percent', maximumFractionDigits:0});
  const num = (v, d = 2, sign = 'auto') => v.toLocaleString(locale, {minimumFractionDigits:d, maximumFractionDigits:d, signDisplay:sign});
  const int = v => v.toLocaleString(locale);
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SVG = 'http://www.w3.org/2000/svg';
  const make = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const verdict = y => copy.verdict[y ? 1 : 0];
  // A centred bar: negative values grow toward the start, positive toward the end. Always drawn left to right.
  function centredBar(parent, label) {
    const row = make('div', 'weight');
    const head = make('p');
    const val = make('bdi');
    head.append(make('strong', '', label), ' ', val);
    const track = make('div', 'track');
    track.dir = 'ltr';
    const bar = make('span', 'fill');
    track.append(bar);
    row.append(head, track);
    parent.append(row);
    return (v, range) => {
      const c = Math.max(-range, Math.min(range, v)) / range * 50;
      val.textContent = num(v, 2, 'always');
      bar.style.insetInlineStart = (c < 0 ? 50 + c : 50) + '%';
      bar.style.width = Math.abs(c) + '%';
      bar.classList.toggle('neg', v < 0);
    };
  }

  // Five yes/no clues per sound: metal clink, in the kitchen, evening, bag rustle, Daniel at the cupboard.
  // Training set used by labs 01 and 02. y: 1 = dinner. Names live in copy.train.
  const train = [
    [[1,1,1,0,1], 1], [[0,1,1,0,0], 1], [[0,1,1,1,1], 1], [[0,0,0,0,0], 0],
    [[0,0,1,0,0], 0], [[0,1,0,0,0], 0], [[0,1,0,1,0], 0], [[1,0,1,0,0], 0]
  ];
  const tests = [[[1,1,0,0,1], 0], [[0,1,1,1,1], 1], [[0,1,1,0,0], 0]];
  // Lab 01 hears a mixed evening and morning, including two sounds the rule never planned for.
  const evening = [
    [[1,1,1,0,1], 1], [[0,1,1,0,0], 1], [[0,1,1,1,1], 1], [[0,1,0,1,0], 0],
    [[1,1,0,0,1], 0], [[0,0,0,0,0], 0], [[0,0,1,0,0], 0], [[0,1,0,0,0], 0]
  ];

  const sigmoid = z => 1 / (1 + Math.exp(-z));
  const predict = (w, b, x) => sigmoid(b + x.reduce((s, xi, i) => s + w[i]*xi, 0));
  const rate = 0.8;
  function step(m, x, y) {
    const p = predict(m.w, m.b, x);
    m.w = m.w.map((wi, i) => wi + rate*(y - p)*x[i]);
    m.b += rate*(y - p);
    return p;
  }

  // ---------- 01 Rules vs examples ----------
  const rule = x => x[0] && x[4] || x[3] ? 1 : 0; // clink at the cupboard, or any bag rustle
  const learned = {w:[0,0,0,0,0], b:0};
  for (let pass = 0; pass < 300; pass++) train.forEach(([x, y]) => step(learned, x, y));
  const learnedSays = x => predict(learned.w, learned.b, x) >= 0.5 ? 1 : 0;

  function rulesLab() {
    const mode = el('modeLearned').checked ? 1 : 0;
    const judge = mode ? learnedSays : rule;
    set('method', copy.rules.method[mode]);
    const list = el('cases');
    list.replaceChildren();
    let right = 0;
    evening.forEach(([x, y], i) => {
      const said = judge(x), ok = said === y;
      if (ok) right++;
      const li = make('li', ok ? 'right' : 'wrong');
      const saidBox = make('span', 'said', verdict(said));
      const tick = make('span', 'tick', ok ? '✓' : '✗');
      tick.setAttribute('aria-hidden', 'true');
      saidBox.append(' ', tick, make('span', 'sr', copy.mark[ok ? 1 : 0]));
      li.append(make('strong', '', copy.evening[i]), make('span', 'truth', verdict(y)), saidBox);
      list.append(li);
    });
    set('rulesScore', fill(copy.rules.score[mode], {right:int(right), total:int(evening.length)}));
  }
  on('modeRules', rulesLab, 'change');
  on('modeLearned', rulesLab, 'change');
  rulesLab();

  // ---------- 02 Learning ----------
  const labels = train.map(t => t[1]);
  const box = el('examples');
  train.forEach((t, i) => {
    const label = make('label', 'example');
    label.append(make('span', '', copy.train[i]));
    const sel = make('select');
    sel.id = 'label' + i;
    [1, 0].forEach(y => sel.append(make('option', '', verdict(y))));
    sel.selectedIndex = labels[i] ? 0 : 1;
    sel.addEventListener('change', () => { labels[i] = sel.selectedIndex ? 0 : 1; });
    label.append(sel);
    box.append(label);
  });

  const wbox = el('weights');
  const rows = copy.clues.map(name => centredBar(wbox, name));
  let model, next, passes;
  function draw() {
    [...model.w, model.b].forEach((v, i) => rows[i](v, 4));
    const t = el('test').selectedIndex;
    const p = predict(model.w, model.b, tests[t][0]);
    set('guess', fill(p >= 0.5 ? copy.learn.guessYes : copy.learn.guessNo, {p:pct(p)}));
    set('truth', copy.tests[t]);
  }
  function reset() {
    model = {w:[0,0,0,0,0], b:0};
    next = 0;
    passes = 0;
    set('studied', fill(copy.learn.start, {p:pct(0.5)}));
    draw();
  }
  function learnOne() {
    const i = next;
    const p = step(model, train[i][0], labels[i]);
    next = (next + 1) % train.length;
    set('studied', fill(labels[i] ? copy.learn.toward : copy.learn.away, {name:copy.train[i], p:pct(p)}));
    draw();
  }
  function learnAll() {
    train.forEach(([x], i) => step(model, x, labels[i]));
    next = 0;
    passes++;
    set('studied', fill(copy.learn.all, {n:int(passes)}));
    draw();
  }
  on('one', learnOne);
  on('all', learnAll);
  on('reset', reset);
  on('test', draw, 'change');
  reset();

  // ---------- 03 Generalising (simulated curves) ----------
  const grow = (n, k) => 1 - Math.exp(-n / k);
  const kinds = [
    {tr: n => 0.80 + 0.06*grow(n, 40), te: n => 0.70 + 0.13*grow(n, 40)},
    {tr: n => 0.99 - 0.05*grow(n, 60), te: n => 0.60 + 0.32*grow(n, 50)},
    {tr: () => 1, te: n => 0.50 + 0.22*grow(n, 140)}
  ];
  function generalise() {
    const n = Number(el('n').value), ki = el('kind').selectedIndex, k = kinds[ki];
    const a = k.tr(n), b = k.te(n), gap = a - b;
    set('nValue', int(n));
    set('kindNote', copy.gen.notes[ki]);
    const bars = el('scores').children;
    [a, b].forEach((v, i) => {
      bars[i].querySelector('bdi').textContent = fill(copy.gen.right, {p:pct(v)});
      bars[i].querySelector('progress').value = v;
    });
    set('verdict', copy.gen.verdict[gap > 0.15 ? 0 : gap > 0.07 ? 1 : 2]);
  }
  on('n', generalise, 'input');
  on('kind', generalise, 'change');
  generalise();

  // ---------- 04 Loss: rolling downhill ----------
  const L = w => 0.1*w**4 - 0.9*w*w + 0.35*w + 3;   // two valleys: deep near −2.21, shallow near 2.02
  const dL = w => 0.4*w**3 - 1.8*w + 0.35;
  const hilltop = 0.196;
  const rates = [0.005, 0.02, 0.1, 0.3, 0.6, 1.5];
  const starts = [2.9, -2.9, 0.1];
  const W = 3.2, px = w => 20 + (w + W) / (2*W) * 280, py = l => 185 - Math.min(l, 6.2) / 6 * 165;
  el('lossCurve').setAttribute('d', Array.from({length:161}, (_, i) => {
    const w = -W + i * 2*W / 160;
    return (i ? 'L' : 'M') + px(w).toFixed(1) + ' ' + py(L(w)).toFixed(1);
  }).join(' '));
  let lw, lsteps, gone, settled, timer = null, trail = [];
  const lossVars = () => ({step:int(lsteps), w:num(lw), loss:num(L(lw)), slope:num(dL(lw))});
  function drawBall() {
    const shown = Math.max(-W, Math.min(W, lw));
    const ball = el('lossBall');
    ball.setAttribute('cx', px(shown).toFixed(1));
    ball.setAttribute('cy', py(gone ? 6.2 : L(shown)).toFixed(1));
    ball.classList.toggle('gone', gone);
    const g = el('lossTrail');
    g.replaceChildren(...trail.slice(-25).map(w => {
      const c = document.createElementNS(SVG, 'circle');
      c.setAttribute('cx', px(w).toFixed(1));
      c.setAttribute('cy', py(L(w)).toFixed(1));
      c.setAttribute('r', '2.5');
      c.setAttribute('class', 'dot');
      return c;
    }));
  }
  function lossStatus() {
    const tpl = gone ? copy.loss.gone : settled ? (lw < hilltop ? copy.loss.deep : copy.loss.shallow)
      : lsteps ? copy.loss.step : copy.loss.start;
    set('lossStatus', fill(tpl, lossVars()));
  }
  function lossReset() {
    if (timer) { clearInterval(timer); timer = null; }
    lw = starts[el('start').selectedIndex];
    lsteps = 0; gone = false; settled = false; trail = [];
    const r = Number(el('lr').value);
    set('lrValue', num(rates[r], rates[r] < 0.01 ? 3 : rates[r] < 0.1 ? 2 : 1));
    set('lrNote', copy.loss.lrNotes[r]);
    drawBall();
    lossStatus();
  }
  function lossStep() {
    if (gone || settled) return false;
    const eta = rates[Number(el('lr').value)];
    const before = lw, slope = dL(lw);
    trail.push(lw);
    lw = lw - eta * slope;
    lsteps++;
    if (!Number.isFinite(lw) || Math.abs(lw) > 4) gone = true;
    else if (Math.abs(dL(lw)) < 0.02 && Math.abs(lw - before) < 0.002) settled = true;
    drawBall();
    return true;
  }
  on('lossStep', () => { lossStep(); lossStatus(); });
  on('lossRun', () => {
    if (timer) return;
    if (reduced) {
      for (let i = 0; i < 20 && lossStep(); i++);
      lossStatus();
      return;
    }
    let left = 20;
    timer = setInterval(() => {
      if (!lossStep() || --left <= 0) {
        clearInterval(timer);
        timer = null;
        lossStatus();
      }
    }, 90);
  });
  on('lossReset', lossReset);
  on('lr', lossReset, 'input');
  on('start', lossReset, 'change');
  lossReset();

  // ---------- 05 Layers: XOR ----------
  // Cases: [Daniel in the kitchen, clock says six]. Target: dinner on exactly one.
  const cases = [[0,0], [1,0], [0,1], [1,1]];
  const target = [0, 1, 1, 0];
  // One-neuron lines a·x1 + b·x2 > c, in the same order as the select.
  const lines = [[1,1,0.5], [-1,-1,-1.5], [1,0,0.5], [1,1,1.5]];
  const lin = ([a, b, c], [x, y]) => a*x + b*y - c > 0 ? 1 : 0;
  const hidden = x => [lin([1,1,0.5], x), lin([1,1,1.5], x)];
  const two = x => { const [h1, h2] = hidden(x); return h1 - h2 > 0.5 ? 1 : 0; };
  const X = x => 40 + 120*x, Y = y => 160 - 120*y;
  const lo = -0.25, hi = 1.25;
  function clip(poly, [a, b, c]) {
    const out = [], f = ([x, y]) => a*x + b*y - c;
    poly.forEach((p, i) => {
      const q = poly[(i + 1) % poly.length], fp = f(p), fq = f(q);
      if (fp >= 0) out.push(p);
      if ((fp >= 0) !== (fq >= 0)) {
        const t = fp / (fp - fq);
        out.push([p[0] + t*(q[0] - p[0]), p[1] + t*(q[1] - p[1])]);
      }
    });
    return out;
  }
  function placeLine(id, line) {
    const n = el(id);
    if (!line) { n.classList.add('off'); return; }
    const [a, b, c] = line;
    let p, q;
    if (Math.abs(b) > 1e-9) { p = [lo, (c - a*lo)/b]; q = [hi, (c - a*hi)/b]; }
    else { p = [c/a, lo]; q = [c/a, hi]; }
    n.classList.remove('off');
    n.setAttribute('x1', X(p[0]).toFixed(1)); n.setAttribute('y1', Y(p[1]).toFixed(1));
    n.setAttribute('x2', X(q[0]).toFixed(1)); n.setAttribute('y2', Y(q[1]).toFixed(1));
  }
  function layers() {
    const deep = el('brainTwo').checked;
    el('lineWrap').hidden = deep;
    const li = el('line').selectedIndex, line = lines[li];
    const says = deep ? two : x => lin(line, x);
    let shade = [[lo,lo], [hi,lo], [hi,hi], [lo,hi]];
    if (deep) {
      shade = clip(clip(shade, [1,1,0.5]), [-1,-1,-1.5]);
      placeLine('xorLine1', [1,1,0.5]);
      placeLine('xorLine2', [1,1,1.5]);
    } else {
      shade = clip(shade, line);
      placeLine('xorLine1', line);
      placeLine('xorLine2', null);
    }
    el('xorShade').setAttribute('points', shade.map(([x, y]) => X(x).toFixed(1) + ',' + Y(y).toFixed(1)).join(' '));
    const list = el('xorCases');
    list.replaceChildren();
    let right = 0;
    cases.forEach((x, i) => {
      const s = says(x), ok = s === target[i];
      if (ok) right++;
      el('pt' + i).classList.toggle('miss', !ok);
      const cell = make('li', ok ? 'right' : 'wrong');
      const head = make('strong', '', copy.xor.cases[i]);
      const saidLine = make('span', 'said', fill(copy.xor.says, {v:verdict(s)}));
      const tick = make('span', 'tick', ok ? ' ✓' : ' ✗');
      tick.setAttribute('aria-hidden', 'true');
      saidLine.append(tick, make('span', 'sr', copy.mark[ok ? 1 : 0]));
      cell.append(head, make('span', 'truth', fill(copy.xor.should, {v:copy.xor.truth[i]})), saidLine);
      if (deep) {
        const [h1, h2] = hidden(x);
        cell.append(make('span', 'hid', fill(copy.xor.hidden, {a:int(h1), b:int(h2)})));
      }
      list.append(cell);
    });
    set('layerNote', deep ? copy.xor.twoNote : copy.xor.notes[li]);
    set('xorScore', fill(deep ? copy.xor.scoreTwo : copy.xor.scoreOne, {right:int(right), total:int(cases.length)}));
  }
  on('brainOne', layers, 'change');
  on('brainTwo', layers, 'change');
  on('line', layers, 'change');
  layers();

  // ---------- 06 Kinds of learning ----------
  const panels = {kindSup:'panelSup', kindSelf:'panelSelf', kindRl:'panelRl'};
  function showKind() {
    Object.entries(panels).forEach(([radio, panel]) => { el(panel).hidden = !el(radio).checked; });
  }
  Object.keys(panels).forEach(id => on(id, showKind, 'change'));
  showKind();

  // Supervised: labels cost time. Pretend speed: two minutes per sound.
  let labelled = 8;
  const supStatus = () => set('supStatus', fill(copy.kinds.labelled, {n:int(labelled), minutes:int(labelled*2)}));
  on('labelMore', () => { labelled++; supStatus(); });
  supStatus();

  // Self-supervised: one sentence, many examples.
  let ss = 0;
  function selfSup() {
    const item = copy.kinds.ss[ss];
    set('ssShown', item.shown);
    set('ssAnswer', fill(copy.kinds.ssAnswer, {answer:item.answer}));
    set('ssStatus', fill(copy.kinds.ssCount, {n:int(ss + 1), total:int(copy.kinds.ss.length)}));
  }
  on('ssNext', () => { ss = (ss + 1) % copy.kinds.ss.length; selfSup(); });
  selfSup();

  // Reinforcement: a three-armed bandit with fixed, invented rewards.
  const rewards = [1, -2, 3], alpha = 0.5, explore = 0.2;
  let Q;
  const qbars = copy.kinds.actions.map(name => centredBar(el('rlValues'), name));
  const drawQ = () => Q.forEach((q, i) => qbars[i](q, 3));
  function act(i, tpl) {
    Q[i] += alpha * (rewards[i] - Q[i]);
    drawQ();
    set('rlStatus', fill(tpl, {action:copy.kinds.actions[i], reward:num(rewards[i], 0, 'always'), value:num(Q[i], 2, 'always')}));
  }
  document.querySelectorAll('#panelRl .act').forEach(b =>
    b.addEventListener('click', () => act(Number(b.dataset.act), copy.kinds.tried)));
  on('rlChoose', () => {
    if (Math.random() < explore) act(Math.floor(Math.random() * Q.length), copy.kinds.explored);
    else {
      const best = Q.indexOf(Math.max(...Q));
      act(best, copy.kinds.chose);
    }
  });
  function rlReset() {
    Q = [0, 0, 0];
    drawQ();
    set('rlStatus', copy.kinds.rlStart);
  }
  on('rlReset', rlReset);
  rlReset();
})();
