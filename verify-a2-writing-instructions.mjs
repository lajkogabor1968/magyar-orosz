import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {applyA2WritingInstructions,gitBlobSha,oldCompositionStart,newCompositionStart} from './a2-writing-instructions-januari-review.mjs';
const read=p=>fs.readFileSync(p,'utf8');
const book=read(new URL('./lesson-book.js',import.meta.url));
const core=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]).A2;
const ctx={window:{}};vm.runInNewContext(read(new URL('./a2-guided-lessons.js',import.meta.url)),ctx);
const units=[...core,...ctx.window.A2Units.map(u=>u.lesson)];
assert.equal(units.length,46);
let total=0,required=0,max=0,requiredMax=0;
for(const l of units){
 const raw=l.composition[1],marker=' По желанию, устно:',at=raw.indexOf(marker);
 assert(at>0&&raw.indexOf(marker,at+marker.length)<0,'Exactly one optional suffix per lesson');
 const main=raw.slice(0,at),optional=raw.slice(at+1);
 assert.equal(main+' '+optional,raw);
 assert.match(optional,/^По желанию, устно: 1\).*2\).*3\)/);
 assert(l.min===5||l.min===8);
 total+=raw.length;required+=main.length;max=Math.max(max,raw.length);requiredMax=Math.max(requiredMax,main.length);
}
assert.equal(total,28998);assert.equal(required,11870);assert.equal(max,1069);assert.equal(requiredMax,455);
const pinned=process.env.A2_WRITING_INSTRUCTIONS_BASE;
if(pinned){
 const old=read(pinned),expected='c307fa251e527dbbbb842a0b555c1a75692c5201';
 assert.equal(gitBlobSha(old),expected);
 const newBook=applyA2WritingInstructions(old,expected);
 assert.equal(newBook.replace(newCompositionStart,oldCompositionStart),old,'Only exact A2 presentation change allowed');
 assert.throws(()=>applyA2WritingInstructions(old+' ',expected),/Shared source changed/);
 assert.throws(()=>applyA2WritingInstructions(book,gitBlobSha(book)),/prior pinned/);
 assert.equal(gitBlobSha(book),'086676a370ebf19d8f33ca80678e007c5d078848','Protected shared runtime unchanged');
 console.log('Candidate',gitBlobSha(newBook));
}
console.log('PASS 46/46 exact main+optional preservation, '+total+' → '+required+' initially visible characters, max '+max+' → '+requiredMax+', data and minima unchanged.');
