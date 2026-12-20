import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const ctx=vm.createContext({window:{},console});
const scripts=['data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js','a1-topic-supplements.js','a1-guided-lessons-next.js',...['13-16','17-20','21-24','25-28','29-32','33-36','37-40','41-44','45-46'].map(range=>'a1-guided-lessons-'+range+'.js'),'a1-grammar-focus.js','a1-load-guide.js'];
for(const f of scripts)vm.runInContext(read(f),ctx,{filename:f});
const s=read('lesson-book.js');
function segment(a,b){const start=s.indexOf(a),end=s.indexOf(b,start);assert.ok(start>=0&&end>start,a);return s.slice(start,end)}
vm.runInContext(segment('const courses=','let writingMisses=')+segment('const checks=','function lessonKey()')+"let level='A1',lessonIndex=0;"+segment('function rows()','// Teacher-authored transfer questions')+"window.audit=courses.A1.map((l,i)=>({l,rows:rowsFor(i,'A1'),check:checks['A1:'+i]||checks[l.title],translation:dialogueTranslations[l.title]}));window.auditPrior=priorA1Cards;",ctx);
const units=ctx.window.audit,focus=ctx.window.TanmuhelyA1GrammarFocus,guide=ctx.window.TanmuhelyA1LoadGuide;
assert.equal(units.length,46);assert.equal(focus.length,46);
const high=[];let maxOptional=0;
for(const [i,{l,rows,check,translation}] of units.entries()){
 const label='A1:'+i;
 assert.ok(rows.length>=10&&rows.every(r=>['hu','ru','example','translation'].every(k=>typeof r[k]==='string'&&r[k].trim())),label+' cards');
 assert.ok(l.grammar.length>=3&&focus[i].trim().length>20,label+' grammar');
 assert.ok(l.dialogue.length===translation.length&&translation.every(x=>typeof x==='string'&&x.trim()),label+' dialogue');
 assert.ok(l.reading.lines.length>0&&l.reading.options[l.reading.answer],label+' reading');
 assert.ok(check.q&&check.a[check.ok]&&check.why,label+' check');
 const info=guide.describe(units.map(u=>u.l),i,rows,10,{},ctx.window.auditPrior(i));
 assert.equal(info.core,10);assert.equal(info.newCore+info.earlier,10);
 assert.equal(info.highLoad,info.newCore>8);
 if(info.highLoad)high.push(i+1);maxOptional=Math.max(maxOptional,info.optional);
 console.log(label+' '+l.title+' | new core '+info.newCore+' / 10 | optional '+info.optional);
}
assert.equal(high.length,24);assert.equal(maxOptional,46);
console.log('PASS 46 lessons; high new-core lessons:',high.join(', '),'max optional:',maxOptional);
