import assert from 'node:assert/strict';
import {mkdtemp,rm,readFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const backupURL=new URL('haladas-mentes.html',base).href;
const route='magyarorosz.lesson-route.v1',checkpoint='magyarorosz.lesson-checkpoint.v1',
 quiz='magyarorosz.lesson-quiz.v1',writing='magyarorosz.lesson-writing.v1',game='magyarorosz.lesson-game-best.v1';
const migration='migratedFirstUnit20261121',date='2026-12-20T08:00:00Z',later='2026-12-21T08:00:00Z';
const old={score:8,max:10,bestScore:8,bestMax:10,errors:['hely'],date,attempts:2};
const incoming={score:6,max:10,bestScore:9,bestMax:10,errors:['más'],date:later,attempts:3};
const localAttempt={order:['telefon','metró','taxi'],answers:['телефон'],index:0,done:false};
const sourceAttempt={order:['metró','taxi','telefon'],answers:['метро'],index:0,done:false};
const localCP={flipped:[0,1],written:[1],grammar:true,dialogue:true,sentence:'Itt lakom.'};
const newCP={flipped:[0,1,2],written:[0,1,2],grammar:true,dialogue:true,sentence:'Rendben.'};
const a2Draft='Tegnap találkoztam Annával. Holnap elmegyek a boltba.';
const local={
 [route]:{[migration]:true,A1:{lessonIndex:2,step:5},a1LessonStages:{2:5},guidedPath:{A1:{frontier:2}},completed:{'A1:0':old,'A1:7':{score:10,max:10}}},
 [checkpoint]:{'A1:2':localCP},[quiz]:{'A1:2':localAttempt},[writing]:{'A1:2':'Saját piszkozat.'},[game]:{'A1:0':4,'A1:2':5}
};
const source={
 [route]:{[migration]:true,A1:{lessonIndex:4,step:3},A2:{lessonIndex:8,step:4},a1LessonStages:{2:2,4:3},a2LessonStages:{8:4},guidedPath:{A1:{frontier:4},A2:{frontier:8}},completed:{'A1:0':incoming,'A1:1':{score:10,max:10,errors:[],date:later},'A2:0':{score:9,max:10},'A1:7':{score:7,max:10}}},
 [checkpoint]:{'A1:2':newCP,'A1:4':newCP,'A2:8':newCP},[quiz]:{'A1:2':sourceAttempt,'A1:4':sourceAttempt},[writing]:{'A1:2':'Másik piszkozat.','A1:4':'Új szöveg.','A2:8':a2Draft},[game]:{'A1:0':5,'A1:2':1,'A2:0':4}
};
const tokenKey='tm:habit:1:synthetic-account';
const pack=(state,version=3)=>JSON.stringify({format:'tanmuhely-progress-backup',version,exportedAt:later,data:Object.fromEntries(Object.entries(state).map(([k,v])=>[k,JSON.stringify(v)]))});
const seed=(page,data)=>page.evaluate(data=>{for(const [k,v] of Object.entries(data))localStorage.setItem(k,JSON.stringify(v))},data);
const snapshot=p=>p.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
const parse=(s,k)=>JSON.parse(s[k]||'{}');
const choose=(p,data)=>p.locator('#progressBackupFile').setInputFiles({name:'review.json',mimeType:'application/json',buffer:Buffer.from(data)});
const status=(p,pattern)=>p.waitForFunction(({source,flags})=>new RegExp(source,flags).test(document.querySelector('#progressBackupStatus').textContent),{source:pattern.source,flags:pattern.flags});
async function confirm(p,accept=true){
 await p.locator('#progressBackupPreview').waitFor({state:'visible'});
 const message=await p.locator('#progressBackupPreviewText').textContent();
 await p.locator(accept?'#progressBackupApprove':'#progressBackupCancel').click();
 await status(p,accept?/Готово|изменились|не импортированы/:/отменено/);return message;
}
const launch={executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']};
const baseline=process.env.PROGRESS_MERGE_BASELINE;
const browser=await chromium.launch(launch);
async function setup(ctx){
 if(baseline)await ctx.route('**/progress-backup.js*',r=>r.fulfill({body:baseline,contentType:'application/javascript'}));
 const page=await ctx.newPage();await page.goto(backupURL);return page;
}
try{
 for(const width of [360,390,412,768,820]){
  const ctx=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'});const p=await setup(ctx);
  // Source export is a real file produced by the UI; no account/token data.
  await seed(p,{...source,[tokenKey]:{secret:'fabricated'}});
  const ev=p.waitForEvent('download');await p.locator('#progressBackupDownload').click();const f=await ev;
  const bytes=await readFile(await f.path());assert.equal(JSON.parse(bytes).data[tokenKey],undefined);
  await ctx.close();
  const target=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'});const b=await setup(target);
  await seed(b,{...local,[tokenKey]:{local:'unchanged'}});
  const before=await snapshot(b);
  if(baseline){await choose(b,bytes);await status(b,/Нет новых данных/);const r=parse(await snapshot(b),route);assert.equal(r.completed['A1:1'],undefined);assert.equal(r.completed['A2:0'],undefined);console.log('BASELINE REPRODUCED:',width,'lost completed lessons on nonempty destination');await target.close();continue;}
  await choose(b,bytes);await confirm(b,false);assert.deepEqual(await snapshot(b),before);
  await choose(b,bytes);let msg=await confirm(b);
  let after=await snapshot(b),r=parse(after,route);
  assert.match(msg,/Уроки A1–A2/);
  assert.deepEqual(r.A1,local[route].A1);assert.deepEqual(r.guidedPath.A1,local[route].guidedPath.A1);
  assert.deepEqual(r.A2,source[route].A2);assert.deepEqual(r.guidedPath.A2,source[route].guidedPath.A2);
  assert.deepEqual(r.a1LessonStages,{2:5,4:3});assert.deepEqual(r.a2LessonStages,{8:4});
  assert.deepEqual(r.completed['A1:0'],incoming);assert.deepEqual(r.completed['A1:7'],local[route].completed['A1:7']);
  assert.deepEqual(r.completed['A1:1'],source[route].completed['A1:1']);
  assert.deepEqual(r.completed['A2:0'],source[route].completed['A2:0']);
  assert.deepEqual(parse(after,checkpoint)['A1:2'],localCP);assert.deepEqual(parse(after,checkpoint)['A2:8'],newCP);
  assert.deepEqual(parse(after,quiz)['A1:2'],localAttempt);assert.deepEqual(parse(after,quiz)['A1:4'],sourceAttempt);
  assert.equal(parse(after,writing)['A1:2'],'Saját piszkozat.');assert.equal(parse(after,writing)['A2:8'],a2Draft);
  assert.deepEqual(parse(after,game),{'A1:0':5,'A1:2':5,'A2:0':4});assert.equal(after[tokenKey],before[tokenKey]);
  // The same transfer is idempotent and a stale preview cannot overwrite a new attempt.
  await choose(b,bytes);await status(b,/Нет новых данных/);assert.deepEqual(await snapshot(b),after);
  const stale={...source,[route]:{...source[route],completed:{'A2:3':{score:10,max:10}}}};
  await choose(b,pack(stale));await b.locator('#progressBackupPreview').waitFor({state:'visible'});
  await b.evaluate(key=>{const x=JSON.parse(localStorage.getItem(key));x['A1:2']='Friss helyi.';localStorage.setItem(key,JSON.stringify(x))},writing);
  await confirm(b);assert.equal(parse(await snapshot(b),route).completed['A2:3'],undefined);
  assert.equal(parse(await snapshot(b),writing)['A1:2'],'Friss helyi.');
  assert(await b.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'backup fits viewport');
  await b.reload();assert.equal(parse(await snapshot(b),route).completed['A1:1'].score,10);
  // Exact restored A2 draft and position are visible in the actual learner UI.
  await b.goto(new URL('index.html?level=A2&lesson=9',base).href,{waitUntil:'domcontentloaded'});
  await b.locator('#integratedLessonCounter').waitFor({state:'visible',timeout:15000});
  assert.equal(await b.locator('#integratedLessonCounter').textContent(),'Урок 9 из 46');
  assert.match(await b.locator('#integratedRouteProgress').textContent(),/Этап 5 из 6/);
  assert.equal(await b.locator('#integratedCompositionText').inputValue(),a2Draft);
  await target.close();console.log('PASS',width,'transfer, preserved attempts/best, stale preview, reload, actual A2 resume');
 }
 if(!baseline){
  const legacy=await browser.newContext({viewport:{width:390,height:800},serviceWorkers:'block'});const p=await setup(legacy);
  await seed(p,local);const copy=structuredClone(source);delete copy[route][migration];
  await choose(p,pack(copy,2));await confirm(p);
  const s=await snapshot(p);assert.deepEqual(parse(s,route).completed['A1:0'],old);
  assert.equal(parse(s,route).completed['A1:1'],undefined);assert.equal(parse(s,route).completed['A2:0'].score,9);
  await legacy.close();console.log('PASS incompatible legacy A1 numbering; A2 still transferred');
  const partial=await browser.newContext({viewport:{width:390,height:800},serviceWorkers:'block'});const x=await setup(partial);
  const localWithoutQuiz=structuredClone(local);delete localWithoutQuiz[quiz];delete localWithoutQuiz[game];
  await seed(x,localWithoutQuiz);await choose(x,pack(source));await confirm(x);
  const result=await snapshot(x);assert.equal(parse(result,quiz)['A1:2'],undefined);
  assert.deepEqual(parse(result,quiz)['A1:4'],sourceAttempt);
  assert.equal(parse(result,writing)['A1:2'],'Saját piszkozat.');
  await partial.close();console.log('PASS missing local quiz is not filled from a different active attempt');

 }
}finally{await browser.close();}
if(!baseline){
 const dir=await mkdtemp(join(tmpdir(),'tanmuhely-persist-'));
 try{
  let ctx=await chromium.launchPersistentContext(dir,{...launch,viewport:{width:390,height:800},serviceWorkers:'block'});
  let p=ctx.pages()[0];await p.goto(backupURL);await seed(p,local);
  await choose(p,pack(source));await confirm(p);
  await ctx.close(); // actual process/profile shutdown, not merely a reload
  ctx=await chromium.launchPersistentContext(dir,{...launch,viewport:{width:390,height:800},serviceWorkers:'block'});
  p=ctx.pages()[0];await p.goto(new URL('index.html?level=A2&lesson=9',base).href,{waitUntil:'domcontentloaded'});
  await p.locator('#integratedLessonCounter').waitFor({state:'visible',timeout:15000});
  assert.match(await p.locator('#integratedRouteProgress').textContent(),/Этап 5 из 6/);
  assert.equal(await p.locator('#integratedCompositionText').inputValue(),a2Draft);
  assert.equal(parse(await snapshot(p),route).completed['A1:1'].score,10);
  await ctx.close();console.log('PASS closed browser process, reopened same profile, exact A2 draft and step');
 }finally{await rm(dir,{recursive:true,force:true})}
}
