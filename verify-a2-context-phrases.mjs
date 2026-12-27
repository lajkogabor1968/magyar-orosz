import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const ctx={window:{}};
runInNewContext(read('a2-guided-lessons.js'),ctx);
const ids=['core-1','core-2','core-3',...ctx.window.A2Units.map(u=>u.id)];
const phrases=ctx.window.A2ContextPhrases;
assert.equal(ids.length,46);
assert.deepEqual(Object.keys(phrases).sort(),[...ids].sort());
const norm=s=>s.normalize('NFC').trim().toLowerCase();
assert.equal(new Set(Object.values(phrases).map(r=>norm(r[0]))).size,46);
assert.equal(new Set(Object.values(phrases).map(r=>norm(r[1]))).size,46);
for(const id of ids){
 const row=phrases[id];assert.equal(row.length,3,id);
 assert.ok(row.every(s=>typeof s==='string'&&s.trim()),id);
 assert.match(row[1],/[А-Яа-яЁё]/u,id);assert.match(row[2],/[А-Яа-яЁё]/u,id);
}
for(const unit of ctx.window.A2Units){assert.match(unit.lesson.grammar[0],/[А-Яа-яЁё]/u,unit.id+' grammar title');assert.match(unit.check.why,/[А-Яа-яЁё]/u,unit.id+' feedback');}
const source=read('lesson-book.js');
assert.match(source,/window\.A2ContextPhrases\?\.\[tableLessonId\]/);
const drill=source.slice(source.indexOf('const phrase=window.A2ContextPhrases'),source.indexOf('const tableBank=window.A2GrammarTables'));
assert.match(drill,/task\.lang='ru'/);
assert.match(drill,/answer=el\('details'/);
assert.match(drill,/model\.lang='hu'/);
assert.doesNotMatch(drill,/localStorage|saveCheckpoint|rememberPractice|testCorrect|\.open\s*=/);
console.log('PASS: 46 lesson-specific Russian-to-Hungarian recall models; closed answer, no scoring or saved-state writes.');
