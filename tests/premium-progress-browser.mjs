import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {randomUUID} from 'node:crypto';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const width=Number(process.env.QA_WIDTH||390);
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/';
const root='https://mockqa.supabase.co', slug='a2-test', lesson={format:'dialog1',lines:[['Jó napot!','Здравствуйте!']],quiz:[['Első?', ['Válasz A','Válasz B'],0,0],['Második?', ['Válasz C','Válasz D'],1,0]],task:'Mondj egy mondatot! / Скажите фразу!',model:'Jó napot!',modelRu:'Здравствуйте!'};
const rows=new Map(),requests=[];let mode='ok',nextIdentity='user-a';
const deadline=new Date(Date.now()+3600000).toISOString();
const launch={executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']};
let context;
const dir=await mkdtemp(join(tmpdir(),'premium-save-'));
async function route(ctx){
 await ctx.route('**/*',async r=>{
  const u=new URL(r.request().url()),path=u.pathname;
  if(u.origin===new URL(base).origin){
   if(path.endsWith('/billing-config.js'))return r.fulfill({contentType:'application/javascript',body:'window.TANMUHELY_BILLING={projectUrl:'+JSON.stringify(root)+',publishableKey:"mock-public",sandboxClientToken:"test_mock"};'});
   return r.continue();
  }
  if(u.origin!==root)return r.abort();
  const ok=(v,status=200)=>r.fulfill({status,contentType:'application/json',body:JSON.stringify(v),headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}});
  if(r.request().method()==='OPTIONS')return r.fulfill({status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*','Access-Control-Allow-Methods':'POST,GET'}});
  if(path==='/auth/v1/token')return ok({access_token:'token-'+nextIdentity,user:{id:nextIdentity}});
  if(path==='/auth/v1/logout')return ok({});
  if(path.startsWith('/rest/v1/'))return ok([]);
  if(path!=='/functions/v1/tanmuhely-billing')throw Error(path);
  const account=r.request().headers().authorization.slice('Bearer token-'.length), b=r.request().postDataJSON(), prior=rows.get(account)||null;
  if(b.action==='status')return ok({premium:true,until:deadline});
  if(b.action==='catalog')return ok({lessons:[{slug,title:'Тестовый урок'}],progress:prior?[{slug,...prior}]:[],until:deadline});
  if(b.action==='lesson')return ok({activity:lesson,title:'Тестовый урок',progress:prior,until:deadline,recorded:[false]});
  if(b.action!=='progress')throw Error('Unexpected '+b.action);
  requests.push({account,...b});
  if(mode==='drop')return r.abort();
  if(prior?.revision===b.operation)return ok({saved:true,score:prior.score,progress:prior});
  if((prior?.revision??null)!==b.expected||(b.index!==0&&prior?.answered!==b.index))return ok({error:'Progress changed'},409);
  const score=(b.index?prior.score:0)+Number(b.answer===lesson.quiz[b.index][2]);
  const progress={total:2,answered:b.index+1,score,best:b.index===1?Math.max(prior?.best??0,score):prior?.best??null,revision:b.operation};
  rows.set(account,progress);
  if(mode==='lost-response')return r.abort();
  return ok({saved:true,score,progress});
 });
}
const key='tm:answer-pending:1:user-a:'+slug;
async function open(){
 context=await chromium.launchPersistentContext(dir,{...launch,viewport:{width,height:800},serviceWorkers:'block'});await route(context);
 const p=context.pages()[0];await p.goto(new URL('billing-account.html',base).href);return p;
}
async function signin(p,id='user-a'){
 nextIdentity=id;await p.locator('#accountAccess').evaluate(e=>e.open=true);await p.locator('#email').fill(id+'@example.test');await p.locator('#password').fill('Synthetic-only-123');await p.locator('#signin').click();await p.getByRole('heading',{name:'Мой маршрут'}).waitFor();
}
const go=p=>p.getByRole('button',{name:'Продолжить',exact:true}).click();
const text=(p,s)=>p.getByText(s,{exact:false}).first().waitFor();
const pending=p=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)||'null'),key);
try{
 let p=await open();await signin(p);await go(p);
 mode='drop';await p.getByRole('button',{name:'Válasz A',exact:true}).click();
 await text(p,'Ответ сохранён на этом устройстве');assert(await p.getByRole('button',{name:'Tovább / Дальше',exact:true}).isDisabled());
 const first=await pending(p);assert(first?.operation);assert.equal(rows.size,0);
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Pending state fits viewport');
 await context.setOffline(true);await text(p,'Требуется интернет');assert.deepEqual(await pending(p),first);
 await context.close();context=null; // real Chromium process close
 p=await open();await signin(p,'user-b');await go(p);assert.equal(await p.getByRole('button',{name:'Отправить сохранённый ответ'}).count(),0);
 await p.locator('#signout').click();await p.locator('#login').waitFor();
 await signin(p);await text(p,'Есть ответ, ожидающий отправки');await go(p);
 assert.deepEqual(await pending(p),first);
 mode='ok';await p.getByRole('button',{name:'Отправить сохранённый ответ'}).click();await p.getByRole('button',{name:'Válasz D',exact:true}).waitFor();assert.equal(await pending(p),null);assert.equal(rows.get('user-a').answered,1);
 assert.equal(rows.has('user-b'),false);assert.equal(requests[0].operation,requests[1].operation);console.log('PASS',width,'dropped request, blocked next, closed browser, account isolation and retry');
 mode='lost-response';await p.getByRole('button',{name:'Válasz D',exact:true}).click();await text(p,'Ответ сохранён на этом устройстве');assert.equal(rows.get('user-a').best,2);
 const second=await pending(p);assert(second);await context.close();context=null;
 p=await open();mode='ok';await signin(p);await go(p);await text(p,'Ваша очередь');assert.equal(await pending(p),null);assert.equal(requests.length,3);console.log('PASS',width,'lost response, exact operation confirmed on reopen, no double submit, score 2/2');
 // Explicit restart from a known revision; another device updates before save.
 await p.getByRole('button',{name:'Újra / Ещё раз',exact:true}).click();
 rows.set('user-a',{...rows.get('user-a'),revision:randomUUID()});
 await p.getByRole('button',{name:'Válasz A',exact:true}).click();await text(p,'Прогресс изменился на другом устройстве');assert(await pending(p));assert.equal(rows.get('user-a').best,2);
 await p.getByRole('button',{name:'К сохранённому прогрессу аккаунта'}).click();
 await text(p,'Прогресс изменился');assert.equal(await p.getByRole('button',{name:'Отправить сохранённый ответ'}).isVisible(),false);
 await p.getByRole('button',{name:'Удалить только ожидающий ответ и открыть прогресс аккаунта'}).click();await text(p,'Ваша очередь');assert.equal(await pending(p),null);assert.equal(rows.get('user-a').best,2);console.log('PASS',width,'conflict on restart, no remote overwrite, explicit discard, best preserved');
}finally{await context?.close();await rm(dir,{recursive:true,force:true});}
