import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.WORD_REPAIR_URL||'http://127.0.0.1:8765/';
const live=base.startsWith('https:'),version=process.env.WORD_REPAIR_VERSION;
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...proxy});
function url(path){const u=new URL(path,base);if(version)u.searchParams.set('v',version);return u.href}
const routeKey='magyarorosz.lesson-route.v1',quizKey='magyarorosz.lesson-quiz.v1',checkpoint='magyarorosz.lesson-checkpoint.v1';
try{
 for(const width of [320,820]){
  for(const [level,index,count] of [['A1',0,10],['A2',3,6]]){
   const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block',ignoreHTTPSErrors:live});
   const p=await context.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   const bank=p.locator('#integratedQuestion'),panel=p.locator('#integratedWordRepair');
   const feedback=p.locator('#integratedAnswerFeedback');
   const next=p.locator('#integratedNextQuestion'),end=p.locator('#integratedStepNext');
   const state=key=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
   const attempts=()=>p.evaluate(()=>{
    const state=JSON.parse(localStorage.getItem('tm:habit:1:guest'));
    return Object.entries(state?.days||{}).map(([key,row])=>[key,row.answers]);
   });
   const lessonKey=level+':'+index;
   await p.goto(url('index.html?level='+level));
   await p.evaluate(({routeKey,checkpoint,level,index,count,lessonKey})=>{
    const route={guidedPath:{[level]:{frontier:index}},[level]:{lessonIndex:index,step:5},migratedFirstUnit20261121:true};
    route[level.toLowerCase()+'LessonStages']={[index]:5};
    localStorage.setItem(routeKey,JSON.stringify(route));
    localStorage.setItem(checkpoint,JSON.stringify({[lessonKey]:{flipped:Array.from({length:count},(_,i)=>i),a1CheckedBatches:[0,1],written:[0,1,2],grammar:true,dialogue:true}}));
   },{routeKey,checkpoint,level,index,count,lessonKey});
   await p.goto(url('index.html?level='+level+'&'+(level==='A1'?'a1lesson':'lesson')+'='+(index+1)+'&guided=1'));
   await p.locator('#guidedGateLabel').waitFor();
   const wordAndTranslation=()=>p.evaluate(level=>{
    const hu=document.querySelector('#integratedQuestion p').textContent;
    const entry=level==='A2'?window.A2Units[0].lesson.extra.find(a=>a[0]===hu):window.MAGYAR_OROSZ_DATA.A1.find(a=>a[0].toLowerCase()===hu.toLowerCase());
    return [hu,entry?.[1]];
   },level);
   const [word,translation]=await wordAndTranslation();
   assert(translation);
   const options=bank.locator('button');
   const labels=await options.allTextContents();
   await options.nth(labels.findIndex(label=>label!==translation)).click();
   await panel.waitFor();
   assert.match(await feedback.innerText(),/Правильный перевод/);
   assert.equal(await panel.evaluate(el=>el.open),false);
   const original=await state(quizKey),points=await attempts();
   assert.notEqual(original[lessonKey].answers[0],translation);
   await p.reload();
   await panel.waitFor();
   await panel.locator('summary').press('Enter');
   await p.waitForFunction(()=>document.querySelector('#integratedQuestion').hidden);
   assert.equal(await feedback.isVisible(),false);
   assert.equal(await next.isVisible(),true,'The optional repair never blocks the next question');
   assert.match(await panel.innerText(),/Первый ответ и баллы не изменятся/);
   const repairButtons=panel.locator('button');
   const choices=await repairButtons.allTextContents();
   assert(choices.includes(word)&&choices.length>1);
   await repairButtons.nth(choices.findIndex(choice=>choice!==word)).click();
   assert.match(await panel.getByRole('status').innerText(),/начинается/);
   await repairButtons.nth(choices.indexOf(word)).click();
   assert.match(await panel.getByRole('status').innerText(),/Верно.*Баллы не изменились/);
   assert.deepEqual(await state(quizKey),original);
   assert.deepEqual(await attempts(),points);
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
   await next.click();
   assert.equal(await panel.isVisible(),false);
   assert.equal(await bank.isVisible(),true);
   for(let i=1;i<count;i++){
    const [,answer]=await wordAndTranslation();
    const available=await options.allTextContents();
    assert(available.includes(answer),String(answer));
    await options.nth(available.indexOf(answer)).click();
    assert.equal(await panel.isVisible(),false);
    await next.click();
   }
   assert.match(await feedback.innerText(),new RegExp((count-1)+' / '+count));
   assert.equal(await end.isDisabled(),level==='A2');
   assert.equal((await state(routeKey)).guidedPath[level].frontier,index);
   if(level==='A2')assert.equal(await p.locator('#guidedRetry').isVisible(),true);
   else{
    await end.click();
    assert.equal((await state(routeKey)).completed[lessonKey].score,9);
   }
   assert.deepEqual(errors,[]);
   console.log(`PASS ${width}px ${level}: reverse unscored repair after resumed mistake, first result and XP unchanged, optional skip, original pass threshold`);
   await context.close();
  }
 }
} finally {await browser.close();}
