/* Local practice time and verified answers. The Premium account and guest have separate journals. */
(() => {
  'use strict';
  const embedded = window.frameElement?.hasAttribute('data-workshop');
  let profile = embedded ? parent.StudyHabit.profile() : 'guest';
  let practicing = () => false, lastTick = Date.now(), lastInput = 0;
  let widget, drawWidget;
  const day = (now = Date.now()) => {
    const d = new Date(now);
    return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000;
  };
  const key = () => 'tm:habit:1:' + profile;
  const memory = new Map();
  function read() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(key())); } catch {}
    const state = memory.get(key()) || saved || {};
    return { goal: [5, 10, 20].includes(state.goal) ? state.goal : 5,
      days: state.days || {}, review: state.review || {} };
  }
  function save(state) {
    try { localStorage.setItem(key(), JSON.stringify(state)); memory.delete(key()); }
    catch { memory.set(key(), state); }
  }
  function row(state, d) {
    return state.days[d] ||= { ms: 0, answers: {}, practiced: false, end: 0 };
  }
  function tick(now = Date.now(), leaving = false) {
    const from = lastTick;
    lastTick = now;
    if ((!leaving && document.hidden) || !practicing() || !lastInput) return;
    const end = Math.min(now, lastInput + 60000);
    if (end <= from) return;
    const state = read();
    // Split sessions at local midnight and count overlapping tabs only once.
    let cursor = from;
    while (cursor < end) {
      const midnight = new Date(cursor);
      midnight.setHours(24, 0, 0, 0);
      const until = Math.min(end, midnight.getTime()), r = row(state, day(cursor));
      r.ms += Math.max(0, until - Math.max(cursor, r.end || 0));
      r.end = Math.max(until, r.end || 0);
      cursor = until;
    }
    save(state);
  }
  function touch() {
    const now = Date.now();
    if (!lastInput || now - lastInput >= 60000) tick(now);
    lastInput = document.hidden || !practicing() ? 0 : now;
  }
  // Programmatic scrolling (e.g. moving focus to feedback) is not study.
  for (const event of ['pointerdown', 'keydown', 'input', 'wheel', 'touchmove']) {
    document.addEventListener(event, e => { if (e.isTrusted) touch(); }, { capture: true, passive: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { tick(Date.now(), true); lastInput = 0; }
    else { lastTick = Date.now(); lastInput = 0; redraw(); }
  });
  window.addEventListener('pagehide', () => { tick(Date.now(), true); lastInput = 0; });
  setInterval(() => { tick(); redraw(); }, 10000);
  function answer(id, correct, points = 5) {
    tick(); // Persist real active time immediately, including short sessions.
    const state = read(), r = row(state, day());
    r.practiced = true;
    if (correct) r.answers[id] = points;
    save(state);
    touch();
    redraw();
  }
  function completeLesson(id) {
    if (!/^(A1|A2|B1|B2):[0-9]+$/.test(id)) return;
    tick();
    const state = read(), r = row(state, day());
    (r.lessons ||= {})[id] = true;
    r.practiced = true;
    save(state);
    redraw();
  }
  function review(id, ok) {
    const state = read(), old = state.review[id], d = day();
    if (!ok) state.review[id] = { step: 0, due: d };
    else if (!old || old.due <= d) {
      const step = Math.min((old?.step || 0) + 1, 4);
      state.review[id] = { step, due: d + [0, 1, 3, 7, 21][step] };
    }
    save(state);
  }
  // The workbook stores the original prompt, never a learner's free text.
  // Only free A1/A2 book/grammar reviews get the new priority metadata.
  // Existing dedicated journals, Premium and advanced/B1/B2 stay unchanged.
  const prioritized=id=>/^(book|grammar):A[12]:/.test(id);
  const lapseCount=row=>Number.isSafeInteger(row?.lapses)&&row.lapses>=0?Math.min(row.lapses,1000):0;
  function practice(id,ok,task,scheduleNew=false){
    const state=read(), old=state.review[id], d=day();
    // A selected course can enroll newly learned words too. Other journals
    // retain their existing mistake-only behavior. Early success never delays review.
    if(ok && ((!old&&!scheduleNew) || (old&&old.due>d))) return;
    if(ok){
      const step=Math.min(4,(old?.step||0)+1);
      state.review[id]={...old,task:old?.task||task,step,due:d+[0,1,3,7,21][step]};
    } else {
      state.review[id]=prioritized(id)?{...old,step:0,due:d,task,lapses:Math.min(1000,lapseCount(old)+1)}:{step:0,due:d,task};
    }
    save(state);
  }
  function due(prefix) {
    const rank=prioritized(prefix);
    return Object.entries(read().review).filter(([id, r]) => id.startsWith(prefix) && r.due <= day())
      // Keep old overdue work first; among items due on the same day the
      // repeatedly missed items are presented before less difficult ones.
      .sort((a, b) => a[1].due - b[1].due||(rank?lapseCount(b[1])-lapseCount(a[1]):0)).map(([id]) => id);
  }
  function redraw() { if (widget?.isConnected && drawWidget) drawWidget(); }
  window.addEventListener('storage', redraw);
  window.addEventListener('pageshow', redraw);
  function mount(el) {
    widget = el;
    el.classList.add('habit');
    const label = document.createElement('label'), select = document.createElement('select');
    label.append('Цель на день ', select);
    el.title = 'Дневник практики на этом устройстве';
    [5, 10, 20].forEach(n => select.add(new Option(n + ' мин', n)));
    const meter = document.createElement('progress'), stats = document.createElement('p');
    meter.setAttribute('aria-label', 'Минуты практики за сегодня');
    el.replaceChildren(label, meter, stats);
    select.onchange = () => { const s = read(); s.goal = Number(select.value); save(s); redraw(); };
    drawWidget = () => {
      const s = read(), d = day(), minutes = Math.floor((s.days[d]?.ms || 0) / 60000);
      const practiced = i => s.days[i]?.practiced || s.days[i]?.ms >= 60000;
      let streak = 0, i = practiced(d) ? d : d - 1;
      while (practiced(i--)) streak++;
      const xp = Object.values(s.days).reduce((sum, r) => sum + Object.values(r.answers || {}).reduce((a, b) => a + b, 0), 0);
      select.value = String(s.goal);
      meter.max = s.goal; meter.value = Math.min(s.goal, minutes);
      const daily = Object.keys(s.days[d]?.answers || {}).filter(id=>/^(mission|daily):.*:complete$/.test(id)).length;
      const lessons = Object.values(s.days[d]?.lessons || {}).filter(value=>value===true).length;
      const elapsed = minutes || (s.days[d]?.ms > 0 ? '<1' : 0);
      stats.textContent = 'Сегодня: ' + elapsed + ' / ' + s.goal + ' мин · Дней подряд: ' + streak + ' · ' + xp + ' XP · Практик сегодня: ' + daily + ' · Уроков пройдено сегодня: ' + lessons;
    };
    redraw();
  }
  window.StudyHabit = {
    profile: () => profile,
    setProfile(name) { tick(); lastInput = 0; profile = name || 'guest'; },
    track(when) { tick(); practicing = when; lastInput = 0; },
    interact: touch, completeLesson, answer, review, due, practice, task:id=>read().review[id]?.task, reviewStep:id=>read().review[id]?.step||0, mount, redraw
  };
})();
