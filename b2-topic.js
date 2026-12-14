(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main) return;
  const bilingual = (r, h, tag = 'span') => {
    const node = document.createElement(tag);
    node.className = 'b2-ui dtm-dialogue-label';
    for (const [lang, text] of [['ru', r], ['hu', h]]) {
      const part = document.createElement('span');
      part.lang = lang;
      part.textContent = text;
      node.append(part);
    }
    return node;
  };
  const display = (target, r, h) => target.replaceChildren(bilingual(r, h));
  const sections = [...main.querySelectorAll('details.lesson')];
  const reading = sections[5];
  sections.forEach(section => {
    const summary = section.querySelector('summary');
    const secondary = summary.querySelector('small');
    if (!secondary) return;
    const original = summary.firstChild.textContent.trim();
    const prefix = original.match(/^[A-I] · /);
    if (!prefix) return;
    summary.replaceChildren(bilingual(prefix[0] + secondary.textContent.trim(), original));
  });

  main.querySelectorAll('fieldset[data-answer]').forEach(field => {
    field.addEventListener('change', event => {
      if (!event.target.matches('input[type=radio]') || event.target.disabled) return;
      const correct = event.target.value === field.dataset.answer;
      for (const label of field.querySelectorAll('label')) {
        const picked = label.contains(event.target);
        label.classList.toggle('b2-correct', picked && correct);
        label.classList.toggle('b2-wrong', picked && !correct);
      }
      const section = field.closest('.lesson');
      const retryRu = section === reading ? 'Неверно. Найдите подтверждение в тексте и попробуйте ещё раз.'
        : section === sections[2] ? 'Неверно. При необходимости прослушайте ещё раз и измените ответ.'
        : 'Неверно. Сравните варианты и попробуйте ещё раз.';
      const feedback = field.querySelector('output');
      display(feedback, correct ? '✓ Верно.' : retryRu, correct ? '✓ Helyes.' : 'Nem helyes. Próbáld újra!');
      if (correct && (field.dataset.explanationRu || field.dataset.explanation)) {
        const hint = document.createElement('span');
        hint.className = 'b2-explanation';
        if (field.dataset.explanationRu) hint.append(bilingual(field.dataset.explanationRu, field.dataset.explanation || ''));
        else {
          hint.lang = 'hu';
          hint.textContent = field.dataset.explanation;
        }
        feedback.append(hint);
      }
      if (section === sections[2]) listeningProgress();
    });
  });
  const practice = bilingual('Устный и письменный ответ: самопроверка. Автоматической оценки нет.',
    'Beszéd és írás: önellenőrzés. Nincs automatikus értékelés.', 'p');
  if (sections[6] && sections[7]) {
    sections[6].querySelector('summary').after(practice);
    sections[7].querySelector('summary').after(practice.cloneNode(true));
  }
  const jumpToProduction = () => {
    const id = location.hash.slice(1);
    if (id !== 'beszed' && id !== 'iras') return;
    const target = document.getElementById(id);
    if (!target) return;
    target.open = true;
    const heading = target.querySelector('summary');
    requestAnimationFrame(() => {heading.focus({preventScroll: true});target.scrollIntoView({block: 'start'});});
  };
  window.addEventListener('hashchange', jumpToProduction);
  jumpToProduction();
  const writing = document.getElementById('writing');
  const counter = document.getElementById('count');
  if (writing && counter && sections[7]?.id === 'iras') {
    const privacy = bilingual('Черновик не сохраняется и не отправляется. Счётчик показывает только число слов.',
      'A piszkozatot az oldal nem menti és nem küldi el. A számláló csak a szavak számát jelzi.', 'p');
    privacy.classList.add('note');
    privacy.id = 'b2-writing-note';
    counter.after(privacy);
    writing.setAttribute('aria-describedby', 'count b2-writing-note');
    const countWords = () => {
      const n = writing.value.trim().split(/\s+/).filter(item => /[A-Za-z0-9À-ž\u0400-\u04ff]/.test(item)).length;
      display(counter, 'Слов: ' + n, n + ' szó');
    };
    writing.oninput = countWords;
    countWords();
  }
  const listen = sections[2];
  const audio = listen && listen.querySelector('button.audio');
  const transcript = listen && listen.querySelector('.bilingual-transcript');
  if (!audio || !transcript) return;
  const transcriptBox = transcript.closest('details');
  const listeningFields = [...listen.querySelectorAll('fieldset[data-answer]')];
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.className = 'b2-listening-status';
  const fallback = document.createElement('button');
  fallback.type = 'button';
  fallback.className = 'b2-reading-mode';
  fallback.append(bilingual('Читать вместо аудирования', 'Hang helyett olvasok'));
  audio.after(fallback, status);
  audio.replaceChildren(bilingual('▶ Прослушать диалог', '▶ Meghallgatom a párbeszédet'));
  let mode = '', run = 0;
  let active = false;
  function enable(enabled) { listeningFields.forEach(field => {field.disabled = !enabled;}); }
  function listeningProgress() {
    if (mode === 'reading' || (mode === 'audio' && listeningFields.every(field => field.querySelector('input:checked')))) transcriptBox.hidden = false;
  }
  enable(false);
  transcriptBox.hidden = true;
  display(status, 'Сначала прослушайте диалог до конца или выберите чтение.', 'Előbb hallgasd végig a párbeszédet, vagy válaszd az olvasást.');
  function cancel() {
    if (!active) return;
    active = false;
    if (window.TanuloTTS) window.TanuloTTS.cancel();
    else if ('speechSynthesis' in window) speechSynthesis.cancel();
  }
  audio.addEventListener('click', () => {
    const attempt = ++run;
    cancel();
    active = true;
    if (!mode) display(status, 'Идёт воспроизведение…', 'A párbeszéd lejátszása folyamatban…');
    const options = {text: audio.dataset.say, lang: 'hu-HU', rate: 1,
      onend() {
        if (attempt !== run) return;
        active = false;
        if (mode === 'reading') return;
        mode = 'audio';
        enable(true);
        display(status, 'Аудио прослушано. Ответьте на вопросы.',
          'A hang véget ért. Válaszolj a kérdésekre!');
      },
      onerror() {
        if (attempt !== run) return;
        active = false;
        if (mode) return;
        display(status, 'Звук недоступен или прерван. Повторите попытку или выберите чтение.',
          'A hang nem érhető el vagy megszakadt. Próbáld újra, vagy válaszd az olvasást.');
      }
    };
    try {
      if (window.TanuloTTS) {
        if (!window.TanuloTTS.speak(options)) options.onerror();
      } else {
        const voice = 'speechSynthesis' in window && speechSynthesis.getVoices().find(v => /^hu\b/i.test(v.lang));
        if (!voice) return options.onerror();
        const utterance = new SpeechSynthesisUtterance(options.text);
        Object.assign(utterance, {voice, lang: options.lang, rate: 1, onend: options.onend, onerror: options.onerror});
        speechSynthesis.speak(utterance);
      }
    } catch {options.onerror();}
  });
  window.addEventListener('tanulo-audio-stopped', () => {
    if (!active) return;
    ++run; active = false;
    if (!mode) display(status, 'Звук остановлен. Повторите попытку или выберите чтение.',
      'A hang leállt. Próbáld újra, vagy válaszd az olvasást.');
  });
  listen.addEventListener('toggle', () => {
    if (listen.open || !active) return;
    ++run; cancel();
    if (!mode) display(status, 'Звук остановлен. Повторите попытку или выберите чтение.',
      'A hang leállt. Próbáld újra, vagy válaszd az olvasást.');
  });
  fallback.addEventListener('click', () => {
    ++run; cancel(); mode = 'reading';
    enable(true);
    transcriptBox.hidden = false;
    transcriptBox.open = true;
    display(status, 'Режим чтения: ответы проверяются, но это не проверка аудирования.',
      'Olvasó mód: a válaszokat ellenőrizzük, de ez nem hallásértési eredmény.');
    const summary = transcriptBox.querySelector('summary');
    if (summary) summary.focus();
  });
})();
