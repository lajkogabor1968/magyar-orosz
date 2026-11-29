// Run: node verify-a1-vocab-writing.mjs
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const ctx={window:{}};
runInNewContext(read('a1-vocab-writing.js'),ctx);
const g=ctx.window.TanmuhelyA1Writing;
const tests=[
 ['  ALMA. ',['alma','яблоко'],'correct'],
 ['almA',['alma','яблоко'],'correct'],
 ['kor',['kór','болезнь'],'accent'],
 ['kor',['kar','рука'],'retry'],
 ['o\u030b',['ő','он'],'correct'],
 ['tessék',['Tessék?','Простите?'],'correct'],
 ['nincsen',['nincs(en)','нет'],'correct'],
 ['segít',['segít (valakinek)','помогать'],'correct'],
 ['szüleim',['szülő (szüleim)','родитель (мои родители)'],'correct'],
 ['tábla csoki',['tábla (csoki)','плитка'],'correct'],
 ['ad',['ad valamit valakinek','давать'],'correct'],
 ['kér',['kér valamit','просить'],'correct'],
 ['',['alma','яблоко'],'empty'],
 ['szék',['asztal','стол'],'retry'],
 ['tuz',['tűz','огонь'],'accent'],
 ['jol',['jól','хорошо'],'accent'],
 ['jó   reggelt!',['jó reggelt!','доброе утро'],'correct'],
 ['nem tudom',['alma','яблоко'],'retry']
];
for(const [input,row,expected] of tests){const actual=g.grade(input,row);assert.equal(actual.kind,expected,input);assert.equal(actual.correct,expected==='correct',input)}
assert.equal(g.grade('kocsi',['autó','машина'],[['kocsi','машина']]).kind,'alternative');
assert.equal(g.promptHint(['az','артикль','Az alma piros.']),'___ alma piros.');
const html=read('a1-szokincs-trener.html');
assert.match(html,/src="a1-vocab-writing\.js/);
assert.match(html,/if\(reverse\)\{renderWriting\(r\);return\}/);
assert.match(html,/typedVerified:old\.typedVerified===true\|\|both/);
assert.match(html,/recognition\[pos\]===true&&good/);
assert.match(html,/magyarorosz\.a1-coverage-trainer\.v1/);
assert.match(html,/magyarorosz\.a1-coverage-trainer-senses\.v1/);
assert.match(html,/field\.setRangeText/);
assert.match(html,/form\.onsubmit/);
for(const src of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new (await import('node:vm')).Script(src[1]);
console.log('A1 written vocabulary: 20 grading cases and integration/syntax checks passed.');
