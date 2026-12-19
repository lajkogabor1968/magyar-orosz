(() => {
  'use strict';
  const key = 'magyarorosz.zero-start.v1';
  // Exact female-voice paths copied from the full manifest; keep this starter small.
  const phrases = [
    ['Szia!', 'Привет!', 'Так здороваются с другом или знакомым. Венгерское sz звучит примерно как «с».', 'audio/elevenlabs/12a6a6e884c6325ad0eec9bde9e2d8e1.mp3'],
    ['Jó napot kívánok!', 'Добрый день!', 'Так можно вежливо поздороваться с незнакомым взрослым, например в магазине.', 'audio/elevenlabs/02ccee04976246b88cd75fa277a03839.mp3'],
    ['A nevem Anna.', 'Меня зовут Анна.', 'A nevem означает «меня зовут». Вместо Anna назовите себя.', 'audio/elevenlabs/1973f3974f5330eddbe100fe29f7f86d.mp3'],
    ['Igen, kérem.', 'Да, пожалуйста.', 'Потренируйтесь принять предложение: igen — «да».', 'audio/elevenlabs/6727032b26bc46a5e4f98676295f0e28.mp3'],
    ['Nem, köszönöm.', 'Нет, спасибо.', 'Потренируйтесь вежливо отказаться: nem — «нет», köszönöm — «спасибо».', 'audio/elevenlabs/75bff52935e2c6ae3026166bf4d326f7.mp3']
  ];
  const tasks = [
    { prompt:'Вы заходите в магазин. Как вежливо поздороваться?', options:[0,1,2], answer:1, hint:'Для незнакомого взрослого выберите вежливое «Добрый день».', explain:'В магазине подходит Jó napot kívánok! Szia! обычно говорят знакомым.' },
    { prompt:'Вы хотите представиться: «Меня зовут Анна». Что вы скажете?', options:[2,4,0], answer:2, hint:'Вспомните начало фразы: A nevem…', explain:'A nevem Anna. Здесь Anna можно заменить своим именем.' },
    { prompt:'Вам предлагают чай, но вы не хотите. Как вежливо отказаться?', options:[3,0,4], answer:4, hint:'Начните с nem: это «нет».', explain:'Nem, köszönöm. означает «Нет, спасибо». Igen, kérem. — согласие.' }
  ];
  const $ = id => document.getElementById(id);
  const clip = $('clip');
  const a1 = './?level=A1&a1lesson=1&guided=1';
  let state = {at:0, review:[], answered:false};
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && Number.isInteger(saved.at) && saved.at >= 0 && saved.at <= 8) {
      state = {at:saved.at, review:Array.isArray(saved.review) ? saved.review.filter((x,i,a)=>Number.isInteger(x)&&x>=0&&x<phrases.length&&a.indexOf(x)===i) : [], answered:saved.at>=5&&saved.at<8&&saved.answered===true};
    }
  } catch (_) { /* Private mode still permits practice in this tab. */ }
  let reviewIndex = -1;
  let activePhrase = -1;
  let audioVersion = 0;
  const save = () => { try { localStorage.setItem(key,JSON.stringify(state)); } catch (_) {} };
  const make = (tag, text, lang) => {const e=document.createElement(tag);e.textContent=text;if(lang)e.lang=lang;return e;};
  function button(text, fn, primary) {
    const b=make('button',text);b.type='button';b.onclick=fn;if(primary)b.className='primary';return b;
  }
  function onward() {
    const l=make('a','Перейти к уроку 1 · A1');l.href=a1;l.className='action primary';return l;
  }
  let lastPlayButton;
  function hideStop(restoreFocus) {
    const stop=$('stop');
    if(restoreFocus&&document.activeElement===stop)lastPlayButton?.focus();
    stop.hidden=true;
  }
  function stopAudio(message='',restoreFocus=false) {
    audioVersion++;
    clip.pause();
    clip.onended=null;
    clip.onerror=null;
    if(clip.hasAttribute('src')){clip.removeAttribute('src');clip.load();}
    $('audio-status').textContent=message;
    hideStop(restoreFocus);
  }
  function play(rate,control) {
    const phrase=phrases[activePhrase];
    if(!phrase)return;
    const path=phrase[3];
    stopAudio();
    lastPlayButton=control;
    if(!/^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/.test(path||'')) {
      $('audio-status').textContent='Запись не найдена. Можно продолжить по тексту.';return;
    }
    const token=audioVersion;
    const finish=text=>{if(token!==audioVersion)return;$('audio-status').textContent=text;hideStop(true);};
    const fail=()=>finish('Запись не загрузилась. Попробуйте ещё раз или продолжайте по тексту.');
    clip.src=path;clip.playbackRate=rate;
    clip.onended=()=>finish('Прослушано. Попробуйте повторить вслух.');
    clip.onerror=fail;
    $('stop').hidden=false;
    $('audio-status').textContent='Воспроизводится венгерская запись…';
    clip.play().catch(fail);
  }
  $('play').onclick=()=>play(1,$('play'));$('slow').onclick=()=>play(.8,$('slow'));$('stop').onclick=()=>stopAudio('Остановлено.',true);
  window.addEventListener('pagehide',()=>stopAudio());
  let trackingPractice;
  function updatePracticeTime(active) {
    if (active === trackingPractice) return;
    window.StudyHabit?.track(() => active);
    trackingPractice = active;
  }
  function go(at) {state.at=at;state.answered=false;reviewIndex=-1;save();draw(true);}
  function phraseCard(i) {
    const [hu,ru,advice]=phrases[i];
    activePhrase=i;
    const details=make('details','');details.className='translation';
    details.append(make('summary','Показать перевод'),make('p',ru,'ru'),make('small',advice,'ru'));
    details.ontoggle=()=>{details.firstChild.textContent=details.open?'Скрыть перевод':'Показать перевод';};
    $('work').append(make('p',hu,'hu'),details);
    $('work').firstChild.className='phrase';
    $('player').hidden=false;
  }
  function question(i) {
    const task=tasks[i];
    const showCorrect=()=>{$('feedback').textContent='Верно! '+task.explain;};

    $('work').append(make('p',task.prompt));
    const choices=make('div','');choices.className='choices';
    const next=button(i===tasks.length-1?'Завершить тренировку':'Следующая ситуация',() => {
      if (!state.answered) return;
      if (i === tasks.length - 1) window.StudyHabit?.answer('daily:anna-starter:complete', true, 0);
      go(state.at + 1);
    },true);
    next.hidden=!state.answered;
    task.options.forEach(answer=>{
      const b=button(phrases[answer][0],()=>{
        if (state.answered) return;
        window.StudyHabit?.answer('anna-starter:situation:' + i, answer === task.answer);
        if(answer!==task.answer){
          if(!state.review.includes(task.answer)) {state.review.push(task.answer);save();}
          b.classList.add('wrong');b.setAttribute('aria-describedby','feedback');
          $('feedback').textContent='Пока нет. '+task.hint+' Попробуйте снова.';
          $('anna-next').textContent=task.hint;
          $('anna-next-hu').textContent='Ez még nem a helyes válasz. Nyisd meg Anna súgóját, vagy próbáld újra.';
          return;
        }
        state.answered=true;save();
        choices.querySelectorAll('button').forEach(item=>{item.disabled=true;item.classList.remove('wrong');});
        b.classList.add('right');next.hidden=false;
        showCorrect();
        renderAnna();
        next.focus();
      });b.lang='hu';b.disabled=state.answered;
      if(state.answered&&answer===task.answer)b.classList.add('right');
      choices.append(b);
    });
    $('work').append(choices);
    if(!state.answered){
      const hint=make('details','');hint.append(make('summary','Подсказка Анны'),make('p',task.hint));$('work').append(hint);
    }
    $('actions').append(next);
    if(state.answered)showCorrect();
  }
  function renderAnna() {
    const {at,answered}=state;
    const step=at<5?0:at<8?1:2;
    $('anna-plan').querySelectorAll('li').forEach((item,i)=>{
      item.classList.toggle('is-done',i<step);
      if(i===step)item.setAttribute('aria-current','step');
      else item.removeAttribute('aria-current');
    });
    let where,ru,hu;
    if(reviewIndex>=0) {
      where='Сейчас вы повторяете фразу перед уроком 1.';
      ru='Послушайте эту фразу ещё раз и нажмите «Перейти к уроку 1».';
      hu='Hallgasd meg újra ezt a mondatot, majd lépj tovább az első leckére.';
    }else if(step===0){
      where='Сейчас шаг 1: фраза '+(at+1)+' из 5.';
      ru='Нажмите «Послушать» и повторите фразу. Если нужно, откройте перевод.';
      hu='Nyomd meg a Lejátszás gombot, és ismételd el a mondatot. Ha kell, nyisd meg a fordítást.';
    }else if(step===1){
      where='Сейчас шаг 2: ситуация '+(at-4)+' из 3.';
      if(answered){
        ru=at===7?'Нажмите «Завершить тренировку».':'Нажмите «Следующая ситуация».';
        hu=at===7?'Fejezd be a gyakorlást.':'Lépj a következő helyzetre.';
      }else{
        ru='Прочитайте ситуацию и выберите одну фразу. Если трудно, откройте подсказку.';
        hu='Olvasd el a helyzetet, és válassz egy mondatot. Ha elakadsz, nyisd meg a súgót.';
      }
    }else{
      where='Сейчас шаг 3: подготовка завершена.';
      ru='Нажмите «Перейти к уроку 1». Повторять трудные фразы можно по желанию.';
      hu='Nyisd meg az első A1-leckét. A nehéz mondatokat előtte átismételheted, de nem kötelező.';
    }
    $('anna-position').textContent=where;
    $('anna-next').textContent=ru;
    $('anna-next-hu').textContent=hu;
  }
  function draw(focus=false) {
    stopAudio();activePhrase=-1;
    updatePracticeTime(state.at < 8 || reviewIndex >= 0);
    const {at}=state, title=$('step-title'), actions=$('actions');
    $('feedback').textContent='';
    $('work').replaceChildren();actions.replaceChildren();$('player').hidden=true;
    $('exercise').hidden=false;
    if(reviewIndex>=0){
      title.textContent='Повторите одну фразу';$('position').textContent='Необязательное повторение';
      phraseCard(reviewIndex);
      actions.append(button('К итогам',()=>{reviewIndex=-1;draw(true);}),onward());
    } else if(at<5){
      title.textContent='Послушайте и повторите';$('position').textContent='Шаг 1 из 3 · Фраза '+(at+1)+' из 5';
      phraseCard(at);
      if(at)actions.append(button('Предыдущая фраза',()=>go(at-1)));
      actions.append(button(at===4?'Попробовать в ситуации':'Следующая фраза',()=>go(at+1),true));
    } else if(at<8) {
      title.textContent='Выберите фразу';$('position').textContent='Шаг 2 из 3 · Ситуация '+(at-4)+' из 3';
      question(at-5);
    } else {
      title.textContent='Подготовка завершена';$('position').textContent='Шаг 3 из 3 · Что дальше';

      $('work').append(make('p','Вы потренировались здороваться, представляться и вежливо отвечать. В первом уроке вас ждут слова, которые легко узнать, например telefon и taxi.'));
      actions.append(onward());
      if(state.review.length) {
        const list=make('div','');list.className='buttons';
        state.review.forEach(i=>{const b=button(phrases[i][0],()=>{reviewIndex=i;draw(true);});b.lang='hu';list.append(b);});
        $('work').append(make('p','Фразы для повторения:'),list);
      }
      actions.append(button('Повторить подготовку',()=>{state.review=[];go(0);}));
    }
    renderAnna();
    if(focus)title.focus();
  }
  draw();
})();
