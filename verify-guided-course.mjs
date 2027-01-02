import {workshopPanel,workshopPractice} from './test-workshop-navigation.mjs';
import assert from 'node:assert/strict';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.GUIDED_COURSE_URL || 'http://127.0.0.1:8765/';
const key='magyarorosz.lesson-route.v1';
try {
 for(const width of [390,820]){
  const context=await browser.newContext({viewport:{width,height:820}});
  const p=await context.newPage();const errors=[];p.on('pageerror',err=>errors.push(err.message));
  const open=(path='')=>p.goto(new URL(path,base).href);
  await open();const primary=p.locator('#landingStart');
  assert.match(await primary.textContent(),/Начать с нуля · 5 минут/);
  assert.equal(await p.locator('#landingExtras').getAttribute('open'),null);
  assert.equal(await p.locator('#landingChooseLesson').isVisible(),false,'Free lesson access is in its separate route panel');
  assert.equal(await p.locator('#openCourseSearch').isVisible(),false);
  await primary.click();await p.locator('#anna-plan').waitFor();
  assert.match(p.url(),/kezdes.html/);
  await open('?level=A1');
  await workshopPanel(p,'dictionary');assert.equal(await p.locator('#openCourseSearch').isVisible(),true);await workshopPanel(p,'route');assert.equal(await p.locator('#landingChooseLesson').isVisible(),true);
  await p.locator('#landingChooseLesson').click();await p.locator('#courseCatalogList button').first().waitFor();
  assert.equal(await p.locator('#courseCatalogList button').count(),46);
  await p.keyboard.press('Escape');
  // A legacy checkpoint at the quiz with too few words returns to teaching.
  const checkpoint='magyarorosz.lesson-checkpoint.v1';
  const seed=async count=>p.evaluate(({key,checkpoint,count})=>{
   localStorage.setItem(key,JSON.stringify({A1:{lessonIndex:0,step:5},a1LessonStages:{0:5},migratedFirstUnit20261121:true}));
   localStorage.setItem(checkpoint,JSON.stringify({'A1:0':{flipped:Array.from({length:count},(_,i)=>i),a1CheckedBatches:count===10?[0,1]:[0],written:[0,1,2],grammar:true,dialogue:true}}));
  },{key,checkpoint,count});
  await seed(5);
  await open('?level=A1');
  await primary.click();await p.locator('#guidedGateLabel').waitFor();
  assert.equal(await p.locator('#integratedQuestion').isVisible(),false);
  assert.match(await p.locator('#integratedRouteProgress').textContent(),/Этап 1 из 6/);
  const carried=await p.evaluate(k=>JSON.parse(localStorage.getItem(k))['A1:0'],checkpoint);
  assert.deepEqual(carried.written,[0,1,2]);
  assert.equal(carried.grammar,true);
  // A genuinely started legacy quiz keeps its question order and saved answer.
  const quizKey='magyarorosz.lesson-quiz.v1';
  await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({'A1:0':{
   order:['telefon','metró','taxi','rádió','internet','bank','pizza','banán','film','park'],
   index:1,answers:['телефон'],done:false
  }})),quizKey);
  await seed(5);
  await open('?level=A1');
  await primary.click();await p.locator('#guidedGateLabel').waitFor();
  assert.equal(await p.locator('#integratedQuestion p').textContent(),'metró');
  const preserved=await p.evaluate(k=>JSON.parse(localStorage.getItem(k))['A1:0'],quizKey);
  assert.deepEqual(preserved.answers,['телефон']);
  await p.evaluate(k=>localStorage.removeItem(k),quizKey);
  // Only prior teaching stages are seeded. The ten quiz prompts are real.
  await seed(10);
  await open('?level=A1');
  await primary.click();await p.locator('#guidedGateLabel').waitFor();
  assert.equal(await p.locator('#integratedLessonSelect option').nth(1).evaluate(x=>x.disabled),true);
  assert.equal(await p.locator('#integratedLessonForward').isDisabled(),true);
  const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  const check=async correct=>{
   for(let i=0;i<10;i++){
    const expected=await p.evaluate(()=>{
      const hu=document.querySelector('#integratedQuestion p').textContent.toLocaleLowerCase('hu-HU');
      return window.MAGYAR_OROSZ_DATA.A1.find(row=>row[0].toLocaleLowerCase('hu-HU')===hu)?.[1];
    });
    const options=p.locator('#integratedQuestion button');
    const choices=await options.allTextContents();
    assert(choices.includes(expected),String(expected));
    await options.nth(choices.indexOf(correct?expected:choices.find(x=>x!==expected))).click();
    await p.locator('#integratedNextQuestion').click();
   }
  };
  await check(false);
  assert.match(await p.locator('#integratedAnswerFeedback').textContent(),/0 \/ 10/);
  assert.equal(await p.locator('#integratedStepNext').isDisabled(),true);
  assert.equal((await state()).guidedPath.A1.frontier,0);
  assert.equal((await state()).completed?.['A1:0'],undefined);
  const countedLessons=()=>p.evaluate(()=>{const d=new Date();const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;return JSON.parse(localStorage.getItem('tm:habit:1:guest'))?.days?.[day]?.lessons||{};});
  assert.deepEqual(await countedLessons(),{});
  await p.locator('#guidedRetry').click();
  assert.match(await p.locator('#integratedAnswerFeedback').textContent(),/Вопрос 1/);
  await check(true);
  assert.match(await p.locator('#integratedAnswerFeedback').textContent(),/10 \/ 10/);
  await p.locator('#integratedStepNext').click();
  assert.match(await p.locator('#integratedLessonCounter').textContent(),/Урок 2/);
  assert.equal((await state()).guidedPath.A1.frontier,1);
  assert.equal((await state()).completed['A1:0'].score,10);
  assert.deepEqual(await countedLessons(),{['A1:0']:true});
  await open('?level=A1&a1lesson=5');
  await p.locator('#integratedLessonHeading').waitFor();
  assert.match(await p.locator('#integratedLessonCounter').textContent(),/Урок 5/);
  assert.equal(await p.locator('#guidedGateLabel').isVisible(),false);
  assert.equal((await state()).guidedPath.A1.frontier,1);
  await open('?level=A1');
  assert.match(await p.locator('#homeLessonPosition').textContent(),/Урок 2/);
  assert.match(await p.locator('#homeHabit').innerText(),/Уроков пройдено сегодня: 1/);
  await p.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));s.A2={lessonIndex:2,step:0};localStorage.setItem(k,JSON.stringify(s));},key);
  await open('?level=A2');await primary.click();await p.locator('#guidedGateLabel').waitFor();
  assert.match(await p.locator('#integratedLessonCounter').textContent(),/Урок 3/);
  assert.equal((await state()).guidedPath.A2.frontier,2);
  assert.equal(await p.locator('#integratedLessonSelect option').nth(3).evaluate(x=>x.disabled),true);
  for(const l of ['B1','B2']){
   await open('?level='+l);assert.equal(await primary.textContent(),'Продолжить');assert.equal(await p.locator('#landingExtras').getAttribute('open'),null);
  }
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: one continue, extras, zero-start, 0/10 lock, retry, 10/10 unlock, legacy A2, free practice remains separate`);
  await context.close();
 }
} finally {await browser.close();}
