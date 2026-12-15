import fs from 'node:fs';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
const read=n=>fs.readFileSync(new URL('./'+n,import.meta.url),'utf8');
class Element {
 constructor(tag){this.tagName=tag;this.children=[];this.style={};this.text='';this.value='';this.disabled=false;this.hidden=false;}
 set textContent(s){this.text=s;this.children=[];}
 get textContent(){return this.text+this.children.map(x=>x.textContent).join('');}
 setAttribute(){} focus(){} scrollIntoView(){}
 append(...cs){for(const c of cs){c.parent=this;this.children.push(c);}}
 replaceChildren(){this.children=[];}
 replaceWith(other){const a=this.parent.children;a[a.indexOf(this)]=other;other.parent=this.parent;}
}
const storage=new Map();
storage.set('magyarorosz.lesson-route.v1','{"completed":{"A1:0":{"score":8,"max":10}}}');
let media;
const app=new Element('main');
const ctx={window:{addEventListener(){}},document:{getElementById:()=>app,createElement:t=>new Element(t)},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}, location:{search:''},URLSearchParams, Audio:class{constructor(path){this.path=path;media=this;}play(){return Promise.resolve();}pause(){}}};
runInNewContext(read('a1-lesson-practice-data.js'),ctx);
const boot=search=>{ctx.location.search=search;runInNewContext(read('a1-lesson-practice.js'),ctx);};
const nodes=x=>[x,...x.children.flatMap(nodes)];
const some=t=>nodes(app).find(x=>x.textContent===t&&x.tagName==='button');
const click=t=>{const x=some(t);assert.ok(x,t);assert.equal(x.disabled,false,t);x.onclick();};
const see=t=>assert.ok(app.textContent.includes(t),t);
function value(v){const form=nodes(app).find(x=>x.tagName==='form'),i=nodes(form).find(x=>x.tagName==='input');i.value=v;form.onsubmit({preventDefault(){}});}
const data=ctx.window.TanmuhelyLessonPracticeData;
assert.equal(data.length,46);
for(const unit of data){
 boot('?lesson='+unit.id);see(unit.title);
 assert.ok(nodes(app).some(x=>x.href==='./?level=A1&a1lesson='+unit.id));
 click('Начать 5 заданий');
 if(unit.id===1){click(unit.tasks[0].options[1]);see('Пока неверно.');}
 else click(unit.tasks[0].options[0]);
 click('Дальше →');click(unit.tasks[1].options[0]);click('Дальше →');
 assert.ok(some(unit.tasks[2].options[0]).disabled,'No listening answer before audio');
 assert.ok(!app.textContent.includes(unit.tasks[2].source),'No visible transcript before audio');
 if(unit.id===1){click('Прочитать вместо аудио');see('Это будет чтение, не аудирование.');}
 else {
  click('🔊 Слушать');assert.equal(media.path,unit.tasks[2].file);media.onended();
 }
 click(unit.tasks[2].options[0]);click('Дальше →');
 if(unit.id===46){
  boot('?lesson=46');click('Продолжить тренировку');
 }
 click(unit.tasks[3].options[0]);click('Дальше →');value(unit.tasks[4].expected.toUpperCase());see('✓ Верно.');
 if(unit.id===46){boot('?lesson=46');click('Продолжить тренировку');}
 click('Результат');see('Верно с первой попытки: '+(unit.id===1?'4':'5')+' / 5');
 if(unit.id===1){
  see('аудирование в этой попытке не засчитано');click('Повторить трудные задания (2)');
  click(unit.tasks[0].options[0]);click('Дальше →');
  click('Медленнее');assert.equal(media.playbackRate,.75);media.onended();click(unit.tasks[2].options[0]);click('Результат');
  see('Основной результат не изменился: 4 / 5');
 }
}
boot('');see('Коротких тренировок завершено: 46 / 46');
assert.equal(storage.get('magyarorosz.lesson-route.v1'),'{"completed":{"A1:0":{"score":8,"max":10}}}');
boot('?lesson=999');see('Учебный маршрут');
const index=read('index.html'),landing=read('landing.js'),book=read('lesson-book.js');
assert.match(index,/id="integratedShortPractice"[^>]+hidden/);
assert.match(book,/shortPractice\.hidden=level!=='A1'/);
assert.match(book,/a1-lesson-practice\.html\?lesson='\+\(lessonIndex\+1\)/);
assert.match(landing,/params.get\('a1lesson'\)/);
assert.match(landing,/enterLesson\(a1DeepLink-1,params.get\('guided'\)==='1'\)/);
console.log('46 complete rounds and deep links; listening gate, pending-result resume, phonetic fallback and retry verified.');
