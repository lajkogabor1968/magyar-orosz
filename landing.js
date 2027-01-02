(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const screen = $('landingScreen');
  const menu = $('landingLevelMenu');
  const start = $('landingStart');
  const picker = $('landingChooseLesson');
  const catalog = $('courseCatalog');
  const a1Map = $('a1RouteMap');
  const selected = () => menu.querySelector('input:checked').value;
  const activeLevel = () => document.querySelector('.welcome .level.active')?.dataset.level;
  const summaries = {
    A2: ['Обсудите планы на завтра и задайте собеседнику вопрос.', 'Объясните, куда переезжаете и где находится новый дом.', 'Расскажите, что делали вчера и что делаете сегодня.'],
    B1: 'Пройдите собеседование, обсудите условия аренды и запишитесь на приём.',
    B2: 'Обоснуйте выбор между офисом и удалённой работой или предложите решение спора.'
  };
  let recommendedIndex, recommendRecall = false;
  const invite = $('homeConversation');
  // A1 learners can try the recommended everyday situation without opening the catalogue.
  const quickPractice = document.createElement('section');
  quickPractice.className = 'a1-quick-practice';
  quickPractice.hidden = true;
  quickPractice.setAttribute('aria-labelledby', 'a1QuickPracticeTitle');
  const quickTitle = document.createElement('h3');
  quickTitle.id = 'a1QuickPracticeTitle';
  const quickGoal = document.createElement('p');
  const quickStart = document.createElement('button');
  quickStart.type = 'button';
  quickStart.className = 'secondary';
  quickStart.setAttribute('aria-haspopup', 'dialog');
  quickPractice.append(quickTitle, quickGoal, quickStart);
  $('homeProgress').closest('.course-next').append(quickPractice);
  const dailyMission = document.createElement('div');
  dailyMission.className = 'a1-daily-mission-entry';
  dailyMission.hidden = true;
  const dailyLink = document.createElement('a');
  dailyLink.href = 'a1-mission.html';
  dailyLink.textContent = '🎯 Задание дня';
  const dailyHint = document.createElement('p');
  dailyHint.textContent = '5 вопросов в бытовой ситуации. Ошибки можно разобрать сразу.';
  const coursePath = document.createElement('a');
  coursePath.href = 'a1-lesson-practice.html';
  coursePath.textContent = '📚 Маршрут A1 · 46 уроков';
  coursePath.style.marginInlineEnd = '.55rem';
  coursePath.style.marginBottom = '.45rem';
  dailyMission.append(coursePath, dailyLink, dailyHint);
  $('landingExtras').append(dailyMission,quickPractice);
  dailyMission.prepend(dailyLink);
  const description = document.createElement('span');
  description.style.cssText = 'display:block;line-height:1.45;font-size:.95rem;font-weight:500';
  $('homeConversationAction').before(description);
  const layout = document.createElement('style');
  layout.textContent = '.course-deck{grid-template-columns:minmax(0,1fr)} #homeConversation:not([hidden]){align-self:start;display:flex;flex-direction:column;align-items:flex-start;gap:.65rem;padding:1.25rem} #homeConversation .conversation-invite-action{margin-top:0;padding:.65rem .9rem;background:#164b40;color:white;border-radius:.7rem} #homeConversationQuestion{max-width:100%} .a1-quick-practice:not([hidden]){display:grid;justify-items:start;gap:.45rem;margin-top:1rem;padding-top:1rem;border-top:1px solid currentColor}.a1-quick-practice h3,.a1-quick-practice p{margin:0}.a1-quick-practice h3{line-height:1.35;font-size:1.05rem}.a1-quick-practice button{min-height:44px;text-align:left}.a1-daily-mission-entry:not([hidden]){margin:.65rem 0 .85rem}.a1-daily-mission-entry a{display:inline-flex;align-items:center;min-height:44px;padding:.35rem .7rem;border:1px solid currentColor;border-radius:.65rem;color:inherit;font-weight:700}.a1-daily-mission-entry p{margin:.35rem 0 0;font-size:.95rem}';
  document.head.append(layout);

  function showApp() {
    const level = selected();
    if (activeLevel() !== level) document.querySelector('.welcome .level[data-level="' + level + '"]').click();
    screen.hidden = true;
    document.documentElement.classList.remove('landing-mode');
    window.scrollTo(0, 0);
  }
  function enterLesson(index,guided=false) {
    showApp();
    if(guided)window.TanuloWorkbook.openGuided(index);
    else window.TanuloWorkbook.openLesson(index);
  }
  StudyHabit.mount($('homeHabit'));
  StudyHabit.track(() => screen.hidden);
  function reviewSummary(level) {
    const list = $('reviewLinks');
    list.replaceChildren();
    const add = (count, label, href) => {
      if (!count) return;
      const link = document.createElement('a');
      link.textContent = label + ' · ' + count;
      link.href = href; list.append(link);
    };
    const plan = window.TanmuhelyDailyPlan?.current();
    const words = plan?.stats.due || 0;
    const grammar = window.TanmuhelyA1DailyPlan?.summary().grammarDue || 0;
    const clinic = StudyHabit.due('clinic:').length;
    const pending = window.CourseReview.links(list,refreshLanding);
    add(words,'Слова A1','a1-szokincs-trener.html?mode=review');
    add(grammar,'Правила A1','a1-grammar-review.html?mode=due');
    add(clinic,'Грамматическая практика','kontrasztiv-nyelvtan.html?review=1');
    $('reviewLabel').textContent = 'Повторить сегодня · ' + (words + grammar + clinic + pending);
    if (!list.childElementCount) list.textContent = 'На сегодня всё повторено.';
    $('clinicLink').href = 'kontrasztiv-nyelvtan.html?level=' + level;
    StudyHabit.redraw();
  }
  let startWithAnna=false,startWithA2=false;
  function refreshLanding() {
    const level = selected();
    const regular = window.TanuloWorkbook.overview(level);
    const course = window.TanuloWorkbook.guidedOverview(level) || regular;
    reviewSummary(level);
    $('openCourseMap').hidden=false;
    $('homeOptionalAccount').href='billing-account.html?level='+level;
    const lastOpened=$('recentOpenedA1');
    lastOpened.hidden=!(level==='A1'&&regular?.started&&course&&regular.index!==course.index);
    if(!lastOpened.hidden){
      lastOpened.href='index.html?level=A1&a1lesson='+(regular.index+1);
      lastOpened.textContent='Последний открытый урок: '+(regular.index+1)+' · '+regular.stageName;
    }
    const zero = $('zeroStartCard');
    let prepared=0;
    try{prepared=JSON.parse(localStorage.getItem('magyarorosz.zero-start.v1'))?.at||0;}catch{}
    startWithAnna=level==='A1'&&prepared<8&&!regular?.started&&!regular?.lessons.some(lesson=>lesson.completed);
    startWithA2=level==='A1'&&!!course?.complete;
    $('homeRepeatA1').hidden=!startWithA2;
    if(zero){
      zero.hidden=level!=='A1'||startWithAnna;
      $('zeroStartLink').textContent=prepared===8?'Повторить первые фразы':prepared>0?'Продолжить с Анной':'Начать с нуля · 5 минут';
    }
    $('landingTitle').textContent = level === 'A1' ? 'Венгерский с нуля' : 'Венгерский язык';
    $('homeProgress').hidden = false;
    const recommendation = level === 'A1' && window.TanmuhelyConversation.recommendation(course.index);
    $('homeConversation').hidden = true;
    quickPractice.hidden = true;
    dailyMission.hidden=false;

    dailyLink.href='a1-mission.html?'+(level!=='A1'?'level='+level+'&':'')+'start=1';
    dailyLink.textContent='Пять минут сегодня · '+level;
    dailyHint.textContent='Одна ситуация, пять заданий и объяснение после каждого ответа.';
    coursePath.hidden=level!=='A1';
    if(level==='A1'&&course){coursePath.href='a1-lesson-practice.html?lesson='+(course.index+1);coursePath.textContent='Короткая практика · 5 заданий к текущему уроку';}
    if (course) {
      const { index, started, stageName, lessons } = course;
      const completed = lessons.filter(lesson => lesson.completed).length;
      $('homeLessonPosition').textContent = 'Урок ' + (index + 1) + ' из ' + lessons.length + (started ? ' · ' + stageName : '');
      $('homeLessonTitle').textContent = lessons[index].title;
      $('homeLessonGoal').textContent = level === 'A1' ? window.TanmuhelyA1Conversations[index]?.goal ?? '' : summaries.A2[index] ?? window.A2Units[index-3]?.lesson.goal ?? '';
      start.textContent = course.complete ? 'Повторить' : 'Продолжить';
      if(startWithAnna){
        start.textContent=prepared>0?'Продолжить с Анной':'Начать с нуля · 5 минут';
        $('homeLessonPosition').textContent='Первый шаг · около 5 минут';
        $('homeLessonTitle').textContent='Первые фразы с Анной';
        $('homeLessonGoal').textContent='Послушайте пять фраз и попробуйте их в простых ситуациях. Входной тест не нужен.';
        $('homeProgress').hidden=true;
      }
      picker.textContent = level==='A1'?'Свободная практика A1':'Карта уроков '+level;
      picker.setAttribute('aria-haspopup', 'dialog');
      $('homeProgressBar').max = lessons.length;
      $('homeProgressBar').value = completed;
      $('homeProgressLabel').textContent = (startWithA2?'A1 · ':'')+'Пройдено уроков: ' + completed + ' из ' + lessons.length;
      $('homeProgressPercent').textContent = Math.round(100 * completed / lessons.length) + '%';
      if(startWithA2){
        const a2=window.TanuloWorkbook.guidedOverview('A2')||window.TanuloWorkbook.overview('A2');
        if(a2){
          start.textContent=a2.complete?'Повторить A2 →':a2.started?'Продолжить A2 →':'Начать A2 →';
          $('homeLessonPosition').textContent='A2 · Урок '+(a2.index+1)+' из '+a2.lessons.length+(a2.started?' · '+a2.stageName:'');
          $('homeLessonTitle').textContent=a2.lessons[a2.index].title;
          $('homeLessonGoal').textContent='Анна: 1. '+(a2.started?'Продолжите A2 с сохранённого этапа.':'Откройте первый урок A2.')+' 2. Повторите трудные слова. 3. Выполните следующий шаг в своём темпе. Это рекомендация; можно вернуться к A1.';
        }
      }
    } else {
      const {rows,state,next:suggested,attempted,flawless}=CourseRoutes.read(level);
      const guided=CourseRoutes.guidedDialogues(level);
      const next=guided.complete?suggested:rows[guided.first];
      const n=rows.indexOf(next)+1, done=state.done.length;
      $('homeLessonPosition').textContent=guided.complete?'Урок '+n+' из '+rows.length+' · '+level:'Диалог '+n+' из '+guided.total+' · учебный маршрут '+level;
      $('homeLessonTitle').textContent=next[1];
      $('homeLessonGoal').textContent=guided.complete?next[2]:'Прочитайте или прослушайте диалог. Решите 5 из 5 заданий, чтобы продолжить.';
      $('homeProgressBar').max=rows.length;
      $('homeProgressBar').value=done;
      $('homeProgressLabel').textContent='Завершено: '+done+' из '+rows.length+' на маршруте '+level+' · Попытки: '+attempted+' · Без ошибок: '+flawless;
      $('homeProgressPercent').textContent=Math.round(100*done/rows.length)+'%';
      start.textContent=done===rows.length?'Повторить':'Продолжить';
      picker.textContent='Карта уроков '+level;
      picker.removeAttribute('aria-haspopup');
    }
    if (recommendation) {
      const {index, scene, state} = recommendation;
      const unfinished = state.phase === 'reply' || state.phase === 'write' || (!state.completed && state.assisted);
      const recall = !unfinished && window.TanmuhelyRecall.recommendation(course.index, window.TanmuhelyConversation.progress());
      recommendRecall = !!recall;
      recommendedIndex = recall ? recall.index : index;
      quickTitle.textContent = 'Практика по желанию: ' + (recall ? recall.scene.title : scene.title);
      quickGoal.textContent = recall
        ? 'Вспомните и напишите фразу по-венгерски. Если трудно, откройте подсказку.'
        : state.phase === 'write'
          ? 'Дополните одну венгерскую фразу. Можно открыть подсказку.'
          : 'Посмотрите пример, выберите реплику и дополните фразу. Перевод можно открыть.';
      quickStart.textContent = recall
        ? (recall.kind === 'resume' ? 'Продолжить ответ' : 'Вспомнить фразу')
        : (unfinished ? 'Продолжить диалог' : state.completed ? 'Повторить диалог' : 'Попробовать диалог');
      quickPractice.hidden = false;
      $('homeConversationTitle').textContent = recall ? recall.scene.title : scene.title;
      $('homeConversationQuestion').hidden = !!recall;
      if (recall) {
        description.textContent = 'Вспомните и напишите венгерскую фразу без образца.';
        $('homeConversationKind').textContent = recall.kind === 'due' ? 'Повторение на сегодня' : 'Фраза по памяти';
        $('homeConversationAction').textContent = recall.kind === 'resume' ? 'Продолжить ответ' : 'Составить фразу';
      } else {
        $('homeConversationKind').textContent = state.review ? 'К повторению' : 'Короткая практика';
        $('homeConversationQuestion').textContent = scene.question;
        description.textContent = state.phase === 'write' ? 'Дополните венгерскую фразу и проверьте ответ.' : scene.goal + ' Выберите ответ, затем дополните фразу.';
        $('homeConversationAction').textContent = unfinished ? 'Продолжить диалог' : state.completed ? 'Повторить диалог' : 'Разыграть диалог';
      }
    }
  }
  const listenButton = document.createElement('button');
  listenButton.type = 'button';
  listenButton.className = 'practice-secondary';
  listenButton.textContent = '🔊 Прослушать вопрос';
  $('conversationQuestion').after(listenButton);
  const audioStatus = document.createElement('p');
  audioStatus.setAttribute('role','status');
  listenButton.after(audioStatus);
  listenButton.onclick = () => {
    audioStatus.textContent = '';
    const utterance = {text:$('conversationQuestion').textContent,lang:'hu-HU',rate:1,onerror:()=>{audioStatus.textContent='Не удалось воспроизвести звук.';}};
    if (!window.TanuloTTS?.speak(utterance)) audioStatus.textContent = 'Звук недоступен на этом устройстве.';
  };
  $('conversationDialog').addEventListener('close', () => { window.TanuloTTS?.cancel(); audioStatus.textContent = ''; });
  function launchConversation(index) {
    window.TanmuhelyConversation.open(index, () => enterLesson(index));
  }
  function renderCatalog() {
    const level = selected();
    const regular = window.TanuloWorkbook.overview(level);
    const course = window.TanuloWorkbook.guidedOverview(level) || regular;
    const kind = level === 'A1' ? $('catalogMode').querySelector('input:checked').value : 'lessons';
    const conversations = kind === 'scenes', listening = kind === 'listening';
    const progress = conversations ? window.TanmuhelyConversation.progress() : null;
    const scores = listening ? window.TanmuhelyListening.progress() : null;
    const items = listening ? window.TanmuhelyListening.items : conversations ? window.TanmuhelyA1Conversations : course.lessons;
    let currentIndex = conversations ? recommendedIndex : course.index;
    if (listening) {
      currentIndex = items.findIndex(item => item.id === window.TanmuhelyA1Conversations[course.index]?.id);
      if (currentIndex < 0) currentIndex = Math.max(0, items.findIndex(item => scores[item.id]?.best !== item.questions.length));
    }
    invite.hidden = level !== 'A1' || listening || !recommendRecall;
    $('courseCatalogTitle').textContent = (listening ? 'Аудирование ' : conversations ? 'Диалоги ' : 'Уроки ') + level;
    const list = $('courseCatalogList');
    list.replaceChildren();
    for (const [index, item] of items.entries()) {
      const row = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      const number = document.createElement('span');
      number.className = 'course-list-number';
      number.textContent = String(index + 1);
      const title = document.createElement('span');
      title.textContent = item.title;
      button.append(number, title);
      const isCurrent = index === currentIndex;
      if (isCurrent) button.setAttribute('aria-current', 'step');
      let label = '';
      if (listening) {
        const score = scores[item.id];
        if (score) label = score.listened ? 'На слух: ' + score.best + '/' + item.questions.length : 'С текстом';
      } else if (conversations) {
        const state = progress[index];
        if (['reply','write'].includes(state.phase)) label = 'Продолжить';
        else if (state.review) label = 'К повторению';
        else if (state.completed) label = '✓ Пройден';
      } else if (item.completed) label = '✓ Пройден';
      else if (isCurrent) label = 'Ваш урок';
      if (label) {
        const status = document.createElement('small');
        status.textContent = label;
        button.append(status);
      }
      button.onclick = () => {
        catalog.close();
        if (listening) {
          const lessonIndex = window.TanmuhelyA1Conversations.findIndex(scene => scene.id === item.id);
          window.TanmuhelyListening.open(item.id, () => enterLesson(lessonIndex));
        } else if (conversations) launchConversation(index);
        else enterLesson(index);
      };
      row.append(button);
      list.append(row);
    }
  }
  function openCatalog(conversations = false) {
    const level = selected();
    if (!window.TanuloWorkbook.overview(level)) {
      location.assign('tanulasi-terkep.html?level='+level);
      return;
    }
    $('catalogMode').hidden = level !== 'A1';
    $('catalogMode').querySelector(conversations ? '[value="scenes"]' : '[value="lessons"]').checked = true;
    renderCatalog();
    catalog.showModal();
    const current = $('courseCatalogList').querySelector('[aria-current="step"]');
    current?.focus({preventScroll:true});
    current?.scrollIntoView({block:'nearest'});
  }
  function showA1Map(){
    const course=window.TanuloWorkbook.guidedOverview('A1');
    if(!course)return;
    const total=course.lessons.length,n=course.complete?0:course.index;
    const currentLesson=course.lessons[n];
    const guided=index=>'./?level=A1&a1lesson='+(index+1)+'&guided=1';
    const progress=$('a1RouteMeter'),action=$('a1RouteContinue'),steps=$('a1RouteLessons');
    const label='Пройдено по маршруту: '+course.frontier+' из '+total+' уроков';
    $('a1RouteTitle').textContent='Маршрут A1 · '+total+' уроков';
    $('a1RouteStatus').textContent=label;
    progress.max=total;progress.value=course.frontier;progress.setAttribute('aria-valuetext',label);
    $('a1RouteNext').textContent=startWithAnna
      ? 'Первый шаг: пять фраз с Анной. Тест и регистрация не нужны.'
      : course.complete?'Маршрут завершён. Можно повторить любой урок.':'Следующий шаг: урок '+(n+1)+' из '+total+' · '+currentLesson.title+'.';
    action.href=startWithAnna?'kezdes.html':guided(n);
    action.textContent=startWithAnna?start.textContent:course.complete?'Повторить первый урок':'Продолжить: '+currentLesson.title;
    steps.replaceChildren();
    course.lessons.forEach((lesson,i)=>{
      const row=document.createElement('li'),open=i<=course.frontier,heading=document.createElement(open?'a':'span');
      row.style.marginBottom='.45rem';heading.textContent=lesson.title;
      if(open){
        heading.href=guided(i);
        heading.style.cssText='display:inline-flex;align-items:center;min-height:44px;font-weight:650';
        heading.setAttribute('aria-label','Урок '+(i+1)+': '+lesson.title);
      }
      if(!course.complete&&i===n)heading.setAttribute('aria-current','step');
      const status=i<course.frontier?'Пройдено':!open?'Закрыто до проверки предыдущего урока':startWithAnna?'Первый урок после подготовки':'Ваш следующий урок';
      const badge=document.createElement('small');badge.style.display='block';badge.textContent=status;
      row.append(heading,badge);steps.append(row);
    });
    $('a1RouteAll').open=false;
    $('a1RouteAll').querySelector('summary').textContent='Показать '+total+' уроков';
    if(!a1Map.open)a1Map.showModal();
    $('a1RouteTitle').focus({preventScroll:true});
  }
  $('openCourseMap').addEventListener('click',e=>{
    if(selected()!=='A1'||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||!a1Map.showModal)return;
    e.preventDefault();showA1Map();
  });
  a1Map.querySelector('.dialog-close').onclick=()=>a1Map.close();
  $('a1RouteFree').onclick=()=>{a1Map.close();openCatalog();};
  a1Map.addEventListener('close',()=>{
    const url=new URL(location.href);
    if(url.searchParams.get('map')==='1'){url.searchParams.delete('map');history.replaceState(history.state,'',url);}
  });
  $('catalogMode').addEventListener('change', renderCatalog);
  $('conversationBrowse').onclick = () => {
    $('conversationDialog').close();
    openCatalog(true);
  };
  start.addEventListener('click', () => {
    const level=selected();
    if(startWithAnna){location.assign('kezdes.html');return;}
    if(startWithA2&&level==='A1'){
      const a2=window.TanuloWorkbook.guidedOverview('A2')||window.TanuloWorkbook.overview('A2');
      if(a2){location.assign('index.html?level=A2&lesson='+(a2.index+1)+'&guided=1');return;}
    }
    if(window.TanuloWorkbook.overview(level))return enterLesson(undefined,true);
    const guided=CourseRoutes.guidedDialogues(level);
    if(!guided.complete){location.assign(guided.href(guided.first));return;}
    const {key,state,next}=CourseRoutes.read(level);
    try{CourseRoutes.write(key,{...state,last:next[0]})}catch{}
    location.assign(next[3]);
  });
  $('homeRepeatA1').addEventListener('click',()=>{if(selected()==='A1')enterLesson(undefined,true);});
  picker.addEventListener('click', () => openCatalog());
  catalog.querySelector('.dialog-close').onclick = () => catalog.close();
  function launchRecommended() {
    if (selected() !== 'A1' || !Number.isInteger(recommendedIndex)) return;
    if (catalog.open) catalog.close();
    const index = recommendedIndex;
    if (recommendRecall) window.TanmuhelyRecall.open(index, () => enterLesson(index));
    else launchConversation(index);
  }
  $('homeConversation').onclick = launchRecommended;
  quickStart.onclick = launchRecommended;
  for (const [id,param] of [['conversationDialog','scene'],['a1RecallDialog','recall'],['a1ListeningDialog','listen']]) {
    $(id).addEventListener('close', () => {
      if (!screen.hidden) refreshLanding();
      const url = new URL(location.href);
      if (url.searchParams.has(param)) {
        url.searchParams.delete(param);
        history.replaceState(history.state, '', url);
      }
    });
  }
  menu.addEventListener('change', refreshLanding);
  const home = document.createElement('button');
  home.type = 'button';
  home.className = 'secondary landing-back';
  home.textContent = '⌂ Главная';
  home.setAttribute('aria-label', 'Вернуться на главную страницу');
  home.onclick = () => {
    const url = new URL(location.href);
    const levelParam=url.searchParams.get('level');
    const lessonParam=levelParam==='A1'?'a1lesson':levelParam==='A2'?'lesson':null;
    if (lessonParam&&url.searchParams.has(lessonParam)) {
      url.searchParams.delete(lessonParam);
      url.searchParams.delete('guided');
      history.replaceState(history.state, '', url);
    }
    const radio = menu.querySelector('input[value="' + activeLevel() + '"]');
    if (radio) radio.checked = true;
    refreshLanding();
    screen.hidden = false;
    document.documentElement.classList.add('landing-mode');
    window.scrollTo(0, 0);
    $('landingTitle').focus();
  };
  document.querySelector('.masthead .headrow').append(home);
  const initial = menu.querySelector('input[value="' + activeLevel() + '"]');
  if (initial) initial.checked = true;
  const params = new URLSearchParams(location.search);
  const lessonParam=params.get('a1lesson');
  const a1DeepLink=params.get('level')==='A1'&&params.get('review')!=='1'&&/^[1-9]\d?$/.test(lessonParam||'')?Number(lessonParam):0;

  if (location.hash === '#tanulas' || params.get('open') === 'app' || params.get('review') === '1') showApp();
  document.addEventListener('DOMContentLoaded', () => {
    const known=window.TanuloWorkbook.overview('A1')?.lessons.length||0;
    const a2Lesson=params.get('level')==='A2'&&/^[1-9]\\d?$/.test(params.get('lesson')||'')?Number(params.get('lesson')):0;
    if(a2Lesson>=1&&a2Lesson<=(window.TanuloWorkbook.overview('A2')?.lessons.length||0)){
      menu.querySelector('input[value="A2"]').checked=true;enterLesson(a2Lesson-1,params.get('guided')==='1');refreshLanding();return;
    }
    if(a1DeepLink>=1&&a1DeepLink<=known){
      const radio=menu.querySelector('input[value="A1"]');
      if(radio){radio.checked=true;enterLesson(a1DeepLink-1,params.get('guided')==='1');refreshLanding();return;}
    }
    for (const type of ['listen','recall','scene']) {
      const id = params.get(type);
      if (!id || screen.hidden) continue;
      const index = window.TanmuhelyA1Conversations.findIndex(scene => scene.id === id);
      if (index < 0) continue;
      menu.querySelector('input[value="A1"]').checked = true;
      if (type === 'listen') window.TanmuhelyListening.open(id, () => enterLesson(index));
      else if (type === 'recall') window.TanmuhelyRecall.open(index, () => enterLesson(index));
      else launchConversation(index);
      break;
    }
    refreshLanding();
    if(params.get('level')==='A1'&&params.get('map')==='1'&&!screen.hidden)showA1Map();
  });
  window.addEventListener('pageshow', refreshLanding);
  window.addEventListener('storage', () => { if (!screen.hidden) refreshLanding(); });
})();
