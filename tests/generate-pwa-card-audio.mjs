import {readFileSync,writeFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import assert from "node:assert/strict";
import {join} from "node:path";
const {chromium}=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,"playwright/index.mjs")):await import("playwright");
const base=process.env.QA_BASE_URL||"http://127.0.0.1:8765/";
const source=readFileSync("lesson-book.js","utf8");
const anchor="window.TanuloWorkbook={";
assert.equal(source.split(anchor).length,2,"workbook access anchor");
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,headless:true,args:["--no-sandbox"]});
try{
 const ctx=await browser.newContext({serviceWorkers:"block"}),p=await ctx.newPage();
 // QA-only read-only introspection of the real, fully assembled free workbook.
 await p.route("**/lesson-book.js?*",r=>r.fulfill({contentType:"application/javascript",body:source.replace(anchor,"window.__qaFreeCards=(level,index)=>rowsFor(index,level).map(({hu,example})=>[hu,example]);"+anchor)}));
 await p.goto(base);await p.waitForFunction(()=>window.__qaFreeCards&&window.TanuloElevenLabsPilot);
 const result=await p.evaluate(()=>{
  const packs={};
  for(const level of ["A1","A2"])for(let i=0;i<46;i++){
   const rows=window.__qaFreeCards(level,i), keys=new Set(),words=new Set(),examples=new Set();
   assertRows(rows);
   function assertRows(r){if(!r.length)throw Error(level+":"+i);}
   for(const [hu,example] of rows)for(const [text,group] of [[hu,words],[example,examples]])if(text){const clean=String(text).normalize("NFC").replace(/\s+/g," ").trim();keys.add(clean);group.add(clean);}
   const files=new Set();let missing=0;
   for(const text of keys){const file=window.TanuloElevenLabsPilot.clips[JSON.stringify(["female",text])];if(file)files.add(file);else missing++;}
   const lacks=group=>[...group].filter(text=>!window.TanuloElevenLabsPilot.clips[JSON.stringify(["female",text])]).length;
   const core=rows.slice(0,10), coreWords=new Set(core.map(([hu])=>hu.normalize("NFC").replace(/\s+/g," ").trim())), coreExamples=new Set(core.map(([,example])=>String(example||"").normalize("NFC").replace(/\s+/g," ").trim()).filter(Boolean));
   packs[level+":"+(i+1)]={count:keys.size,missing,words:words.size,missingWords:lacks(words),examples:examples.size,missingExamples:lacks(examples),coreWords:coreWords.size,missingCoreWords:lacks(coreWords),coreExamples:coreExamples.size,missingCoreExamples:lacks(coreExamples),files:[...files].sort()};
  }
  return packs;
 });
 const tree=execFileSync("git",["ls-tree","-r",process.env.QA_GIT_TREE||"HEAD","audio/elevenlabs"],{encoding:"utf8",maxBuffer:10*1024*1024});
 const blobs=new Map(tree.trim().split("\n").map(line=>{const [meta,path]=line.split("\t");return [path,meta.split(" ")[2]]}));
 const assets={};
 for(const [id,pack] of Object.entries(result)){
  assert(pack.files.length>0&&pack.files.length<=180,id);
  for(const file of pack.files){
   assert.match(file,/^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/);
   const sha=blobs.get(file);assert.match(sha||"",/^[a-f0-9]{40}$/,id+" "+file);assets[file]=sha;
  }
 }
 const data={packs:result,assets:Object.fromEntries(Object.entries(assets).sort(([a],[b])=>a.localeCompare(b)))};
 const text=JSON.stringify(data)+"\n";
 if(process.argv.includes("--write"))writeFileSync("pwa-card-audio.json",text);
 else assert.equal(readFileSync("pwa-card-audio.json","utf8"),text,"Regenerate public card audio packs after course/audio updates");
 console.log("Public free card audio packs",Object.keys(result).length,"unique clips",Object.keys(assets).length,"missing keys",Object.values(result).reduce((a,p)=>a+p.missing,0),"max pack",Math.max(...Object.values(result).map(x=>x.files.length)));
 await ctx.close();
}finally{await browser.close();}
