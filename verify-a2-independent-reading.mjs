import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const ctx={window:{}};
runInNewContext(read('a2-guided-lessons.js'),ctx);
const units=ctx.window.A2Units,bank=ctx.window.A2IndependentReading;
const ids=units.slice(0,20).map(u=>u.id);
assert.deepEqual(Object.keys(bank),Array.from(ids));
assert.deepEqual([...new Set(Object.values(bank).map(a=>a.answer))].sort(),[0,1,2],'varied stored answer positions');
const nonempty=s=>typeof s==='string'&&s.trim();
for(const u of units.slice(0,20)){
 const a=bank[u.id];assert.equal(a.lines.length,5,u.id);
 assert(a.lines.every(row=>row.length===2&&row.every(nonempty)&&/[А-Яа-яЁё]/u.test(row[1])),u.id);
 assert(a.lines.every(([hu])=>!u.lesson.dialogue.includes(hu)),u.id+' independent text');
 assert.equal(a.options.length,3);assert.equal(new Set(a.options).size,3);
 assert(a.options.every(nonempty));assert(Number.isInteger(a.answer)&&a.answer>=0&&a.answer<3);
 assert(nonempty(a.q)&&nonempty(a.explanation));
}
const source=read('lesson-book.js');
const fn=source.match(/function renderA2IndependentReading\(feedback\)\{[\s\S]*?\n\}/)?.[0];
assert.ok(fn);assert.match(source,/renderA2IndependentReading\(\$\('lessonReadingFeedback'\)\)/);
assert.doesNotMatch(fn,/localStorage|rememberPractice|saveCheckpoint|testCorrect|\.open\s*=/);
class Elem{
 constructor(tag,text=''){this.tag=tag;this.textContent=text;this.children=[];this.classes=new Set();this.classList={add:n=>this.classes.add(n),toggle:(n,on)=>on?this.classes.add(n):this.classes.delete(n)};this.attrs={}}
 append(...args){for(const x of args){this.children.push(x);x.parent=this}}
 after(x){const i=this.parent.children.indexOf(this);this.parent.children.splice(i+1,0,x);x.parent=this.parent}
 remove(){this.parent.children.splice(this.parent.children.indexOf(this),1)}
 setAttribute(n,v){this.attrs[n]=v}
 querySelectorAll(tag){return this.children.filter(x=>x.tag===tag)}
}
const root=new Elem('div'),feedback=new Elem('p');root.append(feedback);
const find=(node,id)=>node.id===id?node:node.children.map(x=>find(x,id)).find(Boolean);
const runtime={window:ctx.window,level:'A2',lessonIndex:3,feedback,
 document:{getElementById:id=>find(root,id)},
 el:(tag,text)=>new Elem(tag,text),
 a2Pair:(hu,ru)=>{const e=new Elem('div',hu);e.ru=ru;return e},
 randomOrder:a=>[...a].reverse(),
 highlightAnswerButtons:(box,selected,correct)=>box.children.forEach(b=>b.classList.toggle('right',b.textContent===correct))
};
const render=runInNewContext(fn+';renderA2IndependentReading',runtime);
render(feedback);
let panel=find(root,'a2IndependentReading');assert.equal(panel.tag,'details');assert.equal(panel.open,undefined);
let answers=panel.children.at(-2),status=panel.children.at(-1),correct=answers.children.find(b=>b.textContent===bank.parcel.options[0]);
let wrong=answers.children.filter(b=>b!==correct);
wrong[0].onclick();assert(wrong[0].disabled);assert.match(status.textContent,/Пока неверно/);assert(!correct.disabled);
correct.onclick();assert(answers.children.every(b=>b.disabled));assert.match(status.textContent,/Верно/);
render(feedback);panel=find(root,'a2IndependentReading');
answers=panel.children.at(-2);status=panel.children.at(-1);wrong=answers.children.filter(b=>b.textContent!==bank.parcel.options[0]);
wrong[0].onclick();wrong[1].onclick();assert(answers.children.every(b=>b.disabled));assert.match(status.textContent,/Правильный ответ/);
assert.equal(root.children.length,2,'repeat renders remove the previous panel');
runtime.lessonIndex=14;render(feedback);panel=find(root,'a2IndependentReading');answers=panel.children.at(-2);status=panel.children.at(-1);const correct2=answers.children.find(b=>b.textContent===bank.weekday.options[bank.weekday.answer]);correct2.onclick();assert.match(status.textContent,/Верно/,'non-zero correct index');
runtime.level='A1';render(feedback);assert.equal(root.children.length,1,'A1 has no extra A2 practice');
console.log('PASS: 20 independent 5-line bilingual texts, retry, model feedback, no score or stored progress changes.');
