/* Local-only transfer for registered study records; account session and Premium journals are excluded. */
(()=>{
'use strict';
const status=document.getElementById('progressBackupStatus');
const file=document.getElementById('progressBackupFile');
const download=document.getElementById('progressBackupDownload');
if(!status||!file||!download)return;
const show=msg=>{status.textContent=msg;};
const preview=document.getElementById('progressBackupPreview');
const previewText=document.getElementById('progressBackupPreviewText');
const approve=document.getElementById('progressBackupApprove');
const cancel=document.getElementById('progressBackupCancel');
let pending=null;
function closePreview(){pending=null;if(preview)preview.hidden=true;}
approve?.addEventListener('click',()=>{const apply=pending;closePreview();apply?.();});
cancel?.addEventListener('click',()=>{closePreview();show('Восстановление отменено. Данные не изменились.');});
const MAX=2*1024*1024,LIMIT=150;
const annaScoreKey='magyarorosz.a1-anna-dialogues.v1',annaReviewKey='magyarorosz.a1-anna-dialogues.review.v2',annaLegacyKey='magyarorosz.a1-anna-dialogues.review.v1';
const studyKeys=new Set([
 annaScoreKey,annaReviewKey,
 'magyarorosz.v1','magyarorosz.zero-start.v1','magyarorosz.coach.v1',
 'magyarorosz.lesson-route.v1','magyarorosz.lesson-checkpoint.v1','magyarorosz.lesson-game-best.v1',
 'magyarorosz.lesson-quiz.v1','magyarorosz.lesson-reviewed-errors.v1','magyarorosz.lesson-spelling-errors.v1',
 'magyarorosz.lesson-writing.v1','magyarorosz.mini-compositions.v1','magyarorosz.spoken-practice.v1',
 'magyarorosz.level-exams.v1','magyarorosz.a1-achievements.v1','magyarorosz.a1-complex-exam.v1',
 'magyarorosz.a1-composition-checklist.v1','magyarorosz.a1-conversations.v1',
 'magyarorosz.a1-coverage-trainer-senses.v1','magyarorosz.a1-coverage-trainer.v1',
 'magyarorosz.a1-five-skills-exam.v1','magyarorosz.a1-game-context.v1','magyarorosz.a1-grammar-journal.v1',
 'magyarorosz.a1-lesson-practice.v1','magyarorosz.a1-listening.v1','magyarorosz.a1-sentence-recall.v1',
 'magyarorosz.a1-skill-review.v1','magyarorosz.a1-vocab-mistakes.v1','magyar-orosz.kontrasztiv.v1',
 'magyarorosz.case-trainer.v1','magyarorosz.possessive-trainer.v1',
 'magyarorosz.conjugation-trainer.v1','magyarorosz.past-tense-trainer.v1',
 'tm:habit:1:guest','hu-ru-a1-daily-speaking-v1','hu-ru-a2-headings-v1','hu-ru-a2-reading-v1','hu-ru-ecl-progress'
]);
const familyKey='tanmuhely-a1-youtube-csalad-v1';
// The exact same directional merge is also used for authenticated score sync.
const core=globalThis.TanmuhelyLessonProgress;
if(!core){show('Не удалось загрузить обработчик переноса. Обновите страницу.');return;}
const {routeKey,gameKey,lessonMaps,lessonImportPlan}=core;

const scoreKey=k=>/^hu-ru-b[12]-dialogues-v1$/.test(k);
const positionKey=k=>/^hu-ru-b[12]-practice-position\.v1$/.test(k);
const object=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const known=k=>k===familyKey||studyKeys.has(k)||scoreKey(k)||positionKey(k)||k==='magyarorosz.ui.language'
 ||/^magyarorosz\.[ab][12]-daily-mission\.v1$/.test(k)||/^magyarorosz\.a1-optional-recall\.v1:(?:[0-9]|[1-3][0-9]|4[0-5])$/.test(k)
 ||/^hu-ru-route-map-v1:(?:A2|B1|B2)$/.test(k)||/^napi-hu-v1-[AB][12]$/.test(k);
const scoreEntry=(key,v)=>/^[0-9]$/.test(key)&&object(v)&&Number.isInteger(v.score)&&v.score>=0&&v.score<=5;
const normalizedScores=(record)=>{
 if(!object(record)||Object.entries(record).some(([k,v])=>!scoreEntry(k,v)))throw Error('scores');
 return Object.fromEntries(Object.entries(record).map(([k,v])=>[k,{
  score:v.score,...(typeof v.date==='string'&&v.date.length<=32&&Number.isFinite(Date.parse(v.date))?{date:v.date}:{})
 }]));
};
// The Család v1 record has five topics, five questions per topic and five words per batch.
const familyBatches=[2,3,3,3,3];
const integerWithin=(v,n)=>Number.isInteger(v)&&v>=0&&v<n;
function familyFlags(record){
 if(!object(record)||Object.entries(record).some(([k,v])=>!/^[0-4]$/.test(k)||typeof v!=='boolean'))throw Error('family flags');
 return record;
}
function normalizedFamily(record){
 if(!object(record)||!integerWithin(record.unit,familyBatches.length)||
    !Array.isArray(record.states)||record.states.length!==familyBatches.length)throw Error('family topics');
 return {unit:record.unit,states:record.states.map((t,i)=>{
  if(!object(t)||!integerWithin(t.stage,6)||!integerWithin(t.chunk,familyBatches[i])||
     !integerWithin(t.question,5)||typeof t.writing!=='boolean'||typeof t.complete!=='boolean'||
     !Array.isArray(t.mistakes)||t.mistakes.length>5||!t.mistakes.every(n=>integerWithin(n,5)))throw Error('family topic');
  return {stage:t.stage,chunk:t.chunk,question:t.question,first:familyFlags(t.first),done:familyFlags(t.done),
   writing:t.writing,complete:t.complete,mistakes:[...new Set(t.mistakes)]};
 })};
}
function annaModel(){const model=window.AnnaDialogueReview;if(!model)throw Error('anna unavailable');return model}
const annaPoint=v=>Number.isInteger(v)&&v>=0&&v<=3;
function normalizedAnnaScores(data){
 const ids=new Set(annaModel().scenarios.map(s=>s.id));if(!object(data))throw Error('anna scores');
 const result={};for(const [id,value] of Object.entries(data)){if(id==='_modes')continue;if(!ids.has(id)||!annaPoint(value))throw Error('anna score');result[id]=value}
 if(Object.hasOwn(data,'_modes')){if(!object(data._modes))throw Error('anna modes');result._modes={};for(const [id,modes] of Object.entries(data._modes)){if(!ids.has(id)||!object(modes))throw Error('anna mode');const out={};for(const [mode,value] of Object.entries(modes)){if(mode==='guided'&&typeof value==='boolean'||['standard','listen'].includes(mode)&&annaPoint(value))out[mode]=value;else throw Error('anna mode score')}result._modes[id]=out}}
 return result;
}
function normalizedAnnaSchedule(data){
 const model=annaModel();if(!Array.isArray(data)||data.length>model.reviewCatalog.size)throw Error('anna review');
 const seen=new Set();return data.map(entry=>{if(!Array.isArray(entry)||entry.length!==2)throw Error('anna entry');const [id,state]=entry;
 if(!model.reviewCatalog.has(id)||seen.has(id)||!object(state)||!Number.isInteger(state.stage)||state.stage<0||state.stage>model.reviewIntervals.length||!Number.isSafeInteger(state.day)||state.day<0||state.day>model.reviewToday()+366)throw Error('anna schedule');
 seen.add(id);return [id,{stage:state.stage,day:state.day}];});
}
function mergeAnnaScores(before,incoming){
 const after=normalizedAnnaScores(before),next=normalizedAnnaScores(incoming);
 for(const [id,score] of Object.entries(next)){if(id==='_modes')continue;if(!Object.hasOwn(after,id)||score>after[id])after[id]=score}
 if(next._modes){after._modes??={};for(const [id,modes] of Object.entries(next._modes)){const out=after._modes[id]??={};for(const [mode,v] of Object.entries(modes)){if(mode==='guided')out[mode]=Boolean(out[mode]||v);else out[mode]=Math.max(out[mode]??0,v)}}}
 return after;
}
function mergeAnnaSchedule(before,incoming){
 const after=new Map(normalizedAnnaSchedule(before));
 for(const [id,state] of normalizedAnnaSchedule(incoming)){const old=after.get(id);if(!old)after.set(id,state);else after.set(id,{stage:Math.min(old.stage,state.stage),day:Math.min(old.day,state.day)})}
 return [...after];
}
function normalized(k,value){
 if(typeof value!=='string'||value.length>MAX)throw Error('value');
 if(k==='magyarorosz.ui.language'){
  if(!['ru','hu'].includes(value))throw Error('language');
  return value;
 }
 if(positionKey(k)){
  if(!/^[0-9]$/.test(value))throw Error('position');
  return value;
 }
 const data=JSON.parse(value);
 if(!data||typeof data!=='object')throw Error('json');
 if([routeKey,gameKey,...lessonMaps].includes(k)&&!object(data))throw Error('lesson map');
 if(k===familyKey)return JSON.stringify(normalizedFamily(data));
 if(k===annaScoreKey)return JSON.stringify(normalizedAnnaScores(data));
 if(k===annaReviewKey)return JSON.stringify(normalizedAnnaSchedule(data));
 return scoreKey(k)?JSON.stringify(normalizedScores(data)):value;
}
function prepare(){
 const data={};let skipped=0;
 for(const k of Object.keys(localStorage).filter(known).sort()){
  const value=localStorage.getItem(k);
  if(value!==null)try{data[k]=normalized(k,value);}catch{skipped++;}
 }
 // Export a pre-upgrade review list in the current format without altering this device.
 if(localStorage.getItem(annaReviewKey)===null&&localStorage.getItem(annaLegacyKey)!==null){try{const {schedule,migrated}=annaModel().readSchedule();if(migrated)data[annaReviewKey]=JSON.stringify(normalizedAnnaSchedule([...schedule]));else skipped++;}catch{skipped++;}}
 const count=Object.keys(data).length;
 if(!count){show('Пока нет сохранённых данных для переноса.');return null;}
 const exportedAt=new Date().toISOString();
 const payload={format:'tanmuhely-progress-backup',version:3,exportedAt,data};
 const raw=JSON.stringify(payload,null,2),blob=new Blob([raw],{type:'application/json'});
 if(blob.size>MAX||count>LIMIT){show('Копия слишком большая. Резервная копия не создана.');return null;}
 return {raw,blob,exportedAt,count,skipped};
}
download.addEventListener('click',()=>{
 try{
  const result=prepare();if(!result)return;
  const {blob,exportedAt,count,skipped}=result;
  const url=URL.createObjectURL(blob),anchor=document.createElement('a');
  anchor.href=url;anchor.download='tanmuhely-haladas-'+exportedAt.slice(0,10)+'.json';
  document.body.append(anchor);anchor.click();anchor.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
  show('Файл подготовлен. Записей: '+count+'. '+(skipped?'Повреждённых записей пропущено: '+skipped+'. ':'')+'Храните его в надёжном месте.');
 }catch{show('Не удалось создать резервную копию.');}
});
function restore(raw){
 closePreview();
 try{
  if(typeof raw!=='string'||new Blob([raw]).size>MAX)throw Error('size');
  const payload=JSON.parse(raw);
  if(payload?.format!=='tanmuhely-progress-backup'||![1,2,3].includes(payload.version)||!object(payload.data))throw Error('format');
  const date=Date.parse(payload.exportedAt);
  if(typeof payload.exportedAt!=='string'||!Number.isFinite(date)||date>Date.now()+86400000)throw Error('date');
  const entries=Object.entries(payload.data);
  if(!entries.length||entries.length>LIMIT)throw Error('entries');
  // Validate the entire recognized portion before writing any entry. Unknown keys are never read from or written to local storage.
  const allowed=entries.filter(([k])=>known(k)).map(([k,v])=>[k,normalized(k,v)]);
  const ignored=entries.length-allowed.length, changes=[];
  let added=0,improved=0,annaMerged=0;const course=lessonImportPlan(allowed);const guards=[...course.guards];
  for(const [k,v] of allowed){
   const old=localStorage.getItem(k);
   if(course.output.has(k)){
    const planned=course.output.get(k);
    if(planned!==null&&planned!==old){changes.push({k,v:planned,old});if(old===null)added++;}
    continue;
   }
   if(k===annaReviewKey&&old===null&&localStorage.getItem(annaLegacyKey)!==null){
    const legacy=localStorage.getItem(annaLegacyKey);guards.push({k:annaLegacyKey,old:legacy});
    try{const source=JSON.parse(legacy);if(!Array.isArray(source))throw Error('legacy');const {schedule,migrated}=annaModel().readSchedule();if(!migrated)throw Error('legacy');const merged=JSON.stringify(mergeAnnaSchedule([...schedule],JSON.parse(v)));changes.push({k,v:merged,old});added++;annaMerged++;}catch{/* Preserve an unknown legacy record. */}continue;
   }
   if(old===null){changes.push({k,v,old});added++;continue;}
   if(k===annaScoreKey||k===annaReviewKey){
    try{const before=normalized(k,old),after=JSON.stringify(k===annaScoreKey?mergeAnnaScores(JSON.parse(before),JSON.parse(v)):mergeAnnaSchedule(JSON.parse(before),JSON.parse(v)));if(before!==after){changes.push({k,v:after,old});annaMerged++;}}catch{/* Do not replace an invalid existing record. */}continue;
   }
   if(!scoreKey(k))continue;
   try{
    const before=JSON.parse(old);
    normalizedScores(before);
    const after={...before};
    let n=0;
    for(const [id,result] of Object.entries(JSON.parse(v))){
     if(!Object.prototype.hasOwnProperty.call(before,id)||before[id].score<result.score){after[id]=result;n++;}
    }
    if(n){changes.push({k,v:JSON.stringify(after),old});improved+=n;}
   }catch{/* Preserve an existing local record if its structure is unknown. */}
  }
  const suffix=ignored?' Неподдерживаемых записей пропущено: '+ignored+'.':'';
  const lessonSummary=' Уроки A1–A2: добавлено или улучшено записей '+course.merged+'. Конфликтующих записей сохранено на этом устройстве: '+course.conflicts+'.';
  if(!changes.length){show('Нет новых данных для добавления. Существующие результаты не изменились.'+lessonSummary+suffix);return;}
  const message='Перенести данные из копии от '+new Date(date).toISOString().slice(0,10)+'? Новых записей: '+added+'. Новых или улучшенных результатов диалогов B1–B2: '+improved+'. Объединено записей Анны A1: '+annaMerged+'. Для её повторений сохраняется более ранний срок и меньший этап. Текущая позиция и незавершённые попытки на этом устройстве не заменяются.'+lessonSummary+suffix;
  const apply=()=>{
   const written=[];
   try{
    if([...changes,...guards].some(({k,old})=>localStorage.getItem(k)!==old)){
     show('Данные на этом устройстве изменились. Откройте копию заново для проверки.');return;
    }
    for(const change of changes){localStorage.setItem(change.k,change.v);written.push(change);}
    show('Готово. Добавлено записей: '+added+'. Новых или улучшенных результатов диалогов B1–B2: '+improved+'. Объединено записей Анны A1: '+annaMerged+'.'+lessonSummary+suffix+' Чтобы увидеть результаты, вернитесь к курсу.');
    window.dispatchEvent(new Event('tanmuhely-progress-restored'));
   }catch{
    for(const {k,old} of written.reverse())if(old===null)localStorage.removeItem(k);else localStorage.setItem(k,old);
    show('Не удалось сохранить данные. Данные не импортированы.');
   }
  };
  if(preview&&previewText&&approve&&cancel){
   show('');previewText.textContent=message;pending=apply;preview.hidden=false;
  }else if(confirm(message))apply();
  else show('Восстановление отменено. Данные не изменились.');
 }catch{show('Неверный файл или недостаточно места. Данные не импортированы.');}
}
file.addEventListener('change',async()=>{
 closePreview();
 const chosen=file.files?.[0];if(!chosen)return;
 try{
  if(chosen.size>MAX){show('Файл слишком большой. Данные не импортированы.');return;}
  restore(await chosen.text());
 }catch{show('Не удалось прочитать файл. Данные не импортированы.');}
 finally{file.value='';}
});
const text=document.getElementById('progressBackupText');
document.getElementById('progressBackupShowText')?.addEventListener('click',()=>{
 try{
  const result=prepare();if(!result||!text)return;
  text.value=result.raw;
  show('Текст готов. Выделите весь текст в поле и скопируйте его.');
 }catch{show('Не удалось создать резервную копию.');}
});
document.getElementById('progressBackupUseText')?.addEventListener('click',()=>{
 closePreview();
 if(!text?.value.trim()){show('Сначала вставьте текст резервной копии.');return;}
 restore(text.value);
});
})();
