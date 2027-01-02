import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {primaryBank,applyA2GrammarExamples,gitBlobSha,oldRenderer,newRenderer} from './a2-grammar-examples-januari-review.mjs';
const read=p=>fs.readFileSync(p,'utf8');
const book=read(new URL('./lesson-book.js',import.meta.url)),core=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]).A2;
function load(s){const c={window:{}};vm.runInNewContext(s,c);return JSON.parse(JSON.stringify(c.window));}
const guided=load(read(new URL('./a2-guided-lessons.js',import.meta.url)));
assert.equal(guided.A2Units.length,43);assert.equal(Object.keys(primaryBank.rows).length,43);
let first=0,extra=0;
for(const u of guided.A2Units){
 const full=u.lesson.grammarTable,base=primaryBank.rows[u.id];
 assert(Array.isArray(base)&&base.length>=3,u.id);
 assert.deepEqual(full.slice(0,base.length),base,u.id);
 assert.deepEqual([...base,...full.slice(base.length)],full,u.id);
 first+=base.length;extra+=full.length-base.length;
}
assert.equal(first,141);assert.equal(extra,375);assert.deepEqual(core.map(l=>l.grammarTable.length),[6,3,3]);
if(process.env.A2_GRAMMAR_PREFIX_BASE){const old=read(process.env.A2_GRAMMAR_PREFIX_BASE);assert.equal(gitBlobSha(old),primaryBank.sourceBlob);assert.deepEqual(Object.fromEntries(load(old).A2Units.map(u=>[u.id,u.lesson.grammarTable])),primaryBank.rows);}
if(process.env.A2_GRAMMAR_EXAMPLES_BOOK_BASE){
 const base=read(process.env.A2_GRAMMAR_EXAMPLES_BOOK_BASE),sha='5fa442250ab64218e10c497102b2d9c82b609469';
 assert.equal(gitBlobSha(base),sha);const candidate=applyA2GrammarExamples(base,sha);
 assert.equal(candidate.replace(newRenderer,oldRenderer),base);
 assert.throws(()=>applyA2GrammarExamples(base+' ',sha),/Shared source changed/);
 assert.equal(gitBlobSha(book),'086676a370ebf19d8f33ca80678e007c5d078848');
 // Actual renderer logic: altered prefix/id falls back to all rows rather than hiding new teaching.
 const fn=vm.runInNewContext('(examples,tableLessonId)=>{'+newRenderer.slice(newRenderer.indexOf('  const primaryRows='),newRenderer.indexOf('  target.append('))+'return count;}');
 const u=guided.A2Units[0],x=u.lesson.grammarTable;
 assert.equal(fn(x,u.id),primaryBank.rows[u.id].length);
 const copy=JSON.parse(JSON.stringify(x));copy[0][1]+=' changed';
 assert.equal(fn(copy,u.id),copy.length);assert.equal(fn(x,'core-1'),x.length);
 console.log('Candidate',gitBlobSha(candidate));
}
console.log('PASS: 43/43 original prefixes 141 rows +375 optional; 12 core rows unchanged. Exact fail-open guard.');
