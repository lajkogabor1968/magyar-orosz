import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.PARCEL_COURSE_URL || 'http://127.0.0.1:8765/';
const live=base.startsWith('https:');
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,...proxy});
try{
 for(const width of (process.env.PARCEL_WIDTH?[Number(process.env.PARCEL_WIDTH)]:[320,820])){
  const context=await browser.newContext({locale:'ru-RU',viewport:{width,height:820},ignoreHTTPSErrors:live,serviceWorkers:'block'});
  if(process.env.PARCEL_STAGED){
   for(const name of ['index.html','lesson-book.js','a2-clothing-roleplay.js'])
    await context.route(new RegExp('/'+name.replace('.','\\.')+'(?:[?]|$)'),route=>route.fulfill({path:name,contentType:name.endsWith('html')?'text/html; charset=utf-8':'application/javascript; charset=utf-8'}));
  }
  await context.addInitScript(()=>{ if(!localStorage.getItem('magyarorosz.lesson-writing.v1')) localStorage.setItem('magyarorosz.lesson-writing.v1',JSON.stringify({'A2:3':'Szeretnék átvenni egy csomagot.'})); });
  const p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const open=lesson=>p.goto(new URL('index.html?review=1&level=A2&lesson='+lesson+'&section=dialogue&v=parcel-scene',base).href,{waitUntil:'domcontentloaded',timeout:60000});
  await open(3);
  const scene=p.locator('#a2ParcelRoleplay');
  await scene.waitFor();
  assert.equal(await scene.evaluate(el=>el.open),false);
  const state=()=>p.evaluate(()=>[Object.fromEntries(Object.entries(localStorage)),Object.fromEntries(Object.entries(sessionStorage))]);
  const before=await state();
  await scene.locator(':scope > summary').click();
  const ru=scene.getByText('Не могли бы вы показать код?',{exact:true});
  assert.equal(await ru.isVisible(),false);
  await scene.getByText('Показать перевод',{exact:true}).nth(1).press('Enter');
  assert.equal(await ru.isVisible(),true);
  const play=async hu=>{
   await scene.getByRole('button',{name:'Прослушать: '+hu,exact:true}).click();
   await p.waitForFunction(()=>document.querySelector('#a2ParcelRoleplay audio').ended,null,{timeout:22000});
  };
  await play('Megmutatná a kódot?');
  const focus=()=>p.evaluate(()=>document.activeElement.textContent);
  const choose=text=>scene.getByRole('button',{name:text,exact:true}).press('Enter');
  await choose('Mutatom az üzenetet.');
  assert.equal(await focus(),'Сообщение показано');
  await choose('Itt írok alá.');
  assert.equal(await focus(),'Посылка получена');
  await choose('Сыграть ещё раз');
  await choose('Elég a telefonomon megmutatni?');
  assert.equal(await focus(),'Сотрудник ответил на ваш вопрос');
  const help=scene.locator(':scope > details');
  assert.equal(await help.evaluate(el=>el.open),false);
  await help.getByText('Анна: что дальше?',{exact:true}).press('Enter');
  assert.equal(await help.locator(':scope > ol > li').count(),3);
  assert.match(await help.innerText(),/Выберите фразу о сообщении/);
  await help.getByText('Magyarul',{exact:true}).press('Enter');
  assert.equal(await help.locator('details[lang=hu] li').count(),3);
  assert.match(await help.innerText(),/üzenet megmutatásáról/);
  await play('Igen, utána itt írjon alá.');
  await choose('Mutatom az üzenetet.');
  await choose('Itt írok alá.');
  assert.equal(await focus(),'Посылка получена');
  assert.deepEqual(await state(),before);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');
  await open(11);
  await p.locator('#a2ClothingRoleplay').waitFor();
  assert.equal(await scene.count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS '+width+'px A2 parcel: both paths, optional RU/HU Anna, real MP3, focus and saved state');
  await context.close();
 }
} finally { await browser.close(); }
