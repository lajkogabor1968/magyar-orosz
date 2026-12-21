import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8');
const ctx=vm.createContext({window:{},console});
const scripts=['data.js','ecl-vocab.js','quizlet-reviewed.js','quizlet-reviewed-2.js','quizlet-reviewed-3.js','quizlet-lesson-links.js','a1a2-tankonyvi-kiegeszites.js','a1-topic-supplements.js','a1-guided-lessons-next.js',...['13-16','17-20','21-24','25-28','29-32','33-36','37-40','41-44','45-46'].map(range=>'a1-guided-lessons-'+range+'.js'),'a1-grammar-focus.js','a1-load-guide.js'];
for(const f of scripts)vm.runInContext(read(f),ctx,{filename:f});
const s=read('lesson-book.js');
function segment(a,b){const start=s.indexOf(a),end=s.indexOf(b,start);assert.ok(start>=0&&end>start,a);return s.slice(start,end)}
vm.runInContext(segment('const courses=','let writingMisses=')+segment('const checks=','function lessonKey()')+"let level='A1',lessonIndex=0;"+segment('function rows()','// Teacher-authored transfer questions')+"window.audit=courses.A1.map((l,i)=>({l,rows:rowsFor(i,'A1'),check:checks['A1:'+i]||checks[l.title],translation:dialogueTranslations[l.title]}));window.auditPrior=priorA1Cards;",ctx);
const units=ctx.window.audit,focus=ctx.window.TanmuhelyA1GrammarFocus,guide=ctx.window.TanmuhelyA1LoadGuide;
assert.equal(units.length,46);assert.equal(focus.length,46);
const high=[],headwordHigh=[];let maxOptional=0;
for(const [i,{l,rows,check,translation}] of units.entries()){
 const label='A1:'+i;
 assert.ok(rows.length>=10&&rows.every(r=>['hu','ru','example','translation'].every(k=>typeof r[k]==='string'&&r[k].trim())),label+' cards');
 assert.ok(l.grammar.length>=3&&focus[i].trim().length>20,label+' grammar');
 assert.ok(l.dialogue.length===translation.length&&translation.every(x=>typeof x==='string'&&x.trim()),label+' dialogue');
 assert.ok(l.reading.lines.length>0&&l.reading.options[l.reading.answer],label+' reading');
 assert.ok(check.q&&check.a[check.ok]&&check.why,label+' check');
 const info=guide.describe(units.map(u=>u.l),i,rows,10,{},ctx.window.auditPrior(i));
 assert.equal(info.core,10);assert.equal(info.newCore+info.newSense+info.earlier+info.verified,10);
 assert.equal(info.highLoad,info.newCore+info.newSense>8);if(info.newCore>8)headwordHigh.push(i+1);assert.equal(info.blocks.length,2);for(const block of info.blocks){const targets=guide.checkpointTargets(info,block.first,block.last);assert.equal(new Set(targets).size,2);assert.ok(targets.every(x=>x>=block.first&&x<block.last));}
 if(info.highLoad)high.push(i+1);maxOptional=Math.max(maxOptional,info.optional);
 console.log(label+' '+l.title+' | new core '+info.newCore+' / 10 | changed translation '+info.newSense+' | optional '+info.optional);
}
for(const [i,word,example] of [[1,"én","Én jól vagyok."],[1,"nem","Nem, köszönöm."],[1,"ő","Ő tanár."],[2,"testvér","Ő a testvérem."],[3,"asztal","A kulcs az asztalon van."],[3,"kanapé","Ez egy kanapé."],[4,"víz","Vizet kérek."],[4,"sajt","Sajtot kérek."],[4,"tej","Tejet iszom."]])assert.equal(units[i].rows.find(r=>r.hu===word)?.example,example,'A1:'+i+' aligned example '+word);
for(const [i,word,example,translation] of [[6,"ma","Mit csinálsz ma?","Что ты делаешь сегодня?"],[6,"anya","Hol van anya?","Где мама?"],[6,"apa","Hol van apa?","Где папа?"],[6,"iskola","Hol van az iskola?","Где школа?"],[6,"bolt","Hol van a bolt?","Где магазин?"],[6,"park","Hol van a park?","Где парк?"],[6,"lakik","Hol laksz?","Где ты живёшь?"],[6,"tanul","Mikor tanulsz?","Когда ты учишься?"],[6,"olvas","Este olvasok.","Вечером я читаю."],[7,"ház","Anna a házban van.","Анна в доме."],[7,"lakás","Péter a lakásban van.","Петер в квартире."],[7,"szoba","A kulcs a szobában van.","Ключ в комнате."],[7,"iskola","A fiú az iskolában van.","Мальчик в школе."],[7,"bolt","Apa a boltban van.","Папа в магазине."],[7,"park","A gyerek a parkban van.","Ребёнок в парке."],[7,"kert","Anya a kertben van.","Мама в саду."],[7,"tanul","Az iskolában tanulok.","Я учусь в школе."],[7,"dolgozik","Apa a boltban dolgozik.","Папа работает в магазине."],[8,"utca","Ez egy utca.","Это улица."],[8,"város","Ez egy város.","Это город."],[8,"diák","Anna diák.","Анна — ученица / студентка."],[8,"tanár","Tanár vagyok.","Я учитель / учительница."],[8,"én","Én diák vagyok.","Я ученик / ученица, студент / студентка."],[8,"te","Te hol laksz?","А ты где живёшь?"],[9,"magyar","Magyarul beszélek.","Я говорю по-венгерски."],[9,"angol","Angolul beszélek.","Я говорю по-английски."],[9,"francia","Franciául beszélek.","Я говорю по-французски."],[9,"német","Péter németül beszél.","Петер говорит по-немецки."],[11,"húsz","Húsz diák van itt.","Здесь двадцать учеников."]]){
 const row=units[i].rows.find(r=>r.hu===word);assert.equal(row?.example,example,'A1:'+i+' aligned example '+word);assert.equal(row?.translation,translation,'A1:'+i+' aligned translation '+word);
}
assert.equal(headwordHigh.length,24);assert.equal(maxOptional,46);
console.log('PASS 46 lessons; high new-core lessons:',high.join(', '),'headwords only:',headwordHigh.length,'max optional:',maxOptional);
