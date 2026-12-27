import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const env={window:{}};
for(const name of ['data.js','ecl-vocab.js'])runInNewContext(read(name),env);
const base=JSON.parse(JSON.stringify(env.window.MAGYAR_OROSZ_DATA.A2));
assert.equal(base.length,1200,'Declared A2 base dictionary changed; review scope');
for(const name of ['quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js',process.env.A2_VOCAB_SOURCE||'a2-guided-lessons.js','a2-independent-listening.js'])runInNewContext(read(name),env);
const db=env.window.MAGYAR_OROSZ_DATA,book=read('lesson-book.js');
const courses=JSON.parse(book.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/)[1]);
env.window.TanmuhelyLinkQuizletLessons(courses);env.window.TanmuhelyEnrichA1A2(courses);
const {A2Units:units,A2ContextPhrases:phrases,A2IndependentReading:independent,A2IndependentListening:listening}=env.window;
courses.A2.push(...units.map(u=>u.lesson));assert.equal(courses.A2.length,46);
const rowSource=book.match(/function rowsFor\(lessonIndex,level\)\{[\s\S]*?\nreturn result\}/)?.[0];
assert.ok(rowSource,'Runtime card renderer changed; review manually');
const rowsFor=runInNewContext(rowSource+';rowsFor',{window:env.window,courses});
const norm=s=>String(s||'').normalize('NFC').toLocaleLowerCase('hu-HU').trim().replace(/\s+/gu,' ');
const tokens=s=>norm(s).match(/[\p{L}\p{M}\p{N}]+/gu)||[];
const inText=(label,text)=>{const a=tokens(label),b=tokens(text);return a.length>0&&b.some((_,i)=>a.every((t,j)=>t===b[i+j]))};
const ids=courses.A2.map((_,i)=>i<3?'core-'+(i+1):units[i-3].id);
function material(l,i){
 const id=ids[i],rows=rowsFor(i,'A2'),required=rows.slice(0,10),optional=rows.slice(10);
 const active=[...(l.grammarTable||[]).map(r=>r[0]),phrases?.[id]?.[0],...l.composition[2].split(/\s+\/\s+/)];
 const context=[...active,...l.dialogue,...l.reading.lines.map(r=>r[0]),...(l.preparation||[]).map(r=>r[0]),...rows.map(r=>r.example),...(independent?.[id]?.lines||[]).map(r=>r[0])];
 return {rows,required,optional,active,context,listen:listening?.[id]?.text};
}
const materials=courses.A2.map(material);
const byEntry=db.A2.map((r,i)=>{
 const head=norm(r[0]),sense=norm(r[1]),required=[],optional=[],exactSense=[],active=[],context=[],listeningText=[];
 for(const [j,l] of materials.entries()){
  if(l.required.some(x=>norm(x.hu)===head))required.push(j+1);
  if(l.optional.some(x=>norm(x.hu)===head))optional.push(j+1);
  if(l.rows.some(x=>norm(x.hu)===head&&norm(x.ru)===sense))exactSense.push(j+1);
  if(l.active.some(t=>inText(head,t)))active.push(j+1);
  if(l.context.some(t=>inText(head,t)))context.push(j+1);
  if(inText(head,l.listen))listeningText.push(j+1);
 }
 return {index:i,head:r[0],meaning:r[1],required,optional,exactSense,active,context,listeningText};
});
function counts(entries){
 const count=f=>entries.filter(f).length;
 return {rows:entries.length,distinctHeads:new Set(entries.map(r=>norm(r.head))).size,requiredHead:count(r=>r.required.length),optionalHead:count(r=>r.optional.length),anyCardHead:count(r=>r.required.length||r.optional.length),exactCardSense:count(r=>r.exactSense.length),activeExactHead:count(r=>r.active.length),contextExactHead:count(r=>r.context.length),listeningTextExactHead:count(r=>r.listeningText.length),cardOrContext:count(r=>r.required.length||r.optional.length||r.context.length),noExactRouteEvidence:count(r=>!r.required.length&&!r.optional.length&&!r.context.length)};
}
const report={base:counts(byEntry.slice(0,1200)),runtime:counts(byEntry),requiredCards:materials.reduce((a,m)=>a+m.required.length,0),optionalCards:materials.reduce((a,m)=>a+m.optional.length,0)};


// Hand-reviewed inflections must have a concrete production model AND a reading
// occurrence, with the original dictionary row preserved. Not inferred lemmatization.
const reviewed=[
 [24,956,'közös program','közös program','közös programot'],
 [24,1195,'attól függ','attól függ','attól függ'],
 [24,990,'elhalasztja a kirándulást','elhalasztja a kirándulást','elhalasztja a kirándulást'],
 [24,989,'kulturális program','kulturális programot','kulturális program'],
 [25,1087,'késés miatt','késés miatt','késés miatt'],
 [25,1083,'átszállási idő','átszállási idő','átszállási idő'],
 [25,1082,'csatlakozás','csatlakozás','csatlakozást'],
 [25,1095,'visszaútra jegyet vesz','visszaútra is jegyet kell vennünk','visszaútra is jegyet kell venniük'],
 [26,1127,'álláshirdetés','álláshirdetés','álláshirdetés'],
 [26,1130,'munkatapasztalat','munkatapasztalatom','munkatapasztalata'],
 [26,1133,'részmunkaidő','részmunkaidőben','részmunkaidőben'],
 [26,1128,'önéletrajzot küld','önéletrajzot küldök','önéletrajzot küld'],
 [27,873,'unoka','unokáim','unokái'],
 [27,874,'unokatestvér','unokatestvéreim','unokatestvére'],
 [27,183,'esküvő','esküvőn','esküvő'],
 [27,223,'fénykép','fényképeim','fényképeket'],
 [28,1187,'útközben','útközben','útközben'],
 [28,1188,'váratlanul','váratlanul','váratlanul'],
 [28,1186,'időben odaér','időben odaértünk','időben odaértek'],
 [28,1189,'mindenképpen','mindenképpen','mindenképpen']
];
if(!process.env.A2_VOCAB_SOURCE)for(const [n,i,head,model,reading] of reviewed){
 assert.equal(base[i][0],head,'Stable dictionary index');
 assert(courses.A2[n-1].grammarTable.some(r=>inText(model,r[0])),head+' productive model');
 assert(independent[ids[n-1]].lines.some(r=>inText(reading,r[0])),head+' reading reuse');
 byEntry[i].reviewed={lesson:n,productiveForm:model,readingForm:reading};
}
assert.equal(new Set(reviewed.map(r=>r[1])).size,20);
if(!process.env.A2_VOCAB_SOURCE)console.error('PASS: 20 explicitly reviewed dictionary entries in productive models + independent reading (including inflections).');

if(!process.env.A2_VOCAB_SOURCE){
 report.base.reviewedEntries=20;
 report.base.cardContextOrReviewed=byEntry.slice(0,1200).filter(r=>r.required.length||r.optional.length||r.context.length||r.reviewed).length;
 report.base.activeExactOrReviewed=byEntry.slice(0,1200).filter(r=>r.active.length||r.reviewed).length;
}
if(process.argv.includes('--json'))console.log(JSON.stringify({report,entries:byEntry},null,2));
else console.log(JSON.stringify(report,null,2));
