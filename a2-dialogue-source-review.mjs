// Manual full-data regression of the original and separate dialogue candidate.
// Supply the directory with lesson-book.js, lesson-book.dialogue-review.js,
// the A1 continuation files and a2-guided-lessons.js from the same revision.
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
const dir=path.resolve(process.argv[2]||'.');
const load=f=>fs.readFileSync(path.join(dir,f),'utf8');
function inspect(f){
 const ctx={window:{}};
 for(const file of fs.readdirSync(dir).filter(f=>/^a1-guided-lessons.*\.js$|^a2-guided-lessons\.js$/.test(f)))vm.runInNewContext(load(file),ctx);
 const s=load(f);
 const a=s.slice(s.indexOf('const courses='),s.indexOf('\nconst dialogueTranslations='));
 const d=s.slice(s.indexOf('const dialogueTranslations='),s.indexOf('\n',s.indexOf('const dialogueTranslations=')));
 const block=s.slice(s.indexOf('const checks='),s.indexOf('// Append optional thematic cards'));
 return JSON.parse(vm.runInNewContext(a+';'+d+';'+block+
 '\nJSON.stringify({courses,checks,a1:courses.A1.map(l=>dialogueTranslations[l.title]),a2:courses.A2.map((l,i)=>typeof a2DialogueTranslations==="undefined"?dialogueTranslations[l.title]:a2DialogueTranslations[i]),expected:window.A2Units.map(u=>u.translations)})',ctx));
}
const a=inspect('lesson-book.js'),b=inspect('lesson-book.dialogue-review.js');
assert.equal(a.a1.length,46);assert.equal(a.a2.length,46);
assert.deepEqual(a.courses,b.courses);assert.deepEqual(a.checks,b.checks);
assert.deepEqual(a.a1,b.a1);assert.deepEqual(b.a2.slice(3),b.expected);
assert.deepEqual(b.a2.slice(0,3),a.a2.slice(0,3));
for(const [i,l] of b.courses.A2.entries())assert.equal(b.a2[i].length,l.dialogue.length);
const changed=b.a2.map((x,i)=>JSON.stringify(x)!==JSON.stringify(a.a2[i])?i+1:null).filter(Boolean);
assert.deepEqual(changed,[11,18,40]);
console.log('PASS 46 A1 arrays unchanged, 46 A2 dialogue arrays correct, only three A2 arrays changed; courses/checks identical');
