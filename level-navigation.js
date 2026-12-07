/* Shared level-specific navigation. Existing lesson data, scores and permissions are unchanged. */
(() => {
'use strict';
const $=id=>document.getElementById(id);
const levels=['A1','A2','B1','B2'];
const home=$('landingScreen'),hub=$('studyHub'),radio=$('landingLevelMenu');
if(!home||!hub||!radio)return;
const cats=[
 ['lessons','📘','Уроки курса','Tanfolyami leckék'],
 ['vocab','🗂','Словарный запас','Szókincs'],
 ['grammar','✏️','Грамматика','Nyelvtan'],
 ['read','📖','Чтение','Olvasás és szövegértés'],
 ['listen','🎧','Аудирование','Hallásértés'],
 ['speak','💬','Говорение и диалоги','Beszéd és párbeszédek'],
 ['write','📝','Письмо','Írás'],
 ['practice','🎯','Практика и игры','Gyakorlás és játékok'],
 ['exams','🏅','Экзамены','Vizsgaközpont'],
 ['progress','📊','Мой прогресс','Haladás és eredmények']
];
const entry=(ru,hu,target,keywords='')=>({ru,hu,target,keywords});
const recent=l=>[
 ...(l==='A1'||l==='A2'?[entry('Тематическое чтение и практика','Új tematikus olvasmányok','a1-a2-tematikus-olvasmanyok.html?level='+l,'ismerkedés család vásárlás munka napirend знакомство семья покупки работа'),entry('Венгерские традиции','Magyar szokások','magyar-szokasok.html?level='+l,'újév húsvét karácsony ünnepek праздники'),entry('Адвент в Венгрии','Advent Magyarországon','advent.html?level='+l,'karácsony рождество')]:[]),
 ...(l==='A1'?[entry('Живой венгерский: новые диалоги A1','Új életszerű párbeszédek A1','elo-magyar-a1-parbeszedek.html','állatorvos kutya bolt vásárlás ajándék csomag ветеринар собака магазин подарки посылка')]:l==='A2'||l==='B1'?[entry('Живой венгерский: диалоги A2–B1','Életszerű párbeszédek A2–B1','elo-magyar-parbeszedek.html','állatorvos kutya vásárlás ajándék csomag ветеринар собака покупки подарки посылка'),entry('Новые жизненные ситуации A2–B1','Új élethelyzetek A2–B1','a2-b1-uj-helyzetek.html')]:[]),
 ...(l==='B2'?[entry('Тексты B2','B2 olvasmányok','b2-olvasmanyok.html'),entry('Курс B2','B2 tanfolyam','b2-tanfolyam.html')]:[])
];
const catalog=l=>{
 const f=l.toLowerCase(),begin=l==='A1'||l==='A2',a=l==='A1',mid=l==='A2'||l==='B1';
 return {
 lessons:[entry(begin?'Все уроки по порядку':'Диалоги по темам',begin?'Összes vezetett lecke':'Tematikus párbeszédek',begin?'@catalog':f+'.html'),entry('Материалы курса','Tanfolyami gyakorlók','tanfolyami.html?level='+l),...(begin?[entry('Продолжить обучение','Tanulás folytatása','@lessonsPrimary')]:[])],
 vocab:[entry('Полный словарь уровня','A szint teljes szótára','@navFullWords'),entry('Карточки','Szókártyák','@view:cards'),entry('Тест по словам','Szókincsteszt','@view:quiz'),...(a?[entry('Словарный тренажёр','Szókincstréner','a1-szokincs-trener.html'),entry('Полный маршрут: по 5 слов','Teljes szókincstanulási út','a1-szokincs-trener.html?mode=route')]:[])],
 grammar:[...(begin?[entry('Учебник грамматики','Nyelvtani tankönyv','nyelvtan.html?level='+l)]:[]),entry('Сопоставительная грамматика','Összehasonlító nyelvtan (A1–B2)','kontrasztiv-nyelvtan.html'),...(a?[entry('Повторение правил','Nyelvtani ismétlés','a1-nyelvtani-ismetles.html'),entry('Работа над ошибками','Nyelvtani hibajavítás','a1-grammar-review.html')]:[])],
 read:[...recent(l).filter(r=>/^(a1-a2-tematikus|magyar-szokasok|advent|a2-b1-uj|b2-olvasmanyok)/.test(r.target)),...(a?[entry('Чтение и понимание','Olvasott szövegértés','a1-szovegertes.html'),entry('Тематическое чтение A1+','Tematikus olvasmányok A1+','a1plus.html')]:l==='A2'?[entry('Чтение A2','Olvasásgyakorló A2','a2-olvasas.html')]:[]),entry('Тексты и диалоги '+l,'Szövegek és párbeszédek '+l,f+'.html')],
 listen:[...(a?[entry('Тренировка аудирования A1','Hallásértés A1','a1-hallasertes.html')]:[]),entry('Диалоги: режим «На слух»','Párbeszédek hallás után',f+'.html'),entry('Прослушивание предложений','Mondatok meghallgatása és értése','@view:sentences')],
 speak:[...recent(l).filter(r=>r.target.startsWith('elo-magyar')), ...(l==='A2'?[entry('Разговорная практика в реальных ситуациях','A2 kommunikációs műhely','a2-communication-lab.html')]:[]),...(a?[entry('Устная практика A1','Beszédgyakorlás A1','a1-beszedgyakorlas.html'),entry('Заказ в пекарне','Pékségi szituáció','pekseg.html')]:[]),entry('Диалоги '+l,'Párbeszédek '+l,f+'.html'),...(mid?[entry('Жизненные ситуации','Életszerű helyzetek','ecl.html')]:[]),...(l==='B1'||l==='B2'?[entry('Дела в Венгрии (B1)','Ügyintézés (B1)','ecl.html?lesson=18'),entry('Госуслуги, переезд, врач','Kormányablak, költözés, orvos','ecl.html?lesson=21'),entry('Работа и банковский счёт','Munka és bankszámla','ecl.html?lesson=24')]:[])],
 write:[...(a?[entry('Тренировка письма A1','Írásgyakorlás A1','a1-irasgyakorlas.html')]:l==='A2'?[entry('Тренировка письма A2','Írásgyakorlás A2','a2-iras.html')]:[]),entry('Письменные ответы в диалогах','Írásbeli válaszok a párbeszédekben',f+'.html')],
 practice:[...(a?[entry('Игровая тренировка','Oktatójátékok','a1-oktatokjatekok.html'),entry('Короткая практика на сегодня','Mai rövid gyakorlás','@quickReviewPrimary'),entry('Задание дня','Napi küldetés','a1-mission.html'),entry('Маршрут A1 · 46 уроков','46 leckés gyakorlóút','a1-lesson-practice.html')]:[]),...(begin?[entry('Игровой маршрут A1–A2','Játékos tanulási út A1–A2','kaland.html'),entry('Шаг за шагом A1–A2','Lépésről lépésre A1–A2','lepesenkent.html')]:[]),...(mid?[entry('Подготовка ECL: жизненные темы','ECL: hétköznapi témák','ecl.html')]:[])],
 exams:[...(a?[entry('Комплексный пробный экзамен','Komplex A1 próbavizsga','a1-komplex-vizsga.html'),entry('47–48. Пробный и итоговый экзамены','47–48. Próba- és záróvizsga','a1-exams-full.html')]:[]),entry('Тест уровня: слова и предложения','Szintteszt: szavak és mondatok','@examOpen'),entry('Определение уровня A1–C1','Szintfelmérő teszt','szintfelmero.html')],
 progress:[...(a?[entry('Мои достижения A1','A1 fejlődésem','a1-fejlodes.html')]:[]),entry('Мои результаты и повторение','Eredményeim és ismétlés','@view:review')]
 };
};
const active=()=>document.querySelector('.welcome .level.active')?.dataset.level||'A1';
const selected=()=>radio.querySelector('input:checked')?.value||'A1';
function remember(l){try{sessionStorage.setItem('tanmuhely-nav-level',l)}catch{}}
function activate(l){remember(l);if(active()!==l)document.querySelector('.welcome .level[data-level="'+l+'"]')?.click();const input=radio.querySelector('input[value="'+l+'"]');if(input)input.checked=true;}
function action(l,target){
 activate(l);
 if(target==='@catalog'){
  home.hidden=false;document.documentElement.classList.add('landing-mode');$('landingChooseLesson')?.click();return;
 }
 home.hidden=true;document.documentElement.classList.remove('landing-mode');$('studyBack')?.click();
 const control=target.startsWith('@view:')?hub.querySelector('[data-hub-view="'+target.slice(6)+'"]'):$(target.slice(1));
 if(control)control.click();
}
const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
function elem(t,txt){const n=document.createElement(t);if(txt!==undefined)n.textContent=txt;return n}
function build(place,getLevel){
 const section=elem('section');section.className='level-directory';section.setAttribute('aria-label','Материалы уровня / Szint tananyagai');
 const title=elem('h2'),desc=elem('p','Выберите один раздел или найдите материал по названию. / Válassz témakört, vagy keress magyarul, oroszul.');desc.className='level-directory-desc';
 const label=elem('label','Поиск материалов / Tananyagkereső');const search=elem('input');search.type='search';search.placeholder='Например: чтение, advent, nyelvtan';label.append(search);
 const list=elem('div');list.className='level-directory-grid';const status=elem('p');status.setAttribute('role','status');status.className='level-directory-status';
 const latest=elem('details');latest.className='level-directory-recent';const latestTitle=elem('summary','★ Новые материалы / Új tananyagok');const latestLinks=elem('div');latestLinks.className='level-directory-links';latest.append(latestTitle,latestLinks);
 section.append(title,latest,desc,label,status,list);place(section);
 let lastLevel=null;
 function render(){const l=getLevel();if(lastLevel!==l){search.value='';lastLevel=l}title.textContent=l+' · Материалы / Tananyagok';const q=normalize(search.value),data=catalog(l);list.replaceChildren();latestLinks.replaceChildren();const fresh=recent(l);latest.hidden=!!q||!fresh.length;for(const r of fresh){const link=elem('a');link.href=r.target;link.append(elem('strong',r.ru),elem('small',r.hu));link.addEventListener('click',()=>remember(l));latestLinks.append(link)}let matches=0;
 for(const [id,icon,ru,hu] of cats){const rows=data[id].filter(r=>!q||normalize(ru+' '+hu+' '+r.ru+' '+r.hu+' '+r.keywords).includes(q));if(!rows.length)continue;matches+=rows.length;const d=elem('details');d.open=!!q;const summary=elem('summary');summary.append(elem('span',icon),elem('strong',ru),elem('small',hu));d.append(summary);const links=elem('div');links.className='level-directory-links';
 for(const r of rows){let control;if(r.target.startsWith('@')){control=elem('button');control.type='button';control.onclick=()=>action(l,r.target)}else{control=elem('a');control.href=r.target;control.addEventListener('click',()=>activate(l))}control.append(elem('strong',r.ru),elem('small',r.hu));links.append(control)}d.append(links);d.addEventListener('toggle',()=>{if(d.open&&!search.value.trim())for(const other of list.querySelectorAll('details'))if(other!==d)other.open=false});list.append(d)}
 status.textContent=q?(matches?matches+' · Найдено / Találat':'Ничего не найдено / Nincs találat'):'';
 }
 search.addEventListener('input',render);render();return render;
}
const deck=home.querySelector('.course-deck');if(!deck)return;
const old=elem('details');old.className='level-directory-legacy';old.append(elem('summary','Дополнительные настройки и прежние инструменты / Korábbi eszközök és beállítások'));
const heading=hub.querySelector('.study-hub-heading');for(const n of [...hub.children])if(n!==heading)old.append(n);hub.append(old);
const renderHome=build(n=>deck.after(n),selected),renderHub=build(n=>hub.insertBefore(n,old),active);
function sync(){if(home.hidden){const input=radio.querySelector('input[value="'+active()+'"]');if(input)input.checked=true;}renderHome();renderHub();old.open=false;old.dataset.level=active();const back=$('studyBack');if(back)back.textContent='← '+active()+' · К меню / Vissza a menühöz';if(heading){const h=heading.querySelector('h2'),p=heading.querySelector('p:last-child');if(h)h.textContent=active()+' · Выбор занятий / Tananyagválasztás';if(p)p.textContent='Выберите нужный раздел. / Válaszd ki a keresett témakört.'}}
radio.addEventListener('change',()=>{remember(selected());renderHome();compact()});document.querySelectorAll('.welcome .level').forEach(b=>b.addEventListener('click',sync));
document.querySelector('.landing-back')?.addEventListener('click',sync);$('studyBack')?.addEventListener('click',sync);
function compact(){const beginner=['A1','A2'].includes(selected());home.classList.toggle('beginner-menu',beginner);}
const css=elem('style');css.textContent='.beginner-menu .course-header a[href^="elo-magyar"],.beginner-menu .course-header a[href="a2-b1-uj-helyzetek.html"],.beginner-menu #traditionsReading,.beginner-menu #a1a2ThemeReading,.beginner-menu .a1-daily-mission-entry,.beginner-menu .a1-quick-practice{display:none!important}.level-directory-recent{margin:.65rem 0 1rem;padding:.65rem;border:1px solid #86aa99;border-radius:.9rem;background:#eef7ef;color:#164b40}.level-directory-recent summary{cursor:pointer;font-weight:750;padding:.4rem}.level-directory-recent[hidden]{display:none!important}.level-directory-recent .level-directory-links{margin-top:.5rem}.level-directory-recent .level-directory-links a{min-height:44px}.level-directory-links a:focus-visible,.level-directory-links button:focus-visible{outline:3px solid #176e61;outline-offset:3px}';document.head.append(css);
const params=new URLSearchParams(location.search);let requested=params.get('level');if(!requested&&!location.hash&&!params.has('open')&&!params.has('review')&&!params.has('scene')&&!params.has('listen')&&!params.has('recall')){try{requested=sessionStorage.getItem('tanmuhely-nav-level')}catch{}}
if(levels.includes(requested)&&!home.hidden){activate(requested);radio.dispatchEvent(new Event('change'))}sync();compact();window.addEventListener('pageshow',compact);document.querySelector('.landing-back')?.addEventListener('click',compact);
})();
