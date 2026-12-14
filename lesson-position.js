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
window.TanuloLessonPosition.map = function (container, lessons, scores, current, choose, level) {
  const list = document.createElement('ol');
  list.className = 'route-map';
  lessons.forEach((lesson, i) => {
    const row = document.createElement('li'), button = document.createElement('button');
    button.type = 'button';
    button.textContent = lesson.t;
    button.lang = 'hu';
    if (i === current) button.setAttribute('aria-current', 'step');
    const score = CourseRoutes.scoreOf(scores,i);
    const due = CourseRoutes.dialogueDue(level,i).length;
    if (score !== null || due) {
      const result = document.createElement('small');
      if(score!==null)result.textContent = (score===5?'Без ошибок':'Попытка') + ' · ' + score + '/5';
      if(due)result.append(' · ',document.createTextNode('Заданий на повторение: '+due));
      button.append(result);
    }
    button.onclick = () => { container.open = false; choose(i); };
    row.append(button); list.append(row);
  });
  const {attempted,flawless} = CourseRoutes.dialogueCounts(scores,lessons.length);
  const summary = document.createElement('summary');
  summary.textContent = 'Карта диалогов · Попытки: '+attempted+'/'+lessons.length+' · Без ошибок: '+flawless+'/'+lessons.length;
  container.replaceChildren(summary,list);
};
