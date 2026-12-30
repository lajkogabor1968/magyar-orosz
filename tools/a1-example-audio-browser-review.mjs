import {chromium} from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
const folder=path.resolve(process.env.AUDIO_REVIEW_DIR||'.')+path.sep,origin='https://lajkogabor1968.github.io/magyar-orosz/';
const cases=[[1,'Ez egy banán.','audio/elevenlabs/84d0a47631043037dbc1e315a40e45b1.mp3'],[20,'A diák az asztal mellett van.','audio/elevenlabs/f582a087d4a98b4ce49018bff9ddfd0a.mp3'],[46,'Oroszul beszélek.','audio/elevenlabs/f70248f1003a1ec014c806f3a2b83005.mp3']];
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined,args:['--autoplay-policy=no-user-gesture-required']});
const cache=new Map();
try{await Promise.all([390,820].map(async width=>{
const ctx=await browser.newContext({viewport:{width,height:820},serviceWorkers:'block',ignoreHTTPSErrors:true});
await ctx.addInitScript(()=>{window.__played=[];const a=window.Audio;window.Audio=new Proxy(a,{construct(target,args){const player=Reflect.construct(target,args);for(const type of ['playing','ended','error'])player.addEventListener(type,()=>window.__played.push({type,src:player.currentSrc,duration:player.duration}));return player;}})});
await ctx.route(origin+'**',async r=>{
 const rel=decodeURIComponent(new URL(r.request().url()).pathname.replace('/magyar-orosz/',''));
 const f=folder+rel;
 if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({path:f,contentType:rel.endsWith('.html')?'text/html; charset=utf-8':rel.endsWith('.mp3')?'audio/mpeg':'application/javascript; charset=utf-8'});
 if(!['script','stylesheet','image','font'].includes(r.request().resourceType()))return r.continue();
 try{
  const url=r.request().url();if(!cache.has(url))cache.set(url,(async()=>{const res=await r.fetch({timeout:30000,maxRetries:2});if(!res.ok())throw Error('HTTP '+res.status());return{status:res.status(),headers:res.headers(),body:await res.body()}})());return await r.fulfill(await cache.get(url));
 }catch{return r.continue();}
});
const p=await ctx.newPage(),errors=[];p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(String(e)));
for(const [n,hu,clip] of cases){
 await p.goto(origin+'index.html?review=1&level=A1&lesson='+(n-1)+'&section=words',{waitUntil:'domcontentloaded',timeout:60000});
 await p.waitForFunction(n=>document.querySelector('#integratedLessonCounter')?.textContent==='Урок '+n+' из 46',n);
 const row=p.locator('#integratedPhrases .integrated-word').filter({hasText:hu}).first();
 const b=row.getByRole('button',{name:'Прослушать выражение'});
 if(!await b.isVisible()){const details=row.locator('xpath=ancestor::details').first();if(await details.count())await details.locator('summary').first().click();}
 await b.waitFor({state:'visible'});
 const req=p.waitForResponse(r=>r.url().includes(clip)&&r.status()===200);
 await b.click();await req;
 await p.waitForFunction(clip=>window.__played.some(x=>x.type==='ended'&&x.src.endsWith(clip)),clip,{timeout:15000});
 const e=await p.evaluate(clip=>window.__played.filter(x=>x.src.endsWith(clip)),clip);assert(e.some(x=>x.type==='playing'&&x.duration>0.2));assert(!e.some(x=>x.type==='error'));console.log('PASS',width,n,hu,e);
}
assert.deepEqual(errors,[]);await ctx.close();
}));}finally{await browser.close();}
