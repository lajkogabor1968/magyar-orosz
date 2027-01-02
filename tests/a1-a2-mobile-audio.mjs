import assert from 'node:assert/strict';
import {join} from 'node:path';
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,'playwright/index.mjs')):await import('playwright');
const base=process.env.QA_BASE_URL||'http://127.0.0.1:8765/', width=Number(process.env.QA_WIDTH||360), level=process.env.QA_LEVEL||'A1';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:['--no-sandbox']});
const ctx=await browser.newContext({viewport:{width,height:800},hasTouch:true,isMobile:true,deviceScaleFactor:1,serviceWorkers:'block'}),p=await ctx.newPage();
await ctx.addInitScript(()=>{
 const NativeAudio=window.Audio;window.qaMedia=[];
 window.Audio=function(...args){
  const audio=new NativeAudio(...args),events=[];
  const data={audio,events,src:String(args[0]||'')};window.qaMedia.push(data);
  for(const name of ['playing','pause','ended','error'])audio.addEventListener(name,()=>events.push(name));
  return audio;
 };window.Audio.prototype=NativeAudio.prototype;
});
const play=p.locator('#integratedCardSpeak'),next=p.locator('#integratedCardNext'),flip=p.locator('#integratedCardFlip');
const stopped=()=>p.waitForFunction(()=>!window.TanuloTTS.isPlaying());
const word=()=>p.locator('#integratedCardHungarian').textContent();
const event=(idx,name)=>p.waitForFunction(({idx,name})=>window.qaMedia[idx]?.events.includes(name),{idx,name},{timeout:10000});
const info=idx=>p.evaluate(idx=>{const m=window.qaMedia[idx];return {src:m.src,duration:m.audio.duration,events:m.events,paused:m.audio.paused}},idx);
const manifestPath=w=>p.evaluate(w=>window.TanuloElevenLabsPilot.clips[JSON.stringify(['female',w])],w);
async function nativePlay(idx,w){await play.click();await event(idx,'playing');const m=await info(idx);assert.equal(m.src,await manifestPath(w));assert(m.duration>0.1);return m;}
try{
 await p.goto(new URL('index.html?level='+level+'&lesson=1',base).href);await play.waitFor({state:'visible',timeout:20000});
 const first=await word();assert.equal(await p.evaluate(w=>window.TanuloTTS.sourceFor({text:w,lang:'hu-HU'}),first),'elevenlabs');
 await nativePlay(0,first);await event(0,'ended');await stopped();
 assert(!await p.locator('#tanulo-tts-stop').isVisible());
 // Extend actual playback for deterministic interruption; no fake Audio source.
 await flip.click();await nativePlay(1,first);await p.evaluate(()=>{window.qaMedia[1].audio.playbackRate=.25});
 await next.click();const second=await word();assert.notEqual(first,second);
 if(process.env.QA_BASELINE){
  assert(await p.evaluate(()=>window.TanuloTTS.isPlaying()),'old card audio still active');
  console.log('BASELINE',level,width,'previous card still playing while next word is visible');await stopped();
 }else{
  await stopped();assert((await info(1)).paused);console.log('PASS',level,width,'native Noémi recording, ended, card change cancels old audio');
 }
 const path=await manifestPath(second);assert(path);
 await p.route('**/'+path,route=>route.abort());await play.click();await p.locator('#tanulo-tts-message').filter({hasText:/Не удалось загрузить женскую запись/}).waitFor();await stopped();
 await p.unroute('**/'+path);await nativePlay(3,second);await event(3,'ended');await stopped();
 console.log('PASS',level,width,'failed recording gives visible feedback, retry plays real MP3 without voice substitution');
 // In a synthetic completed card block, advancing is allowed. Stop and
 // continue must not occlude one another on small displays.
 await p.evaluate(level=>{const key='magyarorosz.lesson-checkpoint.v1',m=JSON.parse(localStorage.getItem(key)||'{}');m[level+':0']={...m[level+':0'],flipped:Array.from({length:10},(_,i)=>i),a1CheckedBatches:[0,1]};localStorage.setItem(key,JSON.stringify(m))},level);
 await p.reload();await play.waitFor({state:'visible'});const advance=p.locator('#integratedStepNext');assert(!await advance.isDisabled());
 await nativePlay(0,await word());await p.evaluate(()=>{window.qaMedia[0].audio.playbackRate=.25});
 const overlap=await p.evaluate(()=>{const a=document.querySelector('#tanulo-tts-stop').getBoundingClientRect(),b=document.querySelector('#integratedStepNext').getBoundingClientRect();return {x:Math.min(a.right,b.right)-Math.max(a.left,b.left),y:Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)}});
 if(process.env.QA_BASELINE){console.log('BASELINE_GEOMETRY',level,width,overlap);}
 else{
  assert(overlap.x<=1||overlap.y<=1,'stop overlays enabled advance button');
  await advance.click();await stopped();assert.match(await p.locator('#integratedRouteProgress').textContent(),/Этап 2 из 6/);
  console.log('PASS',level,width,'enabled next step reachable during playback; navigation cancels sound');
 }
}finally{await ctx.close();await browser.close();}
