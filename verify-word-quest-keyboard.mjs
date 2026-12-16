import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {fileURLToPath} from 'node:url';
const here=file=>fileURLToPath(new URL(file,import.meta.url));
const live=process.env.QUEST_COURSE_URL;
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,...proxy});
try{
 for(const [width,level] of [[320,'A1'],[820,'A2'],[320,'B1'],[820,'B2']]){
  const context=await browser.newContext({locale:'ru-RU',viewport:{width,height:820},ignoreHTTPSErrors:!!live,serviceWorkers:'block'});
  const p=await context.newPage();
  const base=live||'https://quest.test/';
  const fixture=new URL('__quest-test.html',base).href;
  await p.route(fixture,r=>r.fulfill({contentType:'text/html; charset=utf-8',body:'<!doctype html><meta charset="utf-8"><html lang="ru"><body></body></html>'}));
  await p.goto(fixture);
  for(const name of ['word-memory-game.js','word-quest-game.js']){
   await p.addScriptTag(live?{url:new URL(name+'?v=20261216-keyboard',live).href}:{path:here(name)});
  }
  const enabled=()=>p.locator('.tm-quest-choices button:enabled');
  const prompt=p.locator('.tm-quest-scene h3');
  const focused=()=>p.evaluate(()=>document.activeElement.textContent);
  const words=[{hu:'kávé',ru:'кофе'},{hu:'könyv',ru:'книга'},{hu:'ablak',ru:'окно'}];
  await p.evaluate(({words,level})=>{
   localStorage.setItem('test-course-score','9');
   document.body.append(WordQuestGame.mount(words,{level}));
  },{words,level});
  await p.locator('#wordQuestGame > summary').press('Enter');
  const active=p.locator('.tm-quest-choices button');
  await active.first().waitFor();
  const solve=async()=>{
   const q=await prompt.textContent();
   const w=words.find(w=>w.hu===q||w.ru===q);
   return p.getByRole('button',{name:w.hu===q?w.ru:w.hu,exact:true});
  };
  const correct=await (await solve()).textContent();
  const choices=await active.allTextContents();
  const wrong=choices.findLast(x=>x!==correct);
  const i=choices.indexOf(wrong);
  const next=choices[(i+1)%choices.length];
  await p.getByRole('button',{name:wrong,exact:true}).press('Enter');
  assert.match(await p.getByRole('status').textContent(),/Попробуйте ещё раз/);
  assert.equal(await focused(),next);
  assert.equal(await enabled().count(),2);
  for(let i=0;i<3;i++){
   await (await solve()).press('Enter');
   const next=p.getByRole('button',{name:i===2?'Завершить квест':'Открыть следующий этап →',exact:true});
   assert.equal(await focused(),await next.textContent());
   await p.keyboard.press('Enter');
   if(i<2)assert.equal(await focused(),await prompt.textContent());
  }
  assert.match(await focused(),/Квест завершён/);
  assert.match(await p.locator('.tm-quest-body').innerText(),/Этапы: 3\/3 · С первого раза: 2 · Ошибки: 1/);
  await p.keyboard.press('Tab');
  assert.equal(await focused(),'Новый маршрут');
  await p.keyboard.press('Enter');
  assert.equal(await focused(),await prompt.textContent());
  assert.equal(await p.locator('progress').getAttribute('value'),'0');
  assert.deepEqual(await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage))),{'test-course-score':'9'});
  console.log('PASS '+level+' '+width+'px: keyboard retry, stage prompts, result and restart; course score untouched');
  await context.close();
 }
} finally { await browser.close(); }
