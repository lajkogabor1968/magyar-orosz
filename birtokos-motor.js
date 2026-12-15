/* Singular possessed noun + one singular possessor. Curated stem/ending patterns. */
((host)=>{
'use strict';
const direction=[
 {ru:'Мой / моя / моё',hu:'én',tip:'Речь о предмете, который принадлежит говорящему.'},
 {ru:'Твой / твоя / твоё',hu:'te',tip:'Речь о предмете собеседника.'},
 {ru:'Его / её',hu:'ő',tip:'Речь о третьем лице. В венгерском род владельца не меняет окончание.'}
];
const family={
 consonant:{label:'Основа на согласную',rule:'У согласных основ конечный вариант третьего лица выбирается по слову: например -a/-e или -ja/-je.'},
 vowel:{label:'Основа на гласную',rule:'После конечной гласной у «мой / твой» обычно -m/-d. Перед этими окончаниями конечные -a/-e удлиняются.'},
 special:{label:'Изменяемая основа',rule:'У этого слова в притяжательной форме меняется основа. Запомните пару вместе.'}
};
const topics={consonant:'Основа на согласную',vowel:'Основа на гласную',special:'Изменяемая основа',mixed:'Все три группы'};
const en={
 backA:['am','ad','a'],backO:['om','od','a'],backJ:['om','od','ja'],
 front:['em','ed','e'],frontJ:['em','ed','je'],rounded:['öm','öd','e'],roundedJ:['öm','öd','je'],
 vowelA:['m','d','ja'],vowelE:['m','d','je']
};
// Word, group, reviewed suffix pattern, Russian noun (gender+noun), explicit stem when it changes.
const data=[
 ['ház','consonant','backA','m','дом'],
 ['telefon','consonant','backJ','m','телефон'],
 ['asztal','consonant','backO','m','стол'],
 ['ablak','consonant','backO','o','окно'],
 ['kulcs','consonant','backO','m','ключ'],
 ['kabát','consonant','backJ','o','пальто'],
 ['barát','consonant','backJ','m','друг'],
 ['szék','consonant','front','m','стул'],
 ['könyv','consonant','front','f','книга'],
 ['füzet','consonant','front','f','тетрадь'],
 ['szekrény','consonant','front','m','шкаф'],
 ['üveg','consonant','front','f','бутылка'],
 ['bőrönd','consonant','roundedJ','m','чемодан'],
 ['ismerős','consonant','rounded','m','знакомый'],
 ['szótár','consonant','backA','m','словарь'],
 ['táska','vowel','vowelA','f','сумка','táská'],
 ['szoba','vowel','vowelA','f','комната','szobá'],
 ['óra','vowel','vowelA','p','часы','órá'],
 ['ceruza','vowel','vowelA','m','карандаш','ceruzá'],
 ['autó','vowel','vowelA','f','машина'],
 ['cipő','vowel','vowelE','f','туфля'],
 ['bicikli','vowel','vowelE','m','велосипед'],
 ['kávé','vowel','vowelE','m','кофе'],
 ['csésze','vowel','vowelE','f','чашка','csészé'],
 ['tükör','special','rounded','o','зеркало','tükr'],
 ['név','special','front','o','имя','nev'],
 ['kéz','special','front','f','рука','kez'],
 ['levél','special','front','o','письмо','level'],
 ['kenyér','special','front','m','хлеб','kenyer'],
 ['víz','special','front','f','вода','viz'],
 ['egér','special','front','f','мышь','eger']
];
const first={m:['мой','твой'],f:['моя','твоя'],o:['моё','твоё'],p:['мои','твои']};
const lexicon=data.map(([lemma,group,pattern,gender,ru,stem])=>({lemma,group,pattern,gender,ru,stem:stem||lemma}));
const normalize=s=>String(s||'').trim().normalize('NFC').toLocaleLowerCase('hu-HU').replace(/[.!?]+$/u,'').trim();
const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'');
const ending=(w,p)=>en[w.pattern][p];
const model=(w,p)=>w.stem+ending(w,p);
function frame(w,p){
 const pronoun=['az én','a te','az ő'][p],owner=p===2?'его / её':first[w.gender][p];
 return {hu:'Ez '+pronoun+' ___.',ru:'Это '+owner+' '+w.ru+'.'};
}
const questions=lexicon.flatMap(w=>direction.map((_,dir)=>({id:w.lemma+':'+dir,w,dir})));
const find=new Map(questions.map(q=>[q.id,q]));
const shuffle=(entries,rand=Math.random)=>{const a=entries.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function round(topic,excluded=[],rand=Math.random){
 const avoid=new Set(excluded), chosen=[], words=new Set();
 const pool=questions.filter(q=>topic==='mixed'||q.w.group===topic);
 const shape=topic==='mixed'?shuffle(Object.keys(family),rand):[topic];
 const slots=[];
 for(let dir=0;dir<3;dir++){
  const groups=topic==='mixed'?[shape[dir],shape[(dir+1)%3]]:[topic,topic];
  for(const g of groups){
   slots.push(shuffle(pool.filter(q=>q.dir===dir&&q.w.group===g&&!avoid.has(q.id)),rand));
  }
 }
 // Reconsider earlier choices rather than reusing a previous task
 // when the final slot in a small group runs out of fresh words.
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
function options(q,topic,rand=Math.random){return shuffle(direction.map((_,i)=>model(q.w,i)),rand);}
function diagnose(q,value){
 const {w,dir}=q,v=normalize(value),expected=model(w,dir),correct=expected===v;
 const other=direction.findIndex((_,i)=>i!==dir&&model(w,i)===v);
 let kind='other',reason='Сначала определите, кому принадлежит предмет. Затем сравните основу и окончание.';
 if(correct){kind='correct';reason=direction[dir].tip;}
 else if(other>=0){kind='owner';reason='Ваш ответ обозначает «'+direction[other].ru+'», а здесь нужен владелец «'+direction[dir].ru+'». Окончание меняется вместе с владельцем.';}
 else if(/\p{Script=Cyrillic}/u.test(v)){kind='script';reason='Напишите венгерское слово латиницей. Буквы с диакритикой есть под полем.';}
 else if(w.stem!==w.lemma&&v===w.lemma+ending(w,dir)){kind='stem';reason='Владелец выбран верно, но перед окончанием нужна изменённая основа.';}
 else if(dir===2&&ending(w,dir).startsWith('j')&&v===w.stem+ending(w,dir).slice(1)){kind='j';reason='У этого слова в третьем лице нужен вариант с j: -ja или -je.';}
 else if(dir===2&&!ending(w,dir).startsWith('j')&&v===w.stem+'j'+ending(w,dir)){kind='j';reason='У этого слова в третьем лице употребляется окончание без j.';}
 else if(fold(v)===fold(expected)){kind='accent';reason='Сравните венгерские диакритические знаки: короткая и долгая гласные не взаимозаменяемы.';}
 else if(Object.values(en).some(e=>v===w.stem+e[dir])){kind='pattern';reason='Владелец подходит, но у этого слова другое притяжательное окончание. Сравните с образцом.';}
 return {correct,kind,reason,expected,ending:ending(w,dir),stem:w.stem,rule:family[w.group].rule};
}
const api={family,direction,lexicon,questions,find,topics,model,frame,round,options,diagnose,normalize};
if(typeof module!=='undefined'&&module.exports)module.exports=api; else host.BirtokosMotor=api;
})(typeof window==='undefined'?globalThis:window);
