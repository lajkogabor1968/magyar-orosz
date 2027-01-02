import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const env={window:{}};
for(const name of ['data.js','ecl-vocab.js','a2-guided-lessons.js','a2-clothing-roleplay.js'])runInNewContext(read(name),env);
const bank=env.window.A2TransferRecall,units=env.window.A2Units;
const ids=['core-1','core-2','core-3',...units.map(u=>u.id)];
assert.equal(ids.length,46);assert.equal(Object.keys(bank).length,39);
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
assert.equal(seen.size,113);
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
if(process.env.A2_HIDDEN_TRANSFER_PREVIOUS){
 const old={window:{}};runInNewContext(read(process.env.A2_HIDDEN_TRANSFER_PREVIOUS),old);
 const prior=old.window.A2TransferRecall;assert.equal(Object.keys(prior).length,32);
 for(const [id,t] of Object.entries(prior))assert.equal(JSON.stringify(bank[id]),JSON.stringify(t),'previous transfer unchanged: '+id);
 assert.equal(Object.keys(bank).filter(id=>!Object.prototype.hasOwnProperty.call(prior,id)).length,7);
 const oldSource=read(process.env.A2_HIDDEN_TRANSFER_PREVIOUS);
 const stripBank=x=>x.replace(/(const transferRecall = )[\s\S]*?(;\n  window.A2TransferRecall=transferRecall;)/,'$1$2');
 assert.equal(stripBank(source),stripBank(oldSource),'only transfer data may change in this wave');
}
console.log('PASS: 39 optional 1–2 minute concealed-response situations, 113 exact targets, earlier lesson spacing; existing A2 roleplay unchanged.');
