"use strict";
const {readFileSync}=require("node:fs");
const path=require("node:path");
const {runInNewContext}=require("node:vm");
const {test}=require("node:test");
const assert=require("node:assert/strict");
const source=readFileSync(path.join(__dirname,"../pwa-sw.js"),"utf8");
const scope="https://course.example.test/course/";
const offline=new URL("pwa-offline.html",scope).href;
const prefix="tanmuhely-pwa-offline-";
const ownOld=prefix+encodeURIComponent(scope)+"-v2";
const other=prefix+encodeURIComponent("https://course.example.test/preview/")+"-v2";

function setup() {
  const handlers=new Map(), buckets=new Map(), writes=[], fetched=[];
  const official=new Response("correct bilingual offline page");
  const cachedUnrelated=new Response("unrelated stale offline page");
  const network=new Response("fresh network response");
  let online=true, claimed=false, skipped=false;
  // Another application/shared preview can retain a cache entry at the same URL.
  buckets.set("unrelated-cache",new Map([[offline,cachedUnrelated]]));
  buckets.set(ownOld,new Map());
  buckets.set(other,new Map());
  buckets.set(prefix+"v1-legacy",new Map());
  const caches={
    open:async name=>{
      if(!buckets.has(name))buckets.set(name,new Map());
      const b=buckets.get(name);
      return {
        add:async request=>{const url=typeof request==="string"?request:request.url;assert.equal(url,offline);b.set(url,official);writes.push(request);},
        match:async url=>b.get(url)
      };
    },
    keys:async()=>[...buckets.keys()],
    delete:async name=>buckets.delete(name),
    match:async (url,options)=>{
      if(options?.cacheName)return buckets.get(options.cacheName)?.get(url);
      for(const b of buckets.values())if(b.has(url))return b.get(url);
      return undefined;
    }
  };
  runInNewContext(source,{
    URL,Request,Response,caches,
    self:{registration:{scope},clients:{claim:async()=>{claimed=true;}},
      skipWaiting:async()=>{skipped=true;},addEventListener:(name,fn)=>handlers.set(name,fn)},
    fetch:async(...args)=>{fetched.push(args);if(!online)throw Error("offline");return network;}
  });
  async function lifecycle(name){
    let promise;
    handlers.get(name)({waitUntil:p=>{promise=p;}});
    assert.ok(promise);await promise;
  }
  async function install(){await lifecycle("install");assert.equal(skipped,true);assert.equal(writes.length,1);}
  async function activate(){await lifecycle("activate");assert.equal(claimed,true);}
  async function navigate(url,method="GET",mode="navigate",headers=new Headers()){
    let promise;
    handlers.get("fetch")({request:{url,method,mode,headers},respondWith:p=>{promise=p;}});
    return promise===undefined?undefined:await promise;
  }
  return {install,activate,navigate,buckets,official,network,writes,fetched,goOffline:()=>{online=false;}};
}
test("offline fallback is retrieved only from this worker's own cache",async()=>{
  const s=setup();await s.install();await s.activate();s.goOffline();
  assert.equal(await s.navigate(scope+"index.html"),s.official);
});
test("activation removes only obsolete caches for this scope",async()=>{
  const s=setup();await s.install();await s.activate();
  assert.equal(s.buckets.has(ownOld),false);
  assert.equal(s.buckets.has(other),true);
  assert.equal(s.buckets.has(prefix+"v1-legacy"),true);
  assert.equal(s.buckets.has("unrelated-cache"),true);
});
test("ordinary online lesson navigates to network, not the offline cache",async()=>{
  const s=setup();await s.install();await s.activate();
  assert.equal(await s.navigate(scope+"napi-magyar.html?level=A2"),s.network);
});
test("billing, checkout, Paddle and transaction-return routes never use offline fallback",async()=>{
  const s=setup();await s.install();await s.activate();s.goOffline();
  for(const name of ["billing-account.html?course=A1","paddle-sandbox.html","checkout.html",
     "payment.html","index.html?_ptxn=local-test"]){
    assert.equal(await s.navigate(scope+name),undefined,name);
  }
  assert.equal(await s.navigate(scope+"index.html","POST"),undefined);
  assert.equal(await s.navigate(scope+"style.css","GET","cors"),undefined);
  assert.equal(await s.navigate("https://course.example.test/other/a1.html"),undefined);
});
test("missing own offline response fails closed instead of returning another cache",async()=>{
  const s=setup();await s.install();await s.activate();
  for(const [name,bucket] of s.buckets)if(name!=="unrelated-cache")bucket.clear();
  s.goOffline();
  assert.equal((await s.navigate(scope+"index.html")).type,"error");
});

