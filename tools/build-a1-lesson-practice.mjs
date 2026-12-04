import fs from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=n=>fs.readFileSync(new URL('../'+n,import.meta.url),'utf8');
const env={window:{}};
for(const name of ["data.js","ecl-vocab.js","a1-guided-lessons-next.js",...["13-16","17-20","21-24","25-28","29-32","33-36","37-40","41-44","45-46"].map(x=>"a1-guided-lessons-"+x+".js"),"audio/elevenlabs-pilot.js","audio/a1-piper.js"])runInNewContext(read(name),env);
const w=env.window,s=read('lesson-book.js');
const base=JSON.parse(s.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]).A1;
const sets=Object.keys(w).filter(k=>k.startsWith('TanmuhelyA1')&&w[k].lessons).map(k=>w[k]);
const all=base.concat(...sets.map(x=>x.lessons));
const ck=Object.assign(runInNewContext('('+s.slice(s.indexOf('const checks=')+13,s.indexOf(';\n// The continuation'))+')',{}),...sets.map(x=>x.checks));

const norm=t=>t.normalize("NFC").trim().replace(/\s+/g," ").toLocaleLowerCase("hu-HU"), uniq=(a,key)=>[...new Map(a.map(x=>[key(x),x])).values()];
function make(all,checks,dict,audio){
 return all.map((u,i)=>{
  const ck=checks["A1:"+i], map=new Map();
  for(const row of u.extra||[]){if(row?.length>=4&&row.every(x=>typeof x==='string'&&x.trim()))map.set(norm(row[0]),row);}
  for(const w of u.words){
   const row=u.extra?.find(v=>norm(v[0])===norm(w))||(u.senses?.[w]?[w,...u.senses[w]]:null)||dict.find(v=>norm(v[0])===norm(w));
   if(row?.length>=4&&row.every(x=>typeof x==="string"&&x.trim()))map.set(norm(w),row);
  }
  const vocab=uniq([...map.values()],x=>norm(x[1]));
  const targets={7:'Mikor?',8:'házban',18:'iskolába',20:'alatt',24:'almát',37:'fej',44:'reggel',46:'lakom'};
  const picked=vocab.find(x=>x[0]===targets[i+1])||vocab.find(x=>/^[\p{L} -]+[!?]?$/u.test(x[0])&&x[1].length<65)||vocab[0];
  if(!picked||vocab.length<3)throw Error("vocab "+i);
  const defs=vocab.filter(x=>norm(x[1])!==norm(picked[1])&&!norm(x[1]).includes(norm(picked[1]))&&!norm(picked[1]).includes(norm(x[1]))).slice(0,2).map(x=>x[1]);
  const reg=x=>new RegExp("(^|[^\\p{L}])("+x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+")(?=$|[^\\p{L}])","iu");
  const typedPool=vocab.filter(x=>x[0]!==picked[0]&&/^[\p{L}]+$/u.test(x[0]));
  const override=i===0?['rádió','радио','Ez egy rádió.','Это радио.']:i===7?['kertben','в саду','Anya a kertben van.','Мама в саду.']:i===17?['boltba','в магазин','Péter a boltba megy.','Петер идёт в магазин.']:null;
  const typed=override||typedPool.find(x=>reg(x[0]).test(x[2])&&x[2].length<=86)||typedPool[0]||vocab[1];
  const cloze=reg(typed[0]).test(typed[2])&&typed[2].length<=86;
  const prep=uniq(u.preparation,x=>norm(x[1])).filter(x=>x[0]?.includes("...")!==true&&!x[0].includes("…"));
  const fileOf=x=>audio.eleven[JSON.stringify(["female",x[0]])]||audio.piper[x[0]];
  const preferred=prep.filter(x=>audio.eleven[JSON.stringify(["female",x[0]])]).concat(prep);
  const heard=preferred.find(x=>fileOf(x)&&norm(x[0])!==norm(typed[2])&&x[0].length>=7&&prep.filter(y=>norm(y[1])!==norm(x[1])).length>=2);
  if(!heard)throw Error("audio "+i);
  const neutral=(a,j)=>[a[j],...a.filter((_,k)=>k!==j)];
  const otherPhrases=prep.filter(y=>norm(y[1])!==norm(heard[1])&&!norm(y[1]).includes(norm(heard[1]))&&!norm(heard[1]).includes(norm(y[1]))).slice(0,2);
  if(defs.length!==2||otherPhrases.length!==2)throw Error("choices "+i);
  return {id:i+1,title:u.title,rule:u.grammar.slice(0,3),examples:[picked,typed].map(x=>[x[0],x[1],x[2],x[3]]),model:heard,
   tasks:[
   {type:"word",ask:"Выберите значение венгерского слова.",source:picked[0],options:[picked[1],...defs],feedback:picked[0]+" — "+picked[1]+". "+picked[2]+" — "+picked[3]},
   {type:"rule",ask:ck.q,options:neutral(ck.a,ck.ok),feedback:ck.why},
   {type:"listen",ask:"Послушайте реплику. Что она значит?",source:heard[0],file:fileOf(heard),options:[heard[1],...otherPhrases.map(x=>x[1])],feedback:heard[0]+" — "+heard[1]+" "+(heard[2]||"")},
   {type:"read",ask:u.reading.q,source:u.reading.lines.map(x=>x[0]).join("\n"),options:neutral(u.reading.options,u.reading.answer),feedback:"Ответ по тексту: "+u.reading.options[u.reading.answer],translations:u.reading.lines.map(x=>x[1]).join("\n")},
   {type:"type",ask:cloze?"Введите пропущенное венгерское слово из урока.":"Напишите венгерское слово из словаря этого урока.",source:cloze?typed[2].replace(reg(typed[0]),"$1___"):"",cue:cloze?typed[3]:typed[1],expected:typed[0],feedback:typed[2]+" — "+typed[3]}
  ]};
 });
}

