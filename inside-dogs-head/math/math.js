(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const set = (id, text) => { el(id).textContent = text; };
  const idx = id => el(id).selectedIndex;
  const num = id => Number(el(id).value);
  const on = (id, fn, event = 'click') => el(id).addEventListener(event, fn);
  const {stories, att, tr, rag, ctx, par, dist} = JSON.parse(el('copy').content.textContent);
  const locale = document.documentElement.lang;
  const format = (n, digits = 0) => n.toLocaleString(locale, {maximumFractionDigits:digits});
  const pct = p => p.toLocaleString(locale, {style:'percent', maximumFractionDigits:2});
  const scores = [[3,1.8,1],[2.6,2,0],[3,2.5,1],[3,1,-1],[2,2.2,1],
    [3,2.8,0.5],[2,2,1],[2.8,0,1.5],[2.7,1.8,2.1],[2.2,1.7,2]];
  function softmax(z, t = 1) {
    const exps = z.map(x => Math.exp((x - Math.max(...z))/t));
    const sum = exps.reduce((a,b) => a+b);
    return exps.map(x => x/sum);
  }
  function bars(id, labels, values, captions) {
    [...el(id).children].forEach((row,i) => {
      row.querySelector('strong').textContent = labels[i];
      row.querySelector('bdi').textContent = captions[i];
      row.querySelector('progress').value = values[i];
    });
  }
  let counts, last;
  function sample(n) {
    const scene = idx('scene');
    const [prompt,...ends] = stories[scene];
    const z = scores[scene], p = softmax(z,num('temp'));
    if (!n) {
      counts = [0,0,0];
      last = null;
    }
    for (let j=0; j<n; j++) {
      const u = Math.random();
      last = u < p[0] ? 0 : u < p[0]+p[1] ? 1 : 2;
      counts[last]++;
    }
    set('tempValue',format(num('temp'),1));
    set('result',prompt+' '+(last === null ? '…' : ends[last]));
    const total = counts.reduce((a,b) => a+b);
    set('total',dist[9]+' · '+format(total));
    document.querySelectorAll('.observed').forEach((bar,i) => {
      bar.value = counts[i]/(total || 1);
    });
    bars('odds',ends,p,p.map((x,i) => [format(z[i],1),pct(x),format(counts[i])+(total ? ' ('+pct(counts[i]/total)+')' : '')].join(' · ')));
  }
  on('scene',()=>sample(0),'change');
  on('temp',()=>sample(0),'input');
  on('once',()=>sample(1));
  on('hundred',()=>sample(100));
  on('clear',()=>sample(0));
  sample(0);

  function attention() {
    const p = idx('ask') ? [.05,.75,.2] : [.8,.05,.15];
    bars('focus',att.slice(4),p,p.map(pct));
  }
  on('ask',attention,'change');
  attention();

  // Independent toy classifier. Gradient of cross entropy w.r.t. logits = p - oneHot.
  let logits, steps;
  function train(reset) {
    const y = idx('target');
    if (reset) {
      logits = scores[0].slice();
      steps = 0;
    } else {
      const p = softmax(logits);
      logits = logits.map((v,i) => v - .6*(p[i]-Number(i===y)));
      steps++;
    }
    const prob = softmax(logits)[y];
    set('loss',[tr[5],format(steps),dist[8],pct(prob),tr[4],format(-Math.log(prob),5)].join(' · '));
  }
  on('target',()=>train(true),'change');
  on('reset',()=>train(true));
  on('step',()=>train(false));
  train(true);

  function storage() {
    const b = parseInt(el('size').value,10), bits = num('bits');
    set('storage',par[4]+' · '+b+' × '+bits+' ÷ 8 = '+format(b*bits/8,3)+' GB');
  }
  ['size','bits'].forEach(id=>on(id,storage,'change'));
  storage();

  function budget() {
    const note = idx('note'), tokens = [0,64,128][note];
    const w = num('windowSize'), history = num('history'), reserve = num('reserve');
    const used = 64+tokens+history+reserve;
    set('sourceNote',note ? rag[2+note]+' · '+att[6]+' / '+rag[5+note] : '');
    set('answer',rag[9]+' · '+rag[5+note]);
    set('historyValue',format(history));
    set('reserveValue',format(reserve));
    set('ledger',[ctx[5],format(64),ctx[6],format(tokens),ctx[3],format(history),ctx[4],format(reserve)].join(' · '));
    el('budget').max = w;
    el('budget').value = Math.min(w,used);
    set('space',(used>w ? ctx[8] : ctx[7])+' · '+format(Math.abs(w-used)));
    el('space').classList.toggle('over',used>w);
  }
  function resize() {
    const w = num('windowSize');
    for (const id of ['history','reserve']) {
      el(id).max = w;
      el(id).step = w >= 128000 ? 1000 : 8;
    }
    budget();
  }
  on('windowSize',resize,'change');
  on('note',budget,'change');
  ['history','reserve'].forEach(id=>on(id,budget,'input'));
  resize();
})();
