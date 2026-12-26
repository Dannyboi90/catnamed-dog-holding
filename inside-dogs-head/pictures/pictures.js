(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const set = (id, text) => { el(id).textContent = text; };
  const num = id => Number(el(id).value);
  const on = (id, fn, event = 'click') => el(id).addEventListener(event, fn);
  const C = JSON.parse(el('copy').content.textContent);
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  let locale = document.documentElement.lang;
  try { (1).toLocaleString(locale); } catch (e) { locale = undefined; }
  const format = (n, digits = 0) => n.toLocaleString(locale, {maximumFractionDigits:digits, minimumFractionDigits:0});
  const fixed = (n, digits) => n.toLocaleString(locale, {maximumFractionDigits:digits, minimumFractionDigits:digits});
  const plain = n => n.toLocaleString(locale, {useGrouping:false, maximumFractionDigits:0});
  const pct = p => p.toLocaleString(locale, {style:'percent', maximumFractionDigits:0});
  const list = items => {
    try { return new Intl.ListFormat(locale, {style:'narrow', type:'unit'}).format(items); }
    catch (e) { return items.join(' '); }
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  const N = 160, SIZE = N * N * 3, T = 1000;

  // Linear beta schedule, 1e-4 to 0.02 over 1,000 steps. ab[t] = product of (1 - beta) up to t.
  const ab = new Float64Array(T + 1);
  ab[0] = 1;
  for (let t = 1; t <= T; t++) {
    const beta = 1e-4 + (0.02 - 1e-4) * (t - 1) / (T - 1);
    ab[t] = ab[t - 1] * (1 - beta);
  }

  // Seeded Gaussian noise (mulberry32 + Box-Muller), so the static stays put.
  function gauss(seed, size = SIZE) {
    let a = seed >>> 0;
    const rand = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let r = Math.imul(a ^ (a >>> 15), 1 | a);
      r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
    const out = new Float32Array(size);
    for (let i = 0; i < size; i += 2) {
      const u = rand() || 1e-9, v = rand();
      const m = Math.sqrt(-2 * Math.log(u));
      out[i] = m * Math.cos(2 * Math.PI * v);
      if (i + 1 < size) out[i + 1] = m * Math.sin(2 * Math.PI * v);
    }
    return out;
  }

  // Pixels as numbers from -1 to 1, three per pixel.
  function toArray(source, sx, sy, sw, sh) {
    const c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d', {willReadFrequently:true});
    g.drawImage(source, sx, sy, sw, sh, 0, 0, N, N);
    const d = g.getImageData(0, 0, N, N).data, out = new Float32Array(SIZE);
    for (let p = 0, j = 0; p < d.length; p += 4) {
      out[j++] = d[p] / 127.5 - 1; out[j++] = d[p + 1] / 127.5 - 1; out[j++] = d[p + 2] / 127.5 - 1;
    }
    return out;
  }

  // Fallback if an image cannot be read: a painted moon on navy.
  function fallback(kind) {
    const c = document.createElement('canvas');
    c.width = c.height = N;
    const g = c.getContext('2d');
    g.fillStyle = '#172a52'; g.fillRect(0, 0, N, N);
    const grad = g.createRadialGradient(N * .5, N * .42, 2, N * .5, N * .42, N * .3);
    grad.addColorStop(0, '#fff6d8'); grad.addColorStop(.55, '#f3cb78'); grad.addColorStop(1, '#172a5200');
    g.fillStyle = grad; g.fillRect(0, 0, N, N);
    if (kind) { g.fillStyle = '#c99a6a'; g.fillRect(N * .2, N * .62, N * .6, N * .2); }
    return toArray(c, 0, 0, N, N);
  }

  // Source images are referenced from the HTML, so translated copies can rewrite their paths.
  function load(img, crop) {
    return new Promise(resolve => {
      const read = () => {
        try {
          const w = img.naturalWidth, h = img.naturalHeight, s = Math.min(w, h);
          if (!s) { resolve(null); return; }
          const sx = crop ? Math.min(w - s, Math.max(0, (w - s) / 2 + crop * w)) : (w - s) / 2;
          resolve(toArray(img, sx, (h - s) / 2, s, s));
        } catch (e) { resolve(null); }
      };
      if (img.complete) { read(); return; }
      img.addEventListener('load', read, {once:true});
      img.addEventListener('error', () => resolve(null), {once:true});
    });
  }

  const scratch = document.createElement('canvas');
  function paint(canvas, x, n = N) {
    const g = canvas.getContext('2d');
    const out = g.createImageData(n, n), d = out.data;
    for (let p = 0, j = 0; p < d.length; p += 4) {
      d[p] = (x[j++] + 1) * 127.5; d[p + 1] = (x[j++] + 1) * 127.5; d[p + 2] = (x[j++] + 1) * 127.5; d[p + 3] = 255;
    }
    if (canvas.width === n) { g.putImageData(out, 0, 0); return; }
    scratch.width = scratch.height = n;
    scratch.getContext('2d').putImageData(out, 0, 0);
    g.imageSmoothingEnabled = true;
    g.drawImage(scratch, 0, 0, canvas.width, canvas.height);
  }

  const clamp = v => v < -1 ? -1 : v > 1 ? 1 : v;

  // Separable box blur.
  function blur(x, r) {
    const out = new Float32Array(SIZE), tmp = new Float32Array(SIZE);
    const pass = (src, dst, horiz) => {
      for (let a = 0; a < N; a++) for (let c = 0; c < 3; c++) {
        for (let b = 0; b < N; b++) {
          let s = 0, n = 0;
          for (let k = Math.max(0, b - r); k <= Math.min(N - 1, b + r); k++) {
            const i = horiz ? (a * N + k) : (k * N + a);
            s += src[i * 3 + c]; n++;
          }
          dst[(horiz ? a * N + b : b * N + a) * 3 + c] = s / n;
        }
      }
    };
    pass(x, tmp, true); pass(tmp, out, false);
    return out;
  }

  // One deterministic (DDIM-style) step from t to s, given a noise guess.
  function step(x, t, s, epsHat) {
    const a = Math.sqrt(ab[t]), b = Math.sqrt(1 - ab[t]);
    const a2 = Math.sqrt(ab[s]), b2 = Math.sqrt(1 - ab[s]);
    const out = new Float32Array(SIZE);
    for (let i = 0; i < SIZE; i++) {
      const x0 = clamp((x[i] - b * epsHat[i]) / a);
      out[i] = a2 * x0 + b2 * epsHat[i];
    }
    return out;
  }

  // The answer key: the exact noise that turns `target` into x at step t.
  function oracle(x, t, target) {
    const a = Math.sqrt(ab[t]), b = Math.sqrt(1 - ab[t]);
    const e = new Float32Array(SIZE);
    for (let i = 0; i < SIZE; i++) e[i] = (x[i] - a * target[i]) / b;
    return e;
  }

  // A fairer fake: from heavy noise the best guess of the clean picture is an average of
  // everything that fits (blurry), plus a little error. It sharpens as the noise fades.
  function guesser(x, t, target, soft, err) {
    const a = Math.sqrt(ab[t]), b = Math.sqrt(1 - ab[t]), k = 1 - ab[t];
    const e = new Float32Array(SIZE);
    for (let i = 0; i < SIZE; i++) {
      const x0 = target[i] + k * (soft[i] - target[i]) + 0.15 * b * err[i];
      e[i] = (x[i] - a * x0) / b;
    }
    return e;
  }

  // Run a sampler with n even steps from t = 1000 to 0.
  function sample(start, n, target, soft, err) {
    let x = start.slice();
    for (let j = 0; j < n; j++) {
      const t = Math.round(T * (n - j) / n), s = Math.round(T * (n - j - 1) / n);
      x = step(x, t, s, guesser(x, t, target, soft, err));
    }
    return x;
  }

  const likeness = (x, target) => {
    let s = 0;
    for (let i = 0; i < SIZE; i++) s += (x[i] - target[i]) ** 2;
    return Math.max(0, 1 - Math.sqrt(s / SIZE) / 0.6);
  };

  Promise.all([load(el('srcMoon'), 0), load(el('srcShip'), 0.06)]).then(([moonRaw, shipRaw]) => {
    const moon = moonRaw || fallback(0), ship = shipRaw || fallback(1);
    const eps = gauss(7), errNoise = gauss(11), start = gauss(23);
    const moonSoft = blur(blur(moon, 12), 12), shipSoft = blur(blur(ship, 12), 12);

    // 01 / Forward
    const fwd = el('fwd'), mixed = new Float32Array(SIZE);
    function forward() {
      const t = num('t'), a = Math.sqrt(ab[t]), b = Math.sqrt(1 - ab[t]);
      for (let i = 0; i < SIZE; i++) mixed[i] = clamp(a * moon[i] + b * eps[i]);
      paint(fwd, mixed);
      set('tValue', format(t));
      el('signal').value = a; el('noise').value = b;
      set('signalValue', '√ᾱ = ' + fixed(a, 3));
      set('noiseValue', '√(1 − ᾱ) = ' + fixed(b, 3));
      const key = t === 0 ? 's0' : t < 250 ? 's1' : t < 550 ? 's2' : t < 850 ? 's3' : 's4';
      set('fwdStatus', fill(C.fwd[key], {t:format(t)}));
      fwd.setAttribute('aria-label', fill(C.fwd.aria, {t:format(t), total:format(T), signal:pct(a)}));
    }
    on('t', forward, 'input');
    forward();

    // 02 / Reverse: 50 steps through the 1,000-step schedule.
    const rev = el('rev'), film = [...el('film').children];
    const marks = [1000, 800, 600, 400, 200, 0], STRIDE = 20, TOTAL = T / STRIDE;
    let x, t, frame = 0;
    function show() {
      paint(rev, x);
      const k = marks.indexOf(t);
      if (k >= 0) paint(film[k], x);
      const vars = {t:format(t), left:format(t / STRIDE), total:format(TOTAL), q:pct(likeness(x, moon)), max:format(T)};
      set('revStatus', fill(t === T ? C.rev.start : t === 0 ? C.rev.done : C.rev.mid, vars));
      rev.setAttribute('aria-label', t === T ? C.rev.ariaStart : fill(C.rev.aria, vars));
      el('one').disabled = el('all').disabled = t === 0;
    }
    function restart() {
      cancelAnimationFrame(frame);
      x = start.slice(); t = T;
      film.forEach(c => c.getContext('2d').clearRect(0, 0, c.width, c.height));
      show();
    }
    function one() {
      if (t <= 0) return;
      const s = t - STRIDE;
      x = step(x, t, s, guesser(x, t, moon, moonSoft, errNoise));
      t = s;
      show();
    }
    function all() {
      cancelAnimationFrame(frame);
      if (reduced.matches) { while (t > 0) one(); return; }
      const tick = () => { one(); if (t > 0) frame = requestAnimationFrame(tick); };
      tick();
    }
    on('one', () => { cancelAnimationFrame(frame); one(); });
    on('all', all);
    on('restart', restart);
    restart();

    // 03 / Guidance: classifier-free guidance on the toy, 25 steps.
    const cfg = el('cfg'), none = blur(moon.map((v, i) => (v + ship[i]) / 2), 14);
    function guide() {
      const p = el('prompt').selectedIndex, w = num('w');
      const target = [moon, ship, none][p];
      let g = start.slice();
      for (let tt = T; tt > 0; tt -= 40) {
        const eu = oracle(g, tt, none), ec = oracle(g, tt, target);
        const e = new Float32Array(SIZE);
        for (let i = 0; i < SIZE; i++) e[i] = eu[i] + w * (ec[i] - eu[i]);
        g = step(g, tt, tt - 40, e);
      }
      paint(cfg, g);
      set('wValue', format(w, 1));
      const key = p === 2 ? 'none' : w === 0 ? 'w0' : w < 1 ? 'w1' : w <= 3 ? 'w3' : w <= 7 ? 'w7' : 'w12';
      const verdict = fill(C.cfg[key], {w:format(w, 1)});
      set('cfgStatus', verdict);
      cfg.setAttribute('aria-label', fill(C.cfg.aria, {prompt:el('prompt').value, w:format(w, 1), verdict}));
    }
    on('prompt', guide, 'change');
    on('w', guide, 'input');
    guide();

    // 04 / Latent space: a hand-built encoder and decoder.
    paint(el('latIn'), moon);
    el('latIn').setAttribute('aria-label', fill(C.lat.ariaIn, {n:format(N)}));
    const grain = gauss(5);
    function encode(src, f) {
      const M = N / f, ch = [0, 1, 2, 3].map(() => new Float32Array(M * M));
      for (let by = 0; by < M; by++) for (let bx = 0; bx < M; bx++) {
        let r = 0, g = 0, b = 0, l2 = 0;
        for (let y = by * f; y < by * f + f; y++) for (let xx = bx * f; xx < bx * f + f; xx++) {
          const i = (y * N + xx) * 3, l = (src[i] + src[i + 1] + src[i + 2]) / 3;
          r += src[i]; g += src[i + 1]; b += src[i + 2]; l2 += l * l;
        }
        const n = f * f, L = (r + g + b) / (3 * n), k = by * M + bx;
        ch[0][k] = L;                                   // brightness
        ch[1][k] = (r + g) / (2 * n) - b / n;           // yellow (+) or blue (-)
        ch[2][k] = (r - g) / n;                         // red (+) or green (-)
        ch[3][k] = Math.sqrt(Math.max(0, l2 / n - L * L)); // how busy the block is
      }
      return ch;
    }
    function upsample(c, M, px, py) {
      const fx = Math.min(M - 1, Math.max(0, px * M / N - .5)), fy = Math.min(M - 1, Math.max(0, py * M / N - .5));
      const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(M - 1, x0 + 1), y1 = Math.min(M - 1, y0 + 1);
      const ax = fx - x0, ay = fy - y0;
      const top = c[y0 * M + x0] * (1 - ax) + c[y0 * M + x1] * ax;
      const bot = c[y1 * M + x0] * (1 - ax) + c[y1 * M + x1] * ax;
      return top * (1 - ay) + bot * ay;
    }
    function decode(ch, f) {
      const M = N / f, out = new Float32Array(SIZE);
      for (let py = 0; py < N; py++) for (let px = 0; px < N; px++) {
        const L = upsample(ch[0], M, px, py), yb = upsample(ch[1], M, px, py), rg = upsample(ch[2], M, px, py);
        const busy = upsample(ch[3], M, px, py), i = (py * N + px) * 3;
        // Undo the colour directions: r+g+b = 3L, (r+g)/2 - b = yb, r - g = rg.
        const s = (2 * yb + 6 * L) / 3, b = 3 * L - s, n = 0.6 * busy * grain[i];
        out[i] = clamp((s + rg) / 2 + n); out[i + 1] = clamp((s - rg) / 2 + n); out[i + 2] = clamp(b + n);
      }
      return out;
    }
    function paintGrey(canvas, c, M) {
      canvas.width = canvas.height = M;
      let lo = Infinity, hi = -Infinity;
      c.forEach(v => { lo = Math.min(lo, v); hi = Math.max(hi, v); });
      const g = canvas.getContext('2d'), img = g.createImageData(M, M), d = img.data, span = hi - lo || 1;
      c.forEach((v, k) => {
        const q = 255 * (v - lo) / span;
        d[k * 4] = d[k * 4 + 1] = d[k * 4 + 2] = q; d[k * 4 + 3] = 255;
      });
      g.putImageData(img, 0, 0);
    }
    function latent() {
      const f = num('factor'), M = N / f, ch = encode(moon, f), out = decode(ch, f);
      ch.forEach((c, k) => paintGrey(el('ch' + k), c, M));
      paint(el('latOut'), out);
      const verdict = C.lat.verdicts[String(f)];
      set('latStatus', fill(C.lat.status, {pixels:format(SIZE), latent:format(M * M * 4), ratio:format(SIZE / (M * M * 4), 1), q:pct(likeness(out, moon)), verdict}));
      el('latOut').setAttribute('aria-label', fill(C.lat.ariaOut, {m:format(M), verdict}));
    }
    on('factor', latent, 'change');
    latent();

    // 05 / Steps and samplers.
    const COUNTS = [1, 4, 10, 25, 50, 250], stepsErr = gauss(13), stepsStart = gauss(29);
    function steps() {
      const k = num('n'), n = COUNTS[k], out = sample(stepsStart, n, ship, shipSoft, stepsErr);
      const q = likeness(out, ship), calls = 2 * n, verdict = C.steps.verdicts[k];
      paint(el('stepsOut'), out);
      set('nValue', format(n));
      el('n').setAttribute('aria-valuetext', fill(C.steps.value, {n:format(n)}));
      el('quality').value = q; set('qValue', pct(q));
      el('time').value = calls; set('timeValue', fill(C.steps.time, {secs:format(calls * 0.05, 2)}));
      set('stepsStatus', fill(C.steps.status, {n:format(n), calls:format(calls), q:pct(q), verdict}));
      el('stepsOut').setAttribute('aria-label', fill(C.steps.aria, {n:format(n), verdict}));
    }
    on('n', steps, 'input');
    steps();

    // 06 / Seeds: the static's coarse pattern decides where, how big and how warm.
    function variant(src, noise) {
      const half = N / 2, z = [0, 0, 0, 0];
      for (let y = 0; y < N; y++) for (let xx = 0; xx < N; xx++) {
        const i = (y * N + xx) * 3, v = noise[i] + noise[i + 1] + noise[i + 2];
        z[0] += xx < half ? v : -v; z[1] += y < half ? v : -v;
        z[2] += (xx < half) === (y < half) ? v : -v; z[3] += noise[i] - noise[i + 2];
      }
      const unit = Math.sqrt(SIZE);
      const dx = 14 * Math.tanh(z[0] / unit * 1.5), dy = 9 * Math.tanh(z[1] / unit * 1.5);
      const zoom = 1 + 0.16 * Math.tanh(z[2] / unit * 1.5), warm = 0.18 * Math.tanh(z[3] / Math.sqrt(SIZE / 1.5) * 1.5);
      const out = new Float32Array(SIZE);
      for (let y = 0; y < N; y++) for (let xx = 0; xx < N; xx++) {
        const sx = Math.round((xx - half - dx) / zoom + half), sy = Math.round((y - half - dy) / zoom + half);
        const cx = Math.min(N - 1, Math.max(0, sx)), cy = Math.min(N - 1, Math.max(0, sy));
        const i = (y * N + xx) * 3, j = (cy * N + cx) * 3;
        out[i] = clamp(src[j] + warm); out[i + 1] = src[j + 1]; out[i + 2] = clamp(src[j + 2] - warm);
      }
      return out;
    }
    const hash = canvas => {
      const d = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
      let h = 0x811c9dc5;
      for (let i = 0; i < d.length; i++) { h ^= d[i]; h = Math.imul(h, 0x01000193); }
      return (h >>> 0).toString(16).padStart(8, '0');
    };
    const thumbs = [...el('seedFilm').children], history = [];
    let lastSeed = null;
    function runSeed() {
      let seed = Math.floor(Math.abs(num('seed')) || 0) % 100000;
      el('seed').value = seed;
      const noise = gauss(seed * 2654435761), target = variant(ship, noise);
      const out = sample(noise, 20, target, blur(target, 10), gauss(seed + 99991));
      const canvas = el('seedOut');
      paint(canvas, out);
      const h = hash(canvas);
      const key = lastSeed === null ? 'first' : lastSeed === seed ? 'same' : 'new';
      lastSeed = seed;
      set('seedStatus', fill(C.seed[key], {seed:plain(seed), hash:h}));
      canvas.setAttribute('aria-label', fill(C.seed.aria, {seed:plain(seed)}));
      history.unshift({out, seed});
      history.length = Math.min(history.length, thumbs.length);
      thumbs.forEach((li, k) => {
        const c = li.querySelector('canvas'), label = li.querySelector('span');
        if (history[k]) { paint(c, history[k].out); label.textContent = fill(C.seed.thumb, {seed:plain(history[k].seed)}); }
      });
    }
    on('seedRun', runSeed);
    on('seed', runSeed, 'change');
    on('seedRoll', () => { el('seed').value = Math.floor(Math.random() * 100000); runSeed(); });
    runSeed();
  });

  // 07 / Words to pictures. Independent of the images, so it runs at once.
  const prompts = C.clip.prompts;
  // Invented 8-number vectors, one per prompt.
  const vectors = [
    [.42, -.18, .63, .05, -.51, .27, .12, -.33],
    [.08, .55, -.21, .47, .19, -.40, .36, .14],
    [-.12, .61, -.08, .52, .33, -.29, -.44, .22]
  ];
  // Invented cosine scores: rows are prompts, columns are pictures. Untrained and muddled.
  const START = [[.22, .21, .23], [.21, .22, .23], [.20, .23, .22]];
  let S, trained;
  const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const tokenId = piece => {
    let h = 0x811c9dc5;
    for (const ch of piece) { h ^= ch.codePointAt(0); h = Math.imul(h, 0x01000193); }
    return (h >>> 0) % 49408;
  };
  const rowSoft = row => {
    const m = Math.max(...row), e = row.map(v => Math.exp(100 * (v - m))), s = e.reduce((a, b) => a + b);
    return e.map(v => v / s);
  };
  function drawStrip(v) {
    const c = el('embed'), g = c.getContext('2d'), w = c.width / v.length;
    g.clearRect(0, 0, c.width, c.height);
    const pos = cssVar('--accent') || '#24427f', neg = cssVar('--gold') || '#95651a';
    v.forEach((val, k) => {
      g.globalAlpha = 0.15 + 0.85 * Math.min(1, Math.abs(val) / .65);
      g.fillStyle = val >= 0 ? pos : neg;
      g.fillRect(k * w + 1, 2, w - 2, c.height - 4);
    });
    g.globalAlpha = 1;
  }
  function pipeline() {
    const p = el('clipPrompt').selectedIndex, {pieces} = prompts[p];
    const ol = el('pieces');
    ol.replaceChildren(...pieces.map(piece => {
      const li = document.createElement('li'), word = document.createElement('span'), id = document.createElement('small');
      word.textContent = piece; id.textContent = plain(tokenId(piece)); id.dir = 'ltr';
      li.append(word, id);
      return li;
    }));
    const word = pieces.reduce((best, piece) => (piece.length > best.length ? piece : best), '');
    drawStrip(vectors[p]);
    set('embedText', fill(C.clip.embed, {word:prompts[p].text, list:list(vectors[p].map(v => fixed(v, 2)))}));
    set('attendText', fill(C.clip.attend, {word}));
    table();
  }
  function table() {
    const p = el('clipPrompt').selectedIndex, rows = [...el('scores').tBodies[0].rows];
    let loss = 0;
    rows.forEach((tr, i) => {
      const probs = rowSoft(S[i]), best = probs.indexOf(Math.max(...probs));
      loss -= Math.log(probs[i]) / rows.length;
      tr.classList.toggle('on', i === p);
      [...tr.cells].slice(1).forEach((td, j) => {
        const b = document.createElement('b'), s = document.createElement('small');
        b.textContent = pct(probs[j]); s.textContent = fixed(S[i][j], 2);
        td.replaceChildren(b, s);
        td.classList.toggle('best', j === best);
        td.setAttribute('aria-label', fill(C.clip.cell, {p:pct(probs[j]), s:fixed(S[i][j], 2)}));
      });
    });
    const probs = rowSoft(S[p]), best = probs.indexOf(Math.max(...probs));
    set('clipStatus', fill(C.clip.status, {n:format(trained), loss:fixed(loss, 2), prompt:prompts[p].text, image:C.clip.images[best], p:pct(probs[best])}));
  }
  // One contrastive step on the scores themselves: rows and columns both want the diagonal.
  function train() {
    const rows = S.map(rowSoft), cols = [0, 1, 2].map(j => rowSoft(S.map(r => r[j])));
    S = S.map((r, i) => r.map((v, j) => {
      const g = (rows[i][j] - (i === j)) + (cols[j][i] - (i === j));
      return Math.min(.45, Math.max(0, v - 0.008 * g));
    }));
    trained++;
    table();
  }
  function untrain() { S = START.map(r => r.slice()); trained = 0; table(); }
  on('clipPrompt', pipeline, 'change');
  on('clipStep', train);
  on('clipReset', untrain);
  S = START.map(r => r.slice()); trained = 0;
  pipeline();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => drawStrip(vectors[el('clipPrompt').selectedIndex]));
})();
