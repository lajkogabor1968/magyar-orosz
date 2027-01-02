import {revealA2WritingModels,revealA2CompositionInstructions} from './a2-writing-test-helper.mjs';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
// Manual review of the public app with a separately prepared A2 candidate.
// Install Playwright/Chromium first; prepare lesson-book.js via a2-core-januari-review.mjs.
// A2_REVIEW_DIR must contain that candidate and both A2 data files.
// No publishing, audio generation, or real account data.
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const first=Number(process.env.A2_REVIEW_FIRST||1),last=Number(process.env.A2_REVIEW_LAST||46);
assert.ok(Number.isInteger(first)&&Number.isInteger(last)&&first>=1&&last<=46&&first<=last);
const expected=(last-first+1)*2;
const book=fs.readFileSync(folder+'lesson-book.js','utf8');
const core=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]).A2;
const translations=vm.runInNewContext(book.match(/const a2WritingTranslations=(\[[\s\S]*?\]);/)[1]);
const ctx={window:{}};vm.runInNewContext(fs.readFileSync(folder+'a2-guided-lessons.js','utf8'),ctx);
const units=[...core.map((lesson,i)=>({id:'core-'+(i+1),lesson,writingTranslations:translations[i]})),...ctx.window.A2Units];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const failures=[]; const cache=new Map();
try{
 await Promise.all([320,820].map(async width=>{ const start=first-1;
 const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 await c.route('https://lajkogabor1968.github.io/magyar-orosz/**',async r=>{
  const url=r.request().url(),type=r.request().resourceType();
  const isIndex=type==='document'&&new URL(url).pathname.endsWith('/index.html');
  if(!isIndex&&!['script','stylesheet','image','font'].includes(type))return r.continue();
  const key=isIndex?new URL(url).origin+new URL(url).pathname:url;
  try{
    if(!cache.has(key))cache.set(key,(async()=>{const response=await r.fetch({timeout:30000,maxRetries:2});if(!response.ok())throw Error('HTTP '+response.status());return {status:response.status(),headers:response.headers(),body:await response.body()};})());
    return await r.fulfill(await cache.get(key));
  }catch(e){cache.delete(key);console.log('ASSET ERROR',url,String(e).slice(0,150));return r.continue();}
 });
 for(const f of ['lesson-book.js','a2-guided-lessons.js','a2-independent-listening.js']) await c.route(new RegExp('/'+f.replace('.','\\.')+'(?:\\?|$)'),r=>r.fulfill({path:folder+f,contentType:'application/javascript; charset=utf-8'}));
 const p=await c.newPage();p.setDefaultTimeout(9000);
 const errors=[];p.on('pageerror',e=>errors.push(e.stack||e.message));
 const open=i=>p.goto('https://lajkogabor1968.github.io/magyar-orosz/index.html?review=1&level=A2&lesson='+i+'&section=composition&v=20261220-a2-conditional',{waitUntil:'domcontentloaded',timeout:60000});
 for(let i=start;i<last;i++){
 const u=units[i],l=u.lesson;try{
 const before=errors.length;
 await open(i);
 await p.waitForFunction(({counter,heading})=>document.querySelector('#integratedLessonCounter')?.textContent===counter&&document.querySelector('#integratedLessonHeading')?.textContent===heading,{counter:'Урок '+(i+1)+' из 46',heading:l.title});
 await revealA2WritingModels(p);
 const models=p.locator('#a2WritingModels .a2-learning-pair');
 const hu=l.composition[2].split(/\s+\/\s+/);
 const prompt=p.locator('#integratedCompositionPrompt');assert.ok((await revealA2CompositionInstructions(p)).includes(l.composition[1]));
 assert.match(l.composition[1],/По желанию, устно: 1\).*2\).*3\)/);
 assert.ok((await p.locator('#lessonPrerequisite').textContent()).includes(l.bridge));
 assert.equal(await models.count(),hu.length);
 for(let j=0;j<hu.length;j++){
  const m=models.nth(j);assert.equal(await m.locator(':scope > p').textContent(),hu[j]);
  const ru=m.locator('details > p');assert.equal(await ru.textContent(),u.writingTranslations[j]);
  assert.equal(await ru.isVisible(),false);await m.locator('summary').press('Enter');await ru.waitFor({state:'visible',timeout:3000});assert.equal(await ru.isVisible(),true);
 }
 assert.equal(await p.locator('#lessonReadingQuestion').textContent(),l.reading.q);
 const answers=p.locator('#lessonReadingAnswers button');assert.equal(await answers.count(),l.reading.options.length);
 const wrong=l.reading.options.find((_,j)=>j!==l.reading.answer),right=l.reading.options[l.reading.answer];
 await answers.getByText(wrong,{exact:true}).press('Enter');
 assert.match(await p.locator('#lessonReadingFeedback').textContent(),/Пока неверно/);
 assert.equal(await answers.getByText(right,{exact:true}).isEnabled(),true);
 await answers.getByText(right,{exact:true}).press('Enter');
 assert.match(await p.locator('#lessonReadingFeedback').textContent(),/Верно/);
 assert.equal(errors.length,before);
 console.log('PASS',width,i+1,u.id,hu.length,'models; RU/key/reading wrong→right');
 }catch(e){let failure={width,n:i+1,id:u.id,error:String(e.stack||e).slice(0,1200),pageerrors:errors.slice(-3)};failures.push(failure);console.log('FAIL',JSON.stringify(failure));await open(i).catch(()=>{});}
 }
 await c.close();
 }));
}finally{await browser.close();}
console.log('MATRIX SUMMARY',JSON.stringify({expected,fail:failures.length,passed:expected-failures.length,failures}));
if(failures.length)process.exitCode=1;
