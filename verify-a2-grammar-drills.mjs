import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const ctx={window:{}};runInNewContext(read('a2-guided-lessons.js'),ctx);runInNewContext(read('a2-grammar-drills.js'),ctx);
const drills=ctx.window.A2GrammarDrills;
const ids=['core-1','core-2','core-3',...ctx.window.A2Units.map(u=>u.id)];
assert.equal(ids.length,46);assert.equal(new Set(ids).size,46);
assert.deepEqual(Object.keys(drills).sort(),Array.from(ids).sort());
for(const [id,items] of Object.entries(drills)){assert.equal(items.length,8,id);for(const q of items){assert.equal(q.length,5,id);assert.equal((q[0].match(/___/g)||[]).length,1,id);assert.ok(q.every(x=>typeof x==='string'&&x.trim()),id);assert.equal(new Set(q.slice(1,4)).size,3,id);}}
assert.ok(read('index.html').indexOf('a2-grammar-drills.js')<read('index.html').indexOf('lesson-book.js'));
console.log('PASS 368 A2 form-selection tasks across all 46 lessons (structure only)');
