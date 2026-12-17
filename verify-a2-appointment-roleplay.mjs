import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const base=process.env.APPOINTMENT_COURSE_URL || 'http://127.0.0.1:8765/';
const live=base.startsWith('https:');
const proxy=live&&process.env.HTTPS_PROXY?{proxy:{server:new URL(process.env.HTTPS_PROXY).origin}}:{};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,...proxy});
try{
 for(const width of (process.env.APPOINTMENT_WIDTH?[Number(process.env.APPOINTMENT_WIDTH)]:[320,820])){
  const context=await browser.newContext({locale:'ru-RU',viewport:{width,height:820},ignoreHTTPSErrors:live,serviceWorkers:'block'});
  if(process.env.APPOINTMENT_STAGED){
   for(const name of ['index.html','lesson-book.js','a2-clothing-roleplay.js'])
    await context.route(new RegExp('/'+name.replace('.','\\.')+'(?:[?]|$)'),route=>route.fulfill({path:name,contentType:name.endsWith('html')?'text/html; charset=utf-8':'application/javascript; charset=utf-8'}));
  }
  await context.addInitScript(()=>{ if(!localStorage.getItem('magyarorosz.lesson-writing.v1')) localStorage.setItem('magyarorosz.lesson-writing.v1',JSON.stringify({'A2:4':'Szerdán háromkor találkozunk.'})); });
  const p=await context.newPage(),errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const open=lesson=>p.goto(new URL('index.html?review=1&level=A2&lesson='+lesson+'&section=dialogue&v=appointment-scene',base).href,{waitUntil:'domcontentloaded',timeout:60000});
  await open(4);
  const scene=p.locator('#a2AppointmentRoleplay');
  await scene.waitFor();
  assert.equal(await scene.evaluate(el=>el.open),false);
  const state=()=>p.evaluate(()=>[Object.fromEntries(Object.entries(localStorage)),Object.fromEntries(Object.entries(sessionStorage))]);
  const before=await state();
  await scene.locator(':scope > summary').click();
  const ru=scene.getByText('Когда вы свободны в среду?',{exact:true});
  assert.equal(await ru.isVisible(),false);
  await scene.getByText('Показать перевод',{exact:true}).nth(1).press('Enter');
  assert.equal(await ru.isVisible(),true);
  const play=async hu=>{
   await scene.getByRole('button',{name:'Прослушать: '+hu,exact:true}).click();
   await p.waitForFunction(()=>document.querySelector('#a2AppointmentRoleplay audio').ended,null,{timeout:22000});
  };
  await play('Mikor ér rá szerdán?');
  const focus=()=>p.evaluate(()=>document.activeElement.textContent);
  const choose=text=>scene.getByRole('button',{name:text,exact:true}).press('Enter');
  await choose('Kettőtől négyig ráérek.');
  assert.equal(await focus(),'Предложено точное время встречи');
  await choose('Rendben.');
  assert.equal(await focus(),'Договорились: в среду в три');
  await choose('Сыграть ещё раз');
  await choose('Délután ráérek.');
  assert.equal(await focus(),'Собеседник просит уточнить время');
  const help=scene.locator(':scope > details');
  assert.equal(await help.evaluate(el=>el.open),false);
  await help.getByText('Анна: что дальше?',{exact:true}).press('Enter');
  assert.equal(await help.locator(':scope > ol > li').count(),3);
  assert.match(await help.innerText(),/Выберите фразу «с двух до четырёх»/);
  await help.getByText('Magyarul',{exact:true}).press('Enter');
  assert.equal(await help.locator('details[lang=hu] li').count(),3);
  assert.match(await help.innerText(),/kettőtől négyig/);
  await play('Mikor?');
  await choose('Kettőtől négyig ráérek.');
  await play('Akkor találkozzunk háromkor!');
  await choose('Rendben.');
  assert.equal(await focus(),'Договорились: в среду в три');
  assert.match(await scene.innerText(),/Kettőtől négyig.*háromkor/);
  assert.deepEqual(await state(),before);
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'No horizontal overflow');
  await open(3);
  await p.locator('#a2ParcelRoleplay').waitFor();
  assert.equal(await scene.count(),0);
  assert.deepEqual(errors,[]);
  console.log('PASS '+width+'px A2 appointment: both paths, optional RU/HU Anna, real MP3, focus and saved state');
  await context.close();
 }
} finally { await browser.close(); }
