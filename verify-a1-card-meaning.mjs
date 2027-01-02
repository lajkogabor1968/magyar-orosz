// Reproducible A1 card-semantic regression checks. This does not replace a
// native Russian language editor or a full independent grammar audit.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {runInNewContext} from 'node:vm';

const folder=dirname(fileURLToPath(import.meta.url));
const read=name=>readFileSync(join(folder,name),'utf8');
const context={window:{}};
for(const name of [
 'data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','a1-topic-supplements.js','a1-guided-lessons-next.js',
 'a1-guided-lessons-13-16.js','a1-guided-lessons-17-20.js',
 'a1-guided-lessons-21-24.js','a1-guided-lessons-25-28.js',
 'a1-guided-lessons-29-32.js','a1-guided-lessons-33-36.js','a1-guided-lessons-37-40.js','a1-guided-lessons-41-44.js','a1-guided-lessons-45-46.js'
])runInNewContext(read(name),context,{filename:name});

const book=read('lesson-book.js');
const json=book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)?.[1];
const rowsFn=book.match(/function rows\(\)\{[\s\S]*?\nreturn result\}/)?.[0];
assert.ok(json&&rowsFn,'Actual rendered card content must be readable by the audit');
const courses=JSON.parse(json);
const extensions=[
 context.window.TanmuhelyA1Continuation,context.window.TanmuhelyA1Units13to16,
 context.window.TanmuhelyA1Units17to20,context.window.TanmuhelyA1Units21to24,
 context.window.TanmuhelyA1Units25to28,
 context.window.TanmuhelyA1Units29to32,
 context.window.TanmuhelyA1Units33to36,
 context.window.TanmuhelyA1Units37to40,
 context.window.TanmuhelyA1Units41to44,
 context.window.TanmuhelyA1Units45to46
];
for(const extension of extensions){
 assert.ok(extension?.lessons,'A1 lesson extension missing');
 courses.A1.push(...extension.lessons);
}
for(const [index,cards] of Object.entries(context.window.TanmuhelyA1TopicSupplements||{})){
 const l=courses.A1[Number(index)];assert.ok(l,'Invalid supplement index '+index);
 l.supplemental=[...(l.supplemental||[]),...cards];
}
assert.equal(courses.A1.length,46);
assert.equal(courses.A2.length,3,'A2 course stays unchanged');
const rendered=courses.A1.map((lesson,lessonIndex)=>runInNewContext(`const courses={A1:{[lessonIndex]:lesson()}};\n${rowsFn};rows()`,{
 window:context.window,level:'A1',lessonIndex,lesson:()=>lesson
}));
let totalCards=0;const issues=[];
for(const [i,rows] of rendered.entries()){
 if(rows.length<10)issues.push(`A1 lesson ${i+1} has ${rows.length} visible cards`);
 totalCards+=rows.length;
 const russian=new Map();
 for(const card of rows){
  assert.ok(card.hu.trim()&&card.ru.trim()&&card.example.trim()&&card.translation.trim());
  const ru=card.ru.toLocaleLowerCase('ru-RU').replace(/[.!?]+$/g,'').trim();
  const previous=russian.get(ru);
  if(previous&&previous!==card.hu)issues.push(`A1 lesson ${i+1}: ${previous} / ${card.hu} share an ambiguous Russian writing prompt «${ru}»`);
  russian.set(ru,card.hu);
 }
 const earlyPast=/\b(?:jöttem|jöttél|tanultam|mentem|voltam|voltunk|beszéltem)\b/iu;
 const prematureImperative=/\b(?:ülj|fordulj|vedd|nyisd|kérj)\b/iu;
 for(const card of rows.slice(0,10)){
  if(earlyPast.test(card.example))issues.push(`A1 lesson ${i+1}: unexplained past tense in required card: ${card.example}`);
  if(prematureImperative.test(card.example))issues.push(`A1 lesson ${i+1}: untaught imperative in required card: ${card.example}`);
 }
}

assert.equal(issues.length,0,'\n'+issues.join('\n'));
for(const lessonNumber of [11,19,20]){
 const chair=rendered[lessonNumber-1].find(card=>card.hu==='szék');
 assert.deepEqual([chair?.example,chair?.translation],['Ez egy szék.','Это стул.'],
  `A1 lesson ${lessonNumber} must not teach a new word through an unexplained imperative`);
}
const tomato=rendered[27].find(card=>card.hu==='paradicsomot');
assert.equal(tomato?.ru,'помидор (винительный падеж, ед. число)',
 'The isolated Hungarian accusative noun is singular; do not label it as Russian plural');
const market=extensions[4].lessons[3];
assert.match(market.grammarTable[0][1],/помидор → помидор/);
assert.match(extensions[4].visuals[3].cards[0][2],/ед\. число/);
assert.match(market.grammar[1],/существительное остаётся в единственном числе/,
 'The Russian learner must still see the contrast with a plural Russian quantity phrase');
const html=read('index.html');
for(const script of [
 'a1-guided-lessons-next.js?v=20261123-a1-examples1',
 'a1-guided-lessons-17-20.js?v=20261123-a1-examples1',
 'a1-guided-lessons-25-28.js?v=20261123-a1-meaning1'
])assert.ok(new RegExp('src="'+script.split('?')[0].replace('.', '\\.')+'\\?v=\\d{8}-[a-z0-9-]+"').test(html),`Browser must refresh corrected A1 material: ${script}`);
console.log(`PASS: ${courses.A1.length} A1 lessons, ${totalCards} visible cards, no duplicate Russian spelling prompts or early imperatives in required cards.`);
console.log('PASS: three chair examples use a beginner sentence; the Hungarian singular tomato form is translated as singular in the card, table and visual.');
console.log('NOTE: a bilingual human reviewer is still required for semantic and stylistic assurance.');
