import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const recap=data.A2Units.find(u=>u.id==='a2-recap');
const [title,prompt,sample]=recap.lesson.composition;
assert.equal(title,'Повторение A2: неделя в Венгрии');
assert.match(prompt,/Напишите 8–10 предложений/);
assert.match(prompt,/Дополнительная проверка памяти \(по желанию, без оценки\): прежде чем смотреть на примеры/);
for(const phrase of ['где нужно пересесть','с какого пути отправляется следующий поезд','сколько времени у вас на пересадку','почему вам нужно отправиться раньше','Допустимы разные правильные ответы.'])assert.ok(prompt.includes(phrase),phrase);
assert.equal(sample.split(' / ').length,8);
assert.equal(recap.writingTranslations.length,8);
assert.equal(recap.lesson.min,8);
if(process.env.A2_RECALL_BASE){
 const baseline=load(process.env.A2_RECALL_BASE);
 const before=baseline.A2Units.find(u=>u.id==='a2-recap').lesson.composition[1];
 assert.ok(prompt.startsWith(before));
 recap.lesson.composition[1]=before;
 assert.deepEqual(data,baseline,'Only the optional recap instruction may change');
}
console.log('PASS: optional new-context rail retrieval; existing composition, examples, score and data unchanged.');
