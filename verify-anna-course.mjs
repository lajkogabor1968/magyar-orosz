import assert from 'node:assert/strict';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.ANNA_COURSE_URL || 'http://127.0.0.1:8765/';
const themes=['generaciok','szabadido','egeszseg','otthon','technologia','karrier','muveszet','kommunikacio','utazas'];
try{
 for(const width of [390,820]){
  const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block'});
  const p=await context.newPage();const errors=[];p.on('pageerror',err=>errors.push(err.message));
  const open=(path)=>p.goto(new URL(path,base).href);
  const local=()=>p.evaluate(()=>JSON.stringify(Object.entries(localStorage).filter(([k])=>/dialogues|lesson-route|a1-lesson-practice/.test(k)).sort()));
  const active=()=>p.locator('.anna-lesson-guide [aria-current=step]');
  const reveal=async()=>{
   const details=p.locator('.anna-lesson-guide');
   await details.waitFor();assert.equal(await details.getAttribute('open'),null);
   await details.locator(':scope > summary').press('Enter');
   await active().waitFor();
   assert.equal(await details.locator(':scope > ol > li').count(),3);
   assert.match(await details.textContent(),/Можно продолжить в своём порядке/);
  };
  for(const [path,level] of [['?level=A1&a1lesson=1','A1'],['?level=A2&lesson=1','A2']]){
   await open(path);await p.locator('#integratedLessonHeading').waitFor();
   const before=await local();
   await p.locator('#annaLesson > summary').press('Enter');
   await p.locator('#annaLessonPlan [aria-current=step]').waitFor();
   assert.equal(await p.locator('#annaLessonPlan li').count(),3);
   assert.match(await p.locator('#annaLessonNext').textContent(),level==='A2'?/первых 10 обязательных карточек/:/слова/);
   assert.equal(await local(),before);
  }
  await open('a1-lesson-practice.html?lesson=1');
  await reveal();assert.match(await active().textContent(),/Шаг 1/);
  await p.getByRole('button',{name:'Начать 5 заданий',exact:true}).click();
  await reveal();assert.match(await active().textContent(),/Шаг 2/);
  for(const level of ['b1','b2']){
   await open(level+'.html?lesson=0');
   const before=await local();
   // Choosing a learning mode does not need Anna; checking is gated by the lesson itself.
   await p.locator('[data-mode=listen]').click();
   assert.equal(await p.locator('#dialogueTasks').isVisible(),false);
   await reveal();assert.match(await active().textContent(),/Шаг 1/);
   assert.match(await p.locator('.anna-lesson-guide > p').nth(1).textContent(),/до конца/);
   assert.equal(await local(),before);
   assert.equal(await p.locator('#dialogueTasks').isVisible(),false);
   await p.locator('[data-mode=read]').click();
   await p.locator('#questions button').first().click();
   assert.match(await active().textContent(),/Шаг 2/);
   await p.locator('#questions .question').last().locator('button').first().click();
   await p.locator('#tfChoices button').first().click();
   await p.locator('#gapChoices button').first().click();
   while(await p.locator('#orderWords button').count())await p.locator('#orderWords button').first().click();
   assert.match(await active().textContent(),/Шаг 3/);
   await p.locator('#check').click();
   assert.match(await active().textContent(),/Шаг 3/);
   await p.locator('#lesson').selectOption('1');
   assert.match(await active().textContent(),/Шаг 1/);
   assert.match(await p.locator('.anna-lesson-guide > p').first().textContent(),/диалог 2/);
  }
  for(const name of themes){
   await open('b2-'+name+'.html');await reveal();
   await p.locator('details.lesson').nth(2).locator(':scope > summary').click();
   await p.waitForFunction(()=>document.querySelector('.anna-lesson-guide > p:nth-of-type(2)')?.textContent.includes('до конца'));
   const fields=p.locator('details.lesson').nth(2).locator('fieldset[data-answer]');
   assert((await fields.count())>0);
   assert(await fields.first().evaluate(el=>el.disabled),'Anna did not open the listening gate');
   await p.locator('.b2-reading-mode').click();
   assert.equal(await fields.first().evaluate(el=>el.disabled),false,'Existing reading choice remains available');
   await p.locator('#beszed > summary').click();
   await p.waitForFunction(()=>document.querySelector('.anna-lesson-guide [aria-current=step]')?.textContent.includes('Шаг 2'));
   assert(await p.locator('.anna-lesson-guide').evaluate(el=>el.getBoundingClientRect().right<=innerWidth && el.scrollWidth<=el.clientWidth+1),'Anna card fits the viewport');
  }
  assert.deepEqual(errors,[]);
  console.log(`PASS ${width}px: optional B1/B2 guidance, protected listening, A1/A2, short A1 and nine B2 thematic routes`);
  await context.close();
 }
} finally {await browser.close();}
