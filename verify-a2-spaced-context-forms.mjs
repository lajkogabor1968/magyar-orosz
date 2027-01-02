import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {applyA2SpacedContextReview,gitBlobSha} from './a2-spaced-context-januari-review.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const env={window:{}};
for(const name of ['data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js','a2-guided-lessons.js'])runInNewContext(read(name),env);
const book=read('lesson-book.js'),courses=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
env.window.TanmuhelyLinkQuizletLessons(courses);env.window.TanmuhelyEnrichA1A2(courses);
courses.A2.push(...env.window.A2Units.map(u=>u.lesson));assert.equal(courses.A2.length,46);
const rowSource=book.match(/function rowsFor\(lessonIndex,level\)\{[\s\S]*?\nreturn result\}/)?.[0];
assert(rowSource,'Runtime card renderer changed; review manually');
const rowsFor=runInNewContext(rowSource+';rowsFor',{window:env.window,courses});
const installed=read('course-review.js');
const adapter="    // A2-only teacher-reviewed inflected forms for the existing late recall.\n    const reviewed=window.A2ReviewedSpacedForms?.variant(id,task,step);\n    if(reviewed)return reviewed;\n";
const pinnedOriginal=gitBlobSha(installed)==='38892b1d59f427cc1f83eaad8ca5350554d2723a';
const integrated=installed.includes(adapter);
if(integrated){
 assert.equal(installed.split(adapter).length,2);
 // Technical changes in the separate answer handler no longer share the old
 // whole-file SHA. The previously audited variant remains byte-for-byte pinned.
 const variantSource=installed.slice(installed.indexOf('  function variant('),installed.indexOf('  function practice('));
 assert.equal(gitBlobSha(variantSource),'5f0235228645269d9e9e272b062383955807e389','Previously reviewed variant unchanged');
}
const base=integrated?installed.replace(adapter,''):installed,baseSha=gitBlobSha(base);
if(pinnedOriginal)assert.equal(baseSha,'ff9839d6725a4c4b3d29123a7634ebeb9cbfdc38');
const candidate=applyA2SpacedContextReview(base,baseSha);
if(integrated)assert.equal(candidate,installed,'The exact tested candidate is installed');
assert.equal(candidate.replace(/    \/\/ A2-only teacher-reviewed[^\n]*\n    const reviewed=window\.A2ReviewedSpacedForms\?\.variant\(id,task,step\);\n    if\(reviewed\)return reviewed;\n/,''),
 base,'Only a three-line A2 adapter may differ in the candidate');
assert.throws(()=>applyA2SpacedContextReview(base+'\n',baseSha));
assert.throws(()=>applyA2SpacedContextReview(candidate,gitBlobSha(candidate)));
runInNewContext(base,env);
const old=env.window.CourseReview.variant;
runInNewContext(candidate,env);
const variant=env.window.CourseReview.variant,bank=env.window.A2ReviewedSpacedForms;
let total=0,previous=0,newly=0,same=0;
const ids=new Set();
for(let i=0;i<46;i++){
 const rows=rowsFor(i,'A2').slice(0,10);
 for(const row of rows){
  const id='book:A2:'+i+':word:'+row.hu;
  assert(!ids.has(id),'Duplicate review ID '+id);ids.add(id);total++;
  const task={prompt:row.hu,answer:row.ru,choices:[row.ru,'другое слово'],hint:row.example+' — '+row.translation,context:{example:row.example,translation:row.translation,words:rows.map(r=>r.hu)}};
  const original=JSON.stringify(task);
  const old3=old(id,task,3);
  assert.deepEqual(variant(id,task,1),old(id,task,1),'early schedule');assert.deepEqual(variant(id,task,2),old(id,task,2),'second review');
  const actual=variant(id,task,3);
  assert.equal(actual.contextExercise,true,id+' late recall must require input');
  assert.equal(actual.choices.length,0,id);
  assert.equal(actual.accept.length,1,id+' exact taught form');
  assert.equal(actual.prompt.replace('_____',actual.answer),row.example,id+' reconstruct exact audio text');
  assert.equal(actual.translation,row.translation,id);
  assert.equal(actual.hint,row.example+' — '+row.translation,id);
  assert.equal(JSON.stringify(task),original,'No task record mutation');
  if(old3.contextExercise){previous++;assert.deepEqual(actual,old3);same++;}
  else {
   newly++;assert.match(actual.instruction,/не проверка свободного перевода/);
   assert.equal(bank.variant(id,task,2),null);
   assert.equal(bank.variant(id,{...task,context:{...task.context,example:row.example+' ' }},3),null,'No guessed form for older or changed examples');
   assert.equal(bank.variant(id,{...task,answer:'другая семантика'},3),null,'No sense mismatch');
   assert.equal(bank.variant(id,{...task,context:{...task.context,translation:'изменённый перевод'}},3),null);
   assert.deepEqual(variant(id,{...task,context:undefined},3),old(id,{...task,context:undefined},3));
   assert.deepEqual(variant(id.replace('book:A2:','book:A1:'),task,3),old(id.replace('book:A2:','book:A1:'),task,3));
  }
 }
}
assert.equal(total,289);assert.equal(previous,117);assert.equal(newly,172);assert.equal(bank.size,newly);assert.equal(same,117);

