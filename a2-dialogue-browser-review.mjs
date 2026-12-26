import {chromium} from 'playwright';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import assert from 'node:assert/strict';
// Manual regression: pinned A2 plus current A1 source and separate shared-book candidate.
// A2_REVIEW_DIR contains both book versions, both A2 files and the two A1 source files.
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const ctx={window:{}};
for(const f of ['a2-guided-lessons.js','a1-guided-lessons-37-40.js','a1-guided-lessons-33-36.js'])vm.runInNewContext(read(f),ctx);
const units=[];
for(const n of [11,18,40]){const u=ctx.window.A2Units[n-4];units.push({level:'A2',n,l:u.lesson,ru:u.translations});}
for(const [n,k,i] of [[40,'TanmuhelyA1Units37to40',3],[39,'TanmuhelyA1Units37to40',2],[34,'TanmuhelyA1Units33to36',1]]){const u=ctx.window[k],l=u.lessons[i];units.push({level:'A1',n,l,ru:u.dialogueTranslations[l.title]});}
const expectedMismatch={11:[1,2,3,4],18:[1,2,3,4,5,6,7,8,9],40:[2,3,4]};
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const cache=new Map(),failures=[];
const norm=s=>s.replace(/\s+/g,' ').trim();
async function run(width,fixed){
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
 for(const f of ['lesson-book.js','a2-guided-lessons.js','a2-independent-listening.js','a1-guided-lessons-37-40.js','a1-guided-lessons-33-36.js']){
  const use=f==='lesson-book.js'&&fixed?'lesson-book.dialogue-review.js':f;
  await c.route(new RegExp('/'+f.replace('.','\\.')+'(?:\\?|$)'),r=>r.fulfill({path:folder+use,contentType:'application/javascript; charset=utf-8'}));
 }
 const p=await c.newPage();p.setDefaultTimeout(9000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 for(const {level,n,l,ru} of units){
  try{
   const before=errors.length;
   const open=section=>p.goto('https://lajkogabor1968.github.io/magyar-orosz/index.html?review=1&level='+level+'&lesson='+(n-1)+'&section='+section+'&v=20261220-a2-conditional',{waitUntil:'domcontentloaded',timeout:60000});
   await open('dialogue');
   await p.waitForFunction(({counter,heading})=>document.querySelector('#integratedLessonCounter')?.textContent===counter&&document.querySelector('#integratedLessonHeading')?.textContent===heading,{counter:'Урок '+n+' из 46',heading:l.title});
   const rows=p.locator('#integratedDialogue > .integrated-dialogue-line');
   assert.equal(await rows.count(),l.dialogue.length);
   const mismatches=[];
   for(let i=0;i<l.dialogue.length;i++){
    const row=rows.nth(i),hu=norm((await row.locator('.lesson-dialogue-text > p[lang="hu"]').allTextContents()).join(' '));
    assert.equal(hu,norm(l.dialogue[i]));
    const translated=row.locator('details > p[lang="ru"]');
    const actual=norm((await translated.allTextContents()).join(' '));
    if(actual!==norm(ru[i]))mismatches.push(i+1);
    for(let j=0;j<await translated.count();j++){
     const t=translated.nth(j);assert.equal(await t.isVisible(),false);
     await row.locator('details > summary').nth(j).press('Enter');await t.waitFor({state:'visible'});
    }
   }
   assert.deepEqual(mismatches,!fixed&&level==='A2'?expectedMismatch[n]:[]);
   // Sentence practice: test its actual displayed target and label after three real spelling answers.
   const i=l.dialogue.findIndex(s=>s.trim().split(/\s+/).length>1);
   await open('writing');
   await p.waitForFunction(({counter,heading})=>document.querySelector('#integratedLessonCounter')?.textContent===counter&&document.querySelector('#integratedLessonHeading')?.textContent===heading,{counter:'Урок '+n+' из 46',heading:l.title});
   assert.equal(await p.locator('#lessonSentenceTarget').textContent(),l.dialogue[i]);
   const sentenceRu=await p.locator('#lessonSentenceTranslation').textContent();
   assert.equal(sentenceRu===ru[i],fixed||level==='A1'||!expectedMismatch[n].includes(i+1));
   if(fixed){
    // All six source units list these first words; dictionary-backed data may omit an entry.
    // The displayed label—not internal state—determines which known word to spell.
    const options=await p.evaluate(({l,level})=>{
     const list=window.MAGYAR_OROSZ_DATA?.[level]||[],fallback=window.MAGYAR_OROSZ_DATA?.A1||[];
     const map={};
     for(const word of l.words){const row=list.find(r=>r[0].toLowerCase()===word.toLowerCase())||(level==='A2'?fallback.find(r=>r[0].toLowerCase()===word.toLowerCase()):null);if(row)map[l.senses?.[word]?.[0]||row[1]]=row[0];}
     for(const [hu,ru] of l.extra||[])map[ru]=hu;
     return map;
    },{l,level});
    for(let j=0;j<3;j++){
     const prompt=(await p.locator('#integratedWritingPrompt').textContent()).replace('Напишите по-венгерски: ','');
     assert.ok(options[prompt],'Unknown source word '+prompt);
     await p.locator('#integratedWritingInput').fill(options[prompt]);await p.locator('#integratedWritingCheck').click();
     assert.match(await p.locator('#integratedWritingFeedback').textContent(),/Правильно!/);
     if(j<2)await p.locator('#integratedWritingNext').click();
    }
    await p.locator('#lessonSentencePractice').waitFor({state:'visible'});
    assert.equal(await p.locator('#lessonSentenceTranslation').textContent(),ru[i]);
    await p.locator('#lessonSentenceInput').fill(l.dialogue[i]);await p.locator('#lessonSentenceCheck').click();
    assert.match(await p.locator('#lessonSentenceFeedback').textContent(),/совпадают с образцом/);
   }
   assert.equal(errors.length,before);
   console.log('PASS',width,fixed?'FIXED':'BASELINE',level,n,'turns',l.dialogue.length,'mismatches',JSON.stringify(mismatches),'sentence',sentenceRu);
  }catch(e){const fail={width,fixed,level,n,error:String(e.stack||e).slice(0,900),pageerrors:errors.slice(-3)};failures.push(fail);console.log('FAIL',JSON.stringify(fail));}
 }
 await c.close();
}
try{
 await Promise.all([320,820].map(w=>run(w,false)));
 await Promise.all([320,820].map(w=>run(w,true)));
}finally{await browser.close();}
console.log('SUMMARY',JSON.stringify({expected:24,passed:24-failures.length,failures}));if(failures.length)process.exitCode=1;
