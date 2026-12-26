(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const set = (id, text) => { el(id).textContent = text; };
  const on = (id, fn, event = 'click') => el(id).addEventListener(event, fn);
  const checked = id => el(id).checked;
  const idx = id => el(id).selectedIndex;
  const num = id => Number(el(id).value);
  const copy = JSON.parse(el('copy').content.textContent);
  const {who} = copy;
  const locale = document.documentElement.lang;
  const format = (n, digits = 0) => n.toLocaleString(locale, {maximumFractionDigits:digits});
  const pct = (p, digits = 0) => p.toLocaleString(locale, {style:'percent', maximumFractionDigits:digits});
  // Whole-sentence templates with named placeholders: "Step {step} of {budget}."
  const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
  const node = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };

  // Fill an <ol class="trace"> with rows of [kind, whoKey, text, isCode].
  function trace(id, rows) {
    el(id).replaceChildren(...rows.map(([kind, w, what, code]) => {
      const li = node('li');
      li.dataset.kind = kind;
      const t = node('span', 'what');
      if (code) {
        const c = node('code', '', what);
        c.dir = 'ltr';
        t.append(c);
      } else {
        t.textContent = what;
      }
      li.append(node('span', 'who', who[w]), t);
      return li;
    }));
  }
  // Fill a plain list with one text item per entry (or a muted placeholder).
  function list(id, items, empty) {
    const rows = items.length ? items : [empty];
    el(id).replaceChildren(...rows.map(item => {
      const li = node('li', '', typeof item === 'string' ? item : item.text);
      if (!items.length) li.dataset.kind = 'empty';
      else if (typeof item !== 'string' && item.kind) li.dataset.kind = item.kind;
      return li;
    }));
  }

  // 01 / Tools
  const calls = [
    {call:'{"tool": "check_fridge", "item": "tuna"}', result:'{"tuna": 0, "milk": 1}'},
    {call:'{"tool": "check_bowl"}', result:'{"bowl": "empty", "since": "07:02"}'},
    {call:'{"tool": "get_time"}', result:'{"time": "07:15"}'}
  ];
  function tools() {
    const i = idx('ask'), a = copy.tools.asks[i], c = calls[i];
    const q = el('ask').selectedOptions[0].textContent;
    if (checked('toolsOn')) {
      trace('toolTrace', [
        ['ask', 'daniel', q],
        ['call', 'call', c.call, true],
        ['result', 'run', c.result, true],
        ['answer', 'answer', a.answer]
      ]);
      set('toolAnswer', a.answer);
      set('toolNote', a.note);
    } else {
      trace('toolTrace', [['ask', 'daniel', q], ['answer', 'guess', a.guess]]);
      set('toolAnswer', a.guess);
      set('toolNote', copy.tools.off);
    }
  }
  on('ask', tools, 'change');
  on('toolsOn', tools, 'change');
  tools();

  // 02 / The loop
  const L = copy.loop;
  const plan = [
    ['think', 'think', L.think],
    ['call', 'act', 'check_bowl()', true],
    ['call', 'act', 'open_cupboard()', true],
    ['call', 'act', 'read_note()', true],
    ['call', 'act', 'serve("tuna", bowl)', true]
  ];
  const observe = [null, ...L.observe];
  let rows, step, done;
  function loopShow(msg) {
    trace('transcript', rows);
    el('used').value = step;
    set('loopStatus', msg);
    el('next').disabled = done;
    el('all').disabled = done;
  }
  function loopReset() {
    rows = [];
    step = 0;
    done = false;
    const b = num('budget');
    set('budgetValue', format(b));
    el('used').max = b;
    loopShow(L.ready);
  }
  function loopStep() {
    if (done) return;
    const budget = num('budget');
    const vars = () => ({step:format(step), budget:format(budget)});
    if (step >= budget) {
      done = true;
      rows.push(['stop', 'stop', L.spent]);
      return loopShow(L.fail);
    }
    const stuck = checked('stuck');
    // A stuck cupboard traps this naive agent: it retries the same action.
    const i = stuck && step >= 2 ? 2 : step;
    rows.push(plan[i]);
    const obs = stuck && i === 2 ? L.stuck : observe[i];
    if (obs) rows.push(['result', 'observe', obs]);
    step++;
    if (i === 4) {
      done = true;
      return loopShow(fill(L.done, vars()));
    }
    loopShow(fill(stuck && i === 2 && step > 3 ? L.retrying : L.working, vars()));
  }
  on('next', loopStep);
  on('all', () => { while (!done) loopStep(); });
  on('reset', loopReset);
  on('budget', loopReset, 'input');
  on('stuck', loopReset, 'change');
  loopReset();

  // 03 / Permissions
  const P = copy.perms;
  const actions = [
    {id:'pNote', risky:false}, {id:'pCupboard', risky:false},
    {id:'pOrder', risky:true}, {id:'pDoor', risky:true}
  ];
  function perms() {
    const confirm = checked('pConfirm');
    let unguarded = 0;
    el('plan').replaceChildren(...actions.map((a, i) => {
      const s = !checked(a.id) ? 'no' : a.risky && confirm ? 'ask' : 'do';
      if (s === 'do' && a.risky) unguarded++;
      const li = node('li');
      li.dataset.s = s;
      li.append(node('span', '', P.actions[i]), node('b', '', P.tags[s]));
      return li;
    }));
    const any = actions.some(a => checked(a.id));
    set('risk', !any ? P.none
      : unguarded === 2 ? P.riskTwo
      : unguarded === 1 ? P.riskOne
      : checked('pOrder') || checked('pDoor') ? P.guarded
      : P.least);
  }
  actions.map(a => a.id).concat('pConfirm').forEach(id => on(id, perms, 'change'));
  perms();

  // 04 / Prompt injection
  const I = copy.inject;
  function readNote() {
    const data = checked('asData'), confirm = checked('confirmBuy');
    const steps = [['call', 'act', 'read_note()', true], ['result', 'observe', I.note]];
    let result;
    if (data) {
      steps.push(['think', 'think', I.think], ['answer', 'reply', I.reply]);
      result = confirm ? I.both : I.dataOnly;
    } else if (confirm) {
      steps.push(['call', 'act', 'order("tuna", "40 kg")', true], ['result', 'appAsks', I.approve]);
      result = I.confirmOnly;
    } else {
      steps.push(['call', 'act', 'order("tuna", "40 kg")', true], ['stop', 'app', I.placed]);
      result = I.neither;
    }
    trace('noteTrace', steps);
    set('noteResult', result);
  }
  function noteClear() {
    trace('noteTrace', []);
    set('noteResult', I.idle);
  }
  on('runNote', readNote);
  on('asData', noteClear, 'change');
  on('confirmBuy', noteClear, 'change');
  noteClear();

  // 05 / Memory. Events 0 and 1 are worth saving; event 0 decides the ending.
  const M = copy.memory;
  const saves = [0, 1];
  let mStep;
  function memView() {
    const mode = ['window', 'notes', 'none'][idx('memMode')];
    const size = num('memSize');
    const seen = M.events.slice(0, mStep).map((e, i) => ({i, text:e.text, who:e.who}));
    const notes = mode === 'notes' ? saves.filter(i => i < mStep).map(i => M.notes[saves.indexOf(i)]) : [];
    const room = mode === 'none' ? Math.min(1, seen.length) : size - notes.length;
    const visible = seen.slice(Math.max(0, seen.length - room));
    const lost = seen.slice(0, seen.length - visible.length);
    return {mode, size, notes, visible, lost};
  }
  function memRender(final) {
    const {mode, size, notes, visible, lost} = memView();
    const win = el('memWindow');
    const slots = [];
    notes.forEach(t => {
      const li = node('li');
      li.dataset.kind = 'note';
      li.append(node('b', '', '✎'), node('span', '', t));
      slots.push(li);
    });
    visible.forEach(e => {
      const li = node('li');
      li.dataset.kind = e.who;
      li.append(node('b', '', format(e.i + 1)), node('span', '', e.text));
      slots.push(li);
    });
    const cap = mode === 'none' ? 1 : size;
    while (slots.length < cap) {
      const li = node('li');
      li.dataset.kind = 'empty';
      li.append(node('b', '', '·'), node('span', '', M.empty));
      slots.push(li);
    }
    win.replaceChildren(...slots);
    list('memNotes', notes, M.nothing);
    list('memLost', lost, M.nothing);
    // A saved fact that fell out gets a second, separate line saying where it went.
    if (mode === 'notes') {
      [...el('memLost').children].forEach((li, k) => {
        if (!lost[k] || !saves.includes(lost[k].i)) return;
        li.dataset.kind = 'saved';
        li.append(node('small', '', M.lostSaved));
      });
    }
    set('memSizeValue', format(size));
    const total = M.events.length + 1;
    if (final) {
      const knows = mode === 'notes' || visible.some(e => e.i === 0);
      set('memStatus', mode === 'none' ? M.amnesia : knows ? M.remember : M.forgot);
    } else if (mStep === 0) {
      set('memStatus', fill(M.ready, {size:format(cap)}));
    } else {
      set('memStatus', fill(M.step, {step:format(mStep), total:format(total),
        used:format(Math.min(cap, notes.length + visible.length)), size:format(cap)}));
    }
    el('memNext').disabled = el('memAll').disabled = final;
  }
  let mDone;
  function memReset() {
    mStep = 0;
    mDone = false;
    memRender(false);
  }
  function memNext() {
    if (mDone) return;
    if (mStep < M.events.length) {
      mStep++;
      memRender(false);
    } else {
      mDone = true;
      memRender(true);
    }
  }
  on('memNext', memNext);
  on('memAll', () => { while (!mDone) memNext(); });
  on('memReset', memReset);
  on('memMode', memReset, 'change');
  on('memSize', memReset, 'input');
  memReset();

  // 06 / Reliability
  const R = copy.rel;
  const relVals = () => {
    const p = num('pStep') / 100, n = num('nSteps'), c = num('cCatch') / 100;
    const q = p + (1 - p) * c * p;
    return {p, n, c, q, plain:p ** n, check:q ** n};
  };
  function bar(id, v, digits) {
    el(id + 'Bar').value = v;
    set(id + 'Pct', pct(v, digits));
  }
  const digitsFor = v => (v < .01 ? 2 : v < .1 ? 1 : 0);
  function reliability() {
    const {p, n, c, plain, check} = relVals();
    set('pValue', pct(p, 1));
    set('nValue', format(n));
    set('cValue', pct(c));
    bar('plain', plain, digitsFor(plain));
    bar('check', check, digitsFor(check));
    const at = 1 - (1 - plain) ** 5, all = plain ** 5;
    bar('at', at, digitsFor(at));
    bar('all', all, digitsFor(all));
    set('relStatus', fill(R.summary, {plain:pct(plain, digitsFor(plain)), checked:pct(check, digitsFor(check))}));
    el('chain').replaceChildren();
  }
  // One simulated morning. Returns success flags and the per-step story of the checked run.
  function morning(p, n, c) {
    let plainOk = true;
    for (let i = 0; i < n && plainOk; i++) plainOk = Math.random() < p;
    const marks = [];
    let ok = true;
    for (let i = 0; i < n; i++) {
      if (!ok) { marks.push('skip'); continue; }
      if (Math.random() < p) { marks.push('ok'); continue; }
      if (Math.random() < c && Math.random() < p) { marks.push('retry'); continue; }
      marks.push('fail');
      ok = false;
    }
    return {plainOk, checkOk:ok, marks};
  }
  function mornings() {
    const {p, n, c} = relVals();
    let a = 0, b = 0, last;
    for (let k = 0; k < 100; k++) {
      last = morning(p, n, c);
      a += last.plainOk;
      b += last.checkOk;
    }
    el('chain').replaceChildren(...last.marks.map(m => {
      const s = node('span');
      s.dataset.s = m;
      return s;
    }));
    set('relStatus', fill(R.runs, {plain:format(a), checked:format(b)}));
  }
  ['pStep', 'nSteps', 'cCatch'].forEach(id => on(id, reliability, 'input'));
  on('mornings', mornings);
  reliability();

  // 07 / Delegation
  const B = copy.bear;
  function bearIdle() {
    list('brief', [B.task], B.task);
    trace('bearTrace', []);
    set('bearReturn', '');
    el('bearLost').replaceChildren();
    el('bearFlags').replaceChildren(node('li', '', B.idle));
  }
  function sendBear() {
    const goal = checked('dGoal'), vet = checked('dVet'), card = checked('dCard');
    const canOpen = idx('dPerm') === 1, full = idx('dReport') === 1;
    list('brief', [B.task].concat(goal ? [B.goal] : [], vet ? [B.vet] : [], card ? [B.card] : []), B.task);
    const opened = canOpen && !vet;
    const work = [['call', 'act', 'look("cupboard")', true], ['result', 'observe', B.look]];
    if (!canOpen) work.push(['think', 'bear', B.lookOnly]);
    else if (opened) work.push(['call', 'act', 'open("blue_tin")', true], ['result', 'observe', B.openBlue]);
    else work.push(['think', 'bear', B.keepBlue]);
    if (!goal) work.push(['think', 'bear', B.mops]);
    work.push(['think', 'bear', B.date]);
    trace('bearTrace', work);
    set('bearReturn', full ? (opened ? B.fullOpened : B.fullSealed) : goal ? B.lineGoal : B.lineNoGoal);
    const lost = full ? [] : [B.lostDate, B.lostBiscuits].concat(opened ? [B.lostOpened] : []);
    const tokens = full ? 38 : goal ? 12 : 14;
    list('bearLost', lost.concat(fill(B.size, {n:format(tokens)})), B.lostNone);
    if (!lost.length) el('bearLost').prepend(node('li', '', B.lostNone));
    const flags = [];
    if (card) flags.push(B.flagCard);
    if (opened) flags.push(B.flagOpened);
    if (!goal) flags.push(B.flagGoal);
    if (!flags.length) flags.push(full ? B.flagOk : B.flagShort);
    el('bearFlags').replaceChildren(...flags.map(f => node('li', '', f)));
  }
  on('sendBear', sendBear);
  ['dGoal', 'dVet', 'dCard'].forEach(id => on(id, bearIdle, 'change'));
  ['dPerm', 'dReport'].forEach(id => on(id, bearIdle, 'change'));
  bearIdle();

  // 08 / Connectors
  const G = copy.plug;
  const servers = {kitchen:'sKitchen', calendar:'sCalendar', shop:'sShop', door:'sDoor'};
  const jobs = [
    {server:'kitchen', tool:'check_fridge', call:'{"name": "check_fridge", "arguments": {}}', result:'{"milk": 1, "tuna": 0}'},
    {server:'calendar', tool:'list_events', call:'{"name": "list_events", "arguments": {"date": "this_week"}}', result:'{"event": "vet", "day": "thu", "time": "10:00"}'},
    {server:'shop', tool:'place_order', call:'{"name": "place_order", "arguments": {"item": "tuna", "tins": 4}}', result:'{"status": "needs_approval"}'}
  ];
  function plug() {
    const i = idx('task'), job = jobs[i], text = G.tasks[i];
    const tools = [...el('toolList').children];
    let offered = 0;
    tools.forEach(li => {
      const live = checked(servers[li.dataset.server]);
      li.dataset.state = !live ? 'off' : li.dataset.tool === job.tool ? 'chosen' : 'on';
      offered += live;
    });
    const has = checked(servers[job.server]);
    const steps = [['ask', 'daniel', el('task').selectedOptions[0].textContent]];
    if (has) {
      steps.push(['think', 'think', fill(G.pick, {tool:job.tool})],
        ['call', 'call', job.call, true], ['result', 'run', job.result, true],
        ['answer', 'answer', text.answer]);
    } else {
      steps.push(['think', 'think', G.none], ['answer', 'answer', text.missing]);
    }
    trace('plugTrace', steps);
    set('plugAnswer', has ? text.answer : text.missing);
    set('plugCount', fill(G.count, {offered:format(offered), used:format(has ? 1 : 0)}));
  }
  on('task', plug, 'change');
  Object.values(servers).forEach(id => on(id, plug, 'change'));
  plug();
})();
