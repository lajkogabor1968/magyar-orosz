import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const launch={executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']};
const route='magyarorosz.lesson-route.v1', cp='magyarorosz.lesson-checkpoint.v1', quiz='magyarorosz.lesson-quiz.v1';
const level=process.env.QA_LEVEL||'A2',width=Number(process.env.QA_WIDTH||390),id=level+':2';
const dir=await mkdtemp(join(tmpdir(),'quiz-resume-'));
let ctx;
const url=new URL('index.html?level='+level+'&lesson=3',base).href;
async function open(random){
 ctx=await chromium.launchPersistentContext(dir,{...launch,viewport:{width,height:800},serviceWorkers:'block'});
 await ctx.addInitScript(v=>{Math.random=()=>v},random);
 const p=ctx.pages()[0];await p.goto(url);await p.locator('#integratedLessonCounter').waitFor({state:'visible',timeout:15000});return p;
}
async function question(p){
 await p.locator('#integratedQuestion button').first().waitFor({state:'visible'});
 return {word:await p.locator('#integratedQuestion p').first().textContent(),choices:await p.locator('#integratedQuestion button').allTextContents()};
}
const stored=p=>p.evaluate(({quiz,id})=>JSON.parse(localStorage.getItem(quiz)||'{}')[id],{quiz,id});
try{
 let p=await open(.07);
 await p.evaluate(({route,cp,level,id})=>{
  localStorage.setItem(route,JSON.stringify({migratedFirstUnit20261121:true,[level]:{lessonIndex:2,step:5},[level==='A1'?'a1LessonStages':'a2LessonStages']:{2:5},completed:{[level+':0']:{score:10,max:10}}}));
  localStorage.setItem(cp,JSON.stringify({[id]:{flipped:Array.from({length:10},(_,i)=>i),written:[0,1,2],a1CheckedBatches:[0,1],grammar:true,dialogue:true,sentence:'Korábbi mondat.'}}));
 },{route,cp,level,id});
 await p.reload();const first=await question(p);
 await ctx.close();ctx=null;p=await open(.89);
 const resumed=await question(p);
 if(process.env.QA_BASELINE){assert.notDeepEqual(resumed,first);console.log('BASELINE',level,width,'unanswered question changed after browser restart');}
 else assert.deepEqual(resumed,first);
 // Choose a real displayed option and ensure both selected answer and all options remain stable.
 const before=await question(p);
 await p.locator('#integratedQuestion button').first().click();
 const saved=await stored(p);assert.equal(saved.answers.length,1);assert.equal(saved.answers[0],before.choices[0]);
 const feedback=await p.locator('#integratedAnswerFeedback').textContent();
 await ctx.close();ctx=null;p=await open(.27);
 const after=await question(p);assert.equal(after.word,before.word);
 if(process.env.QA_BASELINE){assert.notDeepEqual(after.choices,before.choices);console.log('BASELINE',level,width,'answer options changed after browser restart');}
 else{
  assert.deepEqual(after,before);assert.equal(await p.locator('#integratedAnswerFeedback').textContent(),feedback);
  assert.equal(await p.locator('#integratedQuestion button:disabled').count(),before.choices.length);
  assert.equal((await stored(p)).answers[0],before.choices[0]);
  if(process.env.QA_LEGACY){
   // Older records did not store option lists. A historic known wrong option
   // remains visible and the first attempt does not change.
   await p.evaluate(({quiz,id})=>{const data=JSON.parse(localStorage.getItem(quiz));delete data[id].choices;localStorage.setItem(quiz,JSON.stringify(data))},{quiz,id});
   await p.reload();const legacy=await question(p);
   assert.equal(legacy.word,before.word);assert(legacy.choices.includes(before.choices[0]));
   assert.equal(await p.locator('#integratedAnswerFeedback').textContent(),feedback);
   assert.equal((await stored(p)).answers[0],before.choices[0]);
   // Corrupted/incomplete option metadata cannot turn a four-choice quiz into a one-choice prompt.
   await p.evaluate(({quiz,id})=>{const data=JSON.parse(localStorage.getItem(quiz));data[id].choices[0]=data[id].choices[0].slice(0,1);localStorage.setItem(quiz,JSON.stringify(data))},{quiz,id});
   await p.reload();const malformed=await question(p);
   assert.equal(malformed.choices.length,before.choices.length);assert(malformed.choices.includes(before.choices[0]));
   assert.equal(await p.locator('#integratedAnswerFeedback').textContent(),feedback);
   console.log('PASS',level,width,'legacy/corrupted option metadata, complete choices and known selected answer retained');
  }
  await p.locator('#integratedNextQuestion').click();const second=await question(p);assert.notEqual(second.word,before.word);
  await ctx.close();ctx=null;p=await open(.61);assert.deepEqual(await question(p),second);assert.equal((await stored(p)).index,1);
  const old=await p.evaluate(({route,level})=>JSON.parse(localStorage.getItem(route)).completed[level+':0'],{route,level});assert.equal(old.score,10);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout fits');
  console.log('PASS',level,width,'unanswered, answered, next question exact after browser process restart; prior result');
 }
}finally{await ctx?.close();await rm(dir,{recursive:true,force:true});}
