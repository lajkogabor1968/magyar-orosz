// Each independent practice module remembers its own selected lesson.
window.TanuloLessonPosition = {
  read(key, count) {
    try {
      const raw = localStorage.getItem(key);
      const index = Number(raw);
      if (raw !== null && Number.isInteger(index) && index >= 0 && index < count) return index;
    } catch {}
    return 0;
  },
  write(key, index) {
    try { localStorage.setItem(key, String(index)); } catch {}
  }
};
// Reading and listening dialogues share the same ordered map and their existing saved scores.
window.TanuloLessonPosition.map = function (container, lessons, scores, current, choose) {
  const list = document.createElement('ol');
  list.className = 'route-map';
  lessons.forEach((lesson, i) => {
    const row = document.createElement('li'), button = document.createElement('button');
    button.type = 'button';
    button.textContent = lesson.t;
    button.lang = 'hu';
    if (i === current) button.setAttribute('aria-current', 'step');
    if (scores[i]) {
      const result = document.createElement('small');
      result.lang = 'ru'; result.textContent = 'Пройдено · ' + scores[i].score + '/5';
      button.append(result);
    }
    button.onclick = () => { container.open = false; choose(i); };
    row.append(button); list.append(row);
  });
  const done = lessons.filter((_,i) => scores[i]).length;
  const summary = document.createElement('summary');
  summary.textContent = 'Карта диалогов · ' + done + ' из ' + lessons.length + ' · ' + Math.round(100 * done / lessons.length) + '%';
  container.replaceChildren(summary,list);
};
