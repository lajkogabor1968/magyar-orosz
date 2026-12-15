import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||'/usr/bin/chromium',args:['--no-sandbox']});
const base=process.env.CASE_COURSE_URL || 'http://127.0.0.1:8765/';
const key={B1:'hu-ru-b1-dialogues-v1',B2:'hu-ru-b2-dialogues-v1',map:'hu-ru-route-map-v1:B1',
 position:'hu-ru-b1-practice-position.v1',path:'magyarorosz.lesson-route.v1',lang:'magyarorosz.ui.language',
 local:'magyarorosz.past-tense-trainer.v1',daily:'napi-hu-v1-B2',habit:'tm:habit:1:guest',
 auth:'sb-example-auth-token',premium:'tm:habit:1:account123',unknown:'magyarorosz.auth.v1'};
const day='2026-12-01T10:00:00.000Z';
const backup=(data,version=3)=>({format:'tanmuhely-progress-backup',version,exportedAt:day,data});
const entry=n=>JSON.stringify(Object.fromEntries(n.map(([i,score])=>[i,{score,date:day}])));
const basic={
 [key.B1]:entry([[0,5],[1,4],[2,5]]),[key.B2]:entry([[0,5]]),
 [key.map]:'{"last":"dialogues","manual":[]}',[key.position]:'3',[key.path]:'{"A1":{"lessonIndex":8,"step":1}}',
 [key.lang]:'ru',[key.local]:'{"version":1,"last":{"total":6,"good":5}}',
 [key.daily]:'{"cards":{"first":2},"days":[]}',[key.habit]:'{"goal":10,"days":{},"review":{}}',
 [key.auth]:'"synthetic-token"',[key.premium]:'{"goal":20}',[key.unknown]:'{"token":"synthetic"}'
};
const snapshot=async page=>page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
const seed=(page,data)=>page.evaluate(data=>Object.entries(data).forEach(([k,v])=>localStorage.setItem(k,v)),data);
const choose=(page,buffer)=>page.locator('#progressBackupFile').setInputFiles({name:'progress.json',mimeType:'application/json',buffer});
const statusText=(page,pattern)=>page.waitForFunction(
 ({source,flags})=>new RegExp(source,flags).test(document.getElementById('progressBackupStatus').textContent),
 {source:pattern.source,flags:pattern.flags},{polling:100,timeout:6000});
