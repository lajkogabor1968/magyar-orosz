// Run: node verify-a1-grammar-journal.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext,Script} from 'node:vm';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const data=new Map();const ctx={window:{},localStorage:{getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)}};
for(const f of ['a1-grammar-review-bank.js','a1-grammar-journal.js'])runInNewContext(read(f),ctx);
const b=ctx.window.TanmuhelyA1GrammarBank,j=ctx.window.TanmuhelyA1GrammarJournal;
assert.equal(Object.keys(b.topics).length,12);
for(const t of Object.values(b.topics)){assert.equal(t.items.length,3);for(const q of t.items){assert.equal(q.length,4);assert.equal(new Set(q.slice(1)).size,3)}}
for(const m of Object.values(b.map))for(const t of Object.values(m))assert.ok(b.topics[t]);
const q={q:'Where?',a:['wrong','right','other'],ok:1,why:'Rule'};
j.capture('A2:7',0,q);assert.equal(data.size,0);
j.capture('A1:7',1,q);assert.equal(data.size,0);
j.capture('A1:7',0,q);assert.equal(j.read().harmony.errors,1);
j.capture('A1:0',0,q);assert.equal(j.read()['question:A1:0'].question.ok,1);
let x=j.update({},false,0);assert.equal(x.errors,1);assert.equal(x.active,true);
x=j.update(x,true,1);assert.equal(x.streak,1);assert.equal(j.update(x,true,2).streak,1);
x=j.update(x,true,86400001);assert.equal(x.active,false);
x=j.update(x,false,86400002);assert.equal(x.active,true);assert.equal(x.streak,0);assert.equal(x.errors,2);
const book=read('lesson-book.js'),html=read('index.html');
assert.match(book,/level==='A1'&&window\.TanmuhelyA1GrammarJournal/);
assert.match(html,/href="a1-grammar-review\.html"/);
assert.ok(html.indexOf('src="a1-grammar-journal.js')<html.indexOf('src="lesson-book.js'));
for(const f of ['lesson-book.js','a1-grammar-review-ui.js'])new Script(read(f));
console.log('A1 grammar journal: 12 topics, 36 items, A2 isolation, state and syntax checks.');
