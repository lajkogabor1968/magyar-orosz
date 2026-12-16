import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.CLOTHING_COURSE_URL || 'http://127.0.0.1:8765/';
const live=base.startsWith('https:');
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,...proxy});
try{
 for(const width of [320,820]){
  const context=await browser.newContext({locale:'ru-RU',viewport:{width,height:820},ignoreHTTPSErrors:live,serviceWorkers:'block'});
  if(process.env.CLOTHING_STAGED){
   for(const name of ['index.html','lesson-book.js','a2-clothing-roleplay.js'])
    await context.route(new RegExp('/'+name.replace('.','\\.')+'(?:[?]|$)'),route=>route.fulfill({path:name,contentType:name.endsWith('html')?'text/html; charset=utf-8':'application/javascript; charset=utf-8'}));
  }
  await context.addInitScript(()=>{ if(!localStorage.getItem('magyarorosz.lesson-writing.v1')) localStorage.setItem('magyarorosz.lesson-writing.v1',JSON.stringify({'A2:11':'Szeretném felpróbálni.'})); });
  const p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const open=lesson=>p.goto(new URL('index.html?review=1&level=A2&lesson='+lesson+'&section=dialogue',base).href);
  await open(11);
  const scene=p.locator('#a2ClothingRoleplay');
  await scene.waitFor();
  assert.equal(await scene.evaluate(el=>el.open),false);
  const state=()=>p.evaluate(()=>[Object.fromEntries(Object.entries(localStorage)),Object.fromEntries(Object.entries(sessionStorage))]);
  const before=await state();
  await scene.locator(':scope > summary').click();
  assert.equal(await scene.getByText('Рекомендую вот эту синюю модель.',{exact:false}).isVisible(),false);
  await scene.getByText('Показать перевод',{exact:true}).first().press('Enter');
  assert.equal(await scene.getByText('Рекомендую вот эту синюю модель.',{exact:false}).isVisible(),true);
  await scene.getByRole('button',{name:'Прослушать: Ezt a kéket ajánlom. Most akciós.',exact:true}).click();
  await p.waitForFunction(()=>document.querySelector('#a2ClothingRoleplay audio').ended, null, {timeout:22000});
  const focus=()=>p.evaluate(()=>document.activeElement.textContent);
  const choose=(text)=>scene.getByRole('button',{name:text,exact:true}).press('Enter');
  await choose('Nem, köszönöm.');
  assert.equal(await focus(),'Вы вежливо отказались');
  await choose('Сыграть ещё раз');
  await choose('Felpróbálhatom?');
  assert.equal(await focus(),'После примерки');
  await choose('Nem, köszönöm.');
  assert.equal(await focus(),'Вы вежливо отказались');
  await choose('Сыграть ещё раз');
  await choose('Felpróbálhatom?');
  await choose('Sajnos egy kicsit szűk. Van nagyobb méret?');
  await choose('Rendben, megveszem. Kártyával fizethetek?');
  assert.equal(await focus(),'Покупка завершена');
  await scene.getByRole('button',{name:'Прослушать: Természetesen. Tessék, itt a blokk.',exact:true}).click();
  await p.waitForFunction(()=>document.querySelector('#a2ClothingRoleplay audio').ended, null, {timeout:22000});
  assert.deepEqual(await state(),before);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');
  await open(10);
  assert.equal(await scene.count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS '+width+'px A2 clothes: both endings, MP3 playback, translation, focus and saved state');
  await context.close();
 }
} finally { await browser.close(); }
