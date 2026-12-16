import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox']});
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:8765/';
const key='magyarorosz.lesson-route.v1', map='tanulasi-terkep.html?level=A2';
try{
for(const width of [390,820]){
 const ctx=await browser.newContext({viewport:{width,height:820}});
 const p=await ctx.newPage(),errors=[];
 p.on('pageerror',err=>errors.push(err.message));
 const open=path=>p.goto(new URL(path,base).href);
 const advance=p.locator('#integratedStepNext'),gate=p.locator('#guidedGateLabel');
 const resume=p.locator('#resume');
 const state=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const mapStage=(n)=>p.locator('#guided-stages > li').nth(n-1);
 await open('tananyag-utvonalak.html');
 await p.locator('a[href="'+map+'"]').click();
 await p.waitForFunction(()=>document.querySelector('#progress-text')?.textContent.length>0);
 assert.match(await p.locator('#progress-text').textContent(),/Урок 1 из 46/);
 assert.equal(await resume.getAttribute('href'),'./?level=A2&lesson=1&guided=1');
 assert.equal(await p.locator('#free-course').getAttribute('open'),null);
 await p.locator('#guided-course > summary').click();
 assert.match(await mapStage(4).textContent(),/Закрыто до проверки/);
 assert.equal(await mapStage(4).getByRole('link').count(),0);
 await p.locator('#free-course > summary').click();
 const free=p.locator('#lessons > li').nth(3);
 await free.getByRole('button').click();
 assert.match(await p.locator('#progress-text').textContent(),/Урок 1 из 46/);
 await free.getByRole('link').click();
 await p.locator('#integratedLessonHeading').waitFor();
 assert.match(await p.locator('#integratedLessonCounter').textContent(),/Урок 4/);
 assert.equal(await gate.isVisible(),false);
 assert.equal((await state()).guidedPath.A2.frontier,0);
 await open(map);assert.match(await p.locator('#progress-text').textContent(),/Урок 1 из 46/);
 await open('?level=A2&lesson=10&guided=1');
 await gate.waitFor();
 assert.match(await p.locator('#integratedLessonCounter').textContent(),/Урок 1 из 46/);
 // Keep the earlier route stages but provide only five of six required cards.
 const checkpoint='magyarorosz.lesson-checkpoint.v1';
 await p.evaluate(({key,checkpoint})=>{
  const s=JSON.parse(localStorage.getItem(key));s.guidedPath.A2.frontier=3;s.A2={lessonIndex:3,step:5};s.a2LessonStages={3:5};localStorage.setItem(key,JSON.stringify(s));
  localStorage.setItem(checkpoint,JSON.stringify({'A2:3':{flipped:[0,1,2,3,4],grammar:true,dialogue:true}}));
 },{key,checkpoint});
 await open('?level=A2&lesson=4&guided=1');await gate.waitFor();
 assert.equal(await p.locator('#integratedQuestion').isVisible(),false,'A new quiz cannot start with a missing required word');
 assert.match(await p.locator('#integratedRouteProgress').textContent(),/Этап 1 из 6/);
 assert.equal((await state()).guidedPath.A2.frontier,3);
 // Seed the completed earlier stages and six seen words, then answer the real quiz.
 await p.evaluate(({key,checkpoint})=>{
  const s=JSON.parse(localStorage.getItem(key));s.A2={lessonIndex:3,step:5};s.a2LessonStages={3:5};localStorage.setItem(key,JSON.stringify(s));
  const records=JSON.parse(localStorage.getItem(checkpoint));
  records['A2:3'].flipped.push(5);localStorage.setItem(checkpoint,JSON.stringify(records));
 },{key,checkpoint});
 await open(map);
 assert.equal(await resume.getAttribute('href'),'./?level=A2&lesson=4&guided=1');
 await resume.click();await gate.waitFor();
 assert.match(await p.locator('#integratedLessonCounter').textContent(),/Урок 4 из 46/);
 const quiz=async fraction=>{
  for(let i=0;i<6;i++){
   const expect=await p.evaluate(()=>{
    const word=document.querySelector('#integratedQuestion p').textContent;
    const lesson=window.A2Units[0].lesson;
    const card=lesson.extra?.find(a=>a[0]===word);
    const db=[...window.MAGYAR_OROSZ_DATA.A2,...window.MAGYAR_OROSZ_DATA.A1];
    return card?.[1]||lesson.senses?.[word]?.[0]||db.find(a=>a[0]===word)?.[1];
   });
   const buttons=p.locator('#integratedQuestion button'),options=await buttons.allTextContents();
   assert.ok(options.includes(expect),String(expect));
   await buttons.nth(options.indexOf(i<fraction?expect:options.find(a=>a!==expect))).click();
   await p.locator('#integratedNextQuestion').click();
  }
 };
 await quiz(5);
 assert.match(await p.locator('#integratedAnswerFeedback').textContent(),/5 \/ 6/);
 assert.equal(await advance.isDisabled(),true);
 assert.equal((await state()).guidedPath.A2.frontier,3);
 await open(map);assert.match(await p.locator('#progress-text').textContent(),/Урок 4 из 46/);
 await resume.click();await gate.waitFor();
  const countedLessons=()=>p.evaluate(()=>{const d=new Date();const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;return JSON.parse(localStorage.getItem('tm:habit:1:guest'))?.days?.[day]?.lessons||{};});
  assert.deepEqual(await countedLessons(),{});
 await p.locator('#guidedRetry').click();await quiz(6);
 assert.match(await p.locator('#integratedAnswerFeedback').textContent(),/6 \/ 6/);
 await advance.click();
 assert.equal((await state()).guidedPath.A2.frontier,4);
  assert.deepEqual(await countedLessons(),{['A2:3']:true});
 await open(map);assert.match(await p.locator('#progress-text').textContent(),/Урок 5 из 46/);
 assert.equal(await resume.getAttribute('href'),'./?level=A2&lesson=5&guided=1');
 await open('?level=A2');assert.match(await p.locator('#homeLessonPosition').textContent(),/Урок 5/);
  assert.match(await p.locator('#homeHabit').innerText(),/Уроков пройдено сегодня: 1/);
 assert.deepEqual(errors,[]);
 console.log(`PASS ${width}px: shared catalog entry, separate free lesson and manual mark, guided deep link lock, 5/6 blocked, 6/6 unlock, A2 map and homepage agree`);
 await ctx.close();
}
}finally{await browser.close();}