test("worker precaches only an anonymous, same-origin offline document",async()=>{
  const s=setup();await s.install();
  assert.equal(s.writes[0].url,offline);
  assert.equal(s.writes[0].credentials,"omit");
  assert.equal(s.writes[0].cache,"reload");
  assert.equal(s.writes[0].redirect,"error");
});
test("public routes from the sandbox allowlist stay network-only when online",async()=>{
  const s=setup();await s.install();await s.activate();
  for(const name of ["","index.html","szintfelmero.html","napi-magyar.html?level=A1","napi-magyar.html?level=A2"]){
    assert.equal(await s.navigate(scope+name),s.network,name);
    assert.equal(s.fetched.at(-1)[1]?.cache,"no-store");
  }
});
test("unknown routes, auth callbacks, unexpected parameters and auth headers bypass worker",async()=>{
  const s=setup();await s.install();await s.activate();s.goOffline();
  for(const name of ["private-lesson.html","index.html?code=local-test",
    "napi-magyar.html?level=A1&level=A2","napi-magyar.html?level=unexpected","index.html?course=A1"]){
    assert.equal(await s.navigate(scope+name),undefined,name);
  }
  assert.equal(await s.navigate(scope+"index.html","GET","navigate",new Headers({Authorization:"Bearer local-test"})),undefined);
});

test("selected pinned audio is cache-first with deterministic full and range metadata; other clips remain network-only",async()=>{
 const s=setup();await s.install();await s.activate();
 const shell=[...s.buckets.keys()].find(k=>k.startsWith(prefix+encodeURIComponent(scope)+"-v4-"));
 assert.ok(shell);const cache=s.buckets.get(shell),a=scope+"audio/elevenlabs/"+"a".repeat(32)+".mp3",b=scope+"audio/elevenlabs/"+"b".repeat(32)+".mp3";
 const bytes=Uint8Array.from([1,2,3,4,5,6]);
 const seed=()=>{
  cache.set(scope+"pwa-card-audio.json",new Response(JSON.stringify({packs:{"A1:1":{files:[a.slice(scope.length)]}}})));
  cache.set(scope+".pwa-card-audio-selected",new Response("A1:1"));
  s.buckets.set(shell+"-cards-A1-1",new Map([[a,new Response(bytes)]]));
 };
 seed();const before=s.fetched.length;
 const full=await s.navigate(a,"GET","no-cors");
 assert.equal(full.status,200);assert.equal(full.headers.get("content-type"),"audio/mpeg");assert.equal(full.headers.get("content-length"),"6");assert.equal(full.headers.get("accept-ranges"),"bytes");assert.deepEqual(new Uint8Array(await full.arrayBuffer()),bytes);assert.equal(s.fetched.length,before);
 seed();const part=await s.navigate(a,"GET","no-cors",new Headers({Range:"bytes=1-3"}));
 assert.equal(part.status,206);assert.equal(part.headers.get("content-range"),"bytes 1-3/6");assert.deepEqual(new Uint8Array(await part.arrayBuffer()),bytes.slice(1,4));assert.equal(s.fetched.length,before);
 seed();const invalid=await s.navigate(a,"GET","no-cors",new Headers({Range:"bytes=9-"}));assert.equal(invalid.status,416);assert.equal(invalid.headers.get("content-range"),"bytes */6");assert.equal(s.fetched.length,before);
 seed();assert.equal(await s.navigate(b,"GET","no-cors"),s.network);assert.equal(s.fetched.length,before+1);
 s.goOffline();seed();assert.equal((await s.navigate(b,"GET","no-cors")).type,"error");
});
