import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=n=>readFileSync(new URL(n,import.meta.url),'utf8');const ctx={window:{}};runInNewContext(read('a2-guided-lessons.js'),ctx);runInNewContext(read('a2-grammar-tables.js'),ctx);
const {tables,mapping}=ctx.window.A2GrammarTables;const ids=['core-1','core-2','core-3',...ctx.window.A2Units.map(u=>u.id)];assert.deepEqual(Object.keys(mapping).sort(),Array.from(ids).sort());assert.equal(Object.keys(tables).length,16);for(const t of Object.values(tables)){assert.ok(t.title&&t.note&&t.rows.length>=6);for(const row of t.rows){assert.equal(row.length,t.heads.length);assert.ok(row.every(v=>typeof v==='string'&&v.trim()));}}for(const keys of Object.values(mapping)){assert.ok(keys.length>0);for(const k of keys)assert.ok(tables[k]);}console.log('PASS 16 A2 reference tables; nonempty mappings for all 46 lessons (structural check)');
