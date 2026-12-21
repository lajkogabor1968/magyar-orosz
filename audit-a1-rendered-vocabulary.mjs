// Exact headword and rendered-card coverage, independent of learner proficiency.
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const norm=s=>s.normalize('NFC').trim().toLocaleLowerCase('hu-HU');
const ctx={window:{}};
const load=name=>runInNewContext(read(name),ctx,{filename:name});
load('data.js');load('ecl-vocab.js');
const core=ctx.window.MAGYAR_OROSZ_DATA.A1.map(r=>[...r]);
for(const file of ['quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js'])load(file);
const book=read('lesson-book.js');
const courses=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
load('a1-guided-lessons-next.js');courses.A1.push(...ctx.window.TanmuhelyA1Continuation.lessons);
for(const range of ['13-16','17-20','21-24','25-28','29-32','33-36','37-40','41-44','45-46']){
 load('a1-guided-lessons-'+range+'.js');
 courses.A1.push(...ctx.window['TanmuhelyA1Units'+range.replace('-','to')].lessons);
}
load('a1-topic-supplements.js');
for(const [i,rows] of Object.entries(ctx.window.TanmuhelyA1TopicSupplements)){
 const l=courses.A1[Number(i)];if(!l)throw Error('Invalid supplement index '+i);
 l.supplemental=[...(l.supplemental||[]),...rows];
}
const renderer=book.match(/function rows\(\)\{[\s\S]*?\nreturn result\}/)?.[0];
if(!renderer)throw Error('Cannot locate card renderer');
const required=new Set(),visible=new Set(),locations=new Map();
for(const [i,l] of courses.A1.entries()){
 const rows=runInNewContext('const courses={A1:{[lessonIndex]:lesson()}};\n'+renderer+';rows()',{window:ctx.window,level:'A1',lessonIndex:i,lesson:()=>l});
 for(const [j,r] of rows.entries()){
  const k=norm(r.hu);visible.add(k);
  if(j<10)required.add(k);
  if(!locations.has(k))locations.set(k,[]);
  locations.get(k).push({lesson:i+1,required:j<10});
 }
}
function report(rows){
 const heads=[...new Set(rows.map(r=>norm(r[0])))];
 const senses=new Set(rows.map(r=>JSON.stringify([norm(r[0]),r[1].normalize('NFC').trim()])));
 return {entries:rows.length,headwords:heads.length,senses:senses.size,required:heads.filter(w=>required.has(w)).length,visible:heads.filter(w=>visible.has(w)).length,missing:heads.filter(w=>!visible.has(w)),notRequired:heads.filter(w=>!required.has(w))};
}
const base=report(core),expanded=report(ctx.window.MAGYAR_OROSZ_DATA.A1);
console.log(JSON.stringify({lessons:courses.A1.length,base,expanded,locations:Object.fromEntries(locations)},null,2));
if(courses.A1.length!==46||base.missing.length){process.exitCode=1}
