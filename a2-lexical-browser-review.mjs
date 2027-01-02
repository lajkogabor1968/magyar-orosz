import {revealA2WritingModels,revealA2CompositionInstructions} from './a2-writing-test-helper.mjs';
import {chromium} from 'playwright';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
// Manual review of the six lessons in the three optional lexical retrieval chains.
// A2_REVIEW_DIR contains the A2 data files and separate shared-book review candidate.
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const book=process.env.A2_LEX_BOOK||'lesson-book.listening-review.js';
const ctx={window:{}};vm.runInNewContext(read('a2-guided-lessons.js'),ctx);
const chains=[
 {early:7,late:25,old:'Hol kell átszállni?',oldRu:'Где нужно пересесть?',line:'Melyik vágányról indul a vonat?',cue:'«железнодорожный путь» и «пересесть»',lateModel:'Sárbogárdon át kell szállnunk.'},
 {early:12,late:31,old:'Felpróbálhatom ezt a kabátot?',oldRu:'Можно примерить это пальто?',line:'Felpróbálom, köszönöm.',cue:'глагол «примерить»',lateModel:'Kék kabátokat keresek.'},
 {early:4,late:44,old:'Szeretném átvenni a csomagomat.',oldRu:'Я хотел(а) бы забрать свою посылку.',line:'Megérkezett már a rendelésem?',cue:'«посылка» и «забрать посылку»',lateModel:'Mikor és hol vehetem át?'}
];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const cache=new Map(),failures=[];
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
 for(const f of ['lesson-book.js','a2-guided-lessons.js','a2-independent-listening.js'])
  await c.route(new RegExp('/'+f.replace('.','\\.')+'(?:\\?|$)'),r=>r.fulfill({path:folder+(f==='lesson-book.js'?book:f),contentType:'application/javascript; charset=utf-8'}));
 const p=await c.newPage();p.setDefaultTimeout(10000);const errors=[];p.on('pageerror',e=>errors.push(e.message));
 async function open(n,section){
  const u=ctx.window.A2Units[n-4];
  await p.goto('https://lajkogabor1968.github.io/magyar-orosz/index.html?review=1&level=A2&lesson='+(n-1)+'&section='+section+'&v=20261220-a2-conditional',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(({counter,heading})=>document.querySelector('#integratedLessonCounter')?.textContent===counter&&document.querySelector('#integratedLessonHeading')?.textContent===heading,{counter:'Урок '+n+' из 46',heading:u.lesson.title});
  return u;
 }
 async function model(u,hu,expected){
  const content=u.lesson.composition[2].split(/\s+\/\s+/),i=content.indexOf(hu);assert.ok(i>=0);
  await revealA2WritingModels(p);
  const pairs=p.locator('#a2WritingModels .a2-learning-pair');assert.equal(await pairs.count(),content.length);
  const pair=pairs.nth(i);assert.equal(await pair.locator(':scope > p').textContent(),hu);const ru=pair.locator('details > p');
  assert.equal(await ru.textContent(),expected||u.writingTranslations[i]);assert.equal(await ru.isVisible(),false);await pair.locator('summary').press('Enter');await ru.waitFor({state:'visible'});
 }
 for(const chain of chains){
 try{
  const before=errors.length,early=await open(chain.early,'composition');
  await model(early,chain.old,chain.oldRu);
  const initial=await p.evaluate(()=>localStorage.getItem('magyarorosz.lesson-route.v1'));
  const late=await open(chain.late,'words'),bridge=p.locator('#lessonPrerequisite');
  assert.equal(await bridge.isVisible(),true);assert.ok((await bridge.textContent()).includes(late.lesson.bridge));
  assert.ok((await bridge.textContent()).includes(chain.cue));
  assert.ok((await bridge.textContent()).includes('По желанию, 30 секунд (A2, урок '+chain.early+')'));
  // Reading the optional cue must not mark the lesson complete or unlock assessed cards.
  assert.equal(await p.locator('#integratedStepNext').isDisabled(),true);
  await open(chain.late,'dialogue');
  const row=p.locator('#integratedDialogue .integrated-dialogue-line').filter({hasText:chain.line});assert.equal(await row.count(),1);
  assert.ok((await row.locator('p[lang=hu]').allTextContents()).join(' ').includes(chain.line));
  const ru=row.locator('details > p[lang=ru]').first();assert.equal(await ru.isVisible(),false);
  await row.locator('details > summary').first().press('Enter');await ru.waitFor({state:'visible'});
  await open(chain.late,'composition');
  const prompt=p.locator('#integratedCompositionPrompt');assert.ok((await revealA2CompositionInstructions(p)).includes(late.lesson.composition[1]));
  assert.match(late.lesson.composition[1],/По желанию, устно: 1\).*2\).*3\)/);
  assert.ok(late.lesson.composition[1].includes('уроке '+chain.early)||late.lesson.composition[1].includes('урока '+chain.early));
  await model(late,chain.lateModel);
  assert.equal(await p.evaluate(()=>localStorage.getItem('magyarorosz.lesson-route.v1')),initial);
  assert.equal(errors.length,before);
  console.log('PASS',width,chain.early+'→'+chain.late,'earlier model, optional cue, dialogue, model, no score or completion write');
 }catch(e){const fail={width,chain:chain.early+'→'+chain.late,error:String(e.stack||e).slice(0,1100),pageerrors:errors.slice(-3)};failures.push(fail);console.log('FAIL',JSON.stringify(fail));}
 }
 await c.close();
 }));
}finally{await browser.close();}
console.log('LEXICAL SUMMARY',JSON.stringify({expected:6,passed:6-failures.length,failures}));if(failures.length)process.exitCode=1;
