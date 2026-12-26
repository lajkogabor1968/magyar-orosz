import {chromium} from 'playwright';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
// Real one-based guided route, failed 90% gate, retry, saved frontier and free navigation.
// The candidate is served only to isolated browser profiles, never published.
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const book=process.env.A2_FULL_BOOK||(process.env.A2_FULL_EXPECT_BASELINE==='1'?'lesson-book.listening-review.js':'lesson-book.best-score-review.js');
const source=read(book),core=JSON.parse(source.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]).A2;
const checks=vm.runInNewContext('('+source.match(/const checks=(\{[\s\S]*?\});/)[1]+')');
const ctx={window:{}};vm.runInNewContext(read('a2-guided-lessons.js'),ctx);
const units=[...core.map((lesson,i)=>({lesson,id:'core-'+(i+1),check:checks['A2:'+i]})),...ctx.window.A2Units];
const selected=[1];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const cache=new Map(),failures=[];
try{
 await Promise.all([320,820].map(async width=>{
 const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 await c.route('https://lajkogabor1968.github.io/magyar-orosz/**',async r=>{
  const url=r.request().url(),type=r.request().resourceType();
  const isIndex=type==='document'&&new URL(url).pathname.endsWith('/index.html');
  if(!isIndex&&!['script','stylesheet','image','font'].includes(type))return r.continue();
  const key=isIndex?new URL(url).origin+new URL(url).pathname:url;
  try{
   if(!cache.has(key))cache.set(key,(async()=>{const res=await r.fetch({timeout:30000,maxRetries:2});if(!res.ok())throw Error('HTTP '+res.status());return {status:res.status(),headers:res.headers(),body:await res.body()};})());
   return await r.fulfill(await cache.get(key));
  }catch(e){cache.delete(key);console.log('ASSET ERROR',url,String(e).slice(0,150));return r.continue();}
 });
 for(const f of ['lesson-book.js','a2-guided-lessons.js','a2-independent-listening.js'])
  await c.route(new RegExp('/'+f.replace('.','\\.')+'(?:\\?|$)'),r=>r.fulfill({path:folder+(f==='lesson-book.js'?book:f),contentType:'application/javascript; charset=utf-8'}));
 const p=await c.newPage();p.setDefaultTimeout(10000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const next=p.locator('#integratedStepNext'), loc=id=>p.locator('#'+id);
 async function step(id){await loc(id).waitFor({state:'visible'});}
 const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1')||'{}'));
 const save=n=>p.evaluate(i=>JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1')||'{}').completed?.['A2:'+i]||null,n-1);
 const quiz=n=>p.evaluate(i=>JSON.parse(localStorage.getItem('magyarorosz.lesson-quiz.v1')||'{}')['A2:'+i],n-1);
 const url=(n,guided=true)=>'https://lajkogabor1968.github.io/magyar-orosz/index.html?level=A2&lesson='+n+(guided?'&guided=1':'')+'&v=20261225-a2-guided';
 async function open(n,u){
  await p.goto(url(n),{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(({counter,heading})=>document.querySelector('#integratedLessonCounter')?.textContent===counter&&document.querySelector('#integratedLessonHeading')?.textContent===heading,{counter:'Урок '+n+' из 46',heading:u.lesson.title});
  await step('lessonWords');assert.equal(await loc('guidedGateLabel').isVisible(),true);
  assert.equal((await state()).guidedPath.A2.frontier,0);
  assert.equal(await loc('integratedLessonForward').isDisabled(),true);
 }
 async function passLesson(n,u,retake){
  const l=u.lesson;
  await open(n,u);const before=await save(n);
  const cards=new Map(), countText=await loc('a2CardProgress').textContent(), nCards=Number(countText.match(/\/ (\d+)/)[1]);
  assert.ok(nCards>=3&&nCards<=10);
  if(!retake){assert.equal(await next.isDisabled(),true);assert.equal(before,null);}
  // Reopen the already taught cards on a repeat, without setting any hidden state.
  await loc('integratedFlashcardOpen').click();
  for(let i=0;i<nCards;i++){
   const hu=await loc('integratedCardHungarian').textContent();
   assert.equal(await loc('integratedCardRussian').isVisible(),false);
   await loc('integratedCardFlip').click();await loc('integratedCardRussian').waitFor({state:'visible'});
   cards.set(hu,await loc('integratedCardRussian').textContent());
   if(i<nCards-1)await loc('integratedCardNext').click();
  }
  assert.equal(cards.size,nCards);assert.equal(await next.isEnabled(),true);
  await next.click();await step('lessonGrammar');
  const g=loc('integratedGrammarOptions').locator('button');
  if(!retake){
   assert.equal(await next.isDisabled(),true);
   await g.getByText(u.check.a.find((_,i)=>i!==u.check.ok),{exact:true}).click();
   assert.equal(await next.isDisabled(),true);assert.match(await loc('integratedGrammarFeedback').textContent(),/Пока неверно/);
   await g.getByText(u.check.a[u.check.ok],{exact:true}).click();
  }else assert.match(await loc('integratedGrammarFeedback').textContent(),/уже решён/);
  assert.equal(await next.isEnabled(),true);await next.click();await step('lessonDialogue');
  if(!retake){
   assert.equal(await next.isDisabled(),true);
   // Honest self-check path, no actual microphone or pronunciation scoring.
   await loc('integratedDialogueRepeat').click();
  }
  assert.equal(await next.isEnabled(),true);await next.click();await step('lessonWriting');
  if(!retake){
   assert.equal(await next.isDisabled(),true);
   for(let j=0;j<3;j++){
    const cue=(await loc('integratedWritingPrompt').textContent()).replace('Напишите по-венгерски: ','');
    const words=[...cards].filter(([,ru])=>ru===cue).map(([hu])=>hu);assert.ok(words.length,'No taught word for '+cue);
    if(j===0){await loc('integratedWritingInput').fill('zzzz');await loc('integratedWritingCheck').click();assert.equal(await loc('integratedWritingInput').getAttribute('aria-invalid'),'true');assert.equal(await next.isDisabled(),true);}
    await loc('integratedWritingInput').fill(words[0]);await loc('integratedWritingCheck').click();assert.match(await loc('integratedWritingFeedback').textContent(),/Правильно!/);
    if(j<2)await loc('integratedWritingNext').click();
   }
  }
  assert.equal(await next.isEnabled(),true);await next.click();await step('lessonComposition');
  const model=l.composition[2].split(/\s+\/\s+/).join(' ');
  if(!retake){
   await loc('integratedCompositionText').fill('Ez egy példa.');
   await loc('integratedCompositionCheck').click();assert.equal(await next.isDisabled(),true);
   assert.match(await loc('integratedCompositionFeedback').textContent(),/Добавьте ещё/);
   const reading=loc('lessonReadingAnswers').locator('button');
   await reading.getByText(l.reading.options.find((_,i)=>i!==l.reading.answer),{exact:true}).click();
   assert.match(await loc('lessonReadingFeedback').textContent(),/Пока неверно/);
   await reading.getByText(l.reading.options[l.reading.answer],{exact:true}).click();
   assert.match(await loc('lessonReadingFeedback').textContent(),/Верно/);
   await loc('integratedCompositionText').fill(model);
  }else assert.equal(await loc('integratedCompositionText').inputValue(),model);
  await loc('integratedCompositionCheck').click();assert.match(await loc('integratedCompositionFeedback').textContent(),/Формальные условия выполнены/);
  assert.equal(await next.isEnabled(),true);await next.click();await step('lessonExercise');
  const attempt=async wrongCount=>{
   const missed=[];
   for(let j=0;j<nCards;j++){
    const q=loc('integratedQuestion'),hu=await q.locator('p[lang=hu]').textContent(),good=cards.get(hu);
    assert.ok(good,'Question not from taught cards: '+hu);const opts=q.locator('button');
    assert.equal(await next.isDisabled(),true);
    if(j<wrongCount){
     const wrong=(await opts.allTextContents()).find(x=>x!==good);assert.ok(wrong);
     await opts.getByText(wrong,{exact:true}).click();
     assert.match(await loc('integratedAnswerFeedback').textContent(),/Правильный перевод/);missed.push(hu);
     const first=await quiz(n);assert.equal(first.answers[j],wrong);
     await loc('integratedWordRepair').locator('summary').click();
     await loc('integratedWordRepairBody').getByRole('button',{name:hu,exact:true}).click();
     assert.match(await loc('integratedWordRepairBody').getByRole('status').textContent(),/Баллы не изменились/);
     assert.deepEqual(await quiz(n),first);await loc('integratedWordRepair').locator('summary').click();
    }else{
     await opts.getByText(good,{exact:true}).click();assert.match(await loc('integratedAnswerFeedback').textContent(),/Верно/);
    }
    await loc('integratedNextQuestion').click();
   }
   const score=nCards-missed.length;
   assert.ok((await loc('integratedAnswerFeedback').textContent()).includes('Результат: '+score+' / '+nCards));
   return {score,missed};
  };
  assert.equal(nCards,10);
  const failed=await attempt(2);
  assert.equal(failed.score,8);assert.equal(await next.isDisabled(),true);
  assert.equal(await loc('guidedRetry').isVisible(),true);
  assert.equal(await loc('integratedLessonForward').isDisabled(),true);
  assert.equal(await loc('integratedLessonSelect').locator('option[value="1"]').isDisabled(),true);
  assert.equal(await save(n),null);assert.equal((await state()).guidedPath.A2.frontier,0);
  const savedQuiz=await quiz(n);assert.equal(savedQuiz.done,true);assert.equal(savedQuiz.answers.length,10);
  // A normal reload must restore the failed gate, not implicitly award a pass.
  await p.reload({waitUntil:'domcontentloaded',timeout:60000});
  await step('lessonExercise');await loc('guidedRetry').waitFor({state:'visible'});
  assert.match(await loc('integratedAnswerFeedback').textContent(),/Результат: 8 \/ 10/);
  assert.deepEqual(await quiz(n),savedQuiz);assert.equal(await next.isDisabled(),true);
  assert.equal((await state()).guidedPath.A2.frontier,0);
  await loc('guidedRetry').click();
  assert.equal(await next.isDisabled(),true);assert.equal(await loc('guidedRetry').isVisible(),false);
  const passed=await attempt(1);assert.equal(passed.score,9);
  assert.equal(await next.isEnabled(),true);assert.equal(await save(n),null);
  assert.equal((await state()).guidedPath.A2.frontier,0);
  await next.click();await loc('lessonCompletion').waitFor({state:'visible'});
  assert.equal(await loc('lessonCompletionCount').textContent(),'9 из 10 правильных ответов');
  const record=await save(n);assert.equal(record.score,9);assert.equal(record.bestScore,9);assert.equal(record.max,10);
  assert.equal((await state()).guidedPath.A2.frontier,1);
  assert.equal(await loc('lessonCompletionNext').isVisible(),true);
  await loc('lessonCompletionContinue').click();await step('lessonWords');
  assert.equal(await loc('integratedLessonCounter').textContent(),'Урок 2 из 46');
  assert.equal(await loc('guidedGateLabel').isVisible(),true);
  console.log('GUIDED PASS',width,'8/10 fail, reload, 9/10 pass, frontier 0→1');
  // Free selection must remain accessible and cannot advance the optional guided frontier.
  await p.goto(url(46,false),{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>document.querySelector('#integratedLessonCounter')?.textContent==='Урок 46 из 46');
  assert.equal(await loc('guidedGateLabel').isVisible(),false);
  assert.equal((await state()).guidedPath.A2.frontier,1);assert.deepEqual(await save(1),record);
  await p.goto(url(46,true),{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>document.querySelector('#integratedLessonCounter')?.textContent==='Урок 2 из 46');
  assert.equal(await loc('guidedGateLabel').isVisible(),true);
  assert.equal((await state()).guidedPath.A2.frontier,1);assert.deepEqual(await save(1),record);
  console.log('FREE/GUIDED PASS',width,'free lesson 46, guided request clamps to 2, prior score intact');
  // A1 read-only presentation control with a synthetic existing record in this isolated profile.
  await p.evaluate(()=>{const key='magyarorosz.lesson-route.v1',s=JSON.parse(localStorage.getItem(key));s.completed={...s.completed,'A1:0':{score:7,max:10,bestScore:10,bestMax:10,attempts:2,errors:['banán'],date:'2026-01-01T00:00:00Z'}};localStorage.setItem(key,JSON.stringify(s));});
  const a1=(await state()).completed['A1:0'];
  await p.goto('https://lajkogabor1968.github.io/magyar-orosz/index.html?review=1&level=A1&lesson=0&section=words&v=20261225-a2-guided',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(()=>document.querySelector('#integratedLessonLevel')?.textContent==='A1'&&document.querySelector('#integratedLessonCounter')?.textContent==='Урок 1 из 46');
  assert.match(await loc('integratedLessonSelect').locator('option[value="0"]').textContent(),/100%$/);
  assert.deepEqual((await state()).completed['A1:0'],a1);assert.deepEqual(await save(1),record);
  console.log('A1 CONTROL',width,'existing best display and both records intact');
 }
 for(const n of selected){const u=units[n-1];try{const before=errors.length;await passLesson(n,u,false);assert.equal(errors.length,before);console.log('PASS',width,'guided retry + free and A1 control');}catch(e){const fail={width,error:String(e.stack||e).slice(0,2000),pageerrors:errors.slice(-3),dom:await p.evaluate(()=>({url:location.href,counter:document.querySelector('#integratedLessonCounter')?.textContent,heading:document.querySelector('#integratedLessonHeading')?.textContent,guide:document.querySelector('#guidedGateLabel')?.hidden,stage:document.querySelector('#integratedRouteProgress')?.textContent})).catch(()=>null)};failures.push(fail);console.log('FAIL',JSON.stringify(fail));}}
 await c.close();
 }));
}finally{await browser.close();}
console.log('GUIDED SUMMARY',JSON.stringify({expected:2,passed:2-failures.length,failures}));if(failures.length)process.exitCode=1;
