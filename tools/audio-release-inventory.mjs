import {readFileSync, existsSync, statSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const url=f=>new URL('../'+f,import.meta.url);
const read=f=>readFileSync(url(f),'utf8');
const manifestOnly=process.argv.includes('--manifest-only');
const ctx=vm.createContext({window:{location:{search:''}},console,URLSearchParams});
const scripts=['data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js','a1-topic-supplements.js','a1-guided-lessons-next.js',...['13-16','17-20','21-24','25-28','29-32','33-36','37-40','41-44','45-46'].map(range=>'a1-guided-lessons-'+range+'.js'),'a1-grammar-focus.js','a1-load-guide.js','a2-guided-lessons.js','a2-independent-listening.js','audio/elevenlabs-pilot.js','audio/a1-piper.js','audio/gabor-a1-pilot.js'];
for(const f of scripts)vm.runInContext(read(f),ctx,{filename:f});
const s=read('lesson-book.js');
function segment(source,a,b){const start=source.indexOf(a),end=source.indexOf(b,start);assert.ok(start>=0&&end>start,a);return source.slice(start,end)}
vm.runInContext(segment(s,'const courses=','let writingMisses=')+segment(s,'const checks=','function lessonKey()')+"let level='A1',lessonIndex=0;"+segment(s,'function rows()','// Teacher-authored transfer questions')+segment(s,'const integratedReadingSentencePairs=','function renderReading()')+"window.inventory=Object.fromEntries(['A1','A2'].map(level=>[level,courses[level].map((l,i)=>({l,rows:rowsFor(i,level),translation:level==='A2'?a2DialogueTranslations[i]:dialogueTranslations[l.title]}))]));window.readingPairs=integratedReadingSentencePairs;window.splitDialogue=dialogueStudyPairs;",ctx);
const w=ctx.window, manifest=w.TanuloElevenLabsPilot;
assert.equal(manifest.voiceMode,'female-only');
for(const level of ['A1','A2'])assert.equal(w.inventory[level].length,46);
const normalize=t=>String(t).normalize('NFC').replace(/\s+/g,' ').trim();
const near=t=>normalize(t).toLocaleLowerCase('hu-HU').replace(/[.!?…]+$/u,'');
const female=new Map(),male=new Set(),similar=new Map();
for(const [key,path] of Object.entries(manifest.clips)){
 const [voice,text]=JSON.parse(key);
 if(voice==='female'){
  female.set(text,path);
  const k=near(text);if(!similar.has(k))similar.set(k,[]);similar.get(k).push(text);
 }else if(voice==='male')male.add(text);
}
const items=new Map(),warnings=[];
function add(text,level,lesson,category){
 const key=normalize(text);if(!key)return;
 let item=items.get(key);
 if(!item){item={text:key,uses:[]};items.set(key,item)}
 if(!item.uses.some(u=>u.level===level&&u.lesson===lesson&&u.category===category))item.uses.push({level,lesson,category});
}
for(const level of ['A1','A2'])for(const [i,{l,rows,translation}] of w.inventory[level].entries()){
 const lesson=i+1,seen=new Set();
 assert.ok(rows.length>0,level+':'+lesson+' has cards');if(l.dialogue.length!==translation?.length)warnings.push({level,lesson,title:l.title,dialogue:l.dialogue.length,translations:translation?.length??0});
 for(const [j,row] of rows.entries()){
  const core=j<10?'core':'optional';
  add(row.hu,level,lesson,core+'-word');
  const example=String(row.example||'').trim();
  if(!example||seen.has(example)||example===row.hu||example===row.hu+'.')continue;
  seen.add(example);add(example,level,lesson,core+'-example');
 }
 for(const [hu,ru] of l.preparation||[]){
  for(const [text] of level==='A2'?w.splitDialogue(hu,ru):[[hu,ru]])add(text,level,lesson,'preparation');
 }
 for(const [j,line] of l.dialogue.entries())for(const [text] of w.splitDialogue(line,translation?.[j]))add(text,level,lesson,'dialogue');
 for(const [hu,ru] of l.reading.lines)for(const [text] of Object.hasOwn(w.readingPairs,hu)?w.readingPairs[hu]:[[hu,ru]])add(text,level,lesson,'reading');
 if(level==='A2'){
  const id=i<3?'core-'+(i+1):w.A2Units[i-3].id;
  const listening=w.A2IndependentListening[id];assert.ok(listening?.text,id);
  add(listening.text,level,lesson,'independent-listening');
 }
}
// Intro phrases have a deliberate legacy fallback, but still prioritize matching female recordings.
const intro=segment(s,'function renderFirstPhrases()','const list=el(\'ol\');');
const introItems=vm.runInContext(intro.slice(intro.indexOf('const items=')+12).trim().replace(/;$/,''),ctx);
for(const [hu] of introItems)add(hu,'A1',1,'intro');
const alphabet=vm.runInContext(segment(s,'const alphabet=','const courses=').match(/const alphabet=(\[[\s\S]*?\]);/)[1],ctx);
for(const [hu] of alphabet)add(hu,'A1',1,'alphabet');
// Listening-only A1 module directly uses legacy teacher/Piper tracks rather than strict female lookup.
const a1=read('a1-listening.js');
vm.runInContext(segment(a1,'const lessons =','const $ = id')+'window.listeningLessons=lessons;window.listeningItems=items;',ctx);
const tracks=w.listeningLessons.map((l,i)=>{
 const item=w.listeningItems.find(item=>item.id===l.id);
 for(const q of l.questions)for(const cue of q.cue||[])add(cue,'A1',null,'listening-cue');
 const path=item?.clip?.url||null;
 return {id:l.id,text:item?.clip?.text||null,legacyPath:path,available:!!path,
  fileChecked:!manifestOnly,filePresent:manifestOnly||!path?null:existsSync(url(path))&&statSync(url(path)).size>0,
  exactFemale:item?.clip?.text?female.get(normalize(item.clip.text))||null:null};
});
function validPath(path){return typeof path==='string'&&/^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/.test(path)}
const all=[...items.values()].map(item=>{
 const path=female.get(item.text)||null;
 const valid=validPath(path);
 const exists=manifestOnly||!valid?null:existsSync(url(path))&&statSync(url(path)).size>0;
 const status=!valid?(male.has(item.text)?'male-only':'missing'):exists===false?'file-missing':'mapped';
 const candidates=(similar.get(near(item.text))||[]).filter(t=>t!==item.text);
 const priority=item.uses.some(u=>u.category==='independent-listening'||u.category==='listening-cue')?1:item.uses.some(u=>u.level==='A1'&&(u.lesson<=12||u.lesson===null)&&['core-word','dialogue','intro','alphabet'].includes(u.category))?2:item.uses.some(u=>['core-word','dialogue','preparation','reading','core-example'].includes(u.category))?3:4;
 return {...item,path,status,priority,chars:[...item.text].length,candidates};
});
const sorted=all.filter(x=>x.status!=='mapped').sort((a,b)=>a.priority-b.priority||a.uses[0].level.localeCompare(b.uses[0].level)||((a.uses[0].lesson??0)-(b.uses[0].lesson??0))||a.text.localeCompare(b.text,'hu'));
function summary(list){return {unique:list.length,mapped:list.filter(x=>x.status==='mapped').length,missing:list.filter(x=>x.status!=='mapped').length,missingChars:list.filter(x=>x.status!=='mapped').reduce((n,x)=>n+x.chars,0)}}
const categories={};
for(const level of ['A1','A2'])for(const category of new Set(all.flatMap(x=>x.uses.filter(u=>u.level===level).map(u=>u.category))))categories[level+':'+category]=summary(all.filter(x=>x.uses.some(u=>u.level===level&&u.category===category)));
const priorities=Object.fromEntries([1,2,3,4].map(p=>[p,summary(all.filter(x=>x.priority===p))]));
const anya=all.find(x=>x.text==='anya');
assert.ok(anya);
const releaseGroups=[['independent-listening and A1 cues',u=>['independent-listening','listening-cue'].includes(u.category)],['A1 intro and alphabet',u=>u.level==='A1'&&['intro','alphabet'].includes(u.category)],['A1 core words',u=>u.level==='A1'&&u.category==='core-word'],['A2 core words',u=>u.level==='A2'&&u.category==='core-word'],['A2 dialogue',u=>u.level==='A2'&&u.category==='dialogue']];
const queued=new Set();
const firstBatch=releaseGroups.map(([name,filter])=>{const selected=sorted.filter(x=>!queued.has(x.text)&&x.uses.some(filter));for(const item of selected)queued.add(item.text);return {name,unique:selected.length,chars:selected.reduce((n,x)=>n+x.chars,0),texts:selected.map(x=>x.text)}});
const result={manifestOnly,warnings,firstBatch,manifest:{female:female.size,male:male.size,tracks:Object.keys(manifest.tracks||{}).length},all:summary(all),levels:Object.fromEntries(['A1','A2'].map(level=>[level,summary(all.filter(x=>x.uses.some(u=>u.level===level)))])),categories,priorities,a1Listening:tracks,knownQualityIssue:{text:'anya',path:anya.path,reason:'user reported whisper/low volume; mapped audio not proof of quality'},missing:sorted};
console.log(JSON.stringify(result,null,2));
