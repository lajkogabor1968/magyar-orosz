/* Present indicative, singular only, objects with independently reviewed definiteness. */
((host)=>{
'use strict';
const direction=[
 {ru:'Я',hu:'én',tip:'Первое лицо единственного числа: én.'},
 {ru:'Ты',hu:'te',tip:'Второе лицо единственного числа: te.'},
 {ru:'Он / она',hu:'ő',tip:'Третье лицо единственного числа: ő.'}
];
const topics={mixed:'Чередовать формы',indef:'Неопределённый объект',def:'Определённый объект'};
const family={
 indef:{label:'Неопределённая форма',rule:'Egy указывает, что объект не определён для собеседника: один или какой-то предмет. Здесь используется неопределённое спряжение.'},
 def:{label:'Определённая форма',rule:'a/az, ezt, имя человека или форма принадлежности здесь указывают, о каком объекте речь. Используется определённое спряжение.'}
};
// Verb, three RU finite forms, paired HU/RU objects, three actual HU forms in each mode.
const verbs=[
 ['kér',['прошу','просишь','просит'],['egy kávét','чашку кофе'],['a számlát','счёт'],['kérek','kérsz','kér'],['kérem','kéred','kéri']],
 ['olvas',['читаю','читаешь','читает'],['egy cikket','какую-то статью'],['ezt a cikket','эту статью'],['olvasok','olvasol','olvas'],['olvasom','olvasod','olvassa']],
 ['ír',['пишу','пишешь','пишет'],['egy e-mailt','письмо по электронной почте'],['az üzenetet','это сообщение'],['írok','írsz','ír'],['írom','írod','írja']],
 ['néz',['смотрю','смотришь','смотрит'],['egy filmet','какой-то фильм'],['a filmet','этот фильм'],['nézek','nézel','néz'],['nézem','nézed','nézi']],
 ['kifizet',['оплачиваю','оплачиваешь','оплачивает'],['egy számlát','один счёт'],['a villanyszámlát','счёт за электричество'],['kifizetek','kifizetsz','kifizet'],['kifizetem','kifizeted','kifizeti']],
 ['küld',['посылаю','посылаешь','посылает'],['egy csomagot','посылку'],['a csomagodat','твою посылку'],['küldök','küldesz','küld'],['küldöm','küldöd','küldi']],
 ['keres',['ищу','ищешь','ищет'],['egy szállást','жильё'],['az útlevelemet','свой паспорт'],['keresek','keresel','keres'],['keresem','keresed','keresi']],
 ['vesz',['покупаю','покупаешь','покупает'],['egy jegyet','один билет'],['ezt a jegyet','этот билет'],['veszek','veszel','vesz'],['veszem','veszed','veszi']],
 ['választ',['выбираю','выбираешь','выбирает'],['egy időpontot','какое-нибудь время'],['a szerdai időpontot','время на среду'],['választok','választasz','választ'],['választom','választod','választja']],
 ['megnyit',['открываю','открываешь','открывает'],['egy fájlt','один файл'],['a fájlt','этот файл'],['megnyitok','megnyitsz','megnyit'],['megnyitom','megnyitod','megnyitja']],
 ['lefordít',['перевожу','переводишь','переводит'],['egy levelet','одно письмо'],['a leveledet','твоё письмо'],['lefordítok','lefordítasz','lefordít'],['lefordítom','lefordítod','lefordítja']],
 ['felhív',['звоню','звонишь','звонит'],['egy szerelőt','какому-нибудь мастеру'],['Annát','Анне'],['felhívok','felhívsz','felhív'],['felhívom','felhívod','felhívja']]
];
const lexicon=verbs.flatMap(([lemma,ru,indef,def,i,d])=>[['indef',indef,i],['def',def,d]].map(([group,object,forms])=>({lemma,stem:lemma,group,object,forms,ru})));
const questions=lexicon.flatMap(w=>direction.map((_,dir)=>({id:w.lemma+':'+w.group+':'+dir,w,dir})));
const find=new Map(questions.map(q=>[q.id,q]));
const normalize=s=>String(s||'').trim().normalize('NFC').toLocaleLowerCase('hu-HU').replace(/[.!?]+$/u,'').trim();
const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'');
const model=(w,p)=>w.forms[p];
function frame(w,p){
 const person=['Én','Te','Ő'][p], ru=['Я','Ты','Он / она'][p], o=w.lemma==='keres'&&w.group==='def'&&p!==0?'мой паспорт':w.object[1];
 return {hu:person+' ___ '+w.object[0]+'.',ru:ru+' '+w.ru[p]+' '+o+'.'};
}
const shuffle=(entries,rand=Math.random)=>{const a=entries.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function round(topic,excluded=[],rand=Math.random){
 const avoid=new Set(excluded), chosen=[], words=new Set();
 for(let dir=0;dir<3;dir++)for(const g of (topic==='mixed'?['indef','def']:[topic,topic])){
  const all=questions.filter(q=>q.dir===dir&&q.w.group===g&&!words.has(q.w.lemma));
  const candidates=all.filter(x=>!avoid.has(x.id));
  const q=shuffle(candidates.length?candidates:all,rand)[0];
  if(q){chosen.push(q.id);words.add(q.w.lemma);}
 }
 return shuffle(chosen,rand);
}
function options(q,topic,rand=Math.random){
 const other=lexicon.find(w=>w.lemma===q.w.lemma&&w.group!==q.w.group);
 return shuffle([model(q.w,q.dir),model(other,q.dir),model(q.w,(q.dir+1)%3)],rand);
}
function diagnose(q,value){
 const {w,dir}=q,v=normalize(value),expected=model(w,dir),correct=expected===v;
 const other=lexicon.find(row=>row.lemma===w.lemma&&row.group!==w.group);
 const otherPerson=w.forms.indexOf(v), otherBoth=other.forms.indexOf(v);
 let kind='other',reason='Сначала найдите прямое дополнение, затем проверьте, кто выполняет действие.';
 if(correct){kind='correct';reason=direction[dir].tip;}
 else if(/\p{Script=Cyrillic}/u.test(v)){kind='script';reason='Напишите венгерскую форму латиницей. Буквы с диакритикой есть под полем.';}
 else if(otherBoth===dir){kind='object';reason='Лицо выбрано верно, но форма относится к другому типу дополнения. Посмотрите на «'+w.object[0]+'».';}
 else if(otherPerson>=0&&otherPerson!==dir){kind='person';reason='Тип дополнения выбран верно, но форма соответствует «'+direction[otherPerson].ru+'», а здесь «'+direction[dir].ru+'».';}
 else if(otherBoth>=0){kind='both';reason='Форма соответствует другому лицу и другому типу дополнения. Проверьте оба признака.';}
 else if(expected==='olvassa'&&v==='olvasja'){kind='sound';reason='После olvas сочетание s + j ассимилируется: пишем olvassa.';}
 else if(fold(v)===fold(expected)){kind='accent';reason='Сравните диакритические знаки венгерских гласных.';}
 const clue=w.group==='indef'?'Неопределённый объект: '+w.object[0]+'.':w.object[0]==='Annát'?'Имя человека — определённый объект, хотя артикля нет.':/^(a csomagodat|az útlevelemet|a leveledet)$/.test(w.object[0])?'Объект определён через принадлежность: '+w.object[0]+'.':'Определённый объект: '+w.object[0]+'.';
 return {correct,kind,reason,expected,ending:expected.slice(w.lemma.length),stem:w.lemma,rule:clue+' '+family[w.group].rule};
}
const api={family,direction,lexicon,questions,find,topics,model,frame,round,options,diagnose,normalize};
if(typeof module!=='undefined'&&module.exports)module.exports=api; else host.IgeragozasMotor=api;
})(typeof window==='undefined'?globalThis:window);
