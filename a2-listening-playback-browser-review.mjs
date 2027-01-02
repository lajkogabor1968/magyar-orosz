import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {chromium} from 'playwright';
// Local pinned integration candidate. Native MP3 decoding/playback, no synthetic completion.
const folder=path.resolve(process.env.A2_REVIEW_DIR||'.')+path.sep;
const read=f=>fs.readFileSync(folder+f,'utf8');
const env={window:{}};for(const f of ['a2-guided-lessons.js','a2-independent-listening.js','audio/elevenlabs-pilot.js'])vm.runInNewContext(read(f),env);
const ids=['core-1','core-2','core-3',...env.window.A2Units.map(u=>u.id)];
const bank=env.window.A2IndependentListening,manifest=env.window.TanuloElevenLabsPilot;
assert.equal(ids.length,46);assert.equal(Object.keys(bank).length,46);assert.equal(manifest.voiceMode,'female-only');
const clips=ids.map(id=>manifest.clips[JSON.stringify(['female',bank[id].text])]);
assert.equal(new Set(clips).size,46);for(const rel of clips)assert(fs.statSync(folder+rel).size>0);
const selected=(process.env.A2_LISTEN_ONLY||ids.map((_,i)=>i+1).join(',')).split(',').map(Number);
const lanes=Number(process.env.A2_LISTEN_SHARDS||4);
const origin='https://lajkogabor1968.github.io/magyar-orosz/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
const failures=[],passes=[],controls=[];
try{await Promise.all([320,820].flatMap(width=>Array.from({length:lanes},(_,lane)=>async()=>{
 const group=selected.filter((_,i)=>i%lanes===lane);if(!group.length)return;
 const ctx=await browser.newContext({locale:'ru-RU',viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 let blocked=null;
 await ctx.route(origin+'**',async r=>{
  const rel=decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(origin).pathname.length));
  if(rel===blocked)return r.fulfill({status:404,body:'Intentional test failure'});
  const file=path.resolve(folder,rel||'index.html');
  if(file.startsWith(folder)&&fs.existsSync(file)&&fs.statSync(file).isFile()){
   if(rel.endsWith('.mp3')){
    const b=fs.readFileSync(file),range=r.request().headers().range,m=range?.match(/^bytes=(\d+)-(\d*)$/);
    if(m){const start=Number(m[1]),end=Math.min(m[2]?Number(m[2]):b.length-1,b.length-1);if(start>end)return r.fulfill({status:416,headers:{'content-range':'bytes */'+b.length}});return r.fulfill({status:206,contentType:'audio/mpeg',headers:{'content-range':`bytes ${start}-${end}/${b.length}`,'accept-ranges':'bytes'},body:b.subarray(start,end+1)});}
    return r.fulfill({contentType:'audio/mpeg',body:b});
   }
   return r.fulfill({path:file});
  }
  return r.continue();
 });
 await ctx.addInitScript(()=>{
  // Observe real native events without simulating playback or changing speed.
  const NativeAudio=window.Audio;window.auditAudio=[];
  function AuditedAudio(...args){const a=new NativeAudio(...args),src=String(args[0]||'');for(const type of ['playing','ended','error','pause'])a.addEventListener(type,()=>window.auditAudio.push({src,type,time:a.currentTime,duration:a.duration,rate:a.playbackRate}));return a;}
  AuditedAudio.prototype=NativeAudio.prototype;window.Audio=AuditedAudio;
  if(!localStorage.getItem('magyarorosz.lesson-route.v1'))localStorage.setItem('magyarorosz.lesson-route.v1',JSON.stringify({A2:{lessonIndex:4,step:3},completed:{'A2:1':{score:9,max:10,bestScore:10,bestMax:10}},a2LessonStages:{4:3}}));
 });
 const p=await ctx.newPage();p.setDefaultTimeout(18000);
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 const panel=p.locator('#a2IndependentListening'),summary=panel.locator(':scope > summary'),play=panel.getByRole('button',{name:'🔊 Слушать',exact:true}),stop=panel.getByRole('button',{name:'■ Стоп',exact:true}),choices=panel.locator('.lesson-answer-options button'),transcript=panel.locator(':scope > details'),feedback=panel.locator('[role=status]'),retry=panel.getByRole('button',{name:'Повторить упражнение'});
 const click=async target=>{if(width===320)await target.press('Enter');else await target.click();};
 const allDisabled=async()=>{for(const b of await choices.all())assert(await b.isDisabled());};
 const allEnabled=async()=>{for(const b of await choices.all())assert(await b.isEnabled());};
 const status=async re=>p.waitForFunction(re=>new RegExp(re).test(document.querySelector('#a2IndependentListening [role=status]')?.textContent||''),re.source);
 const event=async(rel,type)=>p.waitForFunction(({rel,type})=>window.auditAudio.find(e=>e.src.endsWith(rel)&&e.type===type),{rel,type});
 const clear=()=>p.evaluate(()=>window.auditAudio=[]);
 const records=()=>p.evaluate(()=>Object.fromEntries(['magyarorosz.lesson-route.v1','magyarorosz.lesson-writing.v1','magyarorosz.lesson-quiz.v1'].map(k=>[k,localStorage.getItem(k)])));
 const open=async(n,level='A2')=>{
  await p.goto(origin+'index.html?review=1&level='+level+'&lesson='+(n-1)+'&section=dialogue',{waitUntil:'domcontentloaded',timeout:60000});
  await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent?.startsWith('Урок '+n+' из '),n);
  await p.locator('#lessonDialogue').waitFor({state:'visible'});
 };
 for(const n of group){try{
  const id=ids[n-1],r=bank[id],rel=clips[n-1];
  await open(n);assert.equal(await panel.getAttribute('open'),null);await click(summary);
  assert.equal(await choices.count(),3);assert.deepEqual((await choices.allTextContents()).sort(),Array.from(r.options).sort());
  assert.equal(await transcript.isVisible(),false);await allDisabled();let before=await records();
  if(process.env.A2_LISTEN_CONTROLS==='1'&&[2,12,46].includes(n)){
   await clear();await click(play);await event(rel,'playing');await allDisabled();
   await click(stop);await status(/Остановлено/);await allDisabled();assert(await play.isEnabled());assert(await stop.isDisabled());assert.equal(await transcript.isVisible(),false);
   assert.equal(await p.evaluate(rel=>window.auditAudio.some(e=>e.src.endsWith(rel)&&e.type==='ended'),rel),false);
   await clear();await click(play);await event(rel,'playing');await click(p.locator('#tanulo-tts-stop'));await status(/Остановлено/);await allDisabled();assert(await play.isEnabled());assert(await stop.isDisabled());
   await clear();await click(play);await event(rel,'playing');await click(summary);await p.waitForFunction(()=>!window.TanuloTTS.isPlaying());await click(summary);await allDisabled();assert(await play.isEnabled());assert(await stop.isDisabled());
   const collapseStatus=await feedback.textContent();console.log('COLLAPSE',width,n,collapseStatus);
   let stageStopped=null;
   if(process.env.A2_LISTEN_STAGE_TEST==='1'){
    // Leaving the lesson's dialogue stage using its real back button, not navigation via script.
    await clear();await click(play);await event(rel,'playing');await click(p.locator('#integratedPreviousStep'));
    await p.locator('#lessonGrammar').waitFor({state:'visible'});
    stageStopped=!(await p.evaluate(()=>window.TanuloTTS.isPlaying()));
    console.log('STAGE STOP',width,n,stageStopped);
    if(process.env.A2_LISTEN_EXPECT_COLLAPSE_FIX==='1')assert.equal(stageStopped,true,'A2 audio must stop when leaving dialogue stage');
    await open(n);await click(summary);await allDisabled();before=await records();
   }
   if(process.env.A2_LISTEN_EXPECT_COLLAPSE_FIX==='1')assert.match(collapseStatus,/Остановлено/);
   let competingReleased=null,otherContinued=null;
   if(process.env.A2_LISTEN_COMPETE_TEST==='1'&&n===2){
    // Start the existing dialogue playback via its real button while the independent clip plays.
    await clear();await click(play);await event(rel,'playing');
    const line='Hová költözöl?',lineRel=manifest.clips[JSON.stringify(['female',line])];
    assert(fs.statSync(folder+lineRel).size>0);
    await click(p.locator('#integratedDialogue').getByRole('button',{name:'Прослушать: '+line,exact:true}));
    await event(lineRel,'playing');competingReleased=await play.isEnabled();
    await click(summary);await p.waitForTimeout(100);otherContinued=await p.evaluate(()=>window.TanuloTTS.isPlaying());
    console.log('COMPETING PLAYBACK',width,n,competingReleased,otherContinued);
    if(process.env.A2_LISTEN_EXPECT_COMPETE_FIX==='1'){assert.equal(competingReleased,true);assert.equal(otherContinued,true);}
    if(otherContinued)await event(lineRel,'ended');
    await click(summary);await allDisabled();assert(await play.isEnabled());
   }
   await clear();blocked=rel;await click(play);await status(/Звук недоступен/);await allDisabled();assert(await play.isEnabled());assert(await stop.isDisabled());
   assert(await transcript.isVisible());assert.equal(await transcript.getAttribute('open'),null);await click(transcript.locator('summary'));assert.equal(await transcript.locator('p').textContent(),r.text);
   assert.equal(await p.evaluate(rel=>window.auditAudio.some(e=>e.src.endsWith(rel)&&e.type==='ended'),rel),false);blocked=null;
   controls.push({width,n,collapseStatus,stageStopped,competingReleased,otherContinued});
  }
  await clear();await click(play);await event(rel,'playing');await allDisabled();assert.equal(await transcript.isVisible(),false);assert(await play.isDisabled());assert(await stop.isEnabled());
  const ended=await (await event(rel,'ended')).jsonValue();assert(ended.duration>0&&ended.time>=ended.duration-.15&&ended.rate===1);
  await status(/Теперь выберите ответ/);await allEnabled();assert(await play.isEnabled());assert(await stop.isDisabled());assert.equal(await transcript.isVisible(),false);
  const choice=r.options[n%2===0?r.answer:(r.answer+1)%3];await click(choices.getByText(choice,{exact:true}));await allDisabled();
  assert.match(await feedback.textContent(),n%2===0?/Верно!/:/Правильный ответ:/);assert(await transcript.isVisible());
  assert.equal(await transcript.getAttribute('open'),null);await click(transcript.locator('summary'));assert.equal(await transcript.locator('p').textContent(),r.text);
  await click(retry);await allDisabled();assert.equal(await transcript.isVisible(),false);assert(await play.isEnabled());assert.deepEqual(await records(),before);
  assert.equal(errors.length,0);passes.push({width,n,id,duration:ended.duration});console.log('PASS',width,n,id,ended.duration.toFixed(3));
 }catch(e){blocked=null;failures.push({width,n,error:String(e.stack||e).slice(0,1000),errors});console.log('FAIL',JSON.stringify(failures.at(-1)));}}
 if(process.env.A2_LISTEN_A1_CONTROL==='1'&&lane===0){
  try{await open(1,'A1');assert.equal(await panel.count(),0);assert(await p.locator('#lessonDialogue').isVisible());await click(p.locator('#integratedPreviousStep'));await p.locator('#lessonGrammar').waitFor({state:'visible'});assert.equal(await panel.count(),0);assert.equal(errors.length,0);console.log('A1 GUARD PASS',width);}
  catch(e){failures.push({width,level:'A1',error:String(e.stack||e).slice(0,1000)});}
 }
 await ctx.close();
}) .map(f=>f())));}
finally{await browser.close();}
console.log('LISTEN SUMMARY',JSON.stringify({expected:selected.length*2,passed:passes.length,controls,failures}));if(failures.length)process.exitCode=1;
