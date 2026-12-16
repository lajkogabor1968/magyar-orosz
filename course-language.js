// The interface language is independent of the language of an exercise or its answer key.
(() => {
 'use strict';
 const key='magyarorosz.ui.language';
 function saved(){try{return localStorage.getItem(key)==='hu'?'hu':'ru'}catch{return 'ru'}}
 let lang=saved();
 const dict=new Map(`Уровень|Szint
Закрепить этот урок · 5 коротких заданий|A lecke gyakorlása · 5 rövid feladat
Открыто переводов|Megnézett fordítások
↻ Повторить карточки с начала|↻ Szókártyák elölről
Весь алфавит — 44 буквы · открыть для прослушивания|A teljes ábécé · 44 betű meghallgatása
Справочник урока: слова, примеры и выражения|A lecke szavai, példái és kifejezései
Открыть|Megnyitás
После слов: пять первых фраз|A szavak után az első öt mondat
Начать игру|Játék indítása
🐢 Медленно: выкл.|🐢 Lassítás kikapcsolva
🐢 Медленно: вкл.|🐢 Lassítás bekapcsolva
🔊 Прослушать ещё раз|🔊 Újrahallgatás
🎙️ Ответить голосом|🎙️ Szóbeli válasz
Если микрофон недоступен, напишите ответ:|Ha nincs mikrofonod, írd le a válaszod
Перед стартом: 3 полезные фразы (по желанию)|Kezdés előtt · 3 hasznos kifejezés
Ваша очередь. Ответьте по-венгерски.|Te következel. Válaszolj magyarul!
Выберите роль и начните диалог.|Válassz szerepet, majd indítsd el a párbeszédet!
Результаты диалогов B1–B2 и уроков A2 учитываются автоматически. Остальные занятия отмечайте вручную. Мы сохраняем отметки только в этом браузере. Открытие урока не считается завершением.|A B1–B2 párbeszédek és az A2 leckék eredményei automatikusan megjelennek. A többi állomás teljesítését te jelölheted. A jelöléseket ez a böngésző őrzi meg.
Это рекомендуемый маршрут из уже доступных материалов, а не весь курс.|Az útvonal a teljes tananyagból válogat.
Поговорить о планах|Beszélgetés a tervekről
Планы и настоящее время|Tervek és jelen idő
Найти новый адрес|Az új cím megkeresése
Куда? Где? Откуда?|Hová? Hol? Honnan?
Рассказать о вчерашнем дне|Mesélj a tegnapi napodról!
Основы прошедшего времени|A múlt idő alapjai
Понять собеседника|A beszélgetőtárs megértése
Аудирование: четыре ситуации|Hallásértés négy helyzetben
Разыграть бытовой диалог|Hétköznapi párbeszéd eljátszása
Знакомые жизненные ситуации|Ismerős élethelyzetek
Ответить в неожиданной ситуации|Válasz váratlan helyzetben
Новые бытовые ситуации · A2–B1|Új élethelyzetek · A2–B1
Договориться и объяснить|Egyeztetés és indoklás
Аудирование в реальных ситуациях|Hallásértés valós helyzetekben
Подготовить устный ответ|Szóbeli válasz előkészítése
Практика речи уровня B1|B1 beszédgyakorlás
Обсудить различия между поколениями|A nemzedékek közötti különbségek
Тематический урок|Tematikus lecke
Рассказать о досуге и спорте|Szabadidő és sport
Еда и отдых|Étkezés és pihenés
Обсудить здоровье|Beszélgetés az egészségről
Сравнить варианты жилья|Lakhatási lehetőségek összevetése
Дом и квартира|Ház és lakás
Обсудить технологии|Beszélgetés a technológiáról
Обсудить карьеру|Beszélgetés a pályaválasztásról
Рассказать об искусстве|Beszélgetés a művészetről
Музыка и литература|Zene és irodalom
Обсудить роль СМИ|A média szerepe
Общение и информация|Kommunikáció és tájékozódás
Спланировать поездку|Utazás megtervezése
Транспорт и путешествия|Közlekedés és utazás
Разобрать сложные предложения|Összetett mondatok elemzése
Разобрать аргументы в тексте|Érvek elemzése a szövegben
Чтение и обсуждение|Olvasás és megbeszélés
Сопоставить языковые конструкции|Nyelvi szerkezetek összehasonlítása
Контрастивная грамматика|Összehasonlító nyelvtan
5 вопросов · обычно несколько минут · без таймера. После ответа появится объяснение.|5 kérdés · néhány perc, időkorlát nélkül. A válasz után magyarázatot kapsz.
Прогресс этой тренировки сохраняется только в этом браузере.|Az eredményedet ez a böngésző menti.
Как ответить по-венгерски?|Hogyan válaszolnál magyarul?
Послушайте и выберите смысл реплики|Hallgasd meg, és válaszd ki a mondat jelentését!
Соберите ответ из фрагментов|Rakd össze a választ a részletekből!
Ещё пять заданий|Még öt feladat
Мой результат|Eredményem
▶ Послушать ответ|▶ Válasz meghallgatása
Показать слово|Szó megjelenítése
Без звука: прочитать|Elolvasom hang nélkül
Слушать медленнее|Lassú lejátszás
Следующий вопрос|Következő kérdés
← Вернуться к предыдущему этапу|← Vissza az előző lépéshez
← Вернуться к обучению|← Vissza a tanuláshoz
Грамматика венгерского языка|Magyar nyelvtan
Результат|Eredmény
Готово|Kész
Повторить сложное|A nehéz feladatok ismétlése
Назовите предмет, который вам показывают.|Nevezd meg a tárgyat, amit mutatnak neked.
📚 Маршрут A1 · 46 уроков|📚 A1 gyakorlóút · 46 lecke
Диалог · Аудирование и пять заданий|Párbeszéd · Hallásértés és öt feladat
10 диалогов · Чтение, аудирование, грамматика и самостоятельная речь|10 párbeszéd · Olvasás, hallásértés, nyelvtan és önálló beszéd
Обсудите планы на завтра и задайте собеседнику вопрос.|Beszélj a holnapi terveidről, majd kérdezz a társadtól.
Следующее слово →|Következő szó →
Проверить написание|Helyesírás ellenőrzése
Праздники, традиции и культура Венгрии →|Magyar ünnepek, hagyományok és kultúra →
Дополнительные материалы →|Kiegészítő anyagok →
Завершить|Befejezés
Нереальное условие в прошлом|Múlt idejű feltételes mód
Цель действия: hogy и повелительное наклонение|Célhatározói mellékmondat
Уступка и противопоставление|Megengedés és ellentét
Уровни|Szintek
Практика|Gyakorlás
Культура|Kultúra
Установить|Telepítés
← Назад к каталогу|← Vissza a katalógushoz
Венгерский с нуля|Magyarul az alapoktól
Венгерский язык|Magyar nyelv
⌕ Поиск по курсу и словарь|⌕ Tananyagkereső és szótár
Быстрый тест уровня · около 3 минут|Gyors szintfelmérő · kb. 3 perc
Карта маршрута и прогресс|Tanulási útvonal és haladás
Первые десять знакомых слов|Az első tíz ismerős szó
Общение и планы|Beszélgetés és tervek
Жильё и переезд|Lakás és költözés
Начать урок|Lecke indítása
Продолжить урок|Lecke folytatása
Открыть урок|Lecke megnyitása
Повторить ошибки|Hibás feladatok ismétlése
↻ Повторить этот диалог|↻ Párbeszéd újrapróbálása
Нет попыток|Még nem volt próba
Попытка сохраняется, даже если нет верных ответов. Диалог засчитывается в этом маршруте, когда все пять заданий решены верно. Остальные занятия отмечайте вручную. Данные остаются в этом браузере.|A próbát akkor is mentjük, ha nincs helyes válasz. A térképen a párbeszéd akkor lesz kész, ha mind az öt feladat sikerül. A többi állomás kézzel jelölhető. Az adat ebben a böngészőben marad.
Продолжить маршрут|Tanulás folytatása
Повторить маршрут|Útvonal ismétlése
5 заданий · За завершение +5 XP. Ошибки можно повторить.|5 feladat · Befejezéskor +5 XP. A hibák újra gyakorolhatók.
Цель на день|Napi cél
Практика с пояснениями преподавателя|Gyakorlás tanári magyarázattal
Другие занятия, тест уровня и культура|További foglalkozások, szintfelmérő és kultúra
Каталог материалов|Tananyagok
Что бесплатно и что входит в Премиум|Ingyenes és prémiumtartalmak
Основной курс A1–B2 открыт без регистрации.|Az A1–B2 alaptanfolyam regisztráció nélkül elérhető.
В бесплатном курсе прогресс хранится в этом браузере.|Az ingyenes tanfolyam haladását ez a böngésző menti.
Послушайте пять фраз и попробуйте их в простых ситуациях. Входной тест не нужен.|Hallgass meg öt kifejezést, és próbáld ki egyszerű helyzetekben. Nem kell belépőteszt.
Учебный аккаунт (по желанию)|Tanulói fiók (választható)
Учебный аккаунт и Премиум|Tanulói fiók és Prémium
Для основного курса аккаунт не нужен.|Az alaptanfolyamhoz nem szükséges fiók.
Продолжить без аккаунта →|Folytatás fiók nélkül →
Войти или зарегистрироваться (по желанию)|Belépés vagy regisztráció (választható)
На сегодня всё повторено.|Mára minden ismétléssel elkészültél.
Премиум · A1–B2|Prémium · A1–B2
Мой курс венгерского|Magyartanfolyamom
Преподаватель ·|Tanár ·
← Бесплатные уроки|← Ingyenes leckék
3 390 Ft в месяц · 24 990 Ft в год|Havi 3 390 Ft · Évi 24 990 Ft
Планируемые цены без НДС. Продажи пока не открыты.|Tervezett árak áfa nélkül. Az értékesítés még nem indult el.
Бесплатно|Ingyenes
Премиум|Prémium
· Основной курс A1–B2, открытые уроки и ежедневная практика.|· Az A1–B2 alaptanfolyam, a nyílt leckék és a napi gyakorlás.
· Дополнительные диалоги с переводом, упражнения, карточки и повторение ошибок.|· További párbeszédek fordítással, gyakorlatok, szókártyák és hibajavítás.
Войдите в учебный аккаунт или зарегистрируйтесь.|Lépj be a tanulói fiókodba, vagy regisztrálj.
Для регистрации придумайте отдельный пароль длиной не менее 12 символов.|A regisztrációhoz válassz külön, legalább 12 karakteres jelszót.
Электронная почта|E-mail-cím
Пароль|Jelszó
Войти|Belépés
Зарегистрироваться|Regisztráció
Забыли пароль?|Elfelejtetted a jelszavad?
Грамматика для русскоязычных|Nyelvtan orosz anyanyelvűeknek
Тема|Téma
Правило по-венгерски|Szabály magyarul
Проверьте себя|Ellenőrizd a tudásod!
Проверить|Ellenőrzés
Проверить ответ|Válasz ellenőrzése
Попробовать ещё раз|Újrapróbálás
Послушать|Meghallgatás
Перевод|Fordítás
Показать перевод|Fordítás megjelenítése
Скрыть перевод|Fordítás elrejtése
← Назад к курсу|← Vissza a tanfolyamhoz
← К курсу|← A tanfolyamhoz
← Назад|← Vissza
Далее →|Tovább →
Дальше →|Tovább →
Следующий вопрос →|Következő kérdés →
Следующий шаг|Következő lépés
Завершить урок|Lecke befejezése
Урок завершён|Lecke kész
✓ Завершено автоматически|✓ Automatikusan teljesítve
Открыть полный каталог материалов|A teljes tananyagtár megnyitása
⌂ Главная|⌂ Kezdőlap
Задание дня|Napi küldetés
Начать задание →|Küldetés indítása →
Продолжить задание →|Küldetés folytatása →
Отложить задание|Folytatás később
Как считается результат?|Hogyan számítjuk az eredményt?
Посмотреть результат →|Eredmény megtekintése →
▶ Послушать|▶ Meghallgatás
▶ Медленно|▶ Lassítva
Перевод вопроса|A kérdés fordítása
Показать текст|Szöveg megjelenítése
Уроки|Leckék
Диалог:|Párbeszéd
Диалоги|Párbeszédek
На слух|Hallás után
Выбрать урок и материалы|Lecke és tananyagok kiválasztása
Карточки|Szókártyák
Слова|Szavak
Грамматика|Nyelvtan
Разговор|Beszélgetés
Письмо|Írás
Мини-сочинение|Rövid fogalmazás
Проверка|Ellenőrzés
Проверьте понимание|Szövegértés ellenőrzése
Начать разговор|Beszélgetés indítása
Показать пример|Minta megjelenítése
Отправить ответ|Válasz beküldése
Продолжить →|Folytatás →
Остановить|Leállítás
Разговор по-венгерски|Beszélgetés magyarul
Ваша роль:|A szereped
Мини-словарь|Miniszótár
Показать ещё|Mutass többet
Материалы курса|Tanfolyami anyagok
Поиск материалов / Tananyagkereső|Tananyagkereső
★ Новые материалы / Új tananyagok|★ Új tananyagok
← Главная / Kezdőlap|← Kezdőlap
← К курсу / Vissza a tanfolyamhoz|← Vissza a tanfolyamhoz
📖 Чтение|📖 Olvasás
🎧 Аудирование|🎧 Hallás után
🔊 Слушать по-венгерски|🔊 Meghallgatom magyarul
🔊 Слушать|🔊 Felolvasás
■ Стоп|■ Leállítás
1. Выберите ответ по тексту|1. Szövegértés – válaszd ki!
2. Верно или неверно?|2. Igaz vagy hamis?
3. Дополните предложение|3. Egészítsd ki a mondatot!
4. Расставьте слова по порядку|4. Rakd helyes sorrendbe a szavakat!
5. Ответьте по-венгерски|5. Válaszolj magyarul!
Самопроверка. Этот ответ не оценивается. Сравните свой вариант с примером.|Önellenőrzés. A válasz nem kap pontot. Hasonlítsd össze a mintával.
Венгерская озвучка недоступна.|A magyar felolvasás nem érhető el.
Чтение фразы завершено.|A mondat felolvasása befejeződött.
Чтение фразы по-венгерски…|Mondat felolvasása magyarul…
Прослушайте диалог и выполните задания. Текст появится после проверки.|Hallgasd meg a párbeszédet, majd oldd meg a feladatokat! A szöveg az ellenőrzés után nyitható meg.
Показать пример ответа|Mintaválasz mutatása
Проверить ответы|Válaszok ellenőrzése
Начать заново|Újrakezdés
↶ Убрать последнее слово|↶ Utolsó szó visszavonása
📖 Показать текст диалога|📖 Párbeszéd szövegének megmutatása
Выбирайте слова по порядку. Последнее слово можно убрать.|Kattints a szavakra a helyes sorrendben. A visszavonás gombbal javíthatsz.
Самопроверка. Возможны разные правильные ответы. Сравните свой вариант с примером.|Önellenőrzés. Több jó válasz is lehetséges. Hasonlítsd össze a sajátodat a mintával.`.split('\n').map(line=>line.split('|')));
 for(const unit of window.A2Units||[])dict.set(unit.lesson.title,unit.hu);
 const huDialogues={
 B1:['Állásinterjú és munkatapasztalat','Albérleti feltételek','Panasz egy hibás termékre','Időpont és ügyintézés','Egészséges életmód','Online vagy személyesen?','Színházi program','A magyartanulás nehézségei','Élet Magyarországon','Közös munka és felelősség'],
 B2:['Távmunka vagy iroda?','Lakhatási költségek','A hiteles hírek felismerése','Környezettudatos közlekedés','Kulturális élmények','Fogyasztói panaszok','Átképzés és pályaváltás','Nyelvtanulási módszerek','Turizmus és helyi közösségek','Közös döntés és kompromisszum']
 };
 for(const [level,names] of Object.entries(window.CourseRoutes?.names||{}))names.forEach((v,i)=>dict.set(v,huDialogues[level][i]));
 const actions={'Начать':'Kezdés','Продолжить':'Folytatás','Повторить':'Ismétlés'};
 const patterns=[
  [/^Последний открытый урок: (\d+) · ([^·]+)(?: · блок (\d+) из (\d+))?$/,(_,n,stage,i,total)=>'Utoljára megnyitott lecke: '+n+' · '+(dict.get(stage.trim())||stage.trim())+(i?' · '+i+'/'+total+'. blokk':'')],
  [/^Карта диалогов · (\d+) из (\d+)/,'Párbeszédek · $1 / $2'],
  [/^Задание (\d+) \/ (\d+)/,'Feladat · $1 / $2'],
  [/^Уроки ([AB][12])$/,'$1 leckék'],
  [/^Карта диалогов · Попытки: (\d+\/\d+) · Без ошибок: (\d+\/\d+)/,'Párbeszédtérkép · Próbált: $1 · Hibátlan: $2'],
  [/^Попытки: (\d+\/\d+) · Без ошибок: (\d+\/\d+) · Лучшие баллы: (\d+)/,'Próbált: $1 · Hibátlan: $2 · Legjobb pontok: $3'],
  [/^Диалоги · Попытки: (\d+) · Без ошибок: (\d+)/,'Párbeszédek · Próbált: $1 · Hibátlan: $2'],
  [/^Завершено: (\d+) из (\d+) на маршруте (..) · Попытки: (\d+) · Без ошибок: (\d+)/,'$3 · Kész $1 / $2 · Próbált: $4 · Hibátlan: $5'],
  [/^В этом диалоге заданий на повторение: (\d+)/,'Ebben a párbeszédben ismétlendő feladat: $1'],
  [/^Заданий на повторение: (\d+)/,'Ismétlendő feladat: $1'],
  [/^Попытка · (\d\/5)/,'Próba · $1'],
  [/^Без ошибок · (\d\/5)/,'Hibátlan · $1'],
  [/^Пройдено диалогов: (\d+)\/(\d+) · Баллы: (\d+) \(лучшие результаты\)/,'Párbeszédek · $1 / $2 · Pontszám $3 (legjobb eredmények)'],
  [/^Урок (\d+) из (\d+)/,'$1. lecke / $2'],
  [/^Пройдено уроков: (\d+) из (\d+)/,'Elvégzett leckék · $1 / $2'],
  [/^Сегодня: (\d+) \/ (\d+) мин · Дней подряд: (\d+)/,'Ma $1 / $2 perc · Sorozat $3 nap'],
  [/^Повторить сегодня/,'Mai ismétlés'],[/^Повторить задания/,'Feladatok ismétlése'],[/^Повторить грамматику/,'Nyelvtani feladatok ismétlése'],
  [/^🎯 Задание дня/,'🎯 Napi küldetés'],[/^Премиум (?=[AB])/,'Prémium '],
  [/^Все занятия/,'Minden tananyag'],[/^Карта уроков/,'Lecketérkép'],[/Карта курса/,'Tanulási útvonal'],
  [/^← К курсу/,'← A tanfolyamhoz'],[/^← Назад/,'← Vissza'],
  [/^← (\w\d) · К меню .*/,'← $1 · Vissza a menühöz'],
  [/^([AB][12]) · Материалы \/ Tananyagok/,'$1 · Tananyagok'],
  [/^([AB][12]) · Диалоги на венгерском/,'$1 · Magyar párbeszédek'],
  [/^Завершено: (\d+) из (\d+) на маршруте (..)/,'$3 · Kész $1 / $2'],
  [/^Пройдено тем:/,'Elvégzett témák ·'],[/^Шаг (\d+) из (\d+)/,'$1. lépés / $2'],
  [/^Этап (\d+) из (\d+)/,'$1. lépés / $2'],[/^(\d+) мин$/,'$1 perc']
 ];
 const bar=document.createElement('div');
 bar.id='courseLanguage';bar.setAttribute('role','group');bar.setAttribute('aria-label','Язык меню / Menü nyelve');
 const style=document.createElement('style');
 style.textContent=`#courseLanguage{display:flex;justify-content:flex-end;align-items:center;gap:4px;padding:7px 14px;max-width:1080px;margin:auto;box-sizing:border-box}
 #courseLanguage button{cursor:pointer;min-height:40px;min-width:50px;width:auto;box-sizing:border-box;border:1px solid #679885;background:white;color:#11463e;border-radius:12px;padding:6px 12px;margin:0;font:700 15px system-ui}
 #courseLanguage button[aria-pressed=true]{color:white;background:#125748}
 #courseLanguage button:focus-visible{outline:3px solid #ba6200}
 html[lang=hu] .level-directory-links small[lang=hu],html[lang=hu] .level-directory-grid summary small{order:-1;font-weight:800;font-size:1rem}
 html[lang=hu] .level-directory-links strong,html[lang=hu] .level-directory-grid summary strong{font-size:.88rem;font-weight:500}
 html[lang=hu] #kultura a span[lang=hu]{order:-1}`;
 document.head.append(style);
 for(const code of ['ru','hu']){
  const b=document.createElement('button');b.type='button';b.lang=code;b.textContent=code.toUpperCase();
  b.title=code==='ru'?'Русский':'Magyar';
  b.onclick=()=>{try{localStorage.setItem(key,code)}catch{}apply(code)};
  bar.append(b);
 }
 document.body.prepend(bar);
 // Only transform known controls. Never translate editable text, choices or prompts.
 const original=new WeakMap();
 function translate(n){
  const el=n.parentElement;
  if(!el||el.closest(".dtm-dialogue-label")||!n.data.trim()||el.matches('option:not([value])')||el.closest('script,style,textarea,[contenteditable],.integrated-answer,.options,.choices,.dialogue-source,.dialogue-translation p,#actions,#courseLanguage,#quizOptions,#sentenceOptions,#listeningOptions,#conversationOptions,#orderWords,#orderChosen,#courseReview form'))return;
  const prev=original.get(n),src=prev?.out===n.data?prev.src:n.data;
  const label=src.trim();
  let out=src;
  if(lang==='hu'){
   let value=dict.get(label);
   const action=label.match(/^(Начать|Продолжить|Повторить): (.+)$/);
   if(action)value=actions[action[1]]+' · '+(dict.get(action[2])||action[2]);
   if(!value)for(const [re,to] of patterns)if(re.test(label)){value=label.replace(re,to);break}
   if(value)out=src.replace(label,value);
  }
  if(out!==n.data){original.set(n,{src,out});n.data=out;}
 }
 function visit(root){
  if(root.nodeType===3)return translate(root);
  if(root.nodeType!==1)return;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(walker.nextNode())translate(walker.currentNode);
 }
 function apply(code){
  lang=code;document.documentElement.lang=lang;
  for(const b of bar.children)b.setAttribute('aria-pressed',String(b.lang===lang));
  for(const el of document.querySelectorAll('#landingScreen,#premiumOverview'))el.lang=lang;
  visit(document.body);
 }
 apply(lang);
 new MutationObserver(changes=>{
  for(const change of changes){
   if(change.type==='characterData')translate(change.target);
   else for(const n of change.addedNodes)visit(n);
  }
 }).observe(document.body,{childList:true,subtree:true,characterData:true});
 window.addEventListener('storage',e=>{if(e.key===key)apply(saved())});
 window.addEventListener('pageshow',e=>{if(e.persisted)apply(saved())});
})();
