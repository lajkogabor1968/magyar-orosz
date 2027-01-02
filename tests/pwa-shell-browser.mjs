import assert from "node:assert/strict";
import {createServer} from "node:http";
import {readFileSync} from "node:fs";
import {resolve, extname, join} from "node:path";
import {qaEngine,qaLaunch,qaEngineName} from "./browser-engine.mjs";
const root=resolve("."), sw=readFileSync("pwa-sw.js","utf8");
const manifest=JSON.parse(sw.match(/const SHELL_ASSETS = (\[[\s\S]*?\]);/)[1]);
const build=sw.match(/const SHELL_BUILD = "([^"]+)"/)[1];
let disconnected=false, badAsset=false, updated=false, browser;
const mime={".html":"text/html; charset=utf-8",".js":"application/javascript",".css":"text/css",".webmanifest":"application/manifest+json",".png":"image/png",".webp":"image/webp"};
const server=createServer((req,res)=>{
 if(disconnected){res.destroy();return;}
 const url=new URL(req.url,"http://127.0.0.1");
 if(!url.pathname.startsWith("/course/")){res.writeHead(404);res.end();return;}
 const file=resolve(root,url.pathname.slice(8)||"index.html");
 if(!file.startsWith(root+"/")){res.writeHead(403);res.end();return;}
 try{
  let body=readFileSync(file);
  if(file===root+"/pwa-sw.js"&&updated)body=sw.replace('const SHELL_BUILD = "'+build+'"','const SHELL_BUILD = "'+build+'-next"');
  if(badAsset&&file===root+"/style.css")body=Buffer.from("/* wrong version */");
  res.writeHead(200,{"Content-Type":mime[extname(file)]||"application/octet-stream","Cache-Control":"no-store","Connection":"close","Content-Length":String(body.length)});res.end(body);
 }catch{res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port+"/course/";
const route="magyarorosz.lesson-route.v1", cp="magyarorosz.lesson-checkpoint.v1";
try{
 browser=await qaEngine.launch(qaLaunch);
 const ctx=await browser.newContext({viewport:{width:390,height:844},...(qaEngineName==="firefox"?{}:{isMobile:true,hasTouch:true}),serviceWorkers:"allow"});
 const p=await ctx.newPage();
 console.log("Offline test mode:",qaEngineName==="webkit"?"server connection destroyed (WebKit DevTools offline nav caveat)":"server disconnect + browser offline emulation");
 const online=async value=>{
  disconnected=!value;if(qaEngineName!=="webkit")await ctx.setOffline(!value);
  if(value){
   server.closeIdleConnections();
   // Verify the fixture is actually reachable again, rather than racing
   // a destroyed keep-alive connection on the first new navigation.
   const ready=await fetch(base+"?qa-heartbeat=1",{cache:"no-store"});
   assert.equal(ready.status,200);await ready.arrayBuffer();
  }
 };
 await p.goto(base);
 const btn=p.locator("#tanmuhelyOfflinePrepare"), status=p.locator("#tanmuhelyOfflineStatus");
 await p.waitForFunction(()=>navigator.serviceWorker.controller);
 await p.waitForFunction(()=>!document.querySelector("#tanmuhelyOfflinePrepare").disabled);
 const settings=async()=>{if(!await btn.isVisible()){await p.locator(".workshop-nav-more").click();await p.locator("#workshop-nav-settings").click();}await btn.waitFor({state:"visible"});};
 const cacheInfo=()=>p.evaluate(async()=>{
  const keys=await caches.keys(), name=keys.find(k=>k.startsWith("tanmuhely-pwa-offline-"+encodeURIComponent(new URL("./",location.href).href)+"-v4-"));
  const c=await caches.open(name);return {keys,name,urls:(await c.keys()).map(x=>x.url)};
 });
 assert.equal((await cacheInfo()).urls.length,1,"opt-in not automatic");
 // Existing eligible A1 bookmark: the guided route is deliberately
 // reachable after reconnect, rather than bypassing a locked lesson.
 await p.evaluate(k=>localStorage.setItem(k,JSON.stringify({migratedFirstUnit20261121:true,A1:{lessonIndex:1,step:0},a1LessonStages:{1:0},guidedPath:{A1:{frontier:1}}})),route);
 await online(false);await p.goto(base+"?level=A1&a1lesson=2&guided=1");
 assert.match(await p.locator("body").innerText(),/Нет подключения к интернету/);
 await online(true);
 // The real cold-offline page offers a retry button, which must recover
 // the saved public route when the connection has returned.
 await p.getByRole("button",{name:"Повторить / Újra"}).click();
 await p.locator("#integratedLessonCounter").waitFor({state:"visible",timeout:30000});
 assert.equal(await p.locator("#integratedLessonCounter").textContent(),"Урок 2 из 46");
 console.log("PASS cold offline retry recovers actual requested lesson on reconnect");
 await p.goto(base);await p.waitForFunction(()=>!document.querySelector("#tanmuhelyOfflinePrepare").disabled);
 await settings();badAsset=true;await btn.click();await p.waitForFunction(()=>document.querySelector("#tanmuhelyOfflineStatus").textContent.includes("Не удалось"),{},{timeout:60000});
 assert.equal((await cacheInfo()).urls.length,1,"failed download leaves only fallback");
 console.log("PASS cold offline fallback; corrupted asset rejected, no false readiness");
 badAsset=false;await btn.click();await p.waitForFunction(()=>document.querySelector("#tanmuhelyOfflineStatus").textContent.startsWith("Готово"),{},{timeout:180000});
 let info=await cacheInfo();
 assert.equal(info.urls.length,manifest.length+2);
 assert.ok(info.urls.every(u=>!/(billing|premium|checkout|paddle|\.mp3|auth)/i.test(u)));
 for(const [asset] of manifest)assert.ok(info.urls.includes(new URL(asset,base).href),asset);
 console.log("PASS opted-in exact anonymous public shell",manifest.length,"assets; no private or MP3 URLs");
 await p.evaluate(({route,cp})=>{
  localStorage.setItem(route,JSON.stringify({migratedFirstUnit20261121:true,A1:{lessonIndex:1,step:2},a1LessonStages:{1:2},A2:{lessonIndex:2,step:3},a2LessonStages:{2:3},completed:{"A1:0":{score:10,max:10,bestScore:10,bestMax:10,attempts:1}}}));
  localStorage.setItem(cp,JSON.stringify({"A1:1":{flipped:[0,1,2],written:[0],grammar:true,dialogue:true,sentence:"Régi."},"A2:2":{flipped:[0,1,2],written:[0],grammar:true,dialogue:true,sentence:"Régi A2."}}));
 },{route,cp});
 await online(false);
 await p.goto(base+"?level=A1&a1lesson=2&guided=1");await p.locator("#integratedLessonCounter").waitFor({state:"visible"});
 assert.equal(await p.locator("#integratedLessonCounter").textContent(),"Урок 2 из 46");
 assert.match(await p.locator("#integratedRouteProgress").textContent(),/Этап 3 из 6/);
 await p.goto(base+"index.html?level=A2&lesson=3");await p.locator("#integratedWritingInput").waitFor({state:"visible"});
 assert.equal(await p.locator("#integratedLessonCounter").textContent(),"Урок 3 из 46");
 await p.locator("#integratedWritingNext").click();
 const prompt=await p.locator("#integratedWritingPrompt").textContent();
 await p.locator("#integratedWritingInput").fill("Offline próba");
 await p.reload();await p.locator("#integratedWritingInput").waitFor({state:"visible"});
 assert.equal(await p.locator("#integratedWritingPrompt").textContent(),prompt);
 assert.equal(await p.locator("#integratedWritingInput").inputValue(),"Offline próba");
 assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).completed["A1:0"].bestScore,route),10);
 console.log("PASS real A1/A2 offline route + actual spelling task, exact reload and prior result");
 for (const dest of ["billing-account.html?course=A1","paddle-sandbox.html","index.html?_ptxn=local","index.html?code=local","index.html?level=A2&lesson=3&token=no","index.html?level=A1&level=A2","index.html?level=B1","index.html?account-study=1&level=A1&a1lesson=1","index.html?level=A2&lesson=47"]){
  await assert.rejects(p.goto(base+dest,{waitUntil:"domcontentloaded",timeout:10000}),dest);
 }
 console.log("PASS online-only account, arbitrary/auth/payment query and out-of-scope course links fail closed");
 await online(true);await p.goto(base);await p.waitForFunction(()=>navigator.serviceWorker.controller);
 const old=info.name;
 await p.evaluate(()=>caches.open("unrelated-pwa-fixture"));
 updated=true;
 await p.evaluate(async()=>{const reg=await navigator.serviceWorker.ready;await reg.update()});
 let activated=false;
 for(let i=0;i<80;i++){
  const result=await p.evaluate(()=>new Promise(resolve=>{
    const channel=new MessageChannel(),timer=setTimeout(()=>resolve(null),500);
    channel.port1.onmessage=e=>{clearTimeout(timer);channel.port1.close();resolve(e.data)};
    navigator.serviceWorker.controller?.postMessage({type:"shell-status"},[channel.port2]);
  }));
  const names=await p.evaluate(()=>caches.keys());
  if(result?.build===build+"-next"&&!names.includes(old)){activated=true;break;}
  await new Promise(resolve=>setTimeout(resolve,250));
 }
 assert(activated,"new controller must be active and old cache removed");
 info=await cacheInfo();assert.ok(info.name!==old);assert.equal(info.urls.length,1);assert.ok(info.keys.includes("unrelated-pwa-fixture"));
 assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).completed["A1:0"].bestScore,route),10);
 await p.reload();await p.waitForFunction(()=>!document.querySelector("#tanmuhelyOfflinePrepare").disabled);
 await p.waitForFunction(()=>document.querySelector("#tanmuhelyOfflineStatus").textContent.includes("Подготовьте"));
 await settings();await btn.click();await p.waitForFunction(()=>document.querySelector("#tanmuhelyOfflineStatus").textContent.startsWith("Готово"),{},{timeout:180000});
 await online(false);await p.goto(base+"?level=A2&lesson=3");await p.locator("#integratedWritingInput").waitFor({state:"visible"});
 assert.equal(await p.locator("#integratedWritingInput").inputValue(),"Offline próba");
 console.log("PASS new worker invalidates only previous scoped assets; reprepare, offline exact progress remains");
 await ctx.close();
}finally{await browser?.close();await new Promise(r=>server.close(r));}
