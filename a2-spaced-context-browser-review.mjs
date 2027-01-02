import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import {chromium} from 'playwright';
import {applyA2SpacedContextReview,gitBlobSha} from './a2-spaced-context-januari-review.mjs';
import {workshopPanel} from './test-workshop-navigation.mjs';
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=p=>fs.readFileSync(folder+p,'utf8');
const candidate=applyA2SpacedContextReview(read('course-review.js'),process.env.A2_COURSE_REVIEW_SHA||gitBlobSha(read('course-review.js')));
const env={window:{}};
for(const name of ['data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js','a2-guided-lessons.js'])vm.runInNewContext(read(name),env);
const book=read('lesson-book.js'),courses=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
env.window.TanmuhelyLinkQuizletLessons(courses);env.window.TanmuhelyEnrichA1A2(courses);courses.A2.push(...env.window.A2Units.map(u=>u.lesson));
const rowSource=book.match(/function rowsFor\(lessonIndex,level\)\{[\s\S]*?\nreturn result\}/)?.[0];
assert(rowSource);const rowsFor=vm.runInNewContext(rowSource+';rowsFor',{window:env.window,courses});
const cases=[
 {lesson:2,head:'szomszéd',form:'szomszédom',mode:'correct'},
 {lesson:4,head:'aláír',form:'írok',mode:'wrong-reveal'},
 {lesson:32,head:'kétágyas szoba',form:'Kétágyas szobát',mode:'reveal'},
 {lesson:3,head:'tanul',form:'tanultam',mode:'correct'},
 {lesson:1,head:'telefonál',form:'telefonál',mode:'exact'},
 {lesson:6,head:'édes',form:'édesebb',mode:'future'}
].map(c=>{
 const rows=rowsFor(c.lesson-1,'A2').slice(0,10),r=rows.find(x=>x.hu===c.head);assert(r);
 const id='book:A2:'+(c.lesson-1)+':word:'+c.head;
 const task={prompt:r.hu,answer:r.ru,choices:[r.ru,'другое слово'],hint:r.example+' — '+r.translation,context:{example:r.example,translation:r.translation,words:rows.map(x=>x.hu)}};
 return {...c,id,task,blank:r.example.replace(c.form,'_____')};
});
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
try{
 for(const width of [320,820]){
  const context=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
  await context.route(origin+'**',async r=>{
   const url=r.request().url(),rel=decodeURIComponent(new URL(url).pathname.slice(new URL(origin).pathname.length));
   if(rel==='course-review.js')return r.fulfill({body:candidate,contentType:'application/javascript; charset=utf-8'});
   const file=path.resolve(folder,rel||'index.html');
   if(file.startsWith(folder)&&fs.existsSync(file)&&fs.statSync(file).isFile())return r.fulfill({path:file});
   return r.continue();
  });
  const p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
  const seed=await p.goto(origin+'index.html?level=A2',{waitUntil:'domcontentloaded'});
  assert(seed?.ok());
  const state=await p.evaluate(cases=>{
   const d=new Date();const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
   const review=Object.fromEntries(cases.map((c,i)=>[c.id,{step:3,due:c.mode==='future'?day+1:day-5+i,task:c.task}]));
   const protectedA1={step:2,due:day+2,task:{prompt:'alma',answer:'яблоко',choices:['яблоко','груша'],hint:'alma'}};
   review['book:A1:0:word:alma']=protectedA1;
   localStorage.setItem('tm:habit:1:guest',JSON.stringify({goal:5,days:{},review}));
   localStorage.setItem('tm:habit:1:qa-protected',JSON.stringify({goal:10,days:{},review:{['book:A2:0:word:alma']:protectedA1}}));
   const learner={A2:{lessonIndex:4,step:3},completed:{'A2:1':{score:9,max:10,bestScore:10,bestMax:10}},a2LessonStages:{4:3}};
   localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify(learner));
   return {day,review,protectedProfile:localStorage.getItem('tm:habit:1:qa-protected'),learner:localStorage.getItem('magyarorosz.lesson-route.v1')};
  },cases);
  await p.reload({waitUntil:'domcontentloaded'});
  await workshopPanel(p,'review');
  const panel=p.locator('#homeReview');if(await panel.getAttribute('open')===null)await panel.locator(':scope > summary').click();
  const due=p.locator('#reviewLinks').getByRole('button',{name:'Повторить задания A2 · 5 (по 5)',exact:true});
  await due.waitFor({state:'visible'});await due.click();
  const dialog=p.locator('#courseReview');await dialog.waitFor({state:'visible'});
  for(const [i,c] of cases.filter(c=>c.mode!=='future').entries()){
   const heading=dialog.getByRole('heading',{name:c.blank,exact:true});
   await heading.waitFor({state:'visible'});assert.equal(await heading.getAttribute('lang'),'hu');
   assert.ok((await dialog.textContent()).includes('Повторение · '+(i+1)+' / 5'));
   assert.ok((await dialog.textContent()).includes(c.task.context.translation));
   const input=dialog.getByRole('textbox',{name:'Ответ по-венгерски',exact:true});
   assert.equal(await input.inputValue(),'');assert.equal(await dialog.locator('form button').count(),2,'No multiple-choice answers at late stage');
   assert.ok(!(await dialog.locator('[role=status]').textContent()).includes(c.task.context.example),'Model is not revealed before attempt');
   if(c.mode==='wrong-reveal'){
    await input.fill('zzz');await dialog.getByRole('button',{name:'Проверить',exact:true}).click();
    assert.match(await dialog.locator('[role=status]').textContent(),/Попробуйте ещё раз/);
    await dialog.getByRole('button',{name:'Показать образец и повторить позже',exact:true}).click();
    assert.match(await dialog.locator('[role=status]').textContent(),/повторение без баллов/);
   }else if(c.mode==='reveal'){
    await dialog.getByRole('button',{name:'Показать образец и повторить позже',exact:true}).click();
    assert.match(await dialog.locator('[role=status]').textContent(),/повторение без баллов/);
   }else{
    await input.fill(c.form);await dialog.getByRole('button',{name:'Проверить',exact:true}).click();
    assert.match(await dialog.locator('[role=status]').textContent(),/✓ Верно!/);
   }
   assert.equal(await input.isDisabled(),true);
   await dialog.getByRole('button',{name:i===4?'Готово':'Дальше →',exact:true}).click();
   console.log('PASS',width,c.head,c.mode);
  }
  await dialog.waitFor({state:'detached'});
  const final=await p.evaluate(()=>({habit:JSON.parse(localStorage.getItem('tm:habit:1:guest')),protectedProfile:localStorage.getItem('tm:habit:1:qa-protected'),learner:localStorage.getItem('magyarorosz.lesson-route.v1')}));
  for(const c of cases){
   const rec=final.habit.review[c.id];assert.equal(JSON.stringify(rec.task),JSON.stringify(c.task),'stored original task stays intact');
   if(c.mode==='future')assert.deepEqual(rec,state.review[c.id],'not due: unchanged');
   else if(c.mode.includes('reveal')){assert.equal(rec.step,0);assert.equal(rec.due,state.day);assert.equal(final.habit.days[state.day]?.answers?.[c.id],undefined,'no XP for revealed answer');}
   else{assert.equal(rec.step,4);assert.equal(rec.due,state.day+21);assert.equal(final.habit.days[state.day]?.answers?.[c.id],5);}
  }
  assert.deepEqual(final.habit.review['book:A1:0:word:alma'],state.review['book:A1:0:word:alma']);
  assert.equal(final.protectedProfile,state.protectedProfile);assert.equal(final.learner,state.learner);
  assert.deepEqual(errors,[]);
  await p.reload({waitUntil:'domcontentloaded'});await workshopPanel(p,'review');
  if(await p.locator('#homeReview').getAttribute('open')===null)await p.locator('#homeReview > summary').click();
  assert.ok(await p.locator('#reviewLinks').getByRole('button',{name:'Повторить задания A2 · 2 (по 5)',exact:true}).isVisible(),'Only two revealed tasks remain due after reload');
  console.log('PASS',width,'schedule, unchanged protected profile, course result and future task');
  await context.close();
 }
}finally{await browser.close();}
