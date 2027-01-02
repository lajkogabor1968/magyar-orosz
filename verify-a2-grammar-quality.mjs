import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const load=p=>{const c={window:{}};runInNewContext(read(p),c);return JSON.parse(JSON.stringify(c.window.A2GrammarDrills));};
const bank=load('a2-grammar-drills.js');
assert.equal(Object.keys(bank).length,46);
assert.equal(Object.values(bank).flat().length,368);
const inherited=[
 ['culture-leisure',2,'Anná___ tetszik a dal.','nak'],
 ['restaurant-order',2,'A sajtból húsz deká___ kérek.','t'],
 ['core-2',0,'в новую квартиру','ba'],
 ['travel-personal',2,'в Печ','re'],
 ['sports',3,'на тренировку','re'],
 ['moving-home',2,'уношу стул от окна','tól'],
 ['gift',0,'для Анны','nak'],
 ['memorable-day',2,'несмотря на плохую погоду','ellenére'],
 ['technology',1,'скачай приложение','le'],
 ['parcel',3,'распишитесь здесь','alá']
];
const own=[
 ['core-1',1,4,'В слове terv гласная переднего ряда e','ről'],
 ['appointment',3,0,'в среду','n'],
 ['weekday',3,0,'в мастерскую','be'],
 ['culture-leisure',3,0,'в субботу','on'],
 ['weekend-future',3,0,'в кино','moziba'],
 ['travel-personal',3,0,'на поезде, транспорт','tal'],
 ['memorable-day',1,0,'мы не отправились в путь вовремя, речь о начале поездки','el'],
 ['gift',2,0,'моим друзьям','nak'],
 ['help-neighbour',1,0,'с моим соседом','mal'],
 ['restaurant-order',6,4,'После корпоративного обеда','számlát'],
 ['course-enrolment',4,0,'кратко излагаю основное','összefoglalom']
];
for(const [id,i,hint,answer] of inherited){
 assert(bank[id][i][0].includes(hint),id);assert.equal(bank[id][i][1],answer,id);
}
for(const [id,i,field,hint,answer] of own){
 assert(bank[id][i][field].includes(hint),id);assert.equal(bank[id][i][1],answer,id);
}
// #66's reviewed clarifications intentionally supersede earlier wording.
const newer=[
 ['repair',0,'укажите причину','mert'],['repair',1,'укажите следствие','ezért'],['repair',2,'именно потому, что','Azért'],['repair',3,'выберите форму будущего времени','leszek'],
 ['new-colleague',2,'я и сейчас здесь живу','élek'],['doctor',1,'Most ___ a lábaim.','fájnak'],['wishes',0,'выразите желание в условном наклонении','bérelnék'],
 ['memorable-day',1,'речь о начале поездки','el'],['unexpected-meeting',1,'я живу здесь уже полгода','élek'],
 ['weather-change',0,'из-за ветра','miatt'],['weather-change',1,'укажите следствие','ezért'],['course-enrolment',0,'записываюсь на курс','ra']
];
for(const [id,i,hint,answer] of newer){assert(bank[id]?.[i]?.[0].includes(hint),id);assert.equal(bank[id][i][1],answer,id);}
assert.equal(bank['culture-leisure'][2][0].replace('___','nak'),'Annának tetszik a dal.');
assert.equal(bank['restaurant-order'][2][0].replace('___','t'),'A sajtból húsz dekát kérek.');
assert.match(bank.doctor[1][4],/Fáj a lábam/);
assert.match(bank['course-enrolment'][4][4],/выделяю главное.*elmesélem — пересказываю/);
assert.deepEqual(bank['memorable-day'][1].slice(1,4),['el','vissza','be']);
assert.match(read('a2-guided-lessons.js'),/Lábam может означать и одну ногу, и обе ноги/);
assert(!read('a2-guided-lessons.js').includes('Это одна моя нога; fájnak требует множественного подлежащего.'));
const ownIds=new Set(own.map(([id,i])=>id+':'+i));
const newerIds=new Set(newer.map(([id,i])=>id+':'+i));
if(process.env.A2_GRAMMAR_PREVIOUS){
 const old=load(process.env.A2_GRAMMAR_PREVIOUS);
 const allowed=new Set([...ownIds,...newerIds,...inherited.map(([id,i])=>id+':'+i),'doctor:1']);
 const changed=[];
 for(const [id,rows] of Object.entries(bank)){
  assert.equal(rows.length,old[id].length);
  for(const [i,row] of rows.entries()){
   assert.equal(row[1].toLocaleLowerCase('hu-HU'),old[id][i][1].toLocaleLowerCase('hu-HU'),id+' solution index '+i);
   if(id==='doctor'&&i===1)assert.deepEqual(row.slice(1,4).map(v=>v.toLocaleLowerCase('hu-HU')),old[id][i].slice(1,4).map(v=>v.toLocaleLowerCase('hu-HU')),id+' choices '+i);
   else if(id!=='memorable-day'||i!==1)assert.deepEqual(row.slice(1,4),old[id][i].slice(1,4),id+' choices '+i);
   if(JSON.stringify(row)!==JSON.stringify(old[id][i])){assert(allowed.has(id+':'+i));changed.push(id+':'+i);}
  }
 }
 assert.equal(changed.length,changed.every(id=>newerIds.has(id))?12:32,'only declared corrections, including #66');
}
if(process.env.A2_GRAMMAR_CLAUDE){
 const baseline=load(process.env.A2_GRAMMAR_CLAUDE);
 for(const [id,rows] of Object.entries(baseline)){
  assert.equal(rows.length,4);
  for(const [i,row] of rows.entries()){
   if(!ownIds.has(id+':'+i)&&!newerIds.has(id+':'+i))assert.deepEqual(bank[id][i],row,'Preserve #60 correction and other original items: '+id+':'+i);
   else assert.equal(bank[id][i][1].toLocaleLowerCase('hu-HU'),row[1].toLocaleLowerCase('hu-HU'));
  }
 }
}
if(process.env.A2_GRAMMAR_GUIDED_PREVIOUS){
 const old=read(process.env.A2_GRAMMAR_GUIDED_PREVIOUS);
 const changed=old.replace('Это одна моя нога; fájnak требует множественного подлежащего.','Lábam может означать и одну ногу, и обе ноги; о парных частях тела по-венгерски часто говорят в единственном числе: Fáj a lábam. Но в этом предложении fájnak требует множественного подлежащего: lábaim.');
 assert.equal(read('a2-guided-lessons.js'),changed,'Only #60 Russian body-part feedback changes; no other guided data');
}
console.log('PASS: 368 drills, 11 #60 rows and guided feedback preserved, 11 additional reviewed rows and 12 #66 clarifications, stable answers (doctor lower-case correction) and other data.');
