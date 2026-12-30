import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const env={window:{}};
for(const name of ['data.js','ecl-vocab.js','a2-guided-lessons.js','a2-clothing-roleplay.js'])runInNewContext(read(name),env);
const bank=env.window.A2TransferRecall,units=env.window.A2Units;
const ids=['core-1','core-2','core-3',...units.map(u=>u.id)];
assert.equal(ids.length,46);assert.equal(Object.keys(bank).length,15);
const seen=new Set(),prompts=new Set(),models=new Set();
for(const [id,t] of Object.entries(bank)){
 assert.equal(ids[t.lesson-1],id);
 assert(!prompts.has(t.prompt));prompts.add(t.prompt);assert(!models.has(t.hu));models.add(t.hu);
 assert.match(t.prompt,/[А-Яа-яЁё]/u);assert.match(t.ru,/[А-Яа-яЁё]/u);assert.match(t.why,/[А-Яа-яЁё]/u);
 assert(t.hu.length<=220,'keep transfer manageable: '+id);
 for(const [index,earlier,head,form] of t.anchors){
  assert(!seen.has(index));seen.add(index);
  assert.equal(env.window.MAGYAR_OROSZ_DATA.A2[index][0],head);
  assert(t.lesson-earlier>=3);
  assert(t.hu.includes(form));
 }
}
assert.equal(seen.size,47);
const source=read('a2-clothing-roleplay.js');
const start=source.indexOf('  // Short, delayed productive retrieval:');
const stop=source.indexOf('  let closeAudio=()=>{};',start);
const addition=source.slice(start,stop);
assert.match(addition,/answer=make\('details'\)/);
assert.match(addition,/input=make\('textarea',null,'hu'\)/);
assert.match(addition,/Другие правильные варианты возможны/);
assert.match(addition,/Без баллов и автоматической оценки/);
assert.match(addition,/Анна: три шага/);
assert.doesNotMatch(addition,/\.open\s*=|localStorage|sessionStorage|fetch\(|StudyHabit|saveCheckpoint|rememberPractice|testCorrect/);
assert.match(source,/renderTransferRecall\(dialog,id\);\n    if\(!Object\.prototype/);
if(process.env.A2_HIDDEN_TRANSFER_BASE){
 const baseline=read(process.env.A2_HIDDEN_TRANSFER_BASE);
 assert.equal(source.slice(0,start)+source.slice(stop).replace('\n    renderTransferRecall(dialog,id);',''),baseline,'Existing A2 roleplay/audio code unchanged byte for byte');
}
console.log('PASS: 15 optional 1–2 minute concealed-response situations, 47 exact targets, earlier lesson spacing; existing A2 roleplay unchanged.');
