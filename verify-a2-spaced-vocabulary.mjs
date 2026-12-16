import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const source=readFileSync(new URL('./study-habit.js',import.meta.url),'utf8');
const book=readFileSync(new URL('./lesson-book.js',import.meta.url),'utf8');
const review=readFileSync(new URL('./course-review.js',import.meta.url),'utf8');
const memory=new Map(),dayMs=86400000;
let now=Date.UTC(2026,11,16,12);
class Clock extends Date{
 constructor(...args){super(...(args.length?args:[now]));}
 static now(){return now;}
}
const window={addEventListener(){}};
const document={hidden:false,addEventListener(){}};
const localStorage={getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)};
runInNewContext(source,{window,document,localStorage,Date:Clock,setInterval(){}});
const habit=window.StudyHabit,id='book:A2:3:word:csomag',task={prompt:'csomag',answer:'посылка',choices:['посылка','письмо'],hint:'Megjött a csomag.'};
const due=()=>Array.from(habit.due('book:A2:'));
const record=()=>JSON.parse(memory.get('tm:habit:1:guest')).review[id];
habit.practice(id,true,task);
assert.deepEqual(due(),[],'other modules remain mistake-only');
assert.equal(memory.size,0);
habit.practice(id,true,task,true);
const first=record().due;
assert.equal(record().step,1);
assert.deepEqual(due(),[]);
habit.practice(id,true,task,true);
assert.equal(record().due,first,'early repetition does not postpone the schedule');
now+=dayMs;assert.deepEqual(due(),[id]);
habit.practice(id,true,task);
assert.equal(record().due,first+3);
now+=3*dayMs;assert.deepEqual(due(),[id]);
habit.practice(id,true,task);
assert.equal(record().due,first+3+7);
now+=7*dayMs;assert.deepEqual(due(),[id]);
habit.practice(id,false,task);
assert.equal(record().step,0);assert.deepEqual(due(),[id]);
habit.practice(id,true,task);
assert.equal(record().step,1);assert.deepEqual(due(),[]);
habit.setProfile('premium-test');
assert.deepEqual(due(),[],'profiles remain isolated');
habit.setProfile('guest');
assert.equal(habit.task(id).answer,task.answer);
assert.match(book,/practice\?\.\(id,ok,\{prompt,answer,choices,hint\},level==='A2'&&kind==='word'\)/);
assert.match(review,/level==='A2'\?ids\.slice\(0,5\)/);
console.log('PASS: learned A2 words scheduled, 1/3/7-day review, error reset, no early postponement, profile isolation, five-item review batches.');
