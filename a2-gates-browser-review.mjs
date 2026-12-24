import {chromium} from 'playwright';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
// Manual regression of grammar gates and listening-only feedback on the actual Pages entry.
// Prepare lesson-book.listening-review.js from the separate core/dialogue candidate
// with a2-listening-stop-januari-review.mjs. A2_REVIEW_DIR also contains
// a2-listening-main-manifest-review.json (43db9d4 exact manifest snapshot).
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const book=process.env.A2_GATE_BOOK||'lesson-book.listening-review.js';
const data=process.env.A2_GATE_DATA||'a2-guided-lessons.js';
const source=read(book),core=JSON.parse(source.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]).A2;
const checks=vm.runInNewContext('('+source.match(/const checks=(\{[\s\S]*?\});/)[1]+')');
const ru=vm.runInNewContext(source.match(/const a2ChoiceTranslations=(\[[\s\S]*?\]);/)[1]);
const ctx={window:{}}; for(const f of ['a2-guided-lessons.js','a2-independent-listening.js'])vm.runInNewContext(read(f==='a2-guided-lessons.js'?data:f),ctx);
const units=[...core.map((lesson,i)=>({lesson,id:'core-'+(i+1),check:checks['A2:'+i],choiceTranslations:ru[i]})),...ctx.window.A2Units];
const manifest=JSON.parse(read('a2-listening-main-manifest-review.json'));
const first=Number(process.env.A2_REVIEW_FIRST||1),last=Number(process.env.A2_REVIEW_LAST||46);
const selected=process.env.A2_REVIEW_NUMBERS?process.env.A2_REVIEW_NUMBERS.split(',').map(Number):Array.from({length:last-first+1},(_,i)=>first+i);
assert.ok(selected.length&&selected.every(n=>Number.isInteger(n)&&n>=1&&n<=46)&&new Set(selected).size===selected.length);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const failures=[],cache=new Map();
try{
 await Promise.all([320,820].map(async width=>{
 const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 await c.route('https://lajkogabor1968.github.io/magyar-orosz/**',async r=>{
  const url=r.request().url(),type=r.request().resourceType();
  const isIndex=type==='document'&&new URL(url).pathname.endsWith('/index.html');
  if(!isIndex&&!['script','stylesheet','image','font'].includes(type))return r.continue();
  const key=isIndex?new URL(url).origin+new URL(url).pathname:url;
  try{
   if(!cache.has(key))cache.set(key,(async()=>{const res=await r.fetch({timeout:30000,maxRetries:2});if(!res.ok())throw Error('HTTP '+res.status());return {status:res.status(),headers:res.headers(),body:await res.body()};})());
   return await r.fulfill(await cache.get(key));
  }catch(e){cache.delete(key);console.log('ASSET ERROR',url,String(e).slice(0,150));return r.continue();}
 });
 for(const f of ['lesson-book.js','a2-guided-lessons.js','a2-independent-listening.js'])await c.route(new RegExp('/'+f.replace('.','\\.')+'(?:\\?|$)'),r=>r.fulfill({path:folder+(f==='lesson-book.js'?book:f==='a2-guided-lessons.js'?data:f),contentType:'application/javascript; charset=utf-8'}));
 const p=await c.newPage();p.setDefaultTimeout(10000);const errors=[],requests=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.url().includes('/audio/elevenlabs/'))requests.push(r.url())});
 const open=i=>p.goto('https://lajkogabor1968.github.io/magyar-orosz/index.html?review=1&level=A2&lesson='+i+'&section=grammar&v=20261220-a2-conditional',{waitUntil:'domcontentloaded',timeout:60000});
 for(const n of selected){const i=n-1;
  const u=units[i],item=ctx.window.A2IndependentListening[u.id];try{
   const before=errors.length;
   await open(i);await p.waitForFunction(({counter,heading})=>document.querySelector('#integratedLessonCounter')?.textContent===counter&&document.querySelector('#integratedLessonHeading')?.textContent===heading,{counter:'Урок '+(i+1)+' из 46',heading:u.lesson.title});
   const q=p.locator('#integratedGrammarQuestion'),opts=p.locator('#integratedGrammarOptions button'), meanings=p.locator('#a2GrammarMeanings'),next=p.locator('#integratedStepNext'),f=p.locator('#integratedGrammarFeedback');
   assert.equal(await q.textContent(),u.check.q);assert.equal(await opts.count(),u.check.a.length);
   const answer=u.check.a[u.check.ok],wrong=u.check.a.find((_,j)=>j!==u.check.ok);
   assert.equal(await meanings.isVisible(),false);assert.equal(await next.isDisabled(),true);
   await opts.getByText(wrong,{exact:true}).press('Enter');assert.match(await f.textContent(),/Пока неверно/);
   assert.equal(await next.isDisabled(),true);assert.equal(await meanings.isVisible(),false);
   await opts.getByText(answer,{exact:true}).press('Enter');assert.match(await f.textContent(),/Верно/);
   assert.equal(await next.isEnabled(),true);assert.equal(await meanings.isVisible(),true);
   const pairs=meanings.locator('.a2-learning-pair');assert.equal(await pairs.count(),u.check.a.length);
   for(let j=0;j<u.check.a.length;j++){
    const pair=pairs.nth(j);assert.equal(await pair.locator(':scope > p').textContent(),u.check.a[j]);const tr=pair.locator('details > p');assert.equal(await tr.textContent(),(u.choiceTranslations||ru[i])[j]);assert.equal(await tr.isVisible(),false);await pair.locator('summary').press('Enter');await tr.waitFor({state:'visible'});
   }
   assert.equal(await p.evaluate(i=>JSON.parse(localStorage.getItem('magyarorosz.lesson-checkpoint.v1'))['A2:'+i].grammar,i),true);
   await next.click();
   const panel=p.locator('#a2IndependentListening');await panel.locator(':scope > summary').press('Enter');
   const choices=panel.locator('.lesson-answer-options button'),status=panel.locator('[role=status]'),play=panel.getByRole('button',{name:'🔊 Слушать',exact:true}),stop=panel.getByRole('button',{name:'■ Стоп',exact:true}),transcript=panel.locator('details'),retry=panel.getByRole('button',{name:'Повторить упражнение'});
   assert.equal(await choices.count(),item.options.length);assert.equal(await transcript.isVisible(),false);assert.equal(await panel.locator(':scope > p').nth(1).textContent(),item.q);
   for(const b of await choices.all())assert.equal(await b.isDisabled(),true);
   const actualSource=await p.evaluate(text=>({kind:window.TanuloTTS.sourceFor({text,lang:'hu-HU'}),clip:window.TanuloElevenLabsPilot.clips[JSON.stringify(['female',text.normalize('NFC').replace(/\s+/g,' ').trim()])]||null}),item.text);
   assert.deepEqual(actualSource,{kind:manifest[u.id]?'elevenlabs':'unavailable',clip:manifest[u.id]});
   const saved=await p.evaluate(()=>localStorage.getItem('magyarorosz.lesson-route.v1'));
   if(manifest[u.id]){
    const ri=requests.length;
    if(i===6&&process.env.A2_GATE_ERROR==='1'){
     const url='https://lajkogabor1968.github.io/magyar-orosz/'+manifest[u.id];
     const abort=r=>r.abort('failed');
     await c.route(url,abort);
     await play.click();await p.waitForFunction(()=>document.querySelector('#a2IndependentListening [role=status]').textContent.includes('Звук недоступен'),{},{timeout:20000});
     assert.equal(await transcript.isVisible(),true);await transcript.locator('summary').press('Enter');assert.equal(await transcript.locator('p').isVisible(),true);
     assert.equal(await choices.first().isDisabled(),true);
     await c.unroute(url,abort);
     await play.click();assert.equal(await transcript.isVisible(),false);assert.equal(await choices.first().isDisabled(),true);
     await p.waitForFunction(()=>document.querySelector('#a2IndependentListening [role=status]').textContent.includes('Теперь выберите ответ'),{},{timeout:20000});
     assert.equal(await transcript.isVisible(),false);assert.equal(await choices.first().isEnabled(),true);
     console.log('ERROR RECOVERY',width,'genuine MP3 request blocked, reading fallback closed during retry');
    }
    if(i===6&&process.env.A2_GATE_GLOBAL){
     await play.click();const global=p.locator('#tanulo-tts-stop');await global.waitFor({state:'visible'});await global.click();
     assert.equal(await choices.first().isDisabled(),true);
     assert.equal(await play.isDisabled(),process.env.A2_GATE_GLOBAL==='baseline','Global stop must allow listening restart');
     assert.equal(await stop.isDisabled(),process.env.A2_GATE_GLOBAL!=='baseline');
     if(process.env.A2_GATE_GLOBAL==='baseline')await stop.click();
     console.log('GLOBAL STOP',width,process.env.A2_GATE_GLOBAL);
    }
    await play.click();await stop.waitFor({state:'visible'});assert.equal(await choices.first().isDisabled(),true);
    await stop.click();assert.equal(await play.isEnabled(),true);assert.equal(await choices.first().isDisabled(),true);
    await play.click();
    await p.waitForFunction(()=>/Теперь выберите ответ|Звук недоступен/.test(document.querySelector('#a2IndependentListening [role=status]').textContent),{},{timeout:20000});
    assert.match(await status.textContent(),/Теперь выберите ответ/);
    assert.ok(requests.slice(ri).some(x=>x.endsWith(manifest[u.id])),'Expected actual MP3 request');
    assert.equal(await transcript.isVisible(),false);
    const bad=item.options.find((_,j)=>j!==item.answer),good=item.options[item.answer];await choices.getByText(bad,{exact:true}).press('Enter');assert.match(await status.textContent(),/Правильный ответ:/);
    assert.equal(await transcript.isVisible(),true);assert.equal(await transcript.locator('p').textContent(),item.text);await retry.click();
    assert.equal(await transcript.isVisible(),false);assert.equal(await choices.first().isDisabled(),true);
    await play.click();await p.waitForFunction(()=>document.querySelector('#a2IndependentListening [role=status]').textContent.includes('Теперь выберите ответ'),{},{timeout:20000});await choices.getByText(good,{exact:true}).press('Enter');assert.match(await status.textContent(),/Верно/);
   }else{
    await play.click();await p.waitForFunction(()=>document.querySelector('#a2IndependentListening [role=status]').textContent.includes('Звук недоступен'),{},{timeout:10000});
    assert.equal(await transcript.isVisible(),true);assert.equal(await transcript.locator('p').textContent(),item.text);assert.equal(await play.isEnabled(),true);
    for(const b of await choices.all())assert.equal(await b.isDisabled(),true);
   }
   assert.equal(await p.evaluate(()=>localStorage.getItem('magyarorosz.lesson-route.v1')),saved);
   assert.equal(errors.length,before);
   console.log('PASS',width,i+1,u.id,manifest[u.id]?'MP3 end/wrong-retry':'missing, locked','grammar wrong→right, grammar checkpoint, no listening score');
  }catch(e){const fail={width,i:i+1,id:u.id,error:String(e.stack||e).slice(0,1100),pageerrors:errors.slice(-3)};failures.push(fail);console.log('FAIL',JSON.stringify(fail));}
 }
 await c.close();
 }));
}finally{await browser.close();}
console.log('GATE SUMMARY',JSON.stringify({expected:selected.length*2,passed:selected.length*2-failures.length,failures}));if(failures.length)process.exitCode=1;
