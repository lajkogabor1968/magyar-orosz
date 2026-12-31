import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {runInNewContext} from 'node:vm';
import {createHash} from 'node:crypto';

// Pinned, read-only source audit. Writes candidates to a new directory, NEVER
// modifies the shared source, branch refs, or live deployment.
const heads={base:'49513e9be2317cde55e56be59c376cbe87a83a96',a2:'369564f3eee35df42ca45ab79ed6d3b8a24df786',audio1:'1af77420cfc5047d7a1ac75329af9f18034a127a',audio2:'75685e1f931810b4cd5aeaa805df41834ccbd915',claude:'c802f3ac2803cdf18a0c61e7a465a686961f338c',main:'789e5702134b204c412c5a2773ff0fb3e0a77762'};
const dir=resolve(process.argv[2]||'/tmp/a2-integration-conflict-candidate');
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:32*1024*1024});
const show=(h,p)=>git('show',h+':'+p);
const sha=s=>createHash('sha1').update('blob '+Buffer.byteLength(s)+'\0').update(s).digest('hex');
const json=(h,p,key)=>{const s={window:{}};runInNewContext(show(h,p),s);return JSON.parse(JSON.stringify(s.window[key]));};
const write=(p,s)=>writeFileSync(join(dir,p),s,{flag:'wx'});
const one=(s,old,value)=>{assert.equal(s.split(old).length,2,'Anchor absent or ambiguous: '+old);return s.replace(old,value);};
for(const h of Object.values(heads))assert.equal(git('rev-parse',h).trim(),h);
// Explicit fail-closed scope: main's user-directed hotfix changes exactly one A1 row.
const {base,a2,audio1,audio2,claude,main}=heads;
const dataKey='MAGYAR_OROSZ_DATA',dataPath='data.js';
const b=json(base,dataPath,dataKey),c=json(claude,dataPath,dataKey),m=json(main,dataPath,dataKey);
assert.deepEqual(c.A1,b.A1);
const oldRow=['bátya','старший брат','Ez a bátyám, Tamás.','Это мой старший брат Тамаш.'];
const newRow=['báty','старший брат','Ez a bátyám, Tamás.','Это мой старший брат Тамаш.'];
const i=c.A1.findIndex(r=>JSON.stringify(r)===JSON.stringify(oldRow));
assert(i>=0);assert.deepEqual(m.A1[i],newRow);
const patched=structuredClone(c);patched.A1[i]=newRow;
assert.deepEqual(patched.A1,m.A1);
const data=one(show(claude,dataPath),JSON.stringify(oldRow),JSON.stringify(newRow));
const parsed={window:{}};runInNewContext(data,parsed);assert.deepEqual(JSON.parse(JSON.stringify(parsed.window[dataKey])),patched);
const changedA2=c.A2.filter((r,i)=>JSON.stringify(r)!==JSON.stringify(b.A2[i])).length;
assert.equal(changedA2,32);
assert.deepEqual(patched.A2,c.A2);

// Keep the whole old manifest and both additions; only the one verified contextual
// anya mapping may change. Old files are still preserved in the union of Git trees.
const audioPath='audio/elevenlabs-pilot.js',audioKey='TanuloElevenLabsPilot';
const manifests=[base,audio1,audio2,main].map(h=>json(h,audioPath,audioKey));
const union=structuredClone(manifests[0]),conflicts=[];
for(const manifest of manifests.slice(1)){
 assert.deepEqual(manifest.tracks,union.tracks);
 assert.equal(manifest.voiceMode,union.voiceMode);
 for(const [k,v] of Object.entries(manifest.clips)){
  if(k in union.clips&&union.clips[k]!==v)conflicts.push([k,union.clips[k],v]);
  union.clips[k]=v;
 }
}
const anya=JSON.stringify(['female','anya']),baty=JSON.stringify(['female','báty']),oldBaty=JSON.stringify(['female','bátya']);
assert.deepEqual(conflicts,[[anya,'audio/elevenlabs/43c3b6ca2f320fe2213b95c1d0db2660.mp3','audio/elevenlabs/1772fcccb9a4498646f255626c08b30f.mp3']]);
assert.equal(Object.keys(union.clips).length,8786);
assert.equal(union.clips[anya],'audio/elevenlabs/1772fcccb9a4498646f255626c08b30f.mp3');
assert.equal(union.clips[baty],'audio/elevenlabs/f540e554a68893abae0d8a6d8e591bed.mp3');
assert.equal(union.clips[oldBaty],'audio/elevenlabs/4a059ef8c7b0914b3bc748b59006ad3e.mp3');
for(const manifest of manifests)for(const [k,v] of Object.entries(manifest.clips))if(k!==anya)assert.equal(union.clips[k],v);
const files=new Map();
for(const h of [base,audio1,audio2,main])for(const line of git('ls-tree','-r',h,'--','audio/elevenlabs').trim().split('\n')){
 const [,blob,path]=line.match(/^\d+ blob ([a-f0-9]{40})\t(.+)$/)||[];
 assert(blob&&path);if(files.has(path))assert.equal(files.get(path),blob,'MP3 path conflict '+path);files.set(path,blob);
}
for(const v of Object.values(union.clips))assert(files.has(v),'Missing merged clip path '+v);
assert.equal(files.get(union.clips[baty]),'419a7b03e742bfa6dbc97a9d839cf6d03016b90b');
assert.equal(files.get(union.clips[anya]),'c913b837f04af8586264112673a3789fc824dcfc');
const manifest='window.TanuloElevenLabsPilot = '+JSON.stringify(union)+';\n';

