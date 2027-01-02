import assert from 'node:assert/strict';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/', width=Number(process.env.QA_WIDTH||390),level=process.env.QA_LEVEL||'A2';
const root='https://mockqa.supabase.co', route='magyarorosz.lesson-route.v1', cp='magyarorosz.lesson-checkpoint.v1', writing='magyarorosz.lesson-writing.v1';
const migration='migratedFirstUnit20261121',id=level+':'+(level==='A1'?0:2),index=Number(id.split(':')[1]);
const remote=new Map(),requests=[];let lostResponse=false;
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
  if(b.action==='free-active-read'){const v=remote.get(a);return ok({progress:v?{revision:v.revision,active:v.active}:null});}
  if(b.action!=='free-active-write')throw Error('Unexpected '+b.action);
  const old=remote.get(a)||null;
  if((old?.revision??null)!==b.expected)return ok({error:'Progress changed'},409);
  assert.equal(b.consent,true);
  const next={revision:b.operation,active:b.active,snapshot:old?.snapshot||{completed:{}}};remote.set(a,next);
  if(lostResponse){lostResponse=false;return r.abort();}
  return ok({progress:{revision:next.revision,active:next.active}});
 });
 return context;
}
async function account(context,identity){
 const p=await context.newPage();await p.goto(new URL('billing-account.html?level='+level,base).href);
 await p.locator('#accountAccess').evaluate(e=>e.open=true);
 await p.locator('#email').fill(identity+'@example.test');await p.locator('#password').fill('Synthetic-only-123');await p.locator('#signin').click();await p.locator('#member').waitFor({state:'visible'});
 await p.locator('#freeActiveSync summary').click();assert.equal(await p.locator('#freeActiveLevel').inputValue(),level);return p;
}
const status=(p,regex)=>p.locator('#freeActiveStatus').filter({hasText:regex}).waitFor();
async function plan(p){await p.locator('#freeActiveConsent').check();await p.locator('#freeActivePlan').click();await status(p,/На этом устройстве:/);}
const seed=(p,records)=>p.evaluate(records=>{for(const [k,v] of Object.entries(records))localStorage.setItem(k,JSON.stringify(v))},records);
const read=(p,k)=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'{}'),k);
try{
 const a=await device('a'),source=await a.newPage();
 await source.goto(new URL('index.html?level='+level+'&lesson='+(index+1),base).href);
 const otherId=level==='A1'?'A2:2':'A1:2',step=level==='A1'?0:3;
 await seed(source,{[route]:{[migration]:true,[level]:{lessonIndex:index,step},guidedPath:{[level]:{frontier:index}},completed:{[otherId]:{score:8,max:10,bestScore:10,bestMax:10,attempts:2}}},[cp]:{[otherId]:{sentence:'PRIVATE_OTHER_LESSON'}},'fake-token':'SECRET_NOT_UPLOAD'});
 await source.reload();
 let expected;
 if(level==='A1'){
  await source.locator('#integratedCardFlip').waitFor({state:'visible'});
  await source.locator('#integratedCardNext').click();await source.locator('#integratedCardFlip').click();
  const learned={};
  for(let i=0;i<8;i++){
   const h=await source.locator('#integratedCardHungarian').textContent(),r=await source.locator('#integratedCardRussian').textContent();learned[r]=h;
   if(!(await source.locator('#integratedCardRussian').isVisible()))await source.locator('#integratedCardFlip').click();
   if(await source.locator('#a1CardCheckpoint').isVisible())break;
   await source.locator('#integratedCardNext').click();
  }
  const firstQ=await source.locator('#a1CardCheckPrompt').textContent(),correct=learned[/«(.+)»/.exec(firstQ)[1]];
  assert(correct);
  await source.locator('#a1CardCheckOptions button.integrated-answer').filter({hasText:correct}).click();
  await source.locator('#a1CardCheckOptions button.primary').click();
  const prompt=await source.locator('#a1CardCheckPrompt').textContent(),opts=await source.locator('#a1CardCheckOptions button.integrated-answer').allTextContents();
  assert.match(prompt,/Вопрос 2/);const wrong=opts.find(t=>t!==learned[/«(.+)»/.exec(prompt)[1]]);
  await source.locator('#a1CardCheckOptions button.integrated-answer').filter({hasText:wrong}).click();
  expected={hu:await source.locator('#integratedCardHungarian').textContent(),ru:await source.locator('#integratedCardRussian').textContent(),prompt,opts,wrong};
 }else{
  await source.locator('#integratedWritingInput').waitFor({state:'visible'});
  await source.locator('#integratedWritingNext').click();await source.locator('#integratedWritingInput').fill('félbehagyott');
  expected={prompt:await source.locator('#integratedWritingPrompt').textContent(),draft:await source.locator('#integratedWritingInput').inputValue()};
 }
 await source.close();
 const p=await account(a,'a');
 await p.locator('#freeActivePlan').click();await status(p,/подтвердите/);assert.equal(requests.length,0);
 // Start with an existing score from another synchronized device.
 remote.set('a',{revision:randomUUID(),snapshot:{completed:{'A1:8':{score:7,bestScore:9}}},active:null});
 await plan(p);assert(await p.locator('#freeActiveSave').isVisible());
 // Mutate local storage after preview: no write should occur.
 const saved=await read(p,cp);await seed(p,{[cp]:{...saved,[id]:{...saved[id],sentence:'changed'}}});
 await p.locator('#freeActiveSave').click();await status(p,/Данные изменились/);assert(!requests.some(r=>r.action==='free-active-write'));
 await seed(p,{[cp]:saved});await plan(p);
 const changed={...remote.get('a'),revision:randomUUID()};remote.set('a',changed);
 await p.locator('#freeActiveSave').click();await status(p,/Аккаунт изменился/);assert.equal(remote.get('a').active,null);
 await plan(p);lostResponse=true;await p.locator('#freeActiveSave').click();await status(p,/Сохранение не подтверждено/);
 assert.equal(remote.get('a').active.level,level);assert.equal(remote.get('a').active.step,step);
 await plan(p);assert(!(await p.locator('#freeActiveSave').isVisible()),'lost response recognized by reread');
 assert(!JSON.stringify(requests).includes('PRIVATE_OTHER_LESSON'));assert(!JSON.stringify(requests).includes('SECRET_NOT_UPLOAD'));
 assert.equal(remote.get('a').snapshot.completed['A1:8'].bestScore,9);
 console.log('PASS',level,width,'explicit consent, one selected draft, stale local and remote CAS, lost response, other scores preserved');
 const b=await device('a'),q=await account(b,'a');
 await seed(q,{[route]:{[migration]:true,completed:{[otherId]:{score:9,max:10,bestScore:10,bestMax:10,attempts:3}}}});
 await plan(q);assert(await q.locator('#freeActiveRestore').isVisible());
 await q.locator('#freeActiveRestore').click();await status(q,/Незавершённый урок восстановлен/);
 assert.equal((await read(q,route)).completed[otherId].attempts,3);
 await q.locator('#freeActiveContinue').click();await q.locator('#integratedLessonCounter').waitFor({state:'visible'});
 if(level==='A1'){assert.equal(await q.locator('#integratedCardHungarian').textContent(),expected.hu);assert.equal(await q.locator('#integratedCardRussian').textContent(),expected.ru);assert(await q.locator('#integratedCardRussian').isVisible());assert.equal(await q.locator('#a1CardCheckPrompt').textContent(),expected.prompt);assert.deepEqual(await q.locator('#a1CardCheckOptions button.integrated-answer').allTextContents(),expected.opts);assert(await q.locator('#a1CardCheckOptions button.integrated-answer').filter({hasText:expected.wrong}).isDisabled());}
 else{assert.equal(await q.locator('#integratedWritingPrompt').textContent(),expected.prompt);assert.equal(await q.locator('#integratedWritingInput').inputValue(),expected.draft);}
 console.log('PASS',level,width,'actual restored course on new browser profile, exact card or spelling draft, other best intact');
 // The other device is used, not blank: a finished prior lesson
 // remains available and its actual historical score, quiz and draft stay intact.
 const used=await device('a'),u=await account(used,'a');
 const prior=level+':'+(level==='A1'?1:0),priorIndex=Number(prior.split(':')[1]),
    stageKey=level.toLowerCase()+'LessonStages',quizKey='magyarorosz.lesson-quiz.v1';
 const priorScore={score:5,max:6,bestScore:6,bestMax:6,attempts:2},priorQuiz={done:true,order:['telefon'],answers:['телефон'],index:0};
 await seed(u,{[route]:{[migration]:true,[level]:{lessonIndex:priorIndex,step:5},[stageKey]:{[priorIndex]:5},guidedPath:{[level]:{frontier:index}},completed:{[prior]:priorScore}},[quizKey]:{[prior]:priorQuiz},[writing]:{[prior]:'old finished text'}});
 await plan(u);assert(await u.locator('#freeActiveRestore').isVisible(),'completed prior work alone must not block transfer');
 await u.locator('#freeActiveRestore').click();await status(u,/Незавершённый урок восстановлен/);
 assert.deepEqual((await read(u,route)).completed[prior],priorScore);assert.deepEqual((await read(u,quizKey))[prior],priorQuiz);assert.equal((await read(u,writing))[prior],'old finished text');
 await u.locator('#freeActiveContinue').click();await u.locator('#integratedLessonCounter').waitFor({state:'visible'});
 if(level==='A1')assert.equal(await u.locator('#a1CardCheckPrompt').textContent(),expected.prompt);else assert.equal(await u.locator('#integratedWritingInput').inputValue(),expected.draft);
 console.log('PASS',level,width,'previously used same-level device retains completed result, quiz and writing while resuming exact new lesson');
 await used.close();
 const c=await device('a'),r=await account(c,'a');
 const conflicting={[migration]:true,[level]:{lessonIndex:index,step:4}};
 await seed(r,{[route]:conflicting,[writing]:{[id]:'MY LOCAL DRAFT'}});
 await plan(r);assert(!(await r.locator('#freeActiveRestore').isVisible()));await status(r,/не заменяем/);assert.equal((await read(r,writing))[id],'MY LOCAL DRAFT');
 const d=await device('b'),s=await account(d,'b');
 await plan(s);assert(!(await s.locator('#freeActiveRestore').isVisible()));assert(!remote.has('b'));
 await plan(p);await p.locator('#freeActiveDelete').click();await status(p,/Черновик удалён/);assert.equal(remote.get('a').active,null);assert.equal(remote.get('a').snapshot.completed['A1:8'].bestScore,9);assert.deepEqual((await read(p,cp))[id],saved[id]);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'layout fits');
 console.log('PASS',level,width,'different local draft and other account protected, cloud-only deletion, source remains');
 await Promise.all([a,b,c,d].map(ctx=>ctx.close()));
}finally{await browser.close();}
