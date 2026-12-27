// Run: node verify-a1-load-guide.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const ctx={window:{}};runInNewContext(read('a1-load-guide.js'),ctx);
const describe=ctx.window.TanmuhelyA1LoadGuide.describe;
const lessons=[{words:['alma','körte']},{words:['alma','tűz','szék','ház','ajtó','ablak','víz','tea','könyv','toll']}];
const cards=lessons[1].words.map(hu=>({hu,ru:'x'}));
const info=describe(lessons,1,[...cards,{hu:'extra',ru:'x'}],10,{[JSON.stringify(['tűz','x'])]:{typedVerified:true}});
assert.equal(info.highLoad,false);assert.equal(describe(lessons,1,cards,10).highLoad,true);assert.equal(info.newListed,9);assert.equal(info.newCore,8);assert.equal(info.earlier,1);assert.equal(info.verified,1);assert.equal(info.optional,1);
assert.equal(info.status[0],'earlier');assert.equal(info.status[1],'verified');
assert.equal(describe(lessons,1,cards,10,{[JSON.stringify(['tűz','different sense'])]:{typedVerified:true}}).verified,0);
assert.equal(describe(lessons,0,cards,2).highLoad,false);
const book=read('lesson-book.js'),html=read('index.html');
assert.match(book,/guide\.hidden=level!=='A1'/);assert.match(html,/a1-load-guide\.js/);
assert.match(book,/function cardChunks\(\)\{const count=requiredCardCount\(\);return count>5\?\[\[0,5\],\[5,count\]\]/);
console.log('PASS: vocabulary load guide, sense-specific verified knowledge, earlier exposure, optional material and unchanged learning blocks.');
