import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const ctx={window:{}};
runInNewContext(read('a2-guided-lessons.js'),ctx);
const units=ctx.window.A2Units;
const book=read('lesson-book.js');
const courses=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
assert.equal(courses.A2.length,3);
assert.equal(units.length,43);
assert.equal(new Set(units.map(u=>u.id)).size,43);
const nonempty=v=>typeof v==='string'&&v.trim().length>0;
const pair=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(nonempty);
const normalize=s=>s.normalize('NFC').trim().toLocaleLowerCase('hu-HU');
const choices=JSON.parse(book.match(/const a2ChoiceTranslations=(\[[\s\S]*?\]);/)[1].replace(/'/g,'"'));
const writing=JSON.parse(book.match(/const a2WritingTranslations=(\[[\s\S]*?\]);/)[1].replace(/'/g,'"'));
let cards=0,reading=0,dialogues=0,grammar=0;
for(const [i,u] of units.entries()){
 const l=u.lesson,k=i+4,tag='A2 lesson '+k+' ('+u.id+')';
 assert.ok(nonempty(l.title)&&nonempty(l.goal)&&nonempty(l.bridge),tag);
 assert.ok(l.words.length>=6&&new Set(l.words.map(normalize)).size===l.words.length,tag);
 assert.equal(l.words.length,l.extra.length,tag);
 assert.ok(l.extra.every(row=>pair(row,4)),tag+' cards');
 assert.deepEqual(Array.from(l.words),Array.from(l.extra,row=>row[0]),tag);
 assert.ok(pair(l.grammar,3)&&l.grammarTable.length>=3&&l.grammarTable.every(row=>pair(row,3)),tag+' grammar');
 assert.ok(l.preparation.every(row=>pair(row,3)),tag+' preparation');
 assert.ok(l.reading.lines.length>=4&&l.reading.lines.every(row=>pair(row,2)),tag+' reading');
 assert.ok(nonempty(l.reading.q)&&pair(l.reading.options,3)&&new Set(l.reading.options.map(normalize)).size===3,tag+' reading options');
 assert.ok(Number.isInteger(l.reading.answer)&&l.reading.answer>=0&&l.reading.answer<3,tag);
 assert.ok(l.dialogue.length>=4&&l.dialogue.every(nonempty)&&pair(u.translations,l.dialogue.length),tag+' dialogue');
 assert.ok(nonempty(u.check.q)&&nonempty(u.check.why)&&pair(u.check.a,3)&&new Set(u.check.a.map(normalize)).size===3,tag+' grammar options');
 assert.ok(Number.isInteger(u.check.ok)&&u.check.ok>=0&&u.check.ok<3,tag);
 assert.ok(pair(u.choiceTranslations||choices[k-1],3),tag+' translated options');
 assert.ok(pair(l.composition,3)&&Number.isInteger(l.min)&&l.min>=5,tag+' writing');
 assert.ok(pair(u.writingTranslations||writing[k-1],l.composition[2].split(/\s+\/\s+/).length),tag+' translated writing models');
 cards+=l.extra.length;reading+=l.reading.lines.length;dialogues+=l.dialogue.length;grammar+=l.grammarTable.length;
}
const bridgeContext={};
runInNewContext(book.match(/const a2TransferBridges=\{[\s\S]*?\n\};/)[0]+';this.bridges=a2TransferBridges;',bridgeContext);
const fullRoute=[...courses.A2.map((lesson,i)=>({id:'core-'+(i+1),lesson})),...units];
assert.equal(Object.keys(bridgeContext.bridges).length,45);
assert.ok(fullRoute.slice(1).every(u=>Object.hasOwn(bridgeContext.bridges,u.id)),'all A2 transitions covered');
for(const [id,[source,word,prompt,translation,options,answer,why]] of Object.entries(bridgeContext.bridges)){
 const i=fullRoute.findIndex(u=>u.id===id);
 assert.ok(i>0&&fullRoute[i-1].id===source,id+' must follow its source lesson');
 assert.ok(fullRoute[i-1].lesson.words.includes(word),id+' reviews taught vocabulary');
 assert.equal(prompt.split('_____').length,2,id+' exactly one gap');
 assert.ok(nonempty(translation)&&nonempty(why)&&pair(options,3)&&new Set(options).size===3&&options.includes(answer),id+' complete exercise');
}
console.log('PASS: all 45 A2 transfer questions use vocabulary from the preceding lesson.');
const a1Context={window:{}};
for(const name of ['a1-guided-lessons-next.js',...['13-16','17-20','21-24','25-28','29-32','33-36','37-40','41-44','45-46'].map(range=>'a1-guided-lessons-'+range+'.js')]){
 runInNewContext(read(name),a1Context);
}
const a1Route=[...courses.A1,...Object.values(a1Context.window).flatMap(unit=>unit.lessons)];
runInNewContext(book.match(/const a1TransferBridges=\{[\s\S]*?\n\};/)[0]+';this.bridges=a1TransferBridges;',a1Context);
assert.equal(a1Route.length,46);
assert.equal(Object.keys(a1Context.bridges).length,45);
for(let i=1;i<a1Route.length;i++){
 const [word,prompt,translation,options,answer]=a1Context.bridges[i];
 assert.ok(a1Route[i-1].words.includes(word),'A1 bridge '+i+' reviews previous vocabulary');
 assert.equal(prompt.split('_____').length,2);
 assert.ok(nonempty(translation)&&pair(options,3)&&new Set(options).size===3&&options.includes(answer));
}
console.log('PASS: all 45 A1 bridges connect to actual preceding lesson vocabulary.');
assert.equal(units.at(-1).id,'a2-recap');
assert.ok(read('index.html').includes('a2-guided-lessons.js?v=20261231-januari-candidate'));
assert.ok(read('tanulasi-terkep.html').includes('a2-guided-lessons.js?v=20261231-januari-candidate'));
console.log('PASS 46 guided A2 lessons; 43 extensions: '+JSON.stringify({cards,reading,dialogues,grammar}));
console.log('Structural validation only; not a translation or pronunciation certification.');