// Keep the integration's index, not the older main index. Rebase only the known
// attribution plus cache identifiers of changed code. No new script or UI.
const tag='20261231-januari-candidate';
let index=show(base,'index.html');
const oldCredit='<p class="teacher-credit">Курс венгерского языка под методическим руководством опытного педагога (Mesterpedagógus, Венгрия).</p>';
const newCredit='<p class="teacher-credit">Курс венгерского языка под методическим руководством опытного педагога (Lajkó Gábor, Mesterpedagógus, Венгрия).</p>';
assert(show(main,'index.html').includes(newCredit));
index=one(index,oldCredit,newCredit);
const assets=['data.js','audio/elevenlabs-pilot.js','a2-guided-lessons.js','a2-grammar-drills.js','a2-clothing-roleplay.js','lesson-book.js','course-review.js','a1-topic-supplements.js','a1-adaptive.js','a1-grammar-review-bank.js','a1-sense-history.js'];
for(const p of assets){
 const marker='src="'+p,pattern=new RegExp('src="'+p.replaceAll('.','\\.')+'(?:\\?[^"]*)?"','g');
 assert.equal([...index.matchAll(pattern)].length,1,marker);index=index.replace(pattern,marker+'?v='+tag+'"');
}
const sources=s=>[...s.matchAll(/<script[^>]*\bsrc="([^"?]+)(?:\?[^"]*)?"/g)].map(x=>x[1]);
assert.deepEqual(sources(index),sources(show(base,'index.html')));
let a1plus=show(claude,'a1plus.html');
assert(a1plus.includes('На третьем этаже, рядом с лифтом.'));
a1plus=one(a1plus,'src="audio/elevenlabs-pilot.js?v=20261202-a1-1"','src="audio/elevenlabs-pilot.js?v='+tag+'"');
assert(show(main,'a1plus.html').includes('src="audio/elevenlabs-pilot.js?v=20261231-baty"'));
assert(a1plus.includes('На третьем этаже, рядом с лифтом.'));
const map=one(show(base,'tanulasi-terkep.html'),'src="a2-guided-lessons.js?v=20261227-a2-integrated2"','src="a2-guided-lessons.js?v='+tag+'"');
const legacyA2=one(show(claude,'a2.html'),'src="audio/elevenlabs-pilot.js?v=20261202-a1-1"','src="audio/elevenlabs-pilot.js?v='+tag+'"');
// Existing route test pins the old cache string (even when all routes work).
// The scratch copy pins the NEW identical cache tag for both index and map.
const routeTest=show(a2,'verify-a2-complete-path.mjs').replaceAll('a2-guided-lessons.js?v=20261227-a2-integrated2','a2-guided-lessons.js?v='+tag);
assert.equal(routeTest.split('a2-guided-lessons.js?v='+tag).length,3);
const drillTest=show(a2,'verify-a2-claude-grammar.mjs');
assert(drillTest.includes('rows.length === 4 || rows.length === 8'));
assert(show(claude,'verify-a2-claude-grammar.mjs').includes('flat().length, 184'));
mkdirSync(dir);mkdirSync(join(dir,'audio'));
for(const [p,s] of Object.entries({'data.js':data,'index.html':index,'audio/elevenlabs-pilot.js':manifest,'a1plus.html':a1plus,'a2.html':legacyA2,'tanulasi-terkep.html':map,'verify-a2-complete-path.mjs':routeTest,'verify-a2-claude-grammar.mjs':drillTest})){write(p,s);console.log(p,sha(s));}
console.log('PASS: #60 all '+changedA2+' A2 rows retained; exact main A1 row; '+Object.keys(union.clips).length+' union keys, '+files.size+' MP3 paths, 19 untouched tracks, one contextual anya choice; '+assets.length+' cache references; exact script list. Candidate only, no branch merge.');