// #60 corrected a single required card's Russian meaning AND example translation.
// Keep legacy saved review tasks valid while admitting only the exact new pair.
const floorId='book:A2:1:word:emelet';
const floorExample='A harmadik emeleten lakunk.';
const floorLegacy={ru:'этаж над уровнем земли (földszint — уровень земли)',translation:'Мы живём на третьем этаже по венгерскому счёту (над уровнем земли).'};
const floorCorrected={ru:'этаж (венгерская нумерация: földszint — первый этаж; első emelet — второй этаж по российскому счёту)',translation:'Мы живём на четвёртом этаже.'};
const floorTask=(ru,translation)=>({prompt:'emelet',answer:ru,choices:[ru,'другое слово'],context:{example:floorExample,translation,words:['emelet']}});
for(const pair of [floorLegacy,floorCorrected]){
 const task=floorTask(pair.ru,pair.translation),before=JSON.stringify(task);
 const late=variant(floorId,task,3);
 assert.equal(late.prompt,'A harmadik _____ lakunk.');
 assert.equal(late.answer,'emeleten');assert.deepEqual(Array.from(late.accept),['emeleten']);
 assert.equal(late.translation,pair.translation);assert.equal(late.hint,floorExample+' — '+pair.translation);
 assert(late.instruction.includes(pair.ru));assert.equal(JSON.stringify(task),before);
 assert.deepEqual(variant(floorId,task,2),old(floorId,task,2));
}
for(const [ru,translation] of [[floorLegacy.ru,floorCorrected.translation],[floorCorrected.ru,floorLegacy.translation],[floorCorrected.ru,'Другая фраза.']]){
 assert.equal(bank.variant(floorId,floorTask(ru,translation),3),null,'No mixed or guessed sense/translation pair');
}
assert.equal(bank.variant(floorId,{...floorTask(floorCorrected.ru,floorCorrected.translation),context:{example:'A második emeleten lakunk.',translation:floorCorrected.translation}},3),null);

assert.deepEqual(variant('advanced:B1:0:1',{prompt:'x',answer:'y',choices:['y'],reverseChoices:['x','z']},2),
 old('advanced:B1:0:1',{prompt:'x',answer:'y',choices:['y'],reverseChoices:['x','z']},2));
if(process.env.A2_SPACED_BASE){
 const baseline={window:{}};runInNewContext(read(process.env.A2_SPACED_BASE),baseline);
 const current={window:{}};runInNewContext(read('a2-guided-lessons.js'),current);
 delete current.window.A2ReviewedSpacedForms;
 assert.equal(JSON.stringify(current.window),JSON.stringify(baseline.window),'Existing lesson/phrase/audio/score data unchanged');
}
console.log('PASS: 289/289 assessed A2 card contexts; 117 existing exact, 172 teacher-reviewed inflected forms; early stages and saved tasks unchanged.');
