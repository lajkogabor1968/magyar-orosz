import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8');
const env={window:{}};vm.runInNewContext(read('data.js'),env);
const row=env.window.MAGYAR_OROSZ_DATA.A1.filter(r=>r[0]==='báty');
assert.equal(row.length,1);assert.equal(JSON.stringify(row[0]),JSON.stringify(['báty','старший брат','Ez a bátyám, Tamás.','Это мой старший брат Тамаш.']));
assert(!env.window.MAGYAR_OROSZ_DATA.A1.some(r=>r[0]==='bátya'));
for(const f of ['a1-vocab-route.js','a1-game-context.js','a1-topic-supplements.js','a1-grammar-review-bank.js','a1-oktatokjatekok.html']){
 const s=read(f);assert(!s.includes('bátya'),f);assert(s.includes('báty'),f);
}
vm.runInNewContext(read('audio/elevenlabs-pilot.js'),env);
const m=env.window.TanuloElevenLabsPilot.clips;
assert.equal(m[JSON.stringify(['female','báty'])],'audio/elevenlabs/f540e554a68893abae0d8a6d8e591bed.mp3');
assert.equal(m[JSON.stringify(['female','bátya'])],'audio/elevenlabs/4a059ef8c7b0914b3bc748b59006ad3e.mp3');
const clip=fs.readFileSync(new URL(m[JSON.stringify(['female','báty'])],import.meta.url));assert.equal(createHash('sha1').update('blob '+clip.length+'\0').update(clip).digest('hex'),'419a7b03e742bfa6dbc97a9d839cf6d03016b90b');
assert(read('index.html').includes('<p class="teacher-credit">Курс венгерского языка под методическим руководством опытного педагога (Lajkó Gábor, Mesterpedagógus, Венгрия).</p>'));
const historyEnv={window:{}};vm.runInNewContext(read('a1-sense-history.js'),historyEnv);
const oldKey=JSON.stringify(['bátya','старший брат']),newKey=JSON.stringify(['báty','старший брат']),old={typedVerified:true,due:123,correct:4},other={x:1};
const original={[oldKey]:old,other},migrated=historyEnv.window.TanmuhelyA1SenseHistory(original);
assert.equal(migrated[newKey],old);assert.equal(migrated[oldKey],old);assert.equal(migrated.other,other);assert(!(newKey in original));
assert.equal(historyEnv.window.TanmuhelyA1SenseHistory({...original,[newKey]:other})[newKey],other);
const KEY='magyarorosz.a1-coverage-trainer.v1',store=new Map([[KEY,JSON.stringify({'bátya':{correct:3,streak:3,wrong:0,huRu:2,ruHu:1,due:123},egy:{correct:2}})]]);
const e={window:{},localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}};vm.runInNewContext(read('a1-adaptive.js'),e);
const A=e.window.TanmuhelyAdaptive;assert.equal(A.norm('báty'),'báty');assert.notEqual(A.norm('bátya'),A.norm('báty'));assert.equal(A.read().báty.correct,3);assert.equal(A.summary(row,A.read(),1000).seen,1);
A.save('báty',true,'hu-ru',1000);const saved=JSON.parse(store.get(KEY));assert.equal(saved.bátya.correct,4);assert(!('báty' in saved));assert.deepEqual(saved.egy,{correct:2});
console.log('PASS: báty exact Noemi MP3, correct source forms, original example and legacy progress preserved; teacher credit exact.');
