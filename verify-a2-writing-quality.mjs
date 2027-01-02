import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
const read=p=>fs.readFileSync(p,'utf8');
const load=t=>{const c={window:{}};vm.runInNewContext(t,c);return JSON.parse(JSON.stringify(c.window));};
const source=read(new URL('./a2-guided-lessons.js',import.meta.url)),data=load(source);
const promptChecks={
 'neighbourhood':/новый знакомый.*по венгерскому счёту/,
 'market-quantity':/одним из двух способов.*единственное число существительного после количества/,
 'family-possessive':/значением «мои».*testvéreim \(-eim\).*barátaim \(-aim\)/,
 'clothing-description':/само прилагательное не получает окончания множественного числа/,
 'weather-change':/пять предложений.*хотите пойти гулять.*желаемый план/,
 'moving-home':/пять предложений о вымышленном переезде/,
 'gift':/пять фраз о покупке подарка/,
 'sports':/пять фраз.*что вы умеете и чего не умеете; как часто/,
 'directions':/Составьте пять фраз/,
 'phone-message':/пять фраз: кто звонил.*попросите коллегу дождаться Марты/,
 'a2-recap':/Напишите 8–10 предложений.*минимум восемь разных предложений/
};
const ruChecks={
 'lost':{3:'На моей сумке два кармана.'},
 'doctor':{1:'Как давно вас беспокоят симптомы?'},
 'memorable-day':{2:'Потом дождь перестал идти, поэтому мы немного погуляли по городу.'},
 'clothing-description':{2:'Это пальто слишком широкое.'},
 'library':{1:'До какого дня я могу оставить книгу у себя?'}
};
assert.equal(data.A2Units.length,43);
const lookup=Object.fromEntries(data.A2Units.map(u=>[u.id,u]));
for(const [id,re] of Object.entries(promptChecks)){assert.match(lookup[id].lesson.composition[1],re,id);assert.match(lookup[id].lesson.composition[1],/По желанию, устно: 1\).*2\).*3\)/,id);}
for(const [id,pairs] of Object.entries(ruChecks))for(const [i,ru] of Object.entries(pairs))assert.equal(lookup[id].writingTranslations[i],ru,id);
for(const u of data.A2Units){assert.equal(u.lesson.composition[2].split(/\s+\/\s+/).length,u.writingTranslations.length,u.id);assert.equal(u.lesson.min,u.id==='a2-recap'?8:5);}
const baselinePath=process.env.A2_WRITING_QUALITY_BASE;
if(baselinePath){
 const old=read(baselinePath),sha=createHash('sha1').update('blob '+Buffer.byteLength(old)+'\0').update(old).digest('hex');
 assert.equal(sha,'d1e0abeb46d549ccb3f624ded2b60fc52d8ffb38','Use reviewed baseline, not an arbitrary previous file');
 const base=load(old);
 for(let i=0;i<base.A2Units.length;i++){
  const before=base.A2Units[i],after=data.A2Units[i];assert.equal(before.id,after.id);
  if(promptChecks[after.id]){
   assert.notEqual(after.lesson.composition[1],before.lesson.composition[1]);
   // Preserve the full optional oral directions and subsequent recall exactly.
   const k='По желанию, устно:';
   assert.equal(after.lesson.composition[1].slice(after.lesson.composition[1].indexOf(k)),before.lesson.composition[1].slice(before.lesson.composition[1].indexOf(k)),after.id);
   after.lesson.composition[1]=before.lesson.composition[1];
  }
  for(const j of Object.keys(ruChecks[after.id]||{})){assert.notEqual(after.writingTranslations[j],before.writingTranslations[j]);after.writingTranslations[j]=before.writingTranslations[j];}
 }
 assert.deepEqual(data,base,'No other data may change: IDs, HU audio-bound text and models, score/min, prior models, recall, lexical forms and optional banks');
}
console.log('PASS: 11 revised Russian production prompts + 5 Russian model translations in 15 units; unchanged HU/IDs/minima/prior recall with optional pinned baseline.');