const z=make(all,ck,w.MAGYAR_OROSZ_DATA.A1,{piper:w.TanuloA1Audio,eleven:w.TanuloElevenLabsPilot.clips});
const kinds='word,rule,listen,read,type';
if(z.length!==46||new Set(z.map(u=>u.title)).size!==46)throw Error('Expect 46 distinct textbook lessons.');
for(const [i,u] of z.entries()){
 if(u.id!==i+1||u.tasks.map(t=>t.type).join(',')!==kinds)throw Error('Invalid exercise structure: '+u.id);
 for(const t of u.tasks){
  if(typeof t.ask!=='string'||!t.ask.trim()||typeof t.feedback!=='string'||!t.feedback.trim())throw Error('Missing prompt/feedback: '+u.id);
  if(t.type==='type'&&(!t.expected||!t.cue||t.source&&!t.source.includes('___')))throw Error('Invalid word writing: '+u.id);
  if(t.options&&(t.options.length!==3||!t.options.every(x=>typeof x==='string'&&x.trim())||new Set(t.options.map(norm)).size!==3))throw Error('Invalid response choices: '+u.id);
  if(t.type==='listen'&&!/^audio\/(?:a1-piper|elevenlabs|a1-listening)\/[a-z0-9-]+\.mp3$/.test(t.file))throw Error('Invalid audio source: '+u.id);
 }
}
const target=new URL('../a1-lesson-practice-data.js',import.meta.url);
const content='// Generated from the published A1 curriculum by tools/build-a1-lesson-practice.mjs.\nwindow.TanmuhelyLessonPracticeData = '+JSON.stringify(z,null,2)+';\n';
if(process.argv.includes('--check')){
 if(fs.readFileSync(target,'utf8')!==content)throw Error('The A1 practice data needs rebuilding.');
}else fs.writeFileSync(target,content);
console.log('46 linked lessons, 230 prompts, 46 audio paths and answer keys verified.');
