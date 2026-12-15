/* Curated Hungarian place-case lexicon and productive endings; no guesswork from spelling. */
((host)=>{
'use strict';
const direction=[
 {ru:'Куда?',hu:'Hová?',tip:'Куда? Есть движение к цели.'},
 {ru:'Где?',hu:'Hol?',tip:'Где? Это положение, а не движение.'},
 {ru:'Откуда?',hu:'Honnan?',tip:'Откуда? Важна исходная точка.'}
];
const family={
 inner:{label:'Внутрь / внутри / из',rule:'Внутри, внутрь или изнутри: -ba/-be, -ban/-ben, -ból/-ből.',end:{back:['ba','ban','ból'],front:['be','ben','ből'],round:['be','ben','ből']}},
 surface:{label:'На / на поверхности / с',rule:'На поверхность, на поверхности или с неё: -ra/-re, -on/-en/-ön (после гласной -n), -ról/-ről.',end:{back:['ra','on','ról'],front:['re','en','ről'],round:['re','ön','ről']}},
 near:{label:'К человеку / у / от',rule:'К человеку, у него или от него: -hoz/-hez/-höz, -nál/-nél, -tól/-től.',end:{back:['hoz','nál','tól'],front:['hez','nél','től'],round:['höz','nél','től']}}
};
// lemma, family, harmony, Russian phrases per direction, optional inflectional stem and context.
// Lexical harmony is deliberately explicit (mozi, papír, tányér, szomszéd).
const raw=[
 ['ház','inner','back',['в дом','в доме','из дома']],
 ['szoba','inner','back',['в комнату','в комнате','из комнаты'],'szobá'],
 ['iskola','inner','back',['в школу','в школе','из школы'],'iskolá'],
 ['iroda','inner','back',['в офис','в офисе','из офиса'],'irodá'],
 ['bolt','inner','back',['в магазин','в магазине','из магазина']],
 ['mozi','inner','back',['в кинотеатр','в кинотеатре','из кинотеатра']],
 ['könyvtár','inner','back',['в библиотеку','в библиотеке','из библиотеки']],
 ['kert','inner','front',['в сад','в саду','из сада']],
 ['terem','inner','front',['в зал','в зале','из зала']],
 ['üzlet','inner','front',['в магазин','в магазине','из магазина']],
 ['fiók','inner','back',['в ящик','в ящике','из ящика'],null,'container'],
 ['szekrény','inner','front',['в шкаф','в шкафу','из шкафа'],null,'container'],
 ['lift','inner','front',['в лифт','в лифте','из лифта'],null,'lift'],
 ['asztal','surface','back',['на стол','на столе','со стола']],
 ['polc','surface','back',['на полку','на полке','с полки']],
 ['szék','surface','front',['на стул','на стуле','со стула']],
 ['pad','surface','back',['на скамейку','на скамейке','со скамейки']],
 ['tálca','surface','back',['на поднос','на подносе','с подноса'],'tálcá'],
 ['lap','surface','back',['на лист бумаги','на листе бумаги','с листа бумаги']],
 ['papír','surface','back',['на бумагу','на бумаге','с бумаги']],
 ['pult','surface','back',['на прилавок','на прилавке','с прилавка']],
 ['föld','surface','round',['на пол','на полу','с пола']],
 ['tányér','surface','back',['на тарелку','на тарелке','с тарелки']],
 ['ágy','surface','back',['на кровать','на кровати','с кровати']],
 ['orvos','near','back',['к врачу','у врача','от врача']],
 ['fodrász','near','back',['к парикмахеру','у парикмахера','от парикмахера']],
 ['szerelő','near','round',['к мастеру','у мастера','от мастера']],
 ['tanár','near','back',['к преподавателю','у преподавателя','от преподавателя']],
 ['pék','near','front',['к пекарю','у пекаря','от пекаря']],
 ['ügyvéd','near','front',['к адвокату','у адвоката','от адвоката']],
 ['szomszéd','near','back',['к соседу','у соседа','от соседа']],
 ['főnök','near','round',['к начальнику','у начальника','от начальника']],
 ['ügyintéző','near','round',['к сотруднику учреждения','у сотрудника учреждения','от сотрудника учреждения']],
 ['nagymama','near','back',['к бабушке','у бабушки','от бабушки'],'nagymamá'],
 ['edző','near','round',['к тренеру','у тренера','от тренера']]
];
const lexicon=raw.map(([lemma,group,harmony,ru,stem,usage])=>({lemma,group,harmony,ru,stem:stem||lemma,usage:usage||null}));
const harmony={back:'задний ряд',front:'передний ряд',round:'передний округлённый ряд'};
const longVowel=/[aáeéiíoóöőuúüű]$/u;
const normalize=input=>String(input||'').trim().normalize('NFC').toLocaleLowerCase('hu-HU').replace(/[.!?]+$/u,'').trim();
const fold=s=>s.normalize('NFD').replace(/\p{M}/gu,'');
const ending=(w,dir,group=w.group,kind=w.harmony)=>(
 group==='surface'&&dir===1&&longVowel.test(w.stem)?'n':family[group].end[kind][dir]
);
const model=(w,dir)=>w.stem+ending(w,dir);
const article=w=>/^[aáeéiíoóöőuúüű]/u.test(w.lemma)?'az':'a';
const capital=v=>v.charAt(0).toUpperCase()+v.slice(1);
function frame(w,dir){
 const a=article(w), A=capital(a), r=w.ru[dir];
 if(w.group==='surface'||w.usage==='container')return {
  hu:[`A kulcsot ${a} ___ teszem.`,`A kulcs ${a} ___ van.`,`${A} ___ veszem ${w.group==='surface'?'le':'ki'} a kulcsot.`][dir],
  ru:[`Я кладу ключ ${r}.`,`Ключ ${r}.`,`Я беру ключ ${r}.`][dir]
 };
 if(w.usage==='lift')return {hu:[`Beszállok ${a} ___ .`,`${A} ___ vagyok.`,`Kiszállok ${a} ___ .`][dir].replace('___ .','___.'),ru:[`Я захожу ${r}.`,`Я ${r}.`,`Я выхожу ${r}.`][dir]};
 return {hu:[`${A} ___ megyek.`,`${A} ___ vagyok.`,`${A} ___ jövök.`][dir],ru:[`Я иду ${r}.`,`Я ${r}.`,`Я возвращаюсь ${r}.`][dir]};
}
const id=(w,dir)=>w.lemma+':'+dir;
const questions=lexicon.flatMap(w=>direction.map((_,dir)=>({id:id(w,dir),w,dir})));
const find=new Map(questions.map(q=>[q.id,q]));
const topics={inner:'Внутри',surface:'На поверхности',near:'У человека',mixed:'Все три группы'};
const shuffle=(entries,rand=Math.random)=>{const a=entries.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function round(topic,excluded=[],rand=Math.random){
 const avoid=new Set(excluded), chosen=[], words=new Set();
 const pool=questions.filter(q=>topic==='mixed'||q.w.group===topic);
 const shape=topic==='mixed'?shuffle(Object.keys(family),rand):[topic];
 for(let dir=0;dir<3;dir++){
  const groups=topic==='mixed'?[shape[dir],shape[(dir+1)%3]]:[topic,topic];
  for(const g of groups){
   const all=pool.filter(x=>x.dir===dir&&x.w.group===g&&!words.has(x.w.lemma));
   const candidates=all.filter(x=>!avoid.has(x.id));
   const q=shuffle(candidates.length?candidates:all,rand)[0];
   if(q){chosen.push(q.id);words.add(q.w.lemma);}
  }
 }
 return shuffle(chosen,rand);
}
function options(q,topic,rand=Math.random){
 const {w,dir}=q, good=model(w,dir);
 let alternatives=direction.flatMap((_,i)=>i===dir?[]:[model(w,i)]);
 if(topic==='mixed'){
  const cross=Object.keys(family).filter(g=>g!==w.group).map(g=>w.stem+ending(w,dir,g));
  alternatives=[...shuffle(alternatives,rand).slice(0,1),...shuffle(cross,rand).slice(0,1)];
 }
 return shuffle([...new Set([good,...alternatives])],rand);
}
function diagnose(q,value){
 const {w,dir}=q, expected=model(w,dir), v=normalize(value), correct=expected===v;
 const other=direction.findIndex((_,i)=>i!==dir&&model(w,i)===v);
 const wrongGroup=Object.keys(family).find(g=>g!==w.group&&w.stem+ending(w,dir,g)===v);
 const wrongHarmony=Object.keys(harmony).find(k=>k!==w.harmony&&w.stem+ending(w,dir,w.group,k)===v&&v!==expected);
 let kind='other',reason='Сначала определите направление, затем сравните основу и окончание.';
 if(correct){kind='correct';reason=direction[dir].tip;}
 else if(other>=0){kind='direction';reason='Ваш вариант отвечает на «'+direction[other].ru+'», а здесь нужен ответ на «'+direction[dir].ru+'». '+direction[dir].tip;}
 else if(wrongGroup){kind='family';reason='Направление верное, но это окончание из группы «'+family[wrongGroup].label+'». Здесь нужна группа «'+family[w.group].label+'».';
 }else if(wrongHarmony){kind='harmony';reason='Направление выбрано верно. У этого слова гармония основы: '+harmony[w.harmony]+'. Сравните окончания.';
 }else if(w.stem!==w.lemma&&v===w.lemma+ending(w,dir)){kind='stem';reason='Перед этим окончанием последняя гласная основы удлиняется.';}
 else if(fold(v)===fold(expected)){kind='accent';reason='Буквы похожи, но диакритические знаки различаются. Сравните короткий и долгий вариант.';}
 else if(/\p{Script=Cyrillic}/u.test(v)){kind='script';reason='Напишите венгерское слово латиницей. Буквы с диакритикой есть под полем.';}
 return {correct,kind,reason,expected,ending:ending(w,dir),stem:w.stem,rule:family[w.group].rule};
}
const api={family,direction,harmony,lexicon,questions,find,topics,model,frame,round,options,diagnose,normalize};
if(typeof module!=='undefined'&&module.exports)module.exports=api;
else host.HelyragMotor=api;
})(typeof window==='undefined'?globalThis:window);
