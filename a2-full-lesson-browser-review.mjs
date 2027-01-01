import {chromium} from 'playwright';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
// Real lesson-review entry, six stages, first-attempt score, repeat and best-score check.
// The candidate is served only to isolated browser profiles, never published.
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const book=process.env.A2_FULL_BOOK||(process.env.A2_FULL_EXPECT_BASELINE==='1'?'lesson-book.listening-review.js':'lesson-book.best-score-review.js');
const source=read(book),core=JSON.parse(source.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]).A2;
const checks=vm.runInNewContext('('+source.match(/const checks=(\{[\s\S]*?\});/)[1]+')');
const ctx={window:{}};vm.runInNewContext(read('a2-guided-lessons.js'),ctx);
const units=[...core.map((lesson,i)=>({lesson,id:'core-'+(i+1),check:checks['A2:'+i]})),...ctx.window.A2Units];
const selected=(process.env.A2_FULL_NUMBERS||'1,4,46').split(',').map(Number);
assert(selected.every(n=>Number.isInteger(n)&&n>=1&&n<=46)&&new Set(selected).size===selected.length);
const shards=Number(process.env.A2_FULL_SHARDS||1);assert(Number.isInteger(shards)&&shards>=1&&shards<=4);
const groups=Array.from({length:shards},(_,i)=>selected.filter((_,j)=>j%shards===i)).filter(g=>g.length);
const pinned=process.env.A2_FULL_PINNED_ASSETS==='1',keyboard=process.env.A2_FULL_KEYBOARD==='1';
const baseline=process.env.A2_FULL_EXPECT_BASELINE==='1';
const learnerEntry=process.env.A2_FULL_ENTRY==='learner';
const firstOnly=process.env.A2_FULL_FIRST_ONLY==='1';
if(firstOnly&&(!learnerEntry||baseline||process.env.A2_FULL_LEGACY==='1'))throw Error('First-only requires the normal candidate learner route.');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const cache=new Map(),failures=[];
try{
 await Promise.all([320,820].flatMap(width=>groups.map(async group=>{
 const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 await c.route('https://lajkogabor1968.github.io/magyar-orosz/**',async r=>{
  const url=r.request().url(),type=r.request().resourceType();
  if(pinned){
   const rel=decodeURIComponent(new URL(url).pathname.slice('/magyar-orosz/'.length));
   const file=path.resolve(folder,rel||'index.html');
   if(file.startsWith(folder)&&fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
   return r.continue();
  }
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
 const activate=async target=>{if(keyboard){assert(await target.isVisible(),'Keyboard control must be visible');assert(await target.isEnabled(),'Keyboard control must be enabled');await target.press('Enter');}else await target.click();};
 async function step(id){await loc(id).waitFor({state:'visible'});}
 const save=n=>p.evaluate(i=>JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1')||'{}').completed?.['A2:'+i]||null,n-1);
 const otherRecords=n=>p.evaluate(i=>{const completed=JSON.parse(localStorage.getItem('magyarorosz.lesson-route.v1')||'{}').completed||{};delete completed['A2:'+i];return completed;},n-1);
 const quiz=n=>p.evaluate(i=>JSON.parse(localStorage.getItem('magyarorosz.lesson-quiz.v1')||'{}')['A2:'+i],n-1);
 async function open(n,u){
  const entry=learnerEntry?'?level=A2&lesson='+n:'?review=1&level=A2&lesson='+(n-1)+'&section=words';
  await p.goto('https://lajkogabor1968.github.io/magyar-orosz/index.html'+entry+'&v=20261220-a2-conditional',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(({counter,heading})=>document.querySelector('#integratedLessonCounter')?.textContent===counter&&document.querySelector('#integratedLessonHeading')?.textContent===heading,{counter:'Урок '+n+' из 46',heading:u.lesson.title});
  if(learnerEntry&&!(await loc('lessonWords').isVisible())){
   // Normal learner entry deliberately resumes the saved step. Navigate
   // back through real UI buttons to start a full voluntary review.
   assert.ok(await save(n),'Only a previously completed lesson may resume beyond words in this fixture');
   const before=await save(n);
   assert.match(await loc('integratedRouteProgress').textContent(),/Этап 6 из 6/);
   for(let i=0;i<5;i++){await activate(loc('integratedPreviousStep'));}
   assert.deepEqual(await save(n),before);
   console.log('RESUME PASS',width,n,'saved step 6, five back buttons, prior result unchanged');
  }
  await step('lessonWords');
 }
 async function passLesson(n,u,retake){
  const l=u.lesson;
  await open(n,u);const before=await save(n),otherBefore=await otherRecords(n);
  const cards=new Map(), countText=await loc('a2CardProgress').textContent(), nCards=Number(countText.match(/\/ (\d+)/)[1]);
  assert.ok(nCards>=3&&nCards<=10);
  if(!retake){assert.equal(await next.isDisabled(),true);assert.equal(before,null);}
  // Reopen the already taught cards on a repeat, without setting any hidden state.
  await activate(loc('integratedFlashcardOpen'));
  for(let i=0;i<nCards;i++){
   const hu=await loc('integratedCardHungarian').textContent();
   assert.equal(await loc('integratedCardRussian').isVisible(),false);
   await activate(loc('integratedCardFlip'));await loc('integratedCardRussian').waitFor({state:'visible'});
   cards.set(hu,await loc('integratedCardRussian').textContent());
   if(i<nCards-1)await activate(loc('integratedCardNext'));
  }
  assert.equal(cards.size,nCards);assert.equal(await next.isEnabled(),true);
  await activate(next);await step('lessonGrammar');
  if(n===2&&l.grammar[1].includes('á в основе уже долгая')){
   assert.ok((await loc('integratedGrammar').textContent()).includes('Lakásba — «в квартиру»: к lakás прибавляется -ba; á в основе уже долгая.'));
   assert.ok((await loc('integratedGrammar').textContent()).includes('В слове szoba конечное a удлиняется перед этим суффиксом: szobába — «в комнату».'));
   assert.ok((await loc('lessonPrerequisite').textContent()).includes('Egyidősek vagyunk. — Мы ровесники.'));
   assert.equal(await loc('integratedGrammar').isVisible(),true);
   console.log('HOUSING LANGUAGE PASS',width,n);
  }
  assert.equal(await loc('integratedGrammarQuestion').textContent(),u.check.q);
  if(n===18){assert.equal(u.check.q,'Fáj a ___. (У меня болит голова.)');assert.ok(!u.check.q.includes(u.check.a[u.check.ok]));}
  const g=loc('integratedGrammarOptions').locator('button');
  if(!retake){
   assert.equal(await next.isDisabled(),true);
   await activate(g.getByText(u.check.a.find((_,i)=>i!==u.check.ok),{exact:true}));
   assert.equal(await next.isDisabled(),true);assert.match(await loc('integratedGrammarFeedback').textContent(),/Пока неверно/);
   await activate(g.getByText(u.check.a[u.check.ok],{exact:true}));
  }else assert.match(await loc('integratedGrammarFeedback').textContent(),/уже решён/);
  assert.equal(await next.isEnabled(),true);await activate(next);await step('lessonDialogue');
  if(!retake){
   assert.equal(await next.isDisabled(),true);
   // Honest self-check path, no actual microphone or pronunciation scoring.
   await activate(loc('integratedDialogueRepeat'));
  }
  assert.equal(await next.isEnabled(),true);await activate(next);await step('lessonWriting');
  if(!retake){
   assert.equal(await next.isDisabled(),true);
   for(let j=0;j<3;j++){
    const cue=(await loc('integratedWritingPrompt').textContent()).replace('Напишите по-венгерски: ','');
    const words=[...cards].filter(([,ru])=>ru===cue).map(([hu])=>hu);assert.ok(words.length,'No taught word for '+cue);
    if(j===0){await loc('integratedWritingInput').fill('zzzz');await activate(loc('integratedWritingCheck'));assert.equal(await loc('integratedWritingInput').getAttribute('aria-invalid'),'true');assert.equal(await next.isDisabled(),true);}
    await loc('integratedWritingInput').fill(words[0]);await activate(loc('integratedWritingCheck'));assert.match(await loc('integratedWritingFeedback').textContent(),/Правильно!/);
    if(j<2)await activate(loc('integratedWritingNext'));
   }
  }
  assert.equal(await next.isEnabled(),true);await activate(next);await step('lessonComposition');
  const model=l.composition[2].split(/\s+\/\s+/).join(' ');
  if(!retake){
   if(process.env.A2_FULL_OPTIONAL_MODELS==='1'){
    const models=p.locator('details#a2WritingModels'),reading=p.locator('#a2IndependentReading');
    assert.equal(await models.count(),1);assert.equal(await models.getAttribute('open'),null);
    assert.equal(await models.locator('p[lang=hu]').first().isVisible(),false);
    assert.equal(await reading.count(),1);assert.equal(await reading.getAttribute('open'),null);
    // Neither optional panel must be opened to complete a normal lesson.
   }
   await loc('integratedCompositionText').fill('Ez egy példa.');
   await activate(loc('integratedCompositionCheck'));assert.equal(await next.isDisabled(),true);
   assert.match(await loc('integratedCompositionFeedback').textContent(),/Добавьте ещё/);
   if(n===39){
    const row=loc('lessonReadingLines').locator('.lesson-reading-line').filter({hasText:'Viktor szeret főzni'}); 
    const hu=row.locator('p[lang=hu]'),ru=row.locator('p[lang=ru]');
    assert.equal(await hu.textContent(),'Viktor szeret főzni, ezért Liza egy szakácskönyvet választ.');
    assert.equal(await ru.isVisible(),false);await row.locator('summary').focus();await row.locator('summary').press('Enter');
    await ru.waitFor({state:'visible'});assert.equal(await ru.textContent(),'Виктор любит готовить, поэтому Лиза выбирает кулинарную книгу.');
    assert.equal(await row.getByRole('button',{name:'Прослушать: Viktor szeret főzni, ezért Liza egy szakácskönyvet választ.',exact:true}).count(),1);
    console.log('READING SUBJECT PASS',width,n);
   }
   if(n===6)assert.equal(await loc('lessonReadingQuestion').textContent(),'Какие яблоки выбрать, если важнее цена?');
   for(const [lessonNumber,hungarian,russian] of [
    [17,'A múlt héten a kollégája, Ági meghívta egy szabadtéri zenei estre.','На прошлой неделе Аги, коллега Кати, пригласила её на музыкальный вечер под открытым небом.'],
    [18,'A recepciós megkérdezte, mióta vannak panaszai.','Администратор спросил, как давно её беспокоят симптомы.']
   ])if(n===lessonNumber){
    const row=loc('lessonReadingLines').locator('.lesson-reading-line').filter({hasText:hungarian});
    const hu=row.locator('p[lang=hu]'),ru=row.locator('p[lang=ru]');
    assert.equal(await hu.textContent(),hungarian);assert.equal(await ru.isVisible(),false);
    await row.locator('summary').focus();await row.locator('summary').press('Enter');
    await ru.waitFor({state:'visible'});assert.equal(await ru.textContent(),russian);
    console.log('READING RUSSIAN PASS',width,n);
   }
   if(n===26)for(const [hungarian,russian] of [
    ['A következő héten személyes beszélgetésre hívják.','На следующей неделе его приглашают на собеседование.'],
    ['Előtte a feleségével gyakorolja, hogyan mutassa be magyarul a korábbi munkáját.','Перед собеседованием он вместе с женой тренируется рассказывать по-венгерски о своей прежней работе.']
   ]){
    const row=loc('lessonReadingLines').locator('.lesson-reading-line').filter({hasText:hungarian}),ru=row.locator('p[lang=ru]');
    assert.equal(await ru.isVisible(),false);await row.locator('summary').focus();await row.locator('summary').press('Enter');
    await ru.waitFor({state:'visible'});assert.equal(await ru.textContent(),russian);
   }
   const reading=loc('lessonReadingAnswers').locator('button');
   await activate(reading.getByText(l.reading.options.find((_,i)=>i!==l.reading.answer),{exact:true}));
   assert.match(await loc('lessonReadingFeedback').textContent(),/Пока неверно/);
   await activate(reading.getByText(l.reading.options[l.reading.answer],{exact:true}));
   assert.match(await loc('lessonReadingFeedback').textContent(),/Верно/);
   await loc('integratedCompositionText').fill(model);
  }else assert.equal(await loc('integratedCompositionText').inputValue(),model);
  await activate(loc('integratedCompositionCheck'));assert.match(await loc('integratedCompositionFeedback').textContent(),/Формальные условия выполнены/);
  assert.equal(await next.isEnabled(),true);await activate(next);await step('lessonExercise');
  const missed=[];
  for(let j=0;j<nCards;j++){
   const q=loc('integratedQuestion'), hu=await q.locator('p[lang=hu]').textContent(), good=cards.get(hu);
   assert.ok(good,'Question not from taught cards: '+hu);const opts=q.locator('button');
   assert.equal(await next.isDisabled(),true);
   if(retake&&j===0){
    const wrong=(await opts.allTextContents()).find(x=>x!==good);assert.ok(wrong);
    await activate(opts.getByText(wrong,{exact:true}));assert.match(await loc('integratedAnswerFeedback').textContent(),/Правильный перевод/);missed.push(hu);
    const first=await quiz(n);assert.equal(first.answers[0],wrong);
    await activate(loc('integratedWordRepair').locator('summary'));
    await activate(loc('integratedWordRepairBody').getByRole('button',{name:hu,exact:true}));
    assert.match(await loc('integratedWordRepairBody').getByRole('status').textContent(),/Баллы не изменились/);
    assert.deepEqual(await quiz(n),first);await activate(loc('integratedWordRepair').locator('summary'));
   }else{await activate(opts.getByText(good,{exact:true}));assert.match(await loc('integratedAnswerFeedback').textContent(),/Верно/);}
   await activate(loc('integratedNextQuestion'));
  }
  const score=nCards-missed.length;
  assert.ok((await loc('integratedAnswerFeedback').textContent()).includes('Результат: '+score+' / '+nCards));
  assert.deepEqual(await save(n),before);assert.equal(await next.isEnabled(),true);await activate(next);
  await loc('lessonCompletion').waitFor({state:'visible'});
  assert.equal(await loc('lessonCompletionCount').textContent(),score+' из '+nCards+' правильных ответов');
  assert.deepEqual(await otherRecords(n),otherBefore,'Other completed lessons must not be overwritten');
  const record=await save(n);assert.equal(record.score,score);assert.equal(record.max,nCards);assert.deepEqual(record.errors,missed);
  if(!baseline){assert.equal(record.bestScore,nCards);assert.equal(record.bestMax,nCards);assert.equal(record.attempts,retake?2:1);}
  if(retake){assert.equal(await loc('lessonCompletionBest').isVisible(),!baseline);
   const option=await loc('integratedLessonSelect').locator('option[value="'+(n-1)+'"]').textContent();
   assert.ok(option.endsWith(' · '+(baseline?Math.round(score/nCards*100):100)+'%'),option);
   if(!baseline)assert.equal(await loc('lessonCompletionBest').textContent(),'Ваш лучший результат: 100%.');
   else assert.equal(record.bestScore,undefined);
  }
  console.log('ATTEMPT',width,n,retake?'RETAKE':'FIRST',score+'/'+nCards,JSON.stringify(record));
  return record;
 }
 for(const n of group){const u=units[n-1];try{const before=errors.length;const first=await passLesson(n,u,false);
 if(firstOnly){
  // Fresh full completion, and real normal-route return without doing a retake.
  const option=await loc('integratedLessonSelect').locator('option[value="'+(n-1)+'"]').textContent();
  assert.ok(option.endsWith(' · 100%'),option);
  const otherBefore=await otherRecords(n);
  await open(n,u); // checks saved stage 6, five visible back buttons and preserved score
  assert.equal(await loc('integratedCompositionText').inputValue(),u.lesson.composition[2].split(/\s+\/\s+/).join(' '),'Draft restored after return');
  assert.deepEqual(await otherRecords(n),otherBefore);
  assert.deepEqual(await save(n),first);assert.equal(errors.length,before);
  console.log('PASS',width,n,u.id,'first full lesson, best retained on return');
  continue;
 }
 if(process.env.A2_FULL_LEGACY==='1'){
  // Synthetic legacy-format conversion in this isolated test only.
  await p.evaluate(i=>{const key='magyarorosz.lesson-route.v1',s=JSON.parse(localStorage.getItem(key)),r=s.completed['A2:'+i];delete r.bestScore;delete r.bestMax;delete r.attempts;localStorage.setItem(key,JSON.stringify(s));},n-1);
 }
 const retake=await passLesson(n,u,true);
 if(learnerEntry&&!baseline){
  // The result screen is not enough: reload the actual lesson and verify
  // latest score, best mark, error, attempts, draft and other results persisted.
  const otherBefore=await otherRecords(n);
  await open(n,u);
  assert.deepEqual(await save(n),retake,'Latest and best results must survive a real reload');
  assert.deepEqual(await otherRecords(n),otherBefore,'Other results must survive retake reload');
  const option=await loc('integratedLessonSelect').locator('option[value="'+(n-1)+'"]').textContent();
  assert.ok(option.endsWith(' · 100%'),option);
  assert.equal(await loc('integratedCompositionText').inputValue(),u.lesson.composition[2].split(/\s+\/\s+/).join(' '),'Retake draft restored after reload');
  console.log('RETAKE RELOAD PASS',width,n,process.env.A2_FULL_LEGACY==='1'?'legacy migrated':'normal');
 }
 assert.equal(errors.length,before);console.log('PASS',width,n,u.id,baseline?'baseline loses best':'best and latest retained');}catch(e){const fail={width,n,id:u.id,error:String(e.stack||e).slice(0,1200),pageerrors:errors.slice(-3)};failures.push(fail);console.log('FAIL',JSON.stringify(fail));}}
 await c.close();
 })));
}finally{await browser.close();}
console.log('FULL SUMMARY',JSON.stringify({expected:selected.length*2,passed:selected.length*2-failures.length,failures}));if(failures.length)process.exitCode=1;
