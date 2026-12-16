import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.MEMORY_QA_URL||'http://127.0.0.1:8765/';
const live=base.startsWith('https:'),version=process.env.MEMORY_QA_VERSION||'20261216-no-rush';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:['--no-sandbox'],...(live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{})});
try{
 for(const width of [320,820]){
  const context=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block',ignoreHTTPSErrors:live,reducedMotion:'reduce'});
  const p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{Math.random=()=>.9999;});
  await p.route('**/tm-memory-qa.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><main></main><script src="word-memory-game.js?v='+version+'"></script></html>'}));
  await p.goto(new URL('tm-memory-qa.html',base).href);
  await p.evaluate(()=>{
   window.TEST_AUDIO=[];
   localStorage.setItem('test-progress','old');
   document.querySelector('main').append(WordMemoryGame.mount([{hu:'alma',ru:'яблоко'},{hu:'körte',ru:'груша'}],{speak:t=>TEST_AUDIO.push(t)}));
  });
  const game=p.locator('#wordMemoryGame'),tiles=game.locator('.tm-memory-tile'),resume=game.getByRole('button',{name:'Закрыть карточки и продолжить'}),reset=game.getByRole('button',{name:'Перемешать и начать заново'});
  await game.locator(':scope > summary').press('Enter');
  await tiles.first().waitFor();
  await p.clock.install();
  await tiles.nth(0).press('Enter');await tiles.nth(2).press('Enter');
  await p.clock.fastForward(5000);
  assert.deepEqual(await tiles.evaluateAll(items=>items.map(x=>x.dataset.state)),['wrong','closed','wrong','closed']);
  assert.equal(await resume.evaluate(e=>document.activeElement===e),true);
  assert.equal(await game.locator('progress').evaluate(e=>e.value),0);
  await resume.press('Enter');
  assert.equal(await resume.isVisible(),false);
  assert.deepEqual(await tiles.evaluateAll(items=>items.map(x=>x.dataset.state)),['closed','closed','closed','closed']);
  assert.equal(await tiles.nth(2).evaluate(e=>document.activeElement===e),true);
  await tiles.nth(0).press('Enter');await tiles.nth(1).press('Enter');
  await tiles.nth(2).press('Enter');await tiles.nth(3).press('Enter');
  assert.equal(await game.locator('progress').evaluate(e=>e.value),2);
  assert.match(await game.getByRole('status').innerText(),/Все пары найдены/);
  assert.equal(await reset.evaluate(e=>document.activeElement===e),true);
  await reset.press('Enter');
  assert.equal(await tiles.first().evaluate(e=>document.activeElement===e),true);
  assert.equal(await game.locator('progress').evaluate(e=>e.value),0);
  await game.getByText('Нужна помощь? Посмотреть слова',{exact:true}).click();
  assert.equal(await game.locator('.tm-memory-preview span[lang=hu]').first().innerText(),'alma');
  assert.equal(await game.locator('.tm-memory-preview span[lang=ru]').first().innerText(),'яблоко');
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Fits viewport');
  assert.deepEqual(await p.evaluate(()=>Object.fromEntries(Object.entries(localStorage))),{'test-progress':'old'});
  assert.deepEqual(await p.evaluate(()=>TEST_AUDIO),['alma','körte','alma','körte']);
  assert.deepEqual(errors,[]);
  console.log('PASS '+width+'px: wrong cards stay visible, keyboard continues and resets, bilingual hints, no score or progress writes');
  await context.close();
 }
}finally{await browser.close();}
