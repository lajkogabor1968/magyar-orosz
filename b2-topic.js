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
  function connectAnna() {
    const title = main.querySelector('h1') || document.querySelector('h1');
    let active = sections.find(s => s.open), lastField = null;
    const refresh = window.AnnaLessonGuide?.mount(title, () => {
      const current = active && active.open ? active : sections.find(s => s.open);
      const n = sections.indexOf(current);
      const heading = current?.querySelector('summary [lang="ru"]')?.textContent;
      const where = heading ? 'Сейчас: '+heading+'.' : 'Сейчас: начало тематического урока B2.';
      const give = (phase,ru,hu) => ({where,phase,ru,hu});
      if (n < 0 || n === 0) return give(0,'Откройте раздел «Словарь» и выберите одно полезное выражение.', 'Nyisd meg a szókincset, és válassz egy hasznos kifejezést.');
      if (n === 6 || n === 7) {
        const filled = n===7 && Boolean(current.querySelector('textarea')?.value.trim());
        return filled ? give(2,'Проверьте, понятно ли ваше главное утверждение и подкреплено ли оно примером.', 'Nézd meg, érthető-e a fő állításod, és alátámasztottad-e példával.')
          : give(1,n===6?'Сформулируйте свою позицию и назовите один аргумент.':'Напишите первое предложение своего ответа.',n===6?'Mondd el az álláspontodat, majd hozz egy érvet.':'Írd le a válaszod első mondatát.');
      }
      if(n===2 && current.querySelector('fieldset[data-answer][disabled]')) return give(0,'Прослушайте диалог до конца или выберите отдельный режим чтения.','Hallgasd végig a párbeszédet, vagy válaszd a külön olvasó módot.');
      const field=lastField?.closest('.lesson')===current?lastField:null;
      if(field?.querySelector('.b2-wrong'))return give(2,'Прочитайте подсказку под последним ответом и попробуйте ещё раз.','Olvasd el a legutóbbi válasz alatti visszajelzést, majd próbáld újra.');
      if(field?.querySelector('.b2-correct'))return give(2,'Посмотрите пояснение к ответу, затем переходите к следующему заданию.','Nézd meg a válasz magyarázatát, majd lépj a következő feladatra.');
      if(n===5)return give(1,'Прочитайте абзац и найдите в нём опору для первого ответа.','Olvass el egy bekezdést, és keresd meg benne, mi támasztja alá az első választ.');
      return give(1,'Разберите один пример и попробуйте ответить на следующий вопрос.', 'Nézz meg egy példát, majd próbálj válaszolni a következő kérdésre.');
    });
    if(!refresh)return;
    sections.forEach(section=>section.addEventListener('toggle',()=>{if(section.open)active=section;refresh();}));
    main.addEventListener('change',event=>{
      const section=event.target.closest('.lesson');
      if(!section)return;
      active=section;lastField=event.target.closest('fieldset[data-answer]');Promise.resolve().then(refresh);
    });
    main.addEventListener('input',event=>{if(event.target.id==='writing'){active=event.target.closest('.lesson');refresh();}});
    if(typeof MutationObserver==='function'){
      const watch=new MutationObserver(refresh);
      sections[2]?.querySelectorAll('fieldset[data-answer]').forEach(field=>watch.observe(field,{attributes:true,attributeFilter:['disabled']}));
    }
  }
  if(window.AnnaLessonGuide)connectAnna();
  else {
    const script=document.createElement('script');script.src='anna-lesson-guide.js?v=1';
    script.onload=connectAnna;document.head.append(script);
  }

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
