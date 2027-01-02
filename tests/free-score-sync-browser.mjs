import assert from 'node:assert/strict';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/', width=Number(process.env.QA_WIDTH||390);
const root='https://mockqa.supabase.co', route='magyarorosz.lesson-route.v1', cp='magyarorosz.lesson-checkpoint.v1', draft='magyarorosz.lesson-writing.v1';
const migration='migratedFirstUnit20261121';
const rows=new Map(),requests=[];let lostResponse=false;
const origin=new URL(base).origin;
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
async function device(identity){
 const context=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block'});
 await context.route('**/*',async r=>{
  const u=new URL(r.request().url()),path=u.pathname;
  if(u.origin===origin){
   if(path.endsWith('/billing-config.js'))return r.fulfill({contentType:'application/javascript',body:'window.TANMUHELY_BILLING={projectUrl:'+JSON.stringify(root)+',publishableKey:"mock-public",sandboxClientToken:"test_mock"};'});
   return r.continue();
  }
  if(u.origin!==root)return r.abort();
  const ok=(v,status=200)=>r.fulfill({status,contentType:'application/json',body:JSON.stringify(v),headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}});
  if(r.request().method()==='OPTIONS')return r.fulfill({status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'POST,GET'}});
  if(path==='/auth/v1/token')return ok({access_token:'token-'+identity,user:{id:identity}});
  if(path==='/auth/v1/logout')return ok({});
  if(path!=='/functions/v1/tanmuhely-billing')throw Error(path);
  const a=r.request().headers().authorization.slice('Bearer token-'.length),b=r.request().postDataJSON();assert.equal(a,identity);
  if(b.action==='status')return ok({premium:false,blocked:false});
  requests.push({a,...b});
  if(b.action==='free-progress-read')return ok({progress:rows.get(a)||null});
  if(b.action!=='free-progress-write')throw Error('Unexpected '+b.action);
  const old=rows.get(a)||null;
  if(old?.revision===b.operation&&JSON.stringify(old.snapshot)===JSON.stringify(b.snapshot))return ok({progress:old});
  if((old?.revision??null)!==b.expected)return ok({error:'Progress changed'},409);
  assert.equal(b.consent,true);
  assert.deepEqual(Object.keys(b.snapshot).sort(),['completed',migration].sort());
  assert(Object.keys(b.snapshot.completed).every(k=>/^A[12]:\d+$/.test(k)));
  const next={revision:b.operation,snapshot:b.snapshot};rows.set(a,next);
  if(lostResponse){lostResponse=false;return r.abort();}
  return ok({progress:next});
 });
 const p=await context.newPage();await p.goto(new URL('billing-account.html',base).href);
 await p.locator('#accountAccess').evaluate(e=>e.open=true);
 await p.locator('#email').fill(identity+'@example.test');await p.locator('#password').fill('Synthetic-only-123');await p.locator('#signin').click();await p.locator('#member').waitFor({state:'visible'});
 await p.locator('#freeScoreSync summary').click();return {context,p};
}
const score=(s,b=s,date='2026-12-30T12:00:00.000Z')=>({score:s,max:10,bestScore:b,bestMax:10,attempts:2,errors:['telefon'],date});
const seed=(p,records)=>p.evaluate(records=>{for(const [k,v] of Object.entries(records))localStorage.setItem(k,JSON.stringify(v))},records);
const local=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'{}'),route);
const status=(p,regex)=>p.locator('#freeSyncStatus').filter({hasText:regex}).waitFor();
async function plan(p){await p.locator('#freeSyncConsent').check();await p.locator('#freeSyncPlan').click();await p.locator('#freeSyncApply').waitFor({state:'visible'});}
async function apply(p){await p.locator('#freeSyncApply').click();await status(p,/Результаты объединены/);}
try{
 const a=await device('a');assert.equal(requests.length,0);
 const routeA={[migration]:true,A2:{lessonIndex:1,step:4},a2LessonStages:{1:4},completed:{'A1:0':score(7,9),'A2:1':score(6),'B1:0':score(10)}};
 await seed(a.p,{[route]:routeA,[cp]:{'A2:1':{sentence:'PRIVATE_DRAFT_1'}},[draft]:{'A2:1':'PRIVATE_DRAFT_2'},'fake-token':'SECRET_NOT_UPLOAD'});
 await a.p.locator('#freeSyncPlan').click();await status(a.p,/подтвердите/);assert.equal(requests.length,0);
 await plan(a.p);await a.p.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));s.completed['A2:2']={score:10,max:10};localStorage.setItem(k,JSON.stringify(s))},route);
 await a.p.locator('#freeSyncApply').click();await status(a.p,/Данные изменились/);assert.equal(rows.size,0);
 await plan(a.p);await apply(a.p);
 assert.equal(Object.keys(rows.get('a').snapshot.completed).length,3);assert(!JSON.stringify(requests).includes('PRIVATE_DRAFT'));assert(!JSON.stringify(requests).includes('SECRET_NOT_UPLOAD'));assert.equal(rows.get('a').snapshot.completed['B1:0'],undefined);
 assert.equal((await local(a.p)).completed['B1:0'].score,10);
 console.log('PASS',width,'consent, stale preview guard, free account, data minimisation and first upload');
 const b=await device('a');const ownRoute={[migration]:true,A2:{lessonIndex:3,step:2},a2LessonStages:{3:2},completed:{'A1:0':score(8,8,'2027-01-01T10:00:00.000Z'),'A2:3':score(10),'B2:0':score(8)}};
 await seed(b.p,{[route]:ownRoute,[cp]:{'A2:3':{sentence:'Own draft'}},[draft]:{'A2:3':'My draft'}});
 await plan(b.p);await apply(b.p);
 const combined=rows.get('a').snapshot.completed;assert.equal(Object.keys(combined).length,4);assert.equal(combined['A1:0'].score,8);assert.equal(combined['A1:0'].bestScore,9);
 let current=await local(b.p);assert.deepEqual(current.A2,ownRoute.A2);assert.equal(current.completed['B2:0'].score,8);assert.equal(current.completed['A2:2'].score,10);
 assert.equal(await b.p.evaluate(k=>JSON.parse(localStorage.getItem(k))['A2:3'],draft),'My draft');
 await plan(a.p);await apply(a.p);assert.equal((await local(a.p)).completed['A2:3'].score,10);
 const other=await device('b');await other.p.locator('#freeSyncConsent').check();await other.p.locator('#freeSyncPlan').click();await status(other.p,/нет завершённых/);assert.equal(rows.has('b'),false);
 console.log('PASS',width,'two devices, merged distinct completions/best, existing draft and B1/B2 preserved, other account isolated');
 await seed(b.p,{[route]:{...current,completed:{...current.completed,'A2:4':score(9)}}});
 await plan(b.p);const remote=rows.get('a');rows.set('a',{revision:randomUUID(),snapshot:{...remote.snapshot,completed:{...remote.snapshot.completed,'A2:5':score(10)}}});
 await b.p.locator('#freeSyncApply').click();await status(b.p,/Аккаунт изменился/);assert.equal((await local(b.p)).completed['A2:5'],undefined);assert.equal(rows.get('a').snapshot.completed['A2:4'],undefined);
 await plan(b.p);lostResponse=true;await b.p.locator('#freeSyncApply').click();await status(b.p,/Сохранение не подтверждено/);assert.equal(rows.get('a').snapshot.completed['A2:4'].score,9);
 const writes=requests.filter(r=>r.action==='free-progress-write').length;
 await plan(b.p);await apply(b.p);assert.equal(requests.filter(r=>r.action==='free-progress-write').length,writes);assert.equal((await local(b.p)).completed['A2:5'].score,10);
 const legacy=await device('a');await seed(legacy.p,{[route]:{A1:{lessonIndex:1,step:2},completed:{'A1:0':score(4),'A2:6':score(7)}}});
 await plan(legacy.p);await apply(legacy.p);const lr=await local(legacy.p);assert.equal(lr.completed['A1:0'].score,4);assert.equal(lr[migration],undefined);assert.equal(lr.completed['A2:5'].score,10);
 assert.equal(rows.get('a').snapshot.completed['A1:0'].bestScore,9);
 assert(await legacy.p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout fits');
 console.log('PASS',width,'server CAS conflict, lost response recovery, legacy A1 isolation, A2 sync');
 await Promise.all([a,b,other,legacy].map(d=>d.context.close()));
}finally{await browser.close();}