const confirmPreview=async(page,accept=true)=>{
 const preview=page.locator('#progressBackupPreview');
 await preview.waitFor();
 const message=await page.locator('#progressBackupPreviewText').textContent();
 await page.locator(accept?'#progressBackupApprove':'#progressBackupCancel').press('Enter');
 await statusText(page,/Готово|отменено/);
 return message;
};
const apply=async(page,buffer,accept=true)=>{
 await page.bringToFront();
 await choose(page,buffer);
 return confirmPreview(page,accept);
};
const fit=async page=>{
 await page.evaluate(()=>document.fonts.ready);
 const layout=await page.evaluate(()=>{
  const box=document.querySelector('.case-card').getBoundingClientRect();
  const picker=document.getElementById('progressBackupFile').getBoundingClientRect();
  return {viewport:innerWidth,scroll:document.documentElement.scrollWidth,input:picker.right,card:box.right};
 });
 assert(layout.scroll<=layout.viewport&&layout.input<=layout.card,'Fits viewport: '+JSON.stringify(layout));
};
try{
 const narrow=await browser.newPage({viewport:{width:320,height:680}});
 await narrow.goto(new URL('./haladas-mentes.html',base).href);
 await fit(narrow);
 await narrow.getByText('Если приложение не открывает файл: перенести текстом',{exact:true}).click();
 await fit(narrow);
 await narrow.close();
 console.log('PASS 320px: file picker and expanded text-transfer layout do not scroll horizontally.');
 for(const width of [390,820]){
  const source=await browser.newContext({viewport:{width,height:820}});
  const a=await source.newPage();
  const url='./haladas-mentes.html';
  await a.goto(new URL(width===390?'tananyag-utvonalak.html':url,base).href);
  if(width===390)await a.getByRole('link',{name:/Перенос прогресса на другое устройство/}).click();
  assert.match(a.url(),/haladas-mentes/);
  await fit(a);
  await seed(a,basic);
  const event=a.waitForEvent('download');await a.locator('#progressBackupDownload').click();
  const file=await event;
  const bytes=await readFile(await file.path());
  const payload=JSON.parse(bytes.toString());
  assert.equal(payload.version,3);
  assert.deepEqual(Object.keys(payload.data).sort(),Object.keys(basic).filter(x=>![key.auth,key.premium,key.unknown].includes(x)).sort());
  assert.equal(payload.data[key.position],'3');
  await a.getByText('Если приложение не открывает файл: перенести текстом',{exact:true}).click();
  await fit(a);
  await a.locator('#progressBackupShowText').click();
  const copy=await a.locator('#progressBackupText').inputValue();
  assert.deepEqual(JSON.parse(copy).data,payload.data);
  await source.close();
  const clean=await browser.newContext({viewport:{width,height:820}});
  const fresh=await clean.newPage();
  await fresh.goto(new URL(url,base).href);
  await apply(fresh,bytes);
  const restored=await snapshot(fresh);
  assert.equal(restored[key.position],'3');
  assert.equal(restored[key.path],basic[key.path]);
  assert.equal(restored[key.map],basic[key.map]);
  await clean.close();
  const pasteContext=await browser.newContext({viewport:{width,height:820}});
  const destination=await pasteContext.newPage();
  await destination.goto(new URL(url,base).href);
  await destination.getByText('Если приложение не открывает файл: перенести текстом',{exact:true}).click();
  // Provide the clipboard contents as a fixture; OS clipboard permissions are not under test.
  await destination.locator('#progressBackupText').evaluate((field,value)=>{
   field.value=value;
   field.dispatchEvent(new Event('input',{bubbles:true}));
  },copy);
  assert.equal(await destination.locator('#progressBackupText').inputValue(),copy);
  await destination.locator('#progressBackupUseText').press('Enter');
  assert.match(await confirmPreview(destination),/Новых записей/);
  assert.equal((await snapshot(destination))[key.position],'3');
  await pasteContext.close();
  const target=await browser.newContext({viewport:{width,height:820}});
  const b=await target.newPage();
  await b.goto(new URL(url,base).href);
  await seed(b,{[key.B1]:entry([[0,3],[1,5]]),[key.path]:'{"A1":{"lessonIndex":9}}',[key.auth]:'"other-synthetic"'});
  const old=await snapshot(b);
  await apply(b,bytes,false);
  assert.deepEqual(await snapshot(b),old);
  const msg=await apply(b,bytes);
  assert.match(msg,/результатов диалогов B1–B2: 2/);
  const imported=await snapshot(b);
  assert.equal(imported[key.B1],entry([[0,5],[1,5],[2,5]]));
  assert.equal(imported[key.B2],basic[key.B2]);
  assert.equal(imported[key.path],old[key.path]);
  assert.equal(imported[key.auth],old[key.auth]);
  assert.equal(imported[key.local],basic[key.local]);
  assert.equal(imported[key.daily],basic[key.daily]);
  assert.equal(imported[key.habit],basic[key.habit]);
  assert.equal(imported[key.premium],undefined);
  await b.goto(new URL('./tanulasi-terkep.html?level=B1',base).href);
  assert.match(await b.locator('#resume').getAttribute('href'),/lesson=3&route=guided/);
  await b.goto(new URL(url,base).href);
  await choose(b,Buffer.from(JSON.stringify(backup({[key.B2]:'{"0":{"score":8}}','magyarorosz.coach.v1':'{}'}))));
  await statusText(b,/Данные не импортированы/);
  assert.equal((await snapshot(b))['magyarorosz.coach.v1'],undefined);
  for(const [version,k] of [[1,'magyarorosz.coach.v1'],[2,'magyarorosz.lesson-writing.v1']]){
   const file=Buffer.from(JSON.stringify(backup({[k]:'{}',[key.unknown]:'{"token":"external"}'},version)));
   await apply(b,file);
   assert.equal((await snapshot(b))[k],'{}');
   assert.equal((await snapshot(b))[key.unknown],undefined);
  }
  console.log('PASS '+width+'px: file and text transfer between isolated profiles; best dialogue scores and saved position, no session exports, legacy v1/v2, cancellation and invalid-file safety.');
  await target.close();
 }
}finally{await browser.close();}
