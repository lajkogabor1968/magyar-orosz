import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFileSync} from "node:fs";
import {resolve,extname,join} from "node:path";
import {qaEngine,qaLaunch,qaEngineName} from "./browser-engine.mjs";
const root=resolve("."), catalog=JSON.parse(readFileSync("pwa-card-audio.json"));
let disconnected=false,corrupt=false,browser,badOnlineFile=null,networkBadRequests=0;
const mime={".html":"text/html; charset=utf-8",".js":"application/javascript",".css":"text/css",".json":"application/json",".webmanifest":"application/manifest+json",".png":"image/png",".webp":"image/webp",".mp3":"audio/mpeg"};
const server=createServer((req,res)=>{
 if(disconnected){res.destroy();return;}
 const url=new URL(req.url,"http://127.0.0.1");
 if(!url.pathname.startsWith("/course/")){res.writeHead(404);res.end();return;}
 const file=resolve(root,url.pathname.slice(8)||"index.html");
 if(!file.startsWith(root+"/")){res.writeHead(403);res.end();return;}
 try{
  let body=readFileSync(file);
  if(corrupt&&url.pathname.endsWith(catalog.packs["A2:1"].files[0]))body=Buffer.from("not the pinned recording");
  if(badOnlineFile&&url.pathname.endsWith(badOnlineFile)){networkBadRequests++;body=Buffer.from("unverified online bytes");}
  const type=mime[extname(file)]||"application/octet-stream";
  const headers={"Content-Type":type,"Cache-Control":"no-store","Content-Length":String(body.length)};
  if(type==="audio/mpeg")headers["Accept-Ranges"]="bytes";
  if(type==="audio/mpeg"&&req.headers.range){
   const match=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
   if(match&&(match[1]||match[2])){
    const start=match[1]?Number(match[1]):Math.max(0,body.length-Number(match[2])),end=match[1]&&match[2]?Math.min(body.length-1,Number(match[2])):body.length-1;
    if(start>=0&&start<=end&&start<body.length){res.writeHead(206,{...headers,"Content-Length":String(end-start+1),"Content-Range":"bytes "+start+"-"+end+"/"+body.length});res.end(body.subarray(start,end+1));return;}
   }
   res.writeHead(416,{"Content-Range":"bytes */"+body.length});res.end();return;
  }
  res.writeHead(200,headers);res.end(body);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port+"/course/";
try{
 browser=await qaEngine.launch(qaLaunch);
 const ctx=await browser.newContext({viewport:{width:390,height:844},...(qaEngineName==="firefox"?{}:{isMobile:true,hasTouch:true}),serviceWorkers:"allow"});
 await ctx.addInitScript(()=>{
  const NativeAudio=window.Audio;window.qaMedia=[];
  window.Audio=function(...args){const a=new NativeAudio(...args),events=[],details=[];window.qaMedia.push({a,events,details,src:String(args[0]||"")});for(const name of ["playing","ended","error"])a.addEventListener(name,()=>{events.push(name);details.push({name,code:a.error?.code||null,message:a.error?.message||null,currentTime:a.currentTime,duration:a.duration,readyState:a.readyState,networkState:a.networkState,src:a.currentSrc})});return a;};window.Audio.prototype=NativeAudio.prototype;
 });
 console.log("Offline test mode:",qaEngineName==="webkit"?"server connection destroyed (WebKit DevTools offline nav caveat)":"server disconnect + browser offline emulation");
 const p=await ctx.newPage(), online=async value=>{disconnected=!value;if(qaEngineName!=="webkit")await ctx.setOffline(!value)};
 const openSettings=async()=>{
  await p.goto(base);await p.waitForFunction(()=>navigator.serviceWorker.controller);
  await p.locator(".workshop-nav-more").click();await p.locator("#workshop-nav-settings").click();
  await p.getByText("Аудио одного урока офлайн",{exact:true}).click();
  await p.waitForFunction(()=>!document.querySelector("#tanmuhelyOfflineAudioPrepare").disabled);
 };
 const prepare=async(id,ok=true)=>{
  await p.locator("#tanmuhelyOfflineAudioLesson").selectOption(id);
  await p.locator("#tanmuhelyOfflineAudioPrepare").click();
  await p.waitForFunction(ok=>document.querySelector("#tanmuhelyOfflineAudioStatus").textContent.startsWith(ok?"Готово":"Не удалось"),ok,{timeout:180000});
 };
 const cachesForAudio=()=>p.evaluate(async()=>{
  const keys=(await caches.keys()).filter(k=>k.includes("-cards-"));
  const out={};for(const k of keys)out[k]=(await (await caches.open(k)).keys()).map(x=>x.url);return out;
 });
 const nativePlay=async(level)=>{
  await p.goto(base+"?level="+level+(level==="A1"?"&a1lesson=1":"&lesson=1"));
  const play=p.locator("#integratedCardSpeak");await play.waitFor({state:"visible"});
  const word=await p.locator("#integratedCardHungarian").textContent();
  const expected=await p.evaluate(w=>window.TanuloElevenLabsPilot.clips[JSON.stringify(["female",w])],word);
  assert(catalog.packs[level+":1"].files.includes(expected));
  await play.click();await p.waitForFunction(()=>window.qaMedia[0]?.events.includes("playing"),{},{timeout:20000});
  await p.waitForFunction(()=>window.qaMedia[0]?.events.includes("ended"),{},{timeout:20000});
  assert.equal(await p.evaluate(()=>window.qaMedia[0].src),expected);
  const events=await p.evaluate(()=>({events:window.qaMedia[0].events,details:window.qaMedia[0].details}));assert.equal(events.events.includes("error"),false,JSON.stringify(events));
  return expected;
 };
 const stage=async(level,step)=>{
  await p.evaluate(({level,step})=>{const k="magyarorosz.lesson-route.v1",v=JSON.parse(localStorage.getItem(k)||"{}");v.migratedFirstUnit20261121=true;v[level]={lessonIndex:0,step};v[level.toLowerCase()+"LessonStages"]={...v[level.toLowerCase()+"LessonStages"],0:step};localStorage.setItem(k,JSON.stringify(v));},{level,step});
  await p.goto(base+"?level="+level+(level==="A1"?"&a1lesson=1":"&lesson=1"));
  await p.locator("#integratedLessonCounter").waitFor({state:"visible"});
 };
 const nativeExact=async(level,button,text)=>{
  const expected=await p.evaluate(t=>window.TanuloElevenLabsPilot.clips[JSON.stringify(["female",t.normalize("NFC").replace(/\s+/g," ").trim()])],text);
  assert(expected&&catalog.packs[level+":1"].files.includes(expected),text);
  const n=await p.evaluate(()=>window.qaMedia.length);
  await button.click();
  await p.waitForFunction(n=>window.qaMedia[n]?.events.includes("playing"),n,{timeout:20000});
  await p.waitForFunction(n=>window.qaMedia[n]?.events.includes("ended"),n,{timeout:30000});
  assert.equal(await p.evaluate(n=>window.qaMedia[n].src,n),expected);
  const media=await p.evaluate(n=>({events:window.qaMedia[n].events,details:window.qaMedia[n].details}),n);assert.equal(media.events.includes("error"),false,JSON.stringify(media));
 };
 const dialogueReading=async level=>{
  await stage(level,2);const line=p.locator("#integratedDialogue p[lang=hu]").first(),btn=p.locator("#integratedDialogue button[aria-label^='Прослушать:']").first();
  await nativeExact(level,btn,await line.textContent());
  if(level==="A2"){
   await p.locator("#a2IndependentListening summary").first().click();
   const panel=p.locator("#a2IndependentListening");const answers=panel.locator(".integrated-answer");
   assert(await answers.first().isDisabled());assert(!(await panel.locator("details").isVisible()));
   const item=await p.evaluate(()=>window.A2IndependentListening["core-1"]);
   await nativeExact(level,panel.getByRole("button",{name:"🔊 Слушать",exact:true}),item.text);
   assert(!(await answers.first().isDisabled()));assert(!(await panel.locator("details").isVisible()));
   await answers.filter({hasText:item.options[item.answer]}).click();assert(await panel.locator("details").isVisible());
   assert.match(await panel.locator("[role=status]").textContent(),/Верно/);
  }
  await stage(level,4);const readLine=p.locator("#lessonReadingLines p[lang=hu]").first(),readBtn=p.locator("#lessonReadingLines button[aria-label^='Прослушать:']").first();
  await nativeExact(level,readBtn,await readLine.textContent());
  console.log("PASS",level,"native offline dialogue and reading"+(level==="A2"?", independent audio answer gate and exact text":""));
 };
 await openSettings();
 // Independent online native-media control (unselected file -> network)
 // proves the runner has a working audio sink before the PWA test.
 const controlFile=catalog.packs["A1:1"].files[0],controlCount=await p.evaluate(()=>window.qaMedia.length);
 await p.evaluate(url=>{const b=document.createElement("button");b.id="qaNativeControl";b.textContent="QA native online control";b.style.cssText="position:fixed;top:8px;left:8px;z-index:2147483647;background:white;color:black;padding:12px";b.onclick=()=>{const a=new Audio(url);a.play().catch(()=>{});};document.body.append(b);},new URL(controlFile,base).href);
 await p.locator("#qaNativeControl").click();
 await p.waitForFunction(n=>window.qaMedia[n]?.events.includes("playing"),controlCount,{timeout:20000});
 await p.waitForFunction(n=>window.qaMedia[n]?.events.includes("ended"),controlCount,{timeout:30000});
 const control=await p.evaluate(n=>({events:window.qaMedia[n].events,details:window.qaMedia[n].details}),controlCount);
 assert.equal(control.events.includes("error"),false,"Native online audio sink control: "+JSON.stringify(control));await p.locator("#qaNativeControl").evaluate(b=>b.remove());
 console.log("PASS native online unselected audio sink control, playing/ended without error");
 await prepare("A1:1");
 let data=await cachesForAudio();assert.equal(Object.keys(data).length,1);assert.equal(Object.values(data)[0].length,catalog.packs["A1:1"].files.length);
 // The selected approved pack serves exact full bytes even online;
 // unselected recordings are still network-only.
 const verifyFile=catalog.packs["A1:1"].files[0];badOnlineFile=verifyFile;
 const full=await p.evaluate(async url=>{const r=await fetch(url);return {status:r.status,length:r.headers.get("content-length"),ranges:r.headers.get("accept-ranges"),bytes:[...new Uint8Array(await r.arrayBuffer())]};},new URL(verifyFile,base).href);
 assert.equal(full.status,200);assert.equal(full.length,String(readFileSync(verifyFile).length));assert.equal(full.ranges,"bytes");assert.deepEqual(full.bytes,[...readFileSync(verifyFile)]);assert.equal(networkBadRequests,0,"selected exact pack cache-first");badOnlineFile=null;
 await online(false);const first=await nativePlay("A1");
 const bytes=readFileSync(first);
 const range=await p.evaluate(async url=>{
  const r=await fetch(url,{headers:{Range:"bytes=0-31"}});
  return {status:r.status,range:r.headers.get("content-range"),bytes:[...new Uint8Array(await r.arrayBuffer())]};
 },new URL(first,base).href);
 assert.equal(range.status,206);assert.equal(range.range,"bytes 0-31/"+bytes.length);assert.deepEqual(range.bytes,[...bytes.subarray(0,32)]);
 const invalid=await p.evaluate(async url=>(await fetch(url,{headers:{Range:"bytes=999999999-"}})).status,new URL(first,base).href);assert.equal(invalid,416);
 const suffix=await p.evaluate(async url=>Array.from(new Uint8Array(await (await fetch(url,{headers:{Range:"bytes=-8"}})).arrayBuffer())),new URL(first,base).href);assert.deepEqual(suffix,[...bytes.subarray(-8)]);
 const other=catalog.packs["A2:1"].files.find(f=>!catalog.packs["A1:1"].files.includes(f));
 await assert.rejects(p.evaluate(url=>fetch(url),new URL(other,base).href));
 await assert.rejects(p.evaluate(url=>fetch(url+"?private=1"),new URL(first,base).href));
 console.log("PASS A1 Noémi native offline playing→ended, exact range bytes, suffix, 416; non-selected/query denied");
 await dialogueReading("A1");
 await online(true);await openSettings();corrupt=true;await prepare("A2:1",false);
 data=await cachesForAudio();assert.equal(Object.keys(data).length,1);assert.equal(Object.values(data)[0].length,catalog.packs["A1:1"].files.length);
 corrupt=false;await prepare("A2:1");data=await cachesForAudio();assert.equal(Object.keys(data).length,1);assert.equal(Object.values(data)[0].length,catalog.packs["A2:1"].files.length);
 await online(false);await nativePlay("A2");await dialogueReading("A2");await assert.rejects(p.evaluate(url=>fetch(url),new URL(first,base).href));
 console.log("PASS failed replacement preserves A1; successful A2 replaces it and plays exact native Noémi offline");
 await ctx.close();
}finally{await browser?.close();await new Promise(r=>server.close(r));}
