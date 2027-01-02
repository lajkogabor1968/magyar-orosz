"use strict";
// Real Chromium service-worker/navigation smoke on a local HTTP fixture.
// Uses the repository's exact service worker and bilingual offline page.
const {chromium}=require("playwright");
const {readFileSync}=require("node:fs");
const path=require("node:path");
const http=require("node:http");
const assert=require("node:assert/strict");
const sw=readFileSync(path.join(__dirname,"../pwa-sw.js"));
const offline=readFileSync(path.join(__dirname,"../pwa-offline.html"));

(async()=>{
  let disconnected=false, browser;
  const server=http.createServer((req,res)=>{
    const pathname=new URL(req.url,"http://127.0.0.1").pathname;
    if(disconnected){res.destroy();return;}
    res.setHeader("Cache-Control","no-store");
    if(pathname==="/course/pwa-sw.js"){
      res.setHeader("Content-Type","application/javascript");
      return res.end(sw);
    }
    res.setHeader("Content-Type","text/html; charset=utf-8");
    if(pathname==="/course/pwa-offline.html")return res.end(offline);
    return res.end("<!doctype html><meta charset=utf-8><title>Test</title><p>fresh fixture page</p>");
  });
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  try{
    browser=await chromium.launch({headless:true,
      ...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),
      args:["--no-sandbox"]});
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,serviceWorkers:"allow"});
    const page=await context.newPage();
    const root="http://127.0.0.1:"+server.address().port;
    const scope=root+"/course/";
    await page.goto(scope+"start.html");
    const keys=await page.evaluate(async()=>{
      const scope=new URL("./",location.href).href;
      const prefix="tanmuhely-pwa-offline-";
      const other=prefix+encodeURIComponent(new URL("../preview/",scope).href)+"-v2";
      const ownOld=prefix+encodeURIComponent(scope)+"-v2";
      const legacy=prefix+"v1-legacy";
      const foreign=await caches.open("unrelated-cache");
      await foreign.put(new URL("pwa-offline.html",scope),new Response(
        "<!doctype html><p>wrong stale page</p>",{headers:{"Content-Type":"text/html"}}));
      await caches.open(ownOld);await caches.open(other);await caches.open(legacy);
      await navigator.serviceWorker.register("./pwa-sw.js",{scope:"./"});
      await navigator.serviceWorker.ready;
      if(!navigator.serviceWorker.controller)await new Promise((resolve,reject)=>{
        const timeout=setTimeout(()=>reject(Error("No controlling service worker")),10000);
        const done=()=>{clearTimeout(timeout);resolve();};
        navigator.serviceWorker.addEventListener("controllerchange",done,{once:true});
        if(navigator.serviceWorker.controller)done();
      });
      return {names:await caches.keys(),other,ownOld,legacy};
    });
    assert.ok(keys.names.includes(keys.other),"other scope's cache must survive");
    assert.ok(keys.names.includes(keys.legacy),"legacy shared cache must survive");
    assert.ok(!keys.names.includes(keys.ownOld),"own obsolete cache must be removed");
    assert.ok(keys.names.some(name=>name.startsWith("tanmuhely-pwa-offline-"+encodeURIComponent(scope)+"-v4-")));
    await page.goto(scope+"napi-magyar.html?level=A1");
    assert.match(await page.locator("body").innerText(),/fresh fixture page/);
    // Browser offline signal plus local server disconnect (ensures the service
    // worker's own fetch cannot succeed even if DevTools only emulates the page).
    disconnected=true;
    await context.setOffline(true);
    await page.goto(scope+"szintfelmero.html",{waitUntil:"domcontentloaded"});
    const text=await page.locator("body").innerText();
    assert.match(text,/Нет подключения к интернету/);
    assert.match(text,/Nincs internetkapcsolat/);
    assert.doesNotMatch(text,/wrong stale page/);
    console.log("Scoped fallback and bilingual offline navigation: PASS (390px viewport)");
    for(const dest of ["billing-account.html?course=A1","paddle-sandbox.html","index.html?_ptxn=local-test","index.html?code=local-test","private-lesson.html"]){
      await assert.rejects(page.goto(scope+dest,{waitUntil:"domcontentloaded",timeout:10000}));
      console.log("No service-worker payment fallback: PASS",dest);
    }
    await context.setOffline(false);disconnected=false;
    await page.goto(scope+"napi-magyar.html?level=A2");
    assert.match(await page.locator("body").innerText(),/fresh fixture page/);
    console.log("Recovery after reconnect: PASS");
    await context.close();
  }finally{
    await browser?.close();
    await new Promise(resolve=>server.close(resolve));
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
