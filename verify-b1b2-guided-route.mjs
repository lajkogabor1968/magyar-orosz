import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.CASE_COURSE_URL || 'http://127.0.0.1:8765/';
const data=level=>JSON.parse(readFileSync(new URL('./'+level+'.html',import.meta.url),'utf8').split('const LESSONS=')[1].split(';</script>')[0]);
try{
 for(const [width,level] of [[390,'b1'],[390,'b2'],[820,'b1'],[820,'b2']]){
  const total=data(level).length;
  const context=await browser.newContext({viewport:{width,height:820}});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  const open=path=>page.goto(new URL(path,base).href);
  const local=(k)=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),k);
  const map='tanulasi-terkep.html?level='+level.toUpperCase(),scoreKey='hu-ru-'+level+'-dialogues-v1',position='hu-ru-'+level+'-practice-position.v1';
  await open(map);
  const current=page.locator('#resume');
  assert.match(await current.getAttribute('href'),/lesson=0&route=guided/);
  assert.equal(await page.locator('#lessons').isVisible(),false);
  await page.locator('#guided-course summary').click();
  assert.equal(await page.locator('#guided-stages li').count(),total);
  assert.match(await page.locator('#guided-stages li').nth(1).innerText(),/Закрыто/);
  await page.locator('#free-course summary').click();
  assert.match(await page.locator('#lessons li').nth(1).getByRole('link').getAttribute('href'),/lesson=1$/);
  await page.locator('#lessons li').nth(4).getByRole('link').click();
  await page.waitForFunction(()=>document.querySelector('#lesson')?.value==='4');
  assert.equal(await page.locator('#lesson').inputValue(),'4');
  const savedFree=await local(position);
  assert.notEqual(savedFree,null);
  await open(level+'.html?lesson=6&route=guided');
  assert.match(page.url(),/lesson=0&route=guided/);
  assert.match(await page.locator('#guided-dialogue-note').innerText(),/Запрошенный диалог пока закрыт/);
  assert.equal(await page.locator('#lesson').isVisible(),false);
  assert.equal(await page.locator('#dialogRoute').isVisible(),false);
  assert.equal(await page.locator('#next').isDisabled(),true);
  assert.deepEqual(await local(position),savedFree);
  if(level==='b1'){
   assert.equal(await page.locator('#b1Preparation').isVisible(),true);
   assert.equal(await page.locator('#b1Preparation dl').isVisible(),false);
   await page.locator('#b1Preparation > details > summary').filter({hasText:'3 выражения и грамматика'}).click();
   assert.equal(await page.locator('#b1Preparation dt').count(),3);
   assert.equal(await page.locator('#b1Preparation dl').isVisible(),true);
  }
  if(level==='b2'){
   const prep=page.locator('#b2Preparation');
   assert.equal(await prep.isVisible(),true);
   assert.equal(await prep.locator('dl').isVisible(),false);
   await prep.locator(':scope > details > summary').filter({hasText:'4 выражения, грамматика и аргументация'}).click();
   assert.equal(await prep.locator('dt').count(),4);
   assert.equal(await prep.locator('dl').isVisible(),true);
   assert.equal(await prep.getByRole('heading',{name:'Как обосновать мнение?'}).isVisible(),true);
  }
  await page.locator('[data-mode=listen]').click();
  if(level==='b1')assert.equal(await page.locator('#b1Preparation').isVisible(),false);
  if(level==='b2')assert.equal(await page.locator('#b2Preparation').isVisible(),false);
  assert.equal(await page.locator('#dialogueTasks').isVisible(),false);
  assert.equal(await page.locator('#next').isDisabled(),true);
  await page.locator('[data-mode=read]').click();
  if(level==='b1')assert.equal(await page.locator('#b1Preparation').isVisible(),true);
  if(level==='b2')assert.equal(await page.locator('#b2Preparation').isVisible(),true);
  // Optional active vocabulary must be present on both levels.
  {
   const vocab=page.locator('#advancedVocabulary');
   assert.equal(await vocab.isVisible(),true);
   await vocab.locator(':scope > summary').click();
   const [entry,missed,unseen]=await page.evaluate(l=>{
    const upper=l.toUpperCase();
    return AdvancedVocabulary.tasks(upper,0,window[upper+'StudyPreparation'][0][1],window[upper+'TransferReview'].bridges[0]);
   },level);
   const oldScores=await local(scoreKey);
   await vocab.getByRole('button',{name:entry.task.answer,exact:true}).click();
   const journal=await local('tm:habit:1:guest');
   assert.equal(journal.review[entry.id].step,1);
   assert.equal(journal.review[entry.id].task.answer,entry.task.answer);
   await vocab.getByRole('button',{name:'Далее →',exact:true}).click();
   await vocab.getByRole('button',{name:missed.task.choices.find(x=>x!==missed.task.answer),exact:true}).click();
   await vocab.getByRole('button',{name:missed.task.answer,exact:true}).click();
   const after=await local('tm:habit:1:guest');
   assert.equal(after.review[missed.id].step,0);
   assert.equal(after.review[unseen.id],undefined);
   assert.deepEqual(await page.evaluate(()=>StudyHabit.due('advanced:')),[missed.id]);
   assert.deepEqual(await local(scoreKey),oldScores);
  }
  const l=data(level)[0];
  const answer=async mistake=>{
   for(let i=0;i<2;i++)await page.locator('#questions .question').nth(i).locator('button').nth(i===0&&mistake?(l.qs[i][2]+1)%l.qs[i][1].length:l.qs[i][2]).click();
   await page.locator('#tfChoices button').nth(l.tf[1]?0:1).click();
   await page.locator('#gapChoices button').nth(l.gap[2]).click();
   for(const word of l.order[2])await page.locator('#orderWords').getByRole('button',{name:word,exact:true}).first().click();
   await page.locator('#check').click();
  };
  await answer(true);
  assert.equal((await local(scoreKey))[0].score,4);
  assert.equal(await page.locator('#next').isDisabled(),true);
  const countedLessons=()=>page.evaluate(()=>{const d=new Date();const day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;return JSON.parse(localStorage.getItem('tm:habit:1:guest'))?.days?.[day]?.lessons||{};});
  assert.deepEqual(await countedLessons(),{});
  await page.locator('#retry').click();
  await answer(false);
  assert.equal((await local(scoreKey))[0].score,5);
  assert.deepEqual(await countedLessons(),{[level.toUpperCase()+':0']:true});
  assert.equal(await page.locator('#next').isEnabled(),true);
  await page.locator('#next').click();
  assert.match(page.url(),/lesson=1&route=guided/);
  await page.reload();
  assert.equal(await page.locator('#lesson').inputValue(),'1');
  assert.equal(await page.locator('#next').isDisabled(),true);
  if(level==='b1'){
   const bridge=page.locator('#b1TransferBridge');
   assert.equal(await bridge.isVisible(),true);
   assert.equal(await bridge.locator('button').first().isVisible(),false);
   await bridge.locator(':scope > summary').click();
   const before=await local(scoreKey);
   await bridge.getByRole('button',{name:'vitatkozni',exact:true}).click();
   assert.match(await bridge.getByRole('status').innerText(),/Попробуйте|попробуйте/);
   await bridge.getByRole('button',{name:'együttműködni',exact:true}).click();
   await bridge.getByRole('button',{name:'Готово',exact:true}).click();
   assert.match(await bridge.innerText(),/Повторение завершено/);
   assert.deepEqual(await local(scoreKey),before);
  }
  if(level==='b2'){
   const bridge=page.locator('#b2TransferBridge');
   assert.equal(await bridge.isVisible(),true);
   await bridge.locator(':scope > summary').click();
   const before=await local(scoreKey);
   await bridge.getByRole('button',{name:'észre',exact:true}).click();
   assert.match(await bridge.getByRole('status').innerText(),/попробуйте/);
   await bridge.getByRole('button',{name:'figyelembe',exact:true}).click();
   await bridge.getByRole('button',{name:'Готово',exact:true}).click();
   assert.match(await bridge.innerText(),/Повторение завершено/);
   assert.deepEqual(await local(scoreKey),before);
  }
  const firstScore=(await local(scoreKey))[0];
  await page.evaluate(({key,firstScore})=>localStorage.setItem(key,JSON.stringify({0:firstScore,2:{score:5, date:'2026-12-01'}})),{key:scoreKey,firstScore});
  await open(map);
  assert.match(await current.getAttribute('href'),/lesson=1&route=guided/);
  assert.deepEqual(await page.locator('#progress').evaluate(el=>[el.value,el.max]),[1,total]);
  await page.locator('#guided-course summary').click();
  assert.equal(await page.locator('#guided-stages [aria-current=step]').getAttribute('href'),await current.getAttribute('href'));
  assert.match(await page.locator('#guided-stages li').nth(2).innerText(),/Закрыто/);
  assert.equal((await local(scoreKey))[2].score,5);
  await open('index.html?level='+level.toUpperCase());
  await page.getByText('Диалог 2 из '+total+' · учебный маршрут '+level.toUpperCase(),{exact:true}).waitFor();
  assert.match(await page.locator('#homeHabit').innerText(),/Уроков пройдено сегодня: 1/);
  await page.locator('#landingStart').click();
  assert.match(page.url(),/lesson=1&route=guided/);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
  await page.locator('#free-dialogue').click();
  assert.equal(await page.locator('#lesson').isVisible(),true);
  await page.locator('#lesson').selectOption('9');
  assert.equal(await page.locator('#lesson').inputValue(),'9');
  const rule=await page.evaluate(({l,total})=>{
   const g=CourseRoutes.guidedDialogues(l,Object.fromEntries(Array.from({length:total},(_,i)=>[i,{score:5}])));
   return {complete:g.complete,last:g.canOpen(total-1),negative:g.canOpen(-1),past:g.canOpen(total)};
  },{l:level.toUpperCase(),total});
  assert.deepEqual(rule,{complete:true,last:true,negative:false,past:false});
  if(level==='b1'){
   await page.evaluate(key=>localStorage.setItem(key,JSON.stringify(Object.fromEntries(Array.from({length:5},(_,i)=>[i,{score:5}])))),scoreKey);
   await open('b1.html?lesson=4&route=guided');
   const block=page.locator('#b1BlockReview');
   assert.equal(await block.isVisible(),true);
   await block.locator('details > summary').first().click();
   assert.match(await block.innerText(),/Повторение 1 \/ 5/);
   await page.locator('[data-mode=listen]').click();
   assert.equal(await block.isVisible(),false);
  }
  if(level==='b2'){
   await page.evaluate(key=>localStorage.setItem(key,JSON.stringify(Object.fromEntries(Array.from({length:5},(_,i)=>[i,{score:5}])))),scoreKey);
   await open('b2.html?lesson=4&route=guided');
   const block=page.locator('#b2BlockReview');
   assert.equal(await block.isVisible(),true);
   await block.locator('details > summary').first().click();
   assert.match(await block.innerText(),/Повторение 1 \/ 5/);
   await block.getByText('Самостоятельная аргументация · без баллов',{exact:true}).click();
   await block.locator('#b2RecapAnswer').fill('Szerintem fontos a tömegközlekedés.');
   await block.getByText('Сравните с примером после своего ответа',{exact:true}).click();
   assert.match(await block.innerText(),/Допустимы и другие обоснованные ответы/);
   await page.locator('[data-mode=listen]').click();
   assert.equal(await block.isVisible(),false);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS '+width+'px '+level+': focused Continue, deep-link lock, real 4/5 then 5/5, retry, saved old best, free catalogue and listening gate');
  await context.close();
 }
}finally{await browser.close();}
