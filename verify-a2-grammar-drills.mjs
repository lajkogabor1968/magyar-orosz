import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');
const ctx={window:{}};runInNewContext(read('a2-guided-lessons.js'),ctx);runInNewContext(read('a2-grammar-drills.js'),ctx);
const drills=ctx.window.A2GrammarDrills;assert.equal(Object.keys(drills).length,33);
for(const [id,items] of Object.entries(drills)){assert.ok(ctx.window.A2Units.some(u=>u.id===id));assert.equal(items.length,4);for(const q of items){assert.equal(q.length,5);assert.ok(q.every(x=>typeof x==='string'&&x.trim()));assert.equal(new Set(q.slice(1,4)).size,3);}}
assert.ok(read('index.html').indexOf('a2-grammar-drills.js')<read('index.html').indexOf('lesson-book.js'));
console.log('PASS 132 A2 form-selection tasks across 33 lessons (structure only)');
