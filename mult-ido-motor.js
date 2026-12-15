/* Past indicative: te, ő and mi; first-person singular is deliberately not scored. */
((host)=>{
'use strict';
const direction=[
 {ru:'Ты',hu:'te',tip:'Второе лицо единственного числа: te.'},
 {ru:'Он / она',hu:'ő',tip:'Третье лицо единственного числа: ő.'},
 {ru:'Мы',hu:'mi',tip:'Первое лицо множественного числа: mi.'}
];
const topics={mixed:'Чередовать формы',indef:'Неопределённый объект',def:'Определённый объект'};
const family={
 indef:{label:'Неопределённая форма',rule:'С egy речь идёт об одном или каком-то предмете. Здесь нужно неопределённое спряжение.'},
 def:{label:'Определённая форма',rule:'Здесь собеседник может понять, о каком объекте речь: помогают a/az, ezt, имя или указание на владельца. Используйте определённое спряжение.'}
};
// Ordered forms: te, ő, mi. The first-person singular forms can coincide (e.g. írtam).
const verbs=[
 ['ír','написал',['egy e-mailt','письмо'],['az üzenetet','это сообщение'],['írtál','írt','írtunk'],['írtad','írta','írtuk']],
 ['olvas','прочитал',['egy cikket','какую-то статью'],['ezt a cikket','эту статью'],['olvastál','olvasott','olvastunk'],['olvastad','olvasta','olvastuk']],
 ['néz','посмотрел',['egy filmet','какой-то фильм'],['a filmet','этот фильм'],['néztél','nézett','néztünk'],['nézted','nézte','néztük']],
 ['kifizet','оплатил',['egy számlát','один счёт'],['a villanyszámlát','счёт за электричество'],['kifizettél','kifizetett','kifizettünk'],['kifizetted','kifizette','kifizettük']],
 ['küld','отправил',['egy csomagot','посылку'],['a csomagodat','твою посылку'],['küldtél','küldött','küldtünk'],['küldted','küldte','küldtük']],
 ['keres','искал',['egy lakást','какую-нибудь квартиру'],['ezt a lakást','эту квартиру'],['kerestél','keresett','kerestünk'],['kerested','kereste','kerestük']],
 ['vesz','купил',['egy jegyet','один билет'],['ezt a jegyet','этот билет'],['vettél','vett','vettünk'],['vetted','vette','vettük']],
 ['választ','выбрал',['egy időpontot','какое-нибудь время'],['a szerdai időpontot','время на среду'],['választottál','választott','választottunk'],['választottad','választotta','választottuk']],
 ['megnyit','открыл',['egy fájlt','один файл'],['a fájlt','этот файл'],['megnyitottál','megnyitott','megnyitottunk'],['megnyitottad','megnyitotta','megnyitottuk']],
 ['felhív','позвонил',['egy szerelőt','какому-нибудь мастеру'],['Annát','Анне'],['felhívtál','felhívott','felhívtunk'],['felhívtad','felhívta','felhívtuk']]
];
const lexicon=verbs.flatMap(([lemma,ru,iObj,dObj,i,d])=>[['indef',iObj,i],['def',dObj,d]].map(([group,object,forms])=>({lemma,ru,group,object,forms})));
const questions=lexicon.flatMap(w=>direction.map((_,dir)=>({id:w.lemma+':'+w.group+':'+dir,w,dir})));
const find=new Map(questions.map(q=>[q.id,q]));
const normalize=s=>String(s||'').trim().normalize('NFC').toLocaleLowerCase('hu-HU').replace(/[.!?]+$/u,'').trim();
const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'');
const model=(w,p)=>w.forms[p];
const other=w=>find.get(w.lemma+':'+(w.group==='def'?'indef':'def')+':0').w;
function frame(w,p){
 const object=w.lemma==='küld'&&w.group==='def'&&p===0?'свою посылку':w.object[1];
 return {hu:['Te','Ő','Mi'][p]+' tegnap ___ '+w.object[0]+'.',
 ru:['Ты','Он / она','Мы'][p]+' вчера '+w.ru+(p===2?'и':'(а)')+' '+object+'.'};
}
const shuffle=(entries,rand)=>{const a=entries.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function round(topic,excluded=[],rand=Math.random){
 const avoid=new Set(excluded), chosen=[], words=new Set();
 const slots=[];
 for(let dir=0;dir<3;dir++)for(const g of (topic==='mixed'?['indef','def']:[topic,topic])){
  slots.push(shuffle(questions.filter(q=>q.dir===dir&&q.w.group===g&&!avoid.has(q.id)),rand));
 }
 function fill(index){
  if(index===slots.length)return true;
  for(const q of slots[index]){
   if(words.has(q.w.lemma))continue;
   chosen.push(q.id);words.add(q.w.lemma);
   if(fill(index+1))return true;
   chosen.pop();words.delete(q.w.lemma);
  }
  return false;
 }
 return fill(0)?shuffle(chosen,rand):[];
}
function options(q,topic,rand=Math.random){
 return shuffle([model(q.w,q.dir),model(other(q.w),q.dir),model(q.w,(q.dir+1)%3)],rand);
}
function diagnose(q,value){
 const {w,dir}=q,v=normalize(value),expected=model(w,dir),correct=expected===v;
 const otherPerson=w.forms.indexOf(v), otherBoth=other(w).forms.indexOf(v);
 const present=host.IgeragozasMotor;
 const presentForms=present&&[0,1,2].some(p=>['def','indef'].some(g=>present.find.get(w.lemma+':'+g+':'+p)?.w.forms[p]===v));
 let kind='other',reason='Найдите объект и подлежащее, затем проверьте форму прошедшего времени.';
 if(correct){kind='correct';reason=direction[dir].tip;}
 else if(/\p{Script=Cyrillic}/u.test(v)){kind='script';reason='Напишите венгерскую форму латиницей. Буквы с диакритикой есть под полем.';}
 else if(otherBoth===dir){kind='object';reason='Лицо выбрано верно, но форма относится к другому типу дополнения. Посмотрите на «'+w.object[0]+'».';}
 else if(otherPerson>=0&&otherPerson!==dir){kind='person';reason='Тип дополнения выбран верно, но форма соответствует «'+direction[otherPerson].ru+'», а здесь «'+direction[dir].ru+'».';}
 else if(otherBoth>=0){kind='both';reason='Форма соответствует другому лицу и другому типу дополнения. Проверьте оба признака.';}
 else if(fold(v)===fold(expected)){kind='accent';reason='Сравните диакритические знаки венгерских гласных.';}
 else if(presentForms){kind='tense';reason='Это форма настоящего времени. Tegnap значит «вчера»: нужна форма прошедшего времени.';}
 const clue=w.object[0]==='Annát'?'Имя человека — определённый объект, хотя артикля нет.':family[w.group].label+': '+w.object[0]+'.';
 return {correct,kind,reason,expected,rule:clue+' '+family[w.group].rule};
}
const api={family,direction,lexicon,questions,find,topics,model,frame,round,options,diagnose,normalize};
if(typeof module!=='undefined'&&module.exports)module.exports=api; else host.MultIdoMotor=api;
})(typeof window==='undefined'?globalThis:window);
