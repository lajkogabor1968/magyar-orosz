import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');const ctx={window:{}};runInNewContext(read('a2-guided-lessons.js'),ctx);runInNewContext(read('a2-independent-listening.js'),ctx);
const ids=['core-1','core-2','core-3',...ctx.window.A2Units.map(u=>u.id)],tasks=ctx.window.A2IndependentListening;
assert.equal(ids.length,46);assert.deepEqual(Object.keys(tasks).sort(),Array.from(ids).sort());for(const [id,t] of Object.entries(tasks)){assert.ok(t.text&&t.q,id);assert.equal(t.options.length,3,id);assert.equal(new Set(t.options).size,3,id);assert.ok(t.answer>=0&&t.answer<3,id);}console.log('PASS 46 independent A2 listening items (structure only)');
