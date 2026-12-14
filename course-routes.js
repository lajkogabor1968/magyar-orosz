window.CourseRoutes=(()=>{
'use strict';
const names={
 B1:['Собеседование и опыт работы','Условия аренды','Жалоба на неисправный товар','Запись на приём и оформление документов','Здоровый образ жизни','Онлайн или лично?','Планируем поход в театр','Трудности изучения венгерского','Жизнь в Венгрии','Совместная работа и ответственность'],
 B2:['Удалённая работа или офис?','Расходы на жильё и выбор решения','Как отличить достоверные новости','Экологичный транспорт','Обсуждение культурного события','Претензия покупателя и пути решения','Переподготовка и смена профессии','Спор о методах изучения языка','Туризм и местные сообщества','Общее решение и компромисс']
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
function read(level){
 const rows=courses[level],ids=new Set(rows.map(r=>r[0])),key='hu-ru-route-map-v1:'+level;
 const saved=stored(key),done=new Set(Array.isArray(saved.done)?saved.done.filter(id=>ids.has(id)):[]);
 const scores=stored('hu-ru-'+level.toLowerCase()+'-dialogues-v1');
 const completed=stored('magyarorosz.lesson-route.v1').completed;
 const automatic=new Set();
 rows.forEach(([id],i)=>{
  if(level==='A2'?i<3+window.A2Units.length&&completed?.['A2:'+i]:i<names[level].length&&scores[i]){
   done.add(id);automatic.add(id);
  }
 });
 const state={last:ids.has(saved.last)?saved.last:null,done:[...done]};
 const next=rows.find(([id])=>id===state.last&&!done.has(id))||rows.find(([id])=>!done.has(id))||rows[0];
 return {rows,key,state,next,automatic};
}
return {read,names,courses};
})();
