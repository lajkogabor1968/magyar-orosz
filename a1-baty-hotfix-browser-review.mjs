import {chromium} from 'playwright';
import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
const root=path.resolve(process.env.A1_REVIEW_DIR||'.')+path.sep,origin='https://lajkogabor1968.github.io/magyar-orosz/';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE,proxy:process.env.HTTPS_PROXY?{server:new URL(process.env.HTTPS_PROXY).origin}:undefined});
try{await Promise.all([390,820].map(async width=>{
 const c=await browser.newContext({viewport:{width,height:800},serviceWorkers:'block',ignoreHTTPSErrors:true});
 await c.route(origin+'**',async r=>{const rel=decodeURIComponent(new URL(r.request().url()).pathname.slice(new URL(origin).pathname.length))||'index.html',file=path.resolve(root,rel);if(file.startsWith(root)&&fs.existsSync(file)&&fs.statSync(file).isFile()){
  if(rel.endsWith('.mp3')){const b=fs.readFileSync(file),m=r.request().headers().range?.match(/^bytes=(\d+)-(\d*)$/);if(m){const start=Number(m[1]),end=Math.min(m[2]?Number(m[2]):b.length-1,b.length-1);return r.fulfill({status:206,contentType:'audio/mpeg',headers:{'content-range':`bytes ${start}-${end}/${b.length}`,'accept-ranges':'bytes'},body:b.subarray(start,end+1)});}return r.fulfill({contentType:'audio/mpeg',body:b});}return r.fulfill({path:file});}return r.continue();});
 await c.addInitScript(()=>{const Native=window.Audio;window.auditAudio=[];function Observed(...args){const a=new Native(...args);for(const type of ['playing','ended','error'])a.addEventListener(type,()=>window.auditAudio.push({src:String(args[0]),type,time:a.currentTime,duration:a.duration}));return a;}Observed.prototype=Native.prototype;window.Audio=Observed;});
 const p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(origin+'index.html',{waitUntil:'domcontentloaded'});
 const credit=p.locator('.teacher-credit');assert.equal(await credit.textContent(),'Курс венгерского языка под методическим руководством опытного педагога (Lajkó Gábor, Mesterpedagógus, Венгрия).');assert(await credit.isVisible());console.log('CREDIT PASS',width);
 await p.goto(origin+'a1-szokincs-trener.html?mode=route',{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>window.MAGYAR_OROSZ_DATA?.A1?.some(r=>r[0]==='báty'));
 await p.evaluate(()=>{const rows=window.MAGYAR_OROSZ_DATA.A1;const mastered=Object.fromEntries(rows.filter(r=>r[0]!=='báty').map(r=>[JSON.stringify([r[0].normalize('NFC').trim().toLocaleLowerCase('hu-HU'),r[1].normalize('NFC').trim()]),{typedVerified:true,due:Date.now()+864000000}]));localStorage.setItem('magyarorosz.a1-coverage-trainer-senses.v1',JSON.stringify(mastered));});
 await p.reload({waitUntil:'domcontentloaded'});
 console.log('TRAINER',width,await p.locator('#trainer').innerText());
 await p.getByRole('heading',{name:'báty',exact:true}).waitFor({state:'visible'});
 assert.equal(await p.getByRole('heading',{name:'bátya',exact:true}).count(),0);
 const b=p.getByRole('button',{name:'🔊 Слово',exact:true});assert(await b.isVisible());
 await b.click();await p.waitForFunction(()=>window.auditAudio.some(e=>e.src.endsWith('f540e554a68893abae0d8a6d8e591bed.mp3')&&e.type==='playing'));
 await p.waitForFunction(()=>window.auditAudio.some(e=>e.src.endsWith('f540e554a68893abae0d8a6d8e591bed.mp3')&&e.type==='ended'));
 assert.equal(errors.length,0);console.log('BÁTY EXACT NATIVE PLAYBACK PASS',width);
 await c.close();
}));}finally{await browser.close();}
