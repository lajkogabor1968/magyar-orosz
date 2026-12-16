window.CourseRoutes=(()=>{
'use strict';
const names={
 B1:['Собеседование и опыт работы','Условия аренды','Жалоба на неисправный товар','Запись на приём и оформление документов','Здоровый образ жизни','Онлайн или лично?','Планируем поход в театр','Трудности изучения венгерского','Жизнь в Венгрии','Совместная работа и ответственность','Перенос записи по телефону','Неожиданная ситуация в поездке','Выбор курса и учебные цели','Договорённость с соседями','Согласование рабочих задач','Обсуждение совместного досуга','Библиотека и поиск информации','Разговор с преподавателем','Сокращение бытовых отходов','Итог B1: совместное решение'],
 B2:['Удалённая работа или офис?','Расходы на жильё и выбор решения','Как отличить достоверные новости','Экологичный транспорт','Обсуждение культурного события','Претензия покупателя и пути решения','Переподготовка и смена профессии','Спор о методах изучения языка','Туризм и местные сообщества','Общее решение и компромисс','Защита персональных данных','Диалог между поколениями','Волонтёрство и участие в жизни общества','Понимание медицинской информации','Обучение на протяжении жизни','Энергосбережение и общие вложения','Разрешение конфликта на работе','Доступность общественных услуг','Оценивание и обратная связь','Итог B2: ответственное решение']
};
function dialogues(level){
 return names[level].map((title,i)=>[i===0&&level==='B1'?'dialogues':'dialogue-'+i,title,'Диалог · Аудирование и пять заданий','./'+level.toLowerCase()+'.html?lesson='+i]);
}
const courses={
 A2:[
  ['plans','Поговорить о планах','Планы и настоящее время','./?level=A2&lesson=1'],
  ['address','Найти новый адрес','Куда? Где? Откуда?','./?level=A2&lesson=2'],
  ['past','Рассказать о вчерашнем дне','Основы прошедшего времени','./?level=A2&lesson=3'],
  ...(window.A2Units||[]).map(({id,lesson},i)=>[id,lesson.title,lesson.goal,'./?level=A2&lesson='+(i+4)]),
  ['listening','Понять собеседника','Аудирование: четыре ситуации','./a2-communication-lab.html'],
  ['dialogue','Разыграть бытовой диалог','Знакомые жизненные ситуации','./a2-b1-igy-beszelunk.html']
 ],
 B1:[
  ...dialogues('B1'),
  ['offscript','Ответить в неожиданной ситуации','Новые бытовые ситуации · A2–B1','./a2-b1-uj-helyzetek.html'],
  ['agree','Договориться и объяснить','Аудирование в реальных ситуациях','./b1-communication-lab.html'],
  ['speak','Подготовить устный ответ','Практика речи уровня B1','./b1.html#spokenDialogue']
 ],
 B2:[
  ...dialogues('B2'),
  ['generation','Обсудить различия между поколениями','Тематический урок','./b2-generaciok.html'],
  ['leisure','Рассказать о досуге и спорте','Еда и отдых','./b2-szabadido.html'],
  ['health','Обсудить здоровье','Тематический урок','./b2-egeszseg.html'],
  ['home','Сравнить варианты жилья','Дом и квартира','./b2-otthon.html'],
  ['tech','Обсудить технологии','Тематический урок','./b2-technologia.html'],
  ['career','Обсудить карьеру','Тематический урок','./b2-karrier.html'],
  ['art','Рассказать об искусстве','Музыка и литература','./b2-muveszet.html'],
  ['media','Обсудить роль СМИ','Общение и информация','./b2-kommunikacio.html'],
  ['trip','Спланировать поездку','Транспорт и путешествия','./b2-utazas.html'],
  ['grammar','Разобрать сложные предложения','Грамматика для русскоязычных','./kontrasztiv-nyelvtan.html?level=B2'],
  ['reading','Разобрать аргументы в тексте','Чтение и обсуждение','./b2-olvasmanyok.html?lecke=33#vitamuhely'],
  ['contrast','Сопоставить языковые конструкции','Контрастивная грамматика','./b2-beszed-es-erveles.html?mod=kontraszt']
 ]
};

function stored(key){
 try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}
}
// A checked attempt is historical evidence; a 5/5 result is the actual full set
// of correct answers, not a pass/fail threshold. IDs and original scores stay intact.
function scoreOf(scores,i){
 const n=scores?.[i]?.score;
 return Number.isInteger(n)&&n>=0&&n<=5?n:null;
}
function guidedDialogues(level,scores=stored('hu-ru-'+level.toLowerCase()+'-dialogues-v1')){
 const titles=names[level]||[];
 const best=titles.map((_,i)=>scoreOf(scores,i));
 const first=best.findIndex(score=>score!==5);
 const complete=first<0;
 return {
  total:titles.length,best,complete,first:complete?null:first,
  canOpen:i=>Number.isInteger(i)&&i>=0&&i<titles.length&&(complete||i<=first),
  href:i=>'./'+level.toLowerCase()+'.html?lesson='+i+'&route=guided'
 };
}
function a2Workbook(state=stored('magyarorosz.lesson-route.v1')){
 const total=3+(window.A2Units||[]).length;
 const route=window.CourseLinear.position(state,'A2',Number(state?.A2?.lessonIndex),total);
 return {...route,total,href:i=>'./?level=A2&lesson='+(i+1)+'&guided=1'};
}
function dialogueCounts(scores,count){
 const list=Array.from({length:count},(_,i)=>scoreOf(scores,i)).filter(n=>n!==null);
 return {attempted:list.length,flawless:list.filter(n=>n===5).length,points:list.reduce((a,b)=>a+b,0)};
}
function dialogueDue(level,i){
 const prefix='dialogue:'+level+':'+i+':';
 return (window.StudyHabit?.due(prefix)||[]).map(id=>id.slice(prefix.length))
   .filter(part=>['q0','q1','tf','gap','order'].includes(part));
}
function pickNext(rows,state){
 const done=new Set(state.done);
 return rows.find(([id])=>id===state.last&&!done.has(id))||rows.find(([id])=>!done.has(id))||rows[0];
}
function read(level){
 const rows=courses[level],ids=new Set(rows.map(r=>r[0])),key='hu-ru-route-map-v1:'+level;
 const saved=stored(key);
 const scores=stored('hu-ru-'+level.toLowerCase()+'-dialogues-v1');
 const completed=stored('magyarorosz.lesson-route.v1').completed;
 const dialogueCount=names[level]?.length||0;
 const dialogueIds=new Set(rows.slice(0,dialogueCount).map(row=>row[0]));
 // Legacy done could contain the previously merged automatic flags. Preserve
 // manual markers on other units; never treat those ambiguous flags as a score.
 const former=Array.isArray(saved.manual)?saved.manual:saved.done;
 const manual=Array.isArray(former)?[...new Set(former.filter(id=>ids.has(id)&&!dialogueIds.has(id)))]:[];
 const done=new Set(manual);
 const automatic=new Set(),details=new Map();
 rows.forEach(([id],i)=>{
  if(level==='A2'&&i<3+(window.A2Units||[]).length&&completed?.['A2:'+i]){
   done.add(id);automatic.add(id);
  }else if(i<dialogueCount){
   const score=scoreOf(scores,i),due=dialogueDue(level,i).length;
   details.set(id,{score,due});
   if(score===5){done.add(id);automatic.add(id);}
  }
 });
 const state={last:ids.has(saved.last)?saved.last:null,manual,done:[...done]};
 const next=pickNext(rows,state);
 const review=rows.find(([id])=>id===state.last&&details.get(id)?.due)||rows.find(([id])=>details.get(id)?.due);
 return {rows,key,state,next,automatic,details,review,...dialogueCounts(scores,dialogueCount)};
}
function write(key,state){
 // Only explicit user marks are saved here, not a snapshot of automatic results.
 localStorage.setItem(key,JSON.stringify({last:state.last,manual:state.manual}));
}
return {read,write,names,courses,scoreOf,dialogueCounts,dialogueDue,pickNext,guidedDialogues,a2Workbook};
})();
