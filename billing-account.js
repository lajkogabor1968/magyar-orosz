"use strict";
(()=>{
 const $=id=>document.getElementById(id), cfg=window.TANMUHELY_BILLING||{};
 if(!$("forgot")){if(location.search!=="?v=3")location.replace(location.pathname+"?v=3"+location.hash);return;}
 const say=s=>$("status").textContent=s;
 if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(cfg.projectUrl||"")||!cfg.publishableKey||!/^test_/.test(cfg.sandboxClientToken||"")){
  say("A biztonságos fiókrendszer konfigurálásra vár. / Настройка аккаунтов ещё не завершена. A meglévő tanfolyam továbbra is használható.");return;
 }

 let token="", busy=false, ready=false, generation=0, pending=false;
 const auth=async(path,body,access="")=>{const r=await fetch(cfg.projectUrl+"/auth/v1/"+path,{method:path==="user"?"PUT":"POST",cache:"no-store",signal:AbortSignal.timeout(15000),headers:{...(access?{Authorization:"Bearer "+access}:{}),apikey:cfg.publishableKey,"Content-Type":"application/json"},body:JSON.stringify(body)});const data=await r.json().catch(()=>({}));if(!r.ok){
 if(r.status===429&&path.startsWith("recover")){
   pauseMail(Number(r.headers.get("Retry-After"))||60);
   throw Error("Most nem ment ki új levél. A levelezési korlát miatt várj, mielőtt újra próbálod. / Письмо не отправлено. Лимит исчерпан, попробуйте позже.");
 }
 if(r.status===429)throw Error("Túl sok kérés. Próbáld később. / Слишком много запросов. Попробуйте позже.");
 if(data.code==="invalid_credentials"||data.error_code==="invalid_credentials")throw Error("Неверная почта или пароль. Проверьте адрес и раскладку или запросите новый пароль.");
 if(data.code==="email_not_confirmed")throw Error("Előbb erősítsd meg az e-mail-címed. / Сначала подтвердите почту.");
 if(path==="user"&&r.status===422)throw Error("Válassz másik, erősebb jelszót. / Выберите другой, более надёжный пароль.");
 if(path.includes("pkce")||r.status===401)throw Error(expired);
 throw Error("Sikertelen kérés / Ошибка ("+r.status+").");
 }return data;};
 const call=async(body)=>{const r=await fetch(cfg.projectUrl+"/functions/v1/tanmuhely-billing",{method:"POST",cache:"no-store",signal:AbortSignal.timeout(15000),headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(body)});if(r.status===401){clear();throw Error("Jelentkezz be újra, és erősítsd meg az e-mail-címed. / Войдите снова и подтвердите почту.");}
 if(r.status===429)throw Error("Várj egy percet az újabb próbával. / Повторите через минуту.");
 if(r.status===403&&["lesson","catalog","progress","audio"].includes(body.action)){closeBook();$("lesson").hidden=true;}
 if(!r.ok){const e=Error("Не удалось выполнить запрос ("+r.status+").");e.status=r.status;throw e;}return r.json();};
 function clear(){wipe();generation++;StudyHabit.setProfile(null);token="";learner="";pending=false;resetStudy();show(false);}
 const manage=document.createElement("button"), details=document.createElement("div");
 manage.textContent="Управление подпиской";manage.hidden=true;
 details.setAttribute("aria-live","polite");$("access").after(manage,details);
 function show(signed){resetAccountStudy();resetFreeSync();resetActiveSync();manage.hidden=true;details.replaceChildren();$("access").textContent="";plans(false);$("login").hidden=signed;$("member").hidden=!signed;$("lesson").hidden=true;closeBook();}
 function lock(v){busy=v;manage.disabled=v;["forgot","saveReset","cancelReset","signin","signup","monthly","yearly","refresh","lesson","signout","freeSyncPlan","freeSyncApply","freeActivePlan","freeActiveSave","freeActiveRestore","freeActiveDelete","freeActiveLevel","freeActiveConsent"].forEach(id=>$(id).disabled=v);updateMail();}
 async function work(fn){if(busy)return;lock(true);try{await fn();}catch(e){say(e.name==="TimeoutError"||e.name==="TypeError"?"Ошибка подключения. Попробуйте ещё раз.":e.message);$("status").scrollIntoView({block:"nearest"});}finally{lock(false);}}
 // Anonymous browser scores are not automatically owned by the account.
 // A fresh, explicit consent and preview is required on every synchronization.
 const scoreCore=window.TanmuhelyLessonProgress;
 // Dedicated integrated-workbook mode. Automatic score transfer is opt-in
 // and reads only this verified account's namespace, never guest storage.
 let accountStudy=null;
 const studyStatus=text=>$("accountStudyStatus").textContent=text;
 function studyLive(s){return !!s&&s===accountStudy&&s.generation===generation&&s.identity===learner&&!!token}
 function resetAccountStudy(){
  const s=accountStudy;accountStudy=null;
  if(s){clearTimeout(s.timer);clearInterval(s.poll);s.frame?.remove()}
  $("accountStudyFrameHost").replaceChildren();$("accountStudyConsent").checked=false;$("accountStudyActiveConsent").checked=false;$("accountStudyActiveConflict").hidden=true;activeStudyStatus("");
  $("accountStudyStop").hidden=true;document.body.classList.remove("account-study-open");
  studyStatus("");
 }
 function queueAccountStudy(s){
  if(!studyLive(s))return;clearTimeout(s.timer);s.timer=setTimeout(()=>syncAccountStudy(s,false),Math.max(s.activeConsent?1400:900,(s.retryAfter||0)-Date.now()));
 }
 function scopedScore(s){return scoreCore.scoreProjection(s.storage.getItem(scoreCore.routeKey))}
 // Explicitly separate consent: active drafts include learner-entered
 // text. This path uses the existing selected-draft row and same revision.
 const activeStudyStatus=text=>$("accountStudyActiveStatus").textContent=text;
 function activeStudyLevel(s){
  try{const k=new URL(s.frame?.contentWindow?.location.href||location.href).searchParams.get("level");return ["A1","A2"].includes(k)?k:s.level}catch{return s.level}
 }
 function scopedActive(s){
  if(s.frame?.contentDocument?.querySelector("#lessonCheckpointWarning:not([hidden])"))throw Error("Pending local save");
  if(s.frame?.contentDocument?.querySelector("#lessonCompletion:not([hidden])"))return null;
  return scoreCore.activeProjection(s.frame?activeStudyLevel(s):s.level,k=>s.storage.getItem(k));
 }
 const sameLesson=(a,b)=>a&&b&&a.level===b.level&&a.lessonIndex===b.lessonIndex;
 function completionId(s,draft){
  if(!draft)return null;
  const state=JSON.parse(s.storage.getItem(scoreCore.routeKey)||"{}");
  return state.completed?.[draft.level+":"+draft.lessonIndex]?.completionAttemptId||null;
 }
 function baseline(s,draft,completion=completionId(s,draft)){s.activeBase=draft;s.baseCompletion=completion;s.activeKnown=true;s.pendingActive=null;}
 function clearActiveConflict(s){s.activeConflict=null;$("accountStudyActiveConflict").hidden=true;$("accountStudyActiveReplace").hidden=true;$("accountStudyActiveRestoreOther").hidden=true}
 function activeConflict(s,remote,local){
  let separate=null;
  if(remote.active&&!sameLesson(remote.active,local))try{
   const plan=scoreCore.activeRestorePlan(remote.active,k=>s.storage.getItem(k),{preserveOtherDrafts:true});
   if(!plan.conflict&&!plan.same&&plan.changes.length)separate=plan;
  }catch{}
  s.activeConflict={remote,local,separate};s.activePaused=true;
  $("accountStudyActiveConflict").hidden=false;
  $("accountStudyActiveDownload").hidden=!remote.active;
  $("accountStudyActiveReplace").hidden=!local;
  $("accountStudyActiveRestoreOther").hidden=!separate;
  activeStudyStatus("В аккаунте: "+activeDescription(remote.active)+". Здесь: "+activeDescription(local)+". Версии различаются. Автоматическая передача черновика приостановлена; обе версии сохранены.");
 }
 function completedBaseline(s,confirmed){
  if(!s.activeBase)return false;
  const id=s.activeBase.level+":"+s.activeBase.lessonIndex,attempt=completionId(s,s.activeBase);
  // Only a freshly recorded actual quiz completion, sent through the prior
  // score CAS, can retire our own previously acknowledged draft.
  return !!attempt&&attempt!==s.baseCompletion&&!!confirmed.completed[id];
 }
 async function writeStudyActive(s,remote,local){
  const operation=crypto.randomUUID(),completion=completionId(s,local);
  s.pendingActive={draft:local,completion};
  const saved=activeRecord((await call({action:"free-active-write",expected:remote.revision,operation,consent:true,active:local})).progress);
  if(!studyLive(s))return false;
  if(saved.revision!==operation||!scoreCore.activeSame(saved.active,local))throw Error("Unconfirmed active draft");
  baseline(s,local,completion);s.activeAck=local;
  activeStudyStatus(local?"✓ Черновик сохранён в аккаунте.":"✓ Завершённый урок сохранён в результатах; старый черновик больше не нужен.");
  return true;
 }
 async function syncStudyActive(s,initial,confirmed){
  if(!studyLive(s)||!s.activeConsent||s.activePaused)return;
  try{
   let local=scopedActive(s);
   const remote=activeRecord((await call({action:"free-active-read"})).progress);
   if(!studyLive(s)||s.activePaused)return;
   if(!scoreCore.activeSame(local,scopedActive(s))){s.again=true;return}
   // A lost response is resolved by comparing the exact submitted payload,
   // not by repeating a blind write or treating the revision as a draft id.
   if(s.pendingActive&&scoreCore.activeSame(remote.active,s.pendingActive.draft)){baseline(s,remote.active,s.pendingActive.completion)}
   if(!s.activeKnown){
    if(remote.active&&!scoreCore.activeSame(local,remote.active)){
     if(initial&&remote.active.level===s.level&&!local){
      const plan=scoreCore.activeRestorePlan(remote.active,k=>s.storage.getItem(k));
      if(!plan.conflict&&scoreCore.activeRestoreApply(plan,s.storage)==="ok"){
       baseline(s,remote.active);local=scopedActive(s);s.activeAck=local;
       activeStudyStatus("✓ Черновик восстановлен из аккаунта. Продолжайте с сохранённого места.");return;
      }
     }
     activeConflict(s,remote,local);return;
    }
    baseline(s,remote.active);
   }
   if(!scoreCore.activeSame(remote.active,s.activeBase)){
    if(scoreCore.activeSame(remote.active,local)){baseline(s,remote.active);s.activeAck=local;activeStudyStatus("✓ Черновик уже сохранён в аккаунте.");return}
    activeConflict(s,remote,local);return;
   }
   if(scoreCore.activeSame(local,remote.active)){
    s.activeAck=local;activeStudyStatus(local?"✓ Черновик сохранён в аккаунте.":"Незавершённого урока для сохранения пока нет.");return;
   }
   if(remote.active&&!sameLesson(remote.active,local)&&!completedBaseline(s,confirmed)){
    // A changed selected lesson or a finished-but-not-recorded quiz is
    // not authorization to overwrite a different cloud attempt.
    if(!local){s.activeAck=local;activeStudyStatus("Облачный черновик сохранён отдельно; завершите урок, чтобы записать результат.");return}
    activeConflict(s,remote,local);return;
   }
   await writeStudyActive(s,remote,local);
  }catch(e){if(studyLive(s)){s.retryAfter=Math.max(s.retryAfter||0,Date.now()+(e.status===409?2000:/Повторите через минуту/.test(e.message)?60000:5000));activeStudyStatus(e.status===409?"Черновик изменился в другом сеансе. Проверим ещё раз, не заменяя его.":"Черновик пока не подтверждён в аккаунте; сохранённое на устройстве осталось здесь.");}}
 }
 $("accountStudyActiveKeep").onclick=()=>{const s=accountStudy;if(!studyLive(s))return;s.activePaused=true;clearActiveConflict(s);activeStudyStatus("Черновик в аккаунте оставлен без изменений. Здесь урок сохраняется на устройстве; результаты по-прежнему синхронизируются.");};
 $("accountStudyActiveDownload").onclick=()=>{const s=accountStudy,p=s?.activeConflict;if(!studyLive(s)||!p?.remote.active)return;try{
  const plan=scoreCore.activeRestorePlan(p.remote.active,()=>null);
  if(plan.conflict)throw Error("Invalid backup");
  const data=Object.fromEntries(plan.changes.map(x=>[x.k,x.v]));
  const now=new Date().toISOString(),blob=new Blob([JSON.stringify({format:"tanmuhely-progress-backup",version:3,exportedAt:now,data})],{type:"application/json"});
  const link=document.createElement("a"),url=URL.createObjectURL(blob);link.href=url;link.download="tanmuhely-account-draft-"+now.slice(0,10)+".json";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
 }catch{activeStudyStatus("Не удалось создать файл. Черновики не изменены.");}};
 $("accountStudyActiveRestoreOther").onclick=()=>work(async()=>{
  const s=accountStudy,p=s?.activeConflict;if(!studyLive(s)||!p?.separate||!p.remote.active)return;
  if(s.running)await s.running;if(!studyLive(s))return;
  try{
   const local=scopedActive(s),remote=activeRecord((await call({action:"free-active-read"})).progress);
   if(!studyLive(s))return;
   if(!scoreCore.activeSame(local,p.local)||!scoreCore.activeSame(local,scopedActive(s))||remote.revision!==p.remote.revision||!scoreCore.activeSame(remote.active,p.remote.active)){
    activeConflict(s,remote,scopedActive(s));activeStudyStatus("Версии различаются: данные изменились. Проверьте обновлённый вариант перед переносом.");return;
   }
   const result=scoreCore.activeRestoreApply(p.separate,s.storage);
   if(result!=="ok"){
    activeConflict(s,remote,scopedActive(s));
    activeStudyStatus(result==="partial"?"Не все данные записаны; черновик в аккаунте сохранён. Сделайте резервную копию.":"Местные данные изменились или не сохранились. Ничего не заменяем; попробуйте после проверки.");return;
   }
   const old=s.frame;s.frame=null;old?.remove();clearTimeout(s.timer);
   s.level=remote.active.level;baseline(s,remote.active);
   s.activeAck=scopedActive(s);s.activePaused=false;clearActiveConflict(s);
   mountAccountWorkbook(s,s.level,remote.active.lessonIndex+1);
   activeStudyStatus("✓ Другой урок восстановлен. Местный незавершённый урок остался в списке уроков с его прежним этапом.");
  }catch{if(studyLive(s))activeStudyStatus("Черновик не перенесён. Сохраните местные ответы и проверьте версии.");}
 });
 $("accountStudyActiveReplace").onclick=()=>work(async()=>{
  const s=accountStudy,p=s?.activeConflict;if(!studyLive(s)||!p?.local)return;
  if(s.running)await s.running;if(!studyLive(s))return;
  try{const local=scopedActive(s),remote=activeRecord((await call({action:"free-active-read"})).progress);
   if(!studyLive(s))return;
   if(!scoreCore.activeSame(local,p.local)||!scoreCore.activeSame(local,scopedActive(s))||remote.revision!==p.remote.revision||!scoreCore.activeSame(remote.active,p.remote.active)){
    activeConflict(s,remote,scopedActive(s));return;
   }
   await writeStudyActive(s,remote,local);if(!studyLive(s))return;
   s.activePaused=false;clearActiveConflict(s);queueAccountStudy(s);
  }catch{if(studyLive(s)){activeStudyStatus("Замена не подтверждена. Ваш локальный черновик сохранён; состояние аккаунта нужно проверить снова.");s.activePaused=false;clearActiveConflict(s);queueAccountStudy(s);}}
 });

 async function syncAccountStudy(s,initial=false,force=false){
  if(!studyLive(s))return false;
  if(!initial&&!force&&Date.now()<(s.retryAfter||0)){queueAccountStudy(s);return false;}
  if(s.running){s.again=true;return s.running}
  const job=(async()=>{
   try{
    const local=scopedScore(s),r=await call({action:"free-progress-read"});if(!studyLive(s))return false;
    const remote=r.progress;
    if(remote&&(!/^[a-f0-9-]{36}$/i.test(remote.revision||"")||!remote.snapshot?.completed||remote.snapshot.migratedFirstUnit20261121!==true))throw Error("Invalid snapshot");
    const cloud=scoreCore.scoreProjection(remote?JSON.stringify(remote.snapshot):null);
    if(remote&&Object.keys(cloud.completed).length!==Object.keys(remote.snapshot.completed).length)throw Error("Invalid score");
    let combined=scoreCore.joinScores(cloud,local);
    if(!scoreCore.activeSame(cloud,combined)){
     const operation=crypto.randomUUID();
     const saved=await call({action:"free-progress-write",expected:remote?.revision??null,operation,consent:true,snapshot:combined});
     if(!studyLive(s)||saved.progress?.revision!==operation)throw Error("Unconfirmed score");
     const confirmed=scoreCore.scoreProjection(JSON.stringify(saved.progress.snapshot));
     if(!scoreCore.activeSame(combined,confirmed))throw Error("Unexpected score");
     combined=confirmed;
    }
    if(!studyLive(s))return false;
    // Merge server results before the workbook first mounts; during an
    // interactive lesson its displayed CAS baseline must not be changed
    // by a background pull. The next account session sees the union.
    if(initial){
     const plan=scoreCore.syncPlan(combined,k=>s.storage.getItem(k));
     if(!plan.guards.every(({k,old})=>s.storage.getItem(k)===old))throw Error("Changed profile");
     if(plan.value!==null&&plan.value!==s.storage.getItem(scoreCore.routeKey))s.storage.setItem(scoreCore.routeKey,plan.value);
    }
    s.ack=JSON.stringify(scopedScore(s));
    if(!scoreCore.activeSame(local,scopedScore(s))&&!initial){s.ack=JSON.stringify(local);s.again=true;}
    s.retryAfter=0;studyStatus("✓ Результаты в аккаунте: "+Object.keys(combined.completed).length+"."+(!s.activeConsent?" Черновик хранится на этом устройстве.":""));
    if(s.activeConsent)await syncStudyActive(s,initial,combined);
    return true;
   }catch(e){if(studyLive(s)){s.retryAfter=Date.now()+(e.status===409?2000:/Повторите через минуту/.test(e.message)?60000:5000);studyStatus(e.status===409?"Аккаунт изменился на другом устройстве. Повторим синхронизацию; местные данные сохранены.":"Нет подтверждения синхронизации. Результаты остаются в отдельном профиле этого устройства.");}return false;}
  })();
  s.running=job;
  try{return await job;}finally{s.running=null;if(s.again&&studyLive(s)){s.again=false;queueAccountStudy(s)}}
 }
 function accountWrite(s,key){if(s.frame&&(key===scoreCore.routeKey||s.activeConsent&&!s.activePaused&&scoreCore.lessonMaps.includes(key)))queueAccountStudy(s)}
 window.TanmuhelyAccountWorkbook=Object.freeze({scopeFor(child){
  const s=accountStudy,frame=s?.frame;if(!studyLive(s)||frame?.contentWindow!==child)return null;
  const scoped=window.TanmuhelyAccountStorage.storageFor(localStorage,s.identity,()=>studyLive(s)&&s.frame===frame&&frame.contentWindow===child,key=>accountWrite(s,key));
  return Object.freeze({storage:scoped,notice:()=>{if(studyLive(s)&&s.frame===frame)studyStatus("Этот дополнительный раздел пока доступен только вне режима аккаунта. Для выхода нажмите кнопку над уроком.");},fail:()=>{if(studyLive(s)&&s.frame===frame){resetAccountStudy();studyStatus("Не удалось открыть отдельный профиль. Гостевые данные не изменены.");}}});
 }});
 function mountAccountWorkbook(s,level,lesson){
  const frame=document.createElement("iframe");frame.title="Отдельный урок "+level;frame.setAttribute("data-account-workbook","");
  frame.setAttribute("sandbox","allow-scripts allow-same-origin allow-downloads");s.frame=frame;
  frame.src="./?account-study=1&level="+level+(level==="A1"?"&a1lesson=":"&lesson=")+lesson;
  frame.addEventListener("load",()=>{if(studyLive(s)&&s.frame===frame&&s.activeConflict)try{activeConflict(s,s.activeConflict.remote,scopedActive(s))}catch{}});
  document.body.classList.add("account-study-open");$("accountStudyStop").hidden=false;
  $("accountStudyFrameHost").append(frame);
 }
 $("accountStudyStart").onclick=()=>work(async()=>{
  if(!token||!learner||!scoreCore||!window.TanmuhelyAccountStorage||!$("accountStudyConsent").checked){studyStatus("Подтвердите автоматическое сохранение результатов отдельного профиля.");return}
  if(accountStudy)return;
  const level=$("accountStudyLevel").value;if(!["A1","A2"].includes(level))return;
  const s={generation,identity:learner,level,activeConsent:$("accountStudyActiveConsent").checked};accountStudy=s;
  try{s.storage=window.TanmuhelyAccountStorage.storageFor(localStorage,learner,()=>studyLive(s),key=>accountWrite(s,key));
   await syncAccountStudy(s,true);
   if(!studyLive(s))return;
   const state=JSON.parse(s.storage.getItem(scoreCore.routeKey)||"{}"),position=state[level]?.lessonIndex;
   const lesson=Number.isInteger(position)&&position>=0&&position<46?position+1:1;
   mountAccountWorkbook(s,level,lesson);
   s.poll=setInterval(()=>{if(!studyLive(s)||s.running||Date.now()<(s.retryAfter||0))return;try{if(JSON.stringify(scopedScore(s))!==s.ack||s.activeConsent&&!s.activePaused&&(!s.activeKnown||s.pendingActive||!scoreCore.activeSame(scopedActive(s),s.activeAck)))syncAccountStudy(s,false)}catch{}},5000);
  }catch{if(studyLive(s)){resetAccountStudy();studyStatus("Не удалось открыть отдельный профиль. Попробуйте снова.");}}
 });
 $("accountStudyStop").onclick=()=>work(async()=>{
  const s=accountStudy;if(!studyLive(s))return;
  const child=s.frame?.contentDocument;
  if(child?.querySelector("#lessonCheckpointWarning:not([hidden])")){
   child.querySelector("#lessonCheckpointRetry")?.click();
   if(child.querySelector("#lessonCheckpointWarning:not([hidden])")){studyStatus("Ответы ещё не сохранены. Повторите сохранение в уроке или скачайте аварийную копию. Режим не закрыт.");return;}
  }
  if(s.running)await s.running;
  if(!studyLive(s))return;await syncAccountStudy(s,false,true);if(!studyLive(s))return;
  const msg=$("accountStudyStatus").textContent,activeMsg=$("accountStudyActiveStatus").textContent;resetAccountStudy();studyStatus(msg);activeStudyStatus(activeMsg);
 });

 let freePreview=null;
 function syncText(s){$("freeSyncStatus").textContent=s;}
 function resetFreeSync(){
  freePreview=null;$("freeSyncConsent").checked=false;$("freeSyncApply").hidden=true;
  $("freeScoreSync").open=false;syncText("");
 }
 function syncGuards(plan){
  return plan.guards.every(({k,old})=>localStorage.getItem(k)===old);
 }
 $("freeSyncConsent").onchange=()=>{
  freePreview=null;$("freeSyncApply").hidden=true;syncText("");
 };
 $("freeSyncPlan").onclick=()=>work(async()=>{
  freePreview=null;$("freeSyncApply").hidden=true;
  if(!token||!learner||!scoreCore||!$("freeSyncConsent").checked){syncText("Сначала подтвердите, что результаты принадлежат вам.");return;}
  const session=generation,local=scoreCore.scoreProjection(localStorage.getItem(scoreCore.routeKey));
  const result=await call({action:"free-progress-read"});if(session!==generation)return;
  const remote=result.progress;
  if(remote&&(!/^[a-f0-9-]{36}$/i.test(remote.revision||"")||!remote.snapshot?.completed||remote.snapshot.migratedFirstUnit20261121!==true))throw Error("Не удалось прочитать результаты аккаунта.");
  const cloud=remote?scoreCore.scoreProjection(JSON.stringify(remote.snapshot)):scoreCore.scoreProjection(null);
  if(remote&&Object.keys(cloud.completed).length!==Object.keys(remote.snapshot.completed).length)throw Error("Не удалось проверить результаты аккаунта. Данные не изменены.");
  const combined=scoreCore.joinScores(cloud,local),plan=scoreCore.syncPlan(combined,k=>localStorage.getItem(k));
  // Local data may have changed while reading the account. Never upload
  // a replacement from an unreviewed browser snapshot.
  if(JSON.stringify(local)!==JSON.stringify(scoreCore.scoreProjection(localStorage.getItem(scoreCore.routeKey)))){
   syncText("Результаты на этом устройстве изменились. Проверьте их ещё раз.");return;
  }
  const total=Object.keys(combined.completed).length;
  if(!total){syncText("Пока нет завершённых уроков для объединения.");return;}
  freePreview={session,expected:remote?.revision??null,combined,plan,cloud};
  $("freeSyncApply").hidden=false;
  syncText("На этом устройстве: "+Object.keys(local.completed).length+". В аккаунте: "+Object.keys(cloud.completed).length+". После объединения: "+total+". Лучшие результаты сохраняются."+(plan.conflicts?" Несовместимые старые записи остаются на устройстве.":"")+" Подтвердите объединение.");
 });
 $("freeSyncApply").onclick=()=>work(async()=>{
  const p=freePreview;
  freePreview=null;$("freeSyncApply").hidden=true;
  if(!p||p.session!==generation||!token||!$("freeSyncConsent").checked||!syncGuards(p.plan)){
   syncText("Данные изменились. Проверьте результаты ещё раз.");return;
  }
  let confirmed=p.combined;
  if(JSON.stringify(p.cloud)!==JSON.stringify(p.combined)){
   const operation=crypto.randomUUID();
   try{
    const r=await call({action:"free-progress-write",expected:p.expected,operation,consent:true,snapshot:p.combined});
    if(r.progress?.revision!==operation)throw Error("Не удалось подтвердить сохранение.");
    confirmed=scoreCore.scoreProjection(JSON.stringify(r.progress.snapshot));
   }catch(e){if(p.session===generation)syncText(e.status===409?"Аккаунт изменился на другом устройстве. Проверьте результаты заново.":"Сохранение не подтверждено. Проверьте результаты заново; локальные данные не изменены.");return;}
  }
  if(p.session!==generation)return;
  if(!syncGuards(p.plan)){syncText("Результаты аккаунта подтверждены, но данные браузера изменились. Проверьте их снова.");return;}
  try{
   const next=scoreCore.syncPlan(confirmed,k=>localStorage.getItem(k));
   if(!syncGuards(next))throw Error();
   if(next.value!==null&&next.value!==localStorage.getItem(scoreCore.routeKey))localStorage.setItem(scoreCore.routeKey,next.value);
   syncText("✓ Результаты объединены. Сохранено в аккаунте: "+Object.keys(confirmed.completed).length+". Черновики и другие данные не изменены."+(next.conflicts?" Несовместимые старые записи сохранены только на устройстве.":""));
  }catch{syncText("Результаты в аккаунте подтверждены, но браузер не разрешил сохранить их здесь. Попробуйте снова.");}
  $("freeSyncConsent").checked=false;
 });
 // One explicitly chosen active lesson, the SAME private row and CAS
 // revision as free scores. No background upload from anonymous storage.
 let activePreview=null;
 const activeButtons=["freeActiveSave","freeActiveRestore","freeActiveDelete"];
 function activeText(s){$("freeActiveStatus").textContent=s;}
 function hideActive(){activePreview=null;for(const id of activeButtons)$(id).hidden=true;$("freeActiveContinue").hidden=true;}
 function resetActiveSync(){hideActive();$("freeActiveConsent").checked=false;$("freeActiveSync").open=false;activeText("");}
 for(const id of ["freeActiveConsent","freeActiveLevel"])$(id).onchange=()=>{hideActive();activeText("");};
 const activeDescription=d=>d?d.level+" · Урок "+(d.lessonIndex+1)+" · Этап "+(d.step+1)+" из 6":"нет";
 const activeRecord=r=>{
  if(r===null)return {revision:null,active:null};
  if(!r||!/^([a-f0-9]{8}-){1}[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(r.revision||"")||
      !(r.active===null||scoreCore?.validActiveLesson(r.active)))throw Error("Не удалось проверить черновик аккаунта.");
  return r;
 };
 $("freeActivePlan").onclick=()=>work(async()=>{
  hideActive();
  if(!token||!learner||!scoreCore?.activeProjection||!$("freeActiveConsent").checked){activeText("Сначала подтвердите принадлежность урока.");return;}
  const session=generation,kind=$("freeActiveLevel").value;
  let local;try{local=scoreCore.activeProjection(kind,k=>localStorage.getItem(k));}
  catch{activeText("Старый или неподдерживаемый черновик. Используйте локальную резервную копию.");return;}
  const remote=activeRecord((await call({action:"free-active-read"})).progress);
  if(session!==generation)return;
  if(!scoreCore.activeSame(local,scoreCore.activeProjection(kind,k=>localStorage.getItem(k)))){activeText("Урок на этом устройстве изменился. Проверьте ещё раз.");return;}
  let restore=null;
  if(remote.active)try{restore=scoreCore.activeRestorePlan(remote.active,k=>localStorage.getItem(k));}catch{}
  activePreview={session,kind,local,remote,restore};
  $("freeActiveSave").hidden=!local||scoreCore.activeSame(local,remote.active);
  $("freeActiveSave").textContent=remote.active?"Заменить черновик в аккаунте выбранным уроком":"Сохранить выбранный урок в аккаунте";
  $("freeActiveRestore").hidden=!restore||restore.conflict||restore.same;
  $("freeActiveDelete").hidden=!remote.active;
  activeText("На этом устройстве: "+activeDescription(local)+". В аккаунте: "+activeDescription(remote.active)+". "+
   (restore?.conflict||remote.active&&!restore?"Здесь уже есть незавершённая работа или несовместимые данные: не заменяем их. Используйте другое устройство или резервную копию.":restore?.same?"Этот черновик уже есть на устройстве.":"Выберите действие. Ничего ещё не изменено."));
 });
 async function writeActive(remove){
  const p=activePreview;hideActive();
  if(!p||p.session!==generation||!$("freeActiveConsent").checked||!token){activeText("Проверьте урок заново.");return;}
  const draft=remove?null:p.local;
  if(remove?!p.remote.active:!draft||!scoreCore.activeSame(draft,scoreCore.activeProjection(p.kind,k=>localStorage.getItem(k)))){activeText("Данные изменились. Проверьте урок заново.");return;}
  try{
   const op=crypto.randomUUID(),r=await call({action:"free-active-write",expected:p.remote.revision,operation:op,consent:true,active:draft});
   const saved=activeRecord(r.progress);
   if(saved.revision!==op||!scoreCore.activeSame(saved.active,draft))throw Error("Unconfirmed");
   if(p.session!==generation)return;
   activeText(remove?"✓ Черновик удалён только из аккаунта. Данные этого устройства и оценки сохранены.":"✓ Урок сохранён в аккаунте. На другом устройстве войдите в этот аккаунт и восстановите урок.");
   $("freeActiveConsent").checked=false;
  }catch(e){if(p.session===generation)activeText(e.status===409?"Аккаунт изменился на другом устройстве. Проверьте урок заново.":"Сохранение не подтверждено. Проверьте аккаунт заново; локальные данные не изменены.");}
 }
 $("freeActiveSave").onclick=()=>work(()=>writeActive(false));
 $("freeActiveDelete").onclick=()=>work(()=>writeActive(true));
 $("freeActiveRestore").onclick=()=>work(async()=>{
  const p=activePreview;hideActive();
  if(!p?.restore||p.session!==generation||!$("freeActiveConsent").checked||!token){activeText("Проверьте урок заново.");return;}
  const remote=activeRecord((await call({action:"free-active-read"})).progress);
  if(p.session!==generation)return;
  if(remote.revision!==p.remote.revision||!scoreCore.activeSame(remote.active,p.remote.active)){activeText("Аккаунт изменился. Проверьте урок заново.");return;}
  let result;try{result=scoreCore.activeRestoreApply(p.restore,localStorage);}catch{result="failed";}
  if(result!=="ok"){
   activeText(result==="partial"?"Не все данные перенесены. Черновик сохранён в аккаунте; создайте резервную копию этого устройства. Не заменяем данные автоматически.":result==="changed"||result==="conflict"?"Данные устройства изменились. Ничего не заменяем. Проверьте заново.":"Не удалось сохранить урок здесь. Черновик остаётся в аккаунте; повторите попытку.");return;
  }
  $("freeActiveConsent").checked=false;
  $("freeActiveContinue").href="./?level="+remote.active.level+"&lesson="+(remote.active.lessonIndex+1);
  $("freeActiveContinue").hidden=false;
  activeText("✓ Незавершённый урок восстановлен. Оценки и другие уроки не изменены.");
 });
 function plans(visible){for(const id of ["plans","monthly","yearly"])$(id).hidden=!visible||!ready||pending;}
 const when=value=>new Intl.DateTimeFormat("ru-RU",{timeZone:"Europe/Budapest",dateStyle:"medium",timeStyle:"short"}).format(new Date(value));
 function renderAccount(r){
  const plan=r.plan==="monthly"?"Месяц":r.plan==="yearly"?"Год":"";
  const state=r.premium?"Премиум-доступ активен":r.state==="canceled"?"Отменена":r.blocked?"Доступ приостановлен. Проверьте подписку.":"Нет активной подписки";
  $("access").style.whiteSpace="pre-line";
  $("access").textContent=[state,plan,r.premium&&r.until?"Доступ до "+when(r.until)+" (Budapest)":""].filter(Boolean).join("\n");
  manage.hidden=!r.state;details.replaceChildren();$("lesson").hidden=!r.premium;
  if(r.premium)pending=false;
  plans(!r.premium&&!r.blocked);
  if(!r.premium)closeBook();
 }
 async function refresh(){
  const session=generation;const r=await call({action:"status"});
  if(session!==generation)return false;
  renderAccount(r);return r.premium;
 }
 manage.onclick=()=>work(async()=>{
  details.textContent="Paddle…";const session=generation;
  try{
   const r=await call({action:"manage"});if(session!==generation)return;
   renderAccount(r);
   if(r.cancelAt)details.textContent="Az előfizetés vége / Дата окончания подписки · "+when(r.cancelAt)+" (Budapest)";
   else if(r.next)details.textContent="Következő számlázás / Следующее списание · "+when(r.next)+" (Budapest)";
   const help=document.createElement("p");
   const ended=r.state==="canceled";
   help.textContent=ended?"Az előfizetés megszűnt. / Подписка отменена.":r.cancelAt?"A lemondást rögzítettük. Az előfizetés nem újul meg automatikusan. Nincs további teendőd. / Отмена подтверждена. Подписка не продлится автоматически. Больше ничего делать не нужно.":"A Paddle felületén a vásárláskor megadott e-mail-címmel lépj be. Ott lemondhatod a tesztelőfizetést. Visszatérés után ellenőrizd az állapotot. / Войдите в Paddle с адресом, указанным при оплате. Там можно отменить подписку. Затем обновите статус.";
   if(/^https:\/\/sandbox-customer-portal\.paddle\.com\/cpl_[a-z0-9]{26}$/.test(r.portal||"")){
    const a=document.createElement("a");a.href=r.portal;a.target="_blank";a.rel="noopener noreferrer";a.style.cssText="display:block;padding:12px 0;font-weight:bold;overflow-wrap:anywhere";
    a.textContent=(ended||r.cancelAt)?"Paddle · Előfizetés részletei ↗ / Сведения о подписке ↗":"Paddle · Kezelés és lemondás ↗ / Управление и отмена ↗";details.append(help,a);
   }else details.append(help,"Nyisd meg a Paddle visszaigazoló levelét. / Откройте письмо от Paddle.");
  }catch(e){if(token)details.textContent="A kezelőfelület most nem érhető el. Használd a Paddle visszaigazoló levelét. / Откройте письмо от Paddle.";throw e;}
 });
 async function verify(){
  if(!token||pending)return;
  pending=true;plans(false);const session=generation;
  say("Fizetés ellenőrzése… / Проверяем оплату…");
  for(const ms of [0,1500,3000,5000,8000,12000]){
   await new Promise(resolve=>setTimeout(resolve,ms));
   if(session!==generation||!pending)return;
   try{if(await refresh()){say("Aktív prémium hozzáférés. / Премиум-доступ открыт.");return;}}catch{if(session!==generation)return;}
  }
  if(session===generation&&pending)say("Még nincs visszaigazolás. Ne fizess újra, ellenőrizd később az állapotot. / Подождите подтверждения. Не платите повторно.");
 }
 function initPay(){try{Paddle.Environment.set("sandbox");Paddle.Initialize({token:cfg.sandboxClientToken,eventCallback:e=>{
 if(e.name==="checkout.completed")verify();
 if(e.name==="checkout.error")say("Sikertelen próbafizetés. / Ошибка тестовой оплаты.");
 }});ready=true;}catch{ready=false;}}
 function credentials(){if(!$("email").reportValidity()||!$("password").value)throw Error("Введите почту и пароль.");return {email:$("email").value.trim(),password:$("password").value};}
 $("password").onkeydown=e=>{if(e.key==="Enter")$("signin").click();};
 $("signin").onclick=()=>work(async()=>{const r=await auth("token?grant_type=password",credentials());token=r.access_token||"";learner=r.user?.id||"";StudyHabit.setProfile(learner);wipe();if(!token)throw Error("Не удалось войти.");generation++;show(true);const unlocked=await refresh();if(unlocked){await loadBook();say("Вы вошли.");return;}say(ready?"Вы вошли.":"A fizetési modul nem töltődött be. / Оплата недоступна.");});
 $("signup").onclick=()=>work(async()=>{if($("password").value.length<12)throw Error("Введите пароль длиной не менее 12 символов.");await auth("signup",credentials());wipe();say("Подтвердите почту и войдите.");});
 for(const plan of ["monthly","yearly"])$(plan).onclick=()=>work(async()=>{const r=await call({action:"checkout",plan});Paddle.Checkout.open({transactionId:r.transactionId});});
 $("refresh").onclick=()=>work(async()=>{await refresh();say("Статус обновлён.");});
 const book=$("lessonText");
 let bookVersion=0,expiryTimer;
 function closeBook(){
  StudyHabit.track(()=>false);
  bookVersion++;clearTimeout(expiryTimer);
  stopVoice();
  book.replaceChildren();
 }
 function node(parent,tag,text){
  const n=document.createElement(tag);n.textContent=text;parent.append(n);return n;
 }
 function button(parent,text,click){
  const n=node(parent,"button",text);n.type="button";n.onclick=click;return n;
 }
 let player=null,voiceId=0;
 function stopVoice(){
  voiceId++;
  if(player){player.pause();player.removeAttribute("src");player=null;}
  if(window.speechSynthesis)window.speechSynthesis.cancel();
 }
 let learner="";
 let studyRows=new Map(), studyLoaded=false, studyReady=false, reviewWrites=Promise.resolve();
 const syncMessage="✓ A fiókodba mentve / Сохранено в аккаунте";
 const offlineNote="A fiókba nem sikerült menteni. A változás ezen az eszközön várakozik. / Не удалось сохранить в аккаунте. Изменение ожидает отправки на этом устройстве.";
 const studyKey=(slug,item)=>slug+"/"+item;
 const pendingKey=()=> "tm:review-pending:1:"+learner;
 function pendingReviews(){
  try{return JSON.parse(localStorage.getItem(pendingKey())||"{}")||{};}catch{return {};}
 }
 function pendingSave(rows){try{localStorage.setItem(pendingKey(),JSON.stringify(rows));return true;}catch{return false;}}
 function stateEq(a,b){return (a?.stage??null)===(b?.stage??null)&&(a?.day??null)===(b?.day??null);}
 async function reviewRequest(path,body,access=token){
  const res=await fetch(cfg.projectUrl+"/rest/v1/"+path,{method:body?"POST":"GET",cache:"no-store",
   signal:AbortSignal.timeout(6000),
   headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+access,"Content-Type":"application/json"},
   ...(body?{body:JSON.stringify(body)}:{})});
  if(!res.ok)throw Error("Review sync");
  return body?null:res.json();
 }
 async function putStudy(slug,item,row,importOnly,access=token){
  await reviewRequest("rpc/tm_put_study_review",{p_lesson:slug,p_item:item,p_stage:row.stage,p_due:row.day,p_import:importOnly},access);
 }
 function resetStudy(){studyRows=new Map();studyLoaded=false;studyReady=false;reviewWrites=Promise.resolve();}
 async function pullStudy(){
  const session=generation,access=token;
  if(!learner||!access)return;
  try{
   const data=await reviewRequest("tm_study_review?select=lesson_slug,item_key,stage,due_day",null,access);
   if(session!==generation)return;
   studyRows=new Map(data.map(r=>[studyKey(r.lesson_slug,r.item_key),{stage:r.stage,day:r.due_day}]));
   studyLoaded=true;studyReady=true;
   const pending=pendingReviews();
   for(const [k,v] of Object.entries(pending)){
    if(session!==generation||!v?.row)break;
    const remote=studyRows.get(k);
    // Only replay if the server still contains the baseline from this device.
    if((v.known&&stateEq(remote,v.base))||!remote){
     await putStudy(v.slug,v.item,v.row,!v.known,access);
     if(session!==generation)return;
     studyRows.set(k,v.row);
    }else if(!stateEq(remote,v.row)){
     say("Másik eszközön már változott ez az ismétlés; a fiók állapota marad. / Повторение уже изменено на другом устройстве; сохранена версия аккаунта.");
    }
    const current=pendingReviews();
    if(JSON.stringify(current[k])===JSON.stringify(v)){delete current[k];pendingSave(current);}
   }
  }catch{if(session===generation)studyReady=false;}
 }
 function queueStudy(slug,item,row,notify){
  if(!learner)return;
  const session=generation,access=token,k=studyKey(slug,item),pending=pendingReviews();
  const entry={slug,item,row,base:pending[k]?.base??studyRows.get(k)??null,known:pending[k]?.known??studyLoaded};
  pending[k]=entry;const durable=pendingSave(pending);
  notify(durable?"Mentés a fiókba… / Сохранение в аккаунт…":"Mentés… / Сохранение…");
  reviewWrites=reviewWrites.then(async()=>{
   if(session!==generation)return;
   try{
    await putStudy(slug,item,row,false,access);
    if(session!==generation)return;
    studyRows.set(k,row);
    const latest=pendingReviews();if(stateEq(latest[k]?.row,row)){delete latest[k];pendingSave(latest);}
    notify(syncMessage);
   }catch{if(session===generation)notify(durable?offlineNote:"A mentés nem sikerült. / Не удалось сохранить.");}
  });
 }
 function reviewRows(slug,prefix){
  const result={};
  if(studyLoaded)for(const [key,row] of studyRows){
   const start=studyKey(slug,prefix);
   if(key.startsWith(start))result[key.slice(start.length)]=row;
  }
  for(const [key,v] of Object.entries(pendingReviews())){
   if(key.startsWith(studyKey(slug,prefix))&&v?.row)result[v.item.slice(prefix.length)]=v.row;
  }
  return result;
 }
 async function quizKeys(quiz){
  return Promise.all(quiz.map(async row=>{
   const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(row[0].normalize("NFC").trim()));
   return Array.from(new Uint8Array(buf),n=>n.toString(16).padStart(2,"0")).join("");
  }));
 }
 async function importOldReview(slug,keys){
  if(!studyReady)return;
  const session=generation,access=token;
  const old=schedule(slug).filter(x=>keys[x.i]).map(x=>["quiz:"+keys[x.i],{stage:x.step,day:x.day}]);
  for(const [key,value] of Object.entries(localCards(slug)))if(/^(hu|ru):[a-z][a-z-]{1,39}$/.test(key)&&[0,1,2,3].includes(value?.step)&&Number.isInteger(value.day))old.push(["card:"+key,{stage:value.step,day:value.day}]);
  const missing=old.filter(([item])=>!studyRows.has(studyKey(slug,item)));
  try{
   await Promise.all(missing.map(([item,row])=>putStudy(slug,item,row,true,access)));
   if(missing.length&&session===generation)await pullStudy();
  }catch{if(session===generation)studyReady=false;}
 }

 function today(){
  const d=new Date();
  return Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000;
 }
 function reviewKey(slug){return "tm:review:1:"+learner+":"+slug;}
 function schedule(slug){
  if(!learner)return [];
  try{
   const rows=JSON.parse(localStorage.getItem(reviewKey(slug))||"[]");
   return Array.isArray(rows)?rows.filter(r=>Number.isInteger(r?.i)&&r.i>=0&&Number.isInteger(r.day)&&[0,1,2,3].includes(r.step)):[];
  }catch{return [];}
 }
 // Stable expression IDs: text comes from the same existing lesson dialogue as the roleplay or reading.
 const cardPicks={
  "a1-konyvtari-jegy":[["register","Jó napot! Szeretnék beiratkozni."],["identity","Hozott személyi igazolványt?"],["hand-over","Igen, tessék."],["loan-term","Kész. Mennyi időre vihetem el a könyvet?"],["hungarian-book","Kaphatok egy könyvet magyarul?"]],
  "a2-szallitasi-cim":[["call-order","Jó napot! A holnapi rendelésem miatt telefonálok."],["address-change","A régi címem van a visszaigazolásban. Még átírható?"],["courier","Igen, a futár még nem vette át a csomagot."],["floor","A Diófa utca 8-ba megy. Melyik emelet?"],["call-me","A másodikra. Ha nem találja a kaput, hívjon fel!"]],
  "a1-pekseg":[["serve","Mit adhatok?"],["rolls","Két kiflit kérek."],["one-enough","Igen, egy is elég."],["eat-here","Itt iszom meg."],["to-go","Elviszem, köszönöm."]],
  "a1-ruha":[["size","Jó a méret?"],["too-small","Kicsi az ing."],["try-on","Igen, felpróbálom."],["looking-blue","Nem, köszönöm. Kéket keresek."],["buy","Igen, megveszem."]],
  "a1-ruhatar":[["leave","Mit szeretne itt hagyni?"],["coat","Csak a kabátomat."],["empty","Üres a zsebe?"],["take-key","Egy pillanat, kiveszem a kulcsot."],["keep-laptop","A laptopot vigye magával!"]],
  "a2-csomagpont":[["pickup-code","Megkapta az átvételi kódot?"],["phone-at-home","Igen, de otthon maradt a telefonom."],["remember-code","Emlékszik a kódra?"],["come-back","Nem, inkább visszajövök."],["near-post","Az a másik pont, a posta mellett."]],
  "a2-idopontcsere":[["alternative-day","A szerda helyett melyik nap lenne jó?"],["available","Csütörtök délután ráérek."],["half-past-three","Csak fél négyre van hely. Megfelel?"],["arrive-four","Sajnos csak négyre érek oda."],["next-week","Akkor nézzük meg a jövő hetet!"]],
  "a2-szomszed":[["umbrella","Kölcsönadnád az esernyődet?"],["return","Persze. Mikor hozod vissza?"],["tomorrow","Holnap reggel jó lesz?"],["parcel","Átvennéd helyettem a csomagomat?"],["send-message","Persze, küldj egy üzenetet!"]],
  "a2-elveszett":[["left-on-bus","Mit hagyott a buszon?"],["black-umbrella","Egy fekete esernyőt."],["keyring","A kulcscsomómat keresem."],["window","Hátul, az ablak mellett."],["behind-driver","Elöl, a sofőr mögött."]]
 };
 const cardKey=(slug)=>"tm:cards:1:"+learner+":"+slug;
 function localCards(slug){
  if(!learner)return {};
  try{
   const data=JSON.parse(localStorage.getItem(cardKey(slug))||"{}");
   return data&&typeof data==="object"&&!Array.isArray(data)?data:{};
  }catch{return {};}
 }
 function cardState(slug){
  const local=studyReady?{}:localCards(slug);
  for(const [k,v] of Object.entries(reviewRows(slug,"card:"))){
   if(v.stage<4)local[k]={step:v.stage,day:v.day};else delete local[k];
  }
  return local;
 }
 function renderCards(box,slug,scene){
  const cards=cardPicks[slug].map(([id,hu])=>[id,scene.find(pair=>pair[0]===hu)]).filter(([,pair])=>pair);
  if(!cards.length){box.remove();return;}
  node(box,"summary","Szókártyák / Карточки · "+cards.length);
  const menu=node(box,"div","");
  const panel=node(box,"div","");
  const saveNote=node(box,"p","");saveNote.setAttribute("role","status");
  const directions=[["hu","ru","Magyar → orosz / С венгерского на русский"],["ru","hu","Orosz → magyar / С русского на венгерский"]];
  const plan=[1,3,7,21];
  const key=(card,from)=>from+":"+card[0];
  const due=(from)=>cards.filter(c=>{
   const row=cardState(slug)[key(c,from)];
   return Number.isInteger(row?.day)&&row.day<=today();
  });
  const title=(parent,tag,value,lang)=>{const el=node(parent,tag,value);el.lang=lang;return el;};
  function showMenu(){
   panel.replaceChildren();menu.replaceChildren();menu.hidden=false;
   node(menu,"p","Mondd ki a választ, mielőtt felfeded! Ez nem pontozott. / Произнесите ответ до открытия карточки. Баллы не начисляются.");
   node(menu,"small",studyReady?"Az ismétlés a fiókodhoz tartozik. / Повторения сохраняются в аккаунте.":"A fiókszinkron most nem érhető el. / Синхронизация пока недоступна.");
   for(const direction of directions){
    const waiting=due(direction[0]);
    if(waiting.length)button(menu,"Esedékes / К повторению · "+direction[0].toUpperCase()+" → "+direction[1].toUpperCase()+" · "+waiting.length,()=>start(direction,waiting));
    button(menu,direction[2],()=>start(direction,cards));
   }
  }
  function start(direction,chosen){
   menu.hidden=true;
   const [from,to]=direction, revisit=new Set();
   function step(index){
    panel.replaceChildren();
    if(index>=chosen.length){
     node(panel,"p",revisit.size?"A nehéz kártyákat ismételheted most vagy később. / Трудные карточки можно повторить сейчас или позже.":"✓ A kör kész. / Раунд завершён.");
     if(revisit.size)button(panel,"Nehéz kártyák újra / Повторить трудные · "+revisit.size,()=>start(direction,chosen.filter(c=>revisit.has(c[0]))));
     button(panel,"← Irány választása / Выбрать направление",showMenu);
     panel.querySelector("button")?.focus();return;
    }
    const card=chosen[index], [id,[hu,ru]]=card;
    node(panel,"small",direction[2]+" · "+(index+1)+" / "+chosen.length);
    const prompt=title(panel,"p",from==="hu"?hu:ru,from);
    prompt.tabIndex=-1;prompt.focus({preventScroll:true});
    const reveal=button(panel,"Válasz felfedése / Показать ответ",()=>{
     reveal.remove();
     const answer=title(panel,"p",to==="hu"?hu:ru,to);
     answer.tabIndex=-1;answer.focus({preventScroll:true});
     node(panel,"small","Hasonlítsd össze. Az azonos értelmű válasz is jó. / Сравните. Другой вариант с тем же смыслом тоже подходит.");
     function rate(ok){
      StudyHabit.answer("card:"+slug+":"+key(card,from),false);
      const rows=cardState(slug), k=key(card,from), old=rows[k];
      let changed=false;
      if(!ok){rows[k]={step:0,day:today()};revisit.add(id);changed=true;}
      else if(!old||old.day<=today()){
       const n=Math.min(old?.step||0,3);
       rows[k]={step:Math.min(3,n+1),day:today()+plan[n]};
       changed=true;
      }
      try{if(!learner)throw Error();localStorage.setItem(cardKey(slug),JSON.stringify(rows));}
      catch{
       if(!panel.querySelector("[role=alert]"))node(panel,"p","Nem sikerült menteni ezen az eszközön. / Не удалось сохранить на этом устройстве.").setAttribute("role","alert");
       return;
      }
      if(changed)queueStudy(slug,"card:"+k,{stage:rows[k]?.step??4,day:rows[k]?.day??today()},msg=>saveNote.textContent=msg);
      step(index+1);
     }
     button(panel,"Tudtam / Вспомнил(а)",()=>rate(true));
     button(panel,"Ismétlem / Повторить",()=>rate(false));
    });
    button(panel,"← Irány választása / Выбрать направление",showMenu);
   }
   step(0);
  }
  showMenu();
 }
 const beginnerContrast={
  "a1-pekseg":["Что вы хотите? Воду или кофе?","A Mit? kérdésre válaszolva a főnév tárgyragot kap: víz → vizet, kávé → kávét."],
  "a1-ruha":["Мне впору или мне удобно?","Ruha méretéről: jó rám. Megfelelő időpontról: jó nekem."],
  "a1-ruhatar":["Семнадцать или семьдесят?","A tizenhét végén a hét hallható; a hetven elején a het-. Hasonló pár: tizennégy és negyven."],
  "a2-csomagpont":["Где? Куда? До какого места?","A gyógyszertárban: már bent vagyok. A gyógyszertárba: oda megyek be. A gyógyszertárig: odáig megyek."],
  "a2-elveszett":["Моё или мои?","Magyarul nincs nyelvtani nem: a táska és a kulcs is az enyém lehet. Több tárgy: az enyéim. Egy kulcscsomó egy tárgy."],
  "a2-idopontcsere":["В среду или на среду?","Szerdán telefonálok: akkor történik. Szerdára kérek időpontot: arra a napra szól az időpont."],
  "a2-szomszed":["В пять или к пяти?","Ötkor: az öt órai időpontban. Ötre: addigra, akár korábban is. Fél öt: 4:30 vagy 16:30."]
 };
 const firstWords=[
  ["igen","да"],["nem","нет"],["kérem","пожалуйста (когда просим)"],
  ["köszönöm","спасибо"],["szia","привет (неформально)"],["bocsánat","извините"]
 ];
 const firstSentences=[["Igen, kérem.","Да, пожалуйста."],["Nem, köszönöm.","Нет, спасибо."]];
 function starterKey(id){return "tm:a1-start:1:"+learner+":"+id;}
 function starterDone(id){try{return localStorage.getItem(starterKey(id))==="done";}catch{return false;}}
 function starterPosition(id){
  try{const pos=Number(localStorage.getItem(starterKey(id)+":step"));return Number.isInteger(pos)&&pos>0?pos:0;}catch{return 0;}
 }
 function saveStarter(id){try{localStorage.setItem(starterKey(id),"done");localStorage.removeItem(starterKey(id)+":step");}catch{}}
 function renderStarter(box,words,sentences,finish,skip,id){
  const steps=[...words.map(pair=>[true,pair]),...sentences.map(pair=>[false,pair])];
  function step(index,focus){
   if(id)try{localStorage.setItem(starterKey(id)+":step",String(index));}catch{}
   stopVoice();
   box.replaceChildren();
   const [word,[hu,ru]]=steps[index];
   const header=node(box,"h4",word?"1. Слова":"2. Короткие фразы");
   const inStep=word?index+1:index-words.length+1, total=word?words.length:sentences.length;
   node(box,"small",inStep+" / "+total);
   const phrase=node(box,"h3",hu);phrase.lang="hu";phrase.tabIndex=-1;
   const translation=node(box,"details","");translation.className="ruHint";
   node(translation,"summary","Перевод на русский");
   node(translation,"div",ru).lang="ru";
   const audioState=node(box,"small","");audioState.setAttribute("role","status");
   button(box,"▶ Послушать",()=>{
    if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){
     audioState.textContent="A felolvasás nem érhető el. / Озвучка недоступна.";return;
    }
    const voice=speechSynthesis.getVoices().find(v=>/^hu(?:[-_]|$)/i.test(v.lang));
    if(!voice){
     audioState.textContent="Magyar készülékhang szükséges. / Нужен венгерский голос на устройстве.";return;
    }
    stopVoice();audioState.textContent="";
    const utterance=new SpeechSynthesisUtterance(hu);utterance.lang="hu-HU";utterance.voice=voice;utterance.rate=.8;
    utterance.onerror=e=>{if(e.error!=="interrupted"&&e.error!=="canceled")audioState.textContent="A felolvasás nem érhető el. / Озвучка недоступна.";};
    speechSynthesis.speak(utterance);
   });
   node(box,"p","Повторите вслух.");
   if(index+1<steps.length)button(box,index===words.length-1?"К коротким фразам":"Далее",()=>step(index+1,true));
   else button(box,"Перейти к диалогу",()=>{stopVoice();finish();});
   if(index>0)button(box,"← Назад",()=>step(index-1,true));
   if(skip)button(box,"Я уже знаю эти слова",()=>{stopVoice();skip();});
   if(focus)phrase.focus();
  }
  if(!steps.length){finish();return;}
  step(id?Math.min(starterPosition(id),steps.length-1):0,false);
 }
 // One durable, account-scoped pending answer. Never store credentials or
 // Premium content; only the question/answer indices and revision identifiers.
 const revisioned=slug=>/^a[12]-/.test(slug);
 const uuid=v=>typeof v==="string"&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v);
 const answerKey=slug=>"tm:answer-pending:1:"+learner+":"+slug;
 function readAnswer(slug){
  if(!learner||!revisioned(slug))return null;
  const raw=localStorage.getItem(answerKey(slug));if(raw===null)return null;
  const p=JSON.parse(raw);
  if(!p||!uuid(p.operation)||!(p.expected===null||uuid(p.expected))||
     !Number.isInteger(p.index)||p.index<0||!Number.isInteger(p.answer)||p.answer<0)throw Error("Не удалось прочитать ожидающий ответ.");
  return p;
 }
 function forgetAnswer(key,p){
  // A different tab's pending answer may not be erased.
  const current=JSON.parse(localStorage.getItem(key)||"null");
  if(current?.operation===p.operation)localStorage.removeItem(key);
 }
 async function deliverAnswer(slug,p,key){
  const session=generation;
  const r=await call({action:"progress",slug,...p});
  if(!r.saved||r.progress?.revision!==p.operation||r.progress.answered!==p.index+1)throw Error("Не удалось подтвердить сохранение.");
  if(session!==generation)throw Error("Сеанс изменился.");
  // Even if clearing storage fails, replaying this same id is harmless.
  try{forgetAnswer(key,p);}catch{}
  return r.progress;
 }
 function activity(a,slug,saved,recorded=[],daily=false,keys=[]){
  const a1=slug.startsWith("a1-")&&!daily&&a.words?.length&&a.lines.length;
  const prep=a1?node(book,"section",""):null;
  const body=node(book,"div","");
  if(prep){
   prep.className="nextStep a1-prep";
   const words=a.words.slice(0,4);
   const sentences=a.lines.filter(([hu])=>hu.trim().split(/\s+/).length<=7).slice(0,2);
   const open=()=>{
    saveStarter(slug);prep.hidden=true;body.hidden=false;
    const target=body.querySelector("h3,button");target?.focus();
   };
   const show=()=>{
    stopVoice();body.hidden=true;prep.hidden=false;renderStarter(prep,words,sentences,open,open);
    prep.scrollIntoView({block:"start"});
   };
   button(body,"← Szavak és rövid mondatok / К словам и фразам",show);
   if(starterDone(slug)||saved?.answered>0)prep.hidden=true;
   else{body.hidden=true;renderStarter(prep,words,sentences,open,open,slug);}
  }
  const beginner=Object.hasOwn(cardPicks,slug);
  function pieces(hu,ru){
   const boundary=/(?<=[.!?])\s+/;
   const h=hu.split(boundary),r=ru?.split(boundary);
   return beginner&&r?.length===h.length?h.map((line,i)=>[line,r[i]]):[[hu,ru]];
  }
  function paired(parent,hu,ru){
   for(const [h,r] of pieces(hu,ru)){node(parent,"p",h).lang="hu";hint(parent,r);}
  }
  function hint(parent,ru,label="Перевод"){
   if(!ru)return;
   const d=node(parent,"details","");d.className="ruHint";
   const summary=node(d,"summary",label);summary.lang="ru";
   const txt=node(d,"div",ru);txt.lang="ru";
  }
  const voiceStatus=node(body,"p","");voiceStatus.setAttribute("role","status");
  function play(start,all=false){
   stopVoice();const serial=voiceId;
   const fail=()=>{if(serial===voiceId)voiceStatus.textContent="A hang nem érhető el. / Аудио недоступно.";};
   async function line(i){
    if(serial!==voiceId)return;
    const done=()=>{if(serial!==voiceId)return;if(all&&i+1<a.lines.length)line(i+1);else{player=null;voiceStatus.textContent="";}};
    voiceStatus.textContent=(i+1)+" / "+a.lines.length+(recorded[i]?" · ElevenLabs":" · Böngészőhang / Голос браузера");
    if(recorded[i]){
     try{
      const data=await call({action:"audio",slug,line:i});
      if(serial!==voiceId)return;
      if(data.audio){
       player=new Audio("data:audio/mpeg;base64,"+data.audio);
       player.onended=done;player.onerror=fail;await player.play();return;
      }
     }catch{fail();return;}
    }
    const synth=window.speechSynthesis;if(!synth){fail();return;}
    const u=new SpeechSynthesisUtterance(a.lines[i][0]);
    u.lang="hu-HU";u.rate=.95;
    const hu=synth.getVoices().filter(v=>v.lang.toLowerCase().startsWith("hu"));
    const voice=hu.find(v=>v.localService)||hu[0];if(voice)u.voice=voice;
    u.onend=done;u.onerror=fail;synth.speak(u);
   }
   line(start);
  }
  button(body,"▶ Teljes párbeszéd / Весь диалог",()=>play(0,true));
  button(body,"■ Leállítás / Стоп",()=>{stopVoice();voiceStatus.textContent="";});


  const transcript=document.createElement("div");
  const hideText=a.listen&&!!(window.speechSynthesis||recorded.some(Boolean));
  transcript.hidden=hideText;
  if(a.listen){
   const [idx,hu,ru]=a.listen;
   const listening=node(body,"section","");listening.className="ear";
   node(listening,"h3","Először hallgasd meg! / Сначала послушайте!");
   node(listening,"strong",hu);hint(listening,ru);
   button(listening,"▶ Mondat / Реплика",()=>play(idx));
   const reveal=node(listening,"details","");node(reveal,"summary","Ellenőrzés / Проверить");
   paired(reveal,a.lines[idx][0],a.lines[idx][1]);
  }
  const toggleText=button(body,"",()=>{transcript.hidden=!transcript.hidden;syncText();});
  function syncText(){
   toggleText.textContent=transcript.hidden?"Párbeszéd megnyitása / Показать диалог":"Szöveg elrejtése / Скрыть текст";
   toggleText.setAttribute("aria-expanded",String(!transcript.hidden));
  }
  syncText();body.append(transcript);
  if(a.contrast){
   const [title,why,prompt,ru,solution,answerRu]=a.contrast;
   const tip=node(body,"details","");
   node(tip,"summary","Magyarul másképp / Как сказать по-венгерски · "+title);
   if(beginnerContrast[slug]){
    const [titleRu,whyHu]=beginnerContrast[slug];
    hint(tip,titleRu,"Перевод заголовка");
    node(tip,"p",whyHu).lang="hu";hint(tip,why);
   }else node(tip,"p",why).lang="ru";
   paired(tip,prompt,ru);
   const answer=node(tip,"details","");node(answer,"summary","Saját válasz után nézd meg! / Сначала скажите сами, затем проверьте");
   paired(answer,solution,answerRu);
  }
  const cardBox=!daily&&cardPicks[slug]?node(body,"details",""):null;
  if(cardBox)cardBox.className="nextStep flashcards";
  if(a.words){
   const words=node(body,"details","");node(words,"summary","Szókincs / Словарь");
   for(const [hu,ru] of a.words)hint(words,ru,hu+" · RU");
  }
  node(transcript,"p","Kattints egy mondatra a fordításhoz. / Нажмите на реплику, чтобы увидеть перевод.");
  for(const [n,[hu,ru]] of a.lines.entries()){
   const box=node(transcript,"div","");box.className="utterance";
   for(const [h,r] of pieces(hu,ru)){
    const toggle=button(box,h,()=>{translation.hidden=!translation.hidden;toggle.setAttribute("aria-expanded",String(!translation.hidden));});
    toggle.className="line";toggle.lang="hu";toggle.setAttribute("aria-expanded","false");
    const translation=node(box,"p",r||"");translation.lang="ru";translation.hidden=true;
   }
   button(box,"▶ HU",()=>play(n)).setAttribute("aria-label","Felolvasás / Слушать · "+hu);

  }
  const drills={
   "a1-pekseg":["Szám után egyes szám","Единственное число после числительных","A szám már jelzi a mennyiséget. A főnév egyes számban marad, és itt tárgyragot kap.","В отличие от русского, после числительного венгерское существительное остаётся в единственном числе. Здесь оно стоит в винительном падеже.",
    ["Két … kérek.","kiflit","kifliket","Дайте, пожалуйста, два рогалика.","рогалик","рогалики"],
    ["Három … veszek.","zsemlét","zsemléket","Я куплю три булочки.","булочка","булочки"],
    ["Négy … kérek.","pogácsát","pogácsákat","Дайте, пожалуйста, четыре несладкие булочки.","несладкая булочка","несладкие булочки"]],
   "a1-ruha":["Ez vagy ezt?","Ez или ezt?","Ha azt kérdezed, hogy mit, az ez is kap egy t-t. Ezt az inget kérem. Ha az ing az alany, akkor ez marad.","В ответе на вопрос «что?» при глаголе kérem указательное слово тоже получает окончание -t. Если рубашка — подлежащее, остаётся ez.",
    ["… az inget kérem.","Ezt","Ez","Дайте мне эту рубашку, пожалуйста.","эту","эта"],
    ["… a kabát drága.","Ez","Ezt","Это пальто дорогое.","это (именительный падеж)","это (винительный падеж)"],
    ["… a szoknyát felpróbálom.","Ezt","Ez","Я примерю эту юбку.","эту","эта"]],
   "a1-ruhatar":["Hol vagy hová?","Где или куда?","Hol van? A ruhatárban. Hová megy? A ruhatárba.","Где? В гардеробе. Куда? В гардероб. Для места используйте -ban/-ben, для движения внутрь — -ba/-be.",
    ["A kabátom a … van.","ruhatárban","ruhatárba","Моё пальто в гардеробе.","в гардеробе","в гардероб"],
    ["Bemegyek a … .","terembe","teremben","Я вхожу в зал.","в зал","в зале"],
    ["A jegyet a … tartom.","zsebemben","zsebembe","Я храню номерок в кармане.","в моём кармане","в мой карман"]],
   "a2-csomagpont":["Miért vagy hol?","За чем или где?","Amiért jössz, az -ért ragot kap. A helyet itt a -ban vagy a -ben jelöli.","Когда вы приходите за чем-то, используйте -ért. Место в этих примерах обозначается окончанием -ban или -ben.",
    ["A … jöttem.","csomagomért","csomagomban","Я за своей посылкой.","за моей посылкой","в моей посылке"],
    ["A könyv a … van.","dobozban","dobozért","Книга в коробке.","в коробке","за коробкой"],
    ["Elmegyek a … a postára.","levélért","levélben","Я схожу на почту за письмом.","за письмом","в письме"]],
   "a2-idopontcsere":["Mikor vagy mikorra?","Когда или на какое время?","Háromkor kezdődik, de háromra foglalok időpontot.","Событие начинается в три часа (háromkor), а записываются на три часа (háromra).",
    ["Mikorra foglaltál időpontot? … .","Négyre","Négykor","На какое время ты записался? На четыре.","на четыре","в четыре"],
    ["A könyvtár reggel … nyit.","nyolckor","nyolcra","Библиотека открывается в восемь утра.","в восемь","к восьми"],
    ["Mikorra tegyük át? …, ha lehet.","Ötre","Ötkor","На какое время перенесём? На пять, если можно.","на пять","в пять"]],
   "a2-szomszed":["Én téged","Я тебя","Ha én vagyok az alany, és téged vagy titeket a tárgy, az ige végén -lak vagy -lek áll.","Если подлежащее — я, а прямое дополнение — тебя или вас (titeket), глагол получает окончание -lak или -lek.",
    ["Nem … téged?","zavarlak","zavarok","Я тебе не мешаю?","мешаю тебе","мешаю (без указания кому)"],
    ["Este … téged.","felhívlak","felhívom","Я позвоню тебе вечером.","позвоню тебе","позвоню ему или ей"],
    ["Jól … titeket.","értelek","értem","Я вас хорошо понимаю.","понимаю вас (titeket)","понимаю его или её"]],
   "a2-elveszett":["Egy kulcs vagy a kulcs?","Какой-то ключ или конкретный ключ?","Egy kulcsot keresek. Ha már tudjuk, melyiket, akkor a kulcsot keresem.","С неопределённым дополнением egy kulcsot нужна форма keresek, с определённым a kulcsot — keresem.",
    ["Egy kulcscsomót … .","keresek","keresem","Я ищу связку ключей.","ищу (неопределённое дополнение)","ищу (определённое дополнение)"],
    ["A piros kulcsot … .","keresem","keresek","Я ищу тот самый красный ключ.","ищу (определённое дополнение)","ищу (неопределённое дополнение)"],
    ["Egy fekete táskát … .","látok","látom","Я вижу какую-то чёрную сумку.","вижу (неопределённое дополнение)","вижу (определённое дополнение)"]]
  };
  if(cardBox&&!drills[slug])renderCards(cardBox,slug,a.lines);
  if(drills[slug]){
   const [title,titleRu,rule,ruleRu,...examples]=drills[slug];
   const box=node(body,"details","");box.className="nextStep grammar";
   node(box,"summary","Nyelvtani próba / Грамматика · "+title);
   hint(box,titleRu);
   const panel=node(box,"div","");
   function practice(todo,help=false){
    panel.replaceChildren();
    if(!todo.length){
     node(panel,"strong","✓ Mindhárom mondat sikerült! / Все три предложения верны!");
     button(panel,"Gyakorlás újra / Повторить",()=>practice([0,1,2]));return;
    }
    const [i,...rest]=todo;
    const [prompt,right,wrong,ru,r1,r2]=examples[i];
    node(panel,"p","Kész / Готово · "+(3-todo.length)+" / 3");
    if(help){node(panel,"p",rule);hint(panel,ruleRu);}
    node(panel,"strong",prompt.replace("…","___").replace(" .","."));hint(panel,ru);
    const opts=node(panel,"div","");
    const result=node(panel,"div","");result.setAttribute("role","status");
    for(const j of Math.random()<.5?[0,1]:[1,0]){
     const option=node(opts,"div","");
     button(option,j?wrong:right,()=>{
      opts.querySelectorAll("button").forEach(b=>b.disabled=true);
      StudyHabit.answer("grammar:"+slug+":"+i,!j);
      node(result,"p",(j?"Javítás / Исправление · ":"✓ ")+prompt.replace("…",right).replace(" .","."));
      hint(result,ru);
      if(!help){node(result,"p",rule);hint(result,ruleRu);}
      const next=j&&rest.length?[rest[0],i,...rest.slice(1)]:j?todo:rest;
      button(result,j?(rest.length?"Segítséggel tovább / Дальше с подсказкой":"Próbáld újra / Ещё раз"):rest.length?"Következő mondat / Далее":"Összegzés / Итог",()=>practice(next,!!j));
     });
     hint(option,j?r2:r1,"RU");
    }
   }
   practice([0,1,2]);
   const writing={
    "a1-pekseg":[
     ["Kérj két zsemlét!","Попросите две булочки.","Két zsemlét kérek.","Дайте, пожалуйста, две булочки.","Kérek két zsemlét."],
     ["Kérj öt kiflit!","Попросите пять рогаликов.","Öt kiflit kérek.","Дайте, пожалуйста, пять рогаликов.","Kérek öt kiflit."]],
    "a1-ruha":[
     ["Kérd ezt a kabátot!","Попросите это пальто.","Ezt a kabátot kérem.","Дайте мне это пальто, пожалуйста.","Ezt a kabátot szeretném."],
     ["Mondd, hogy ez a ruha túl nagy!","Скажите, что это платье слишком большое.","Ez a ruha túl nagy.","Это платье слишком большое.","Túl nagy ez a ruha."]],
    "a1-ruhatar":[
     ["Hol a táskád? A ruhatárban hagytad. Válaszolj egész mondattal!","Где ваша сумка? Вы оставили её в гардеробе. Ответьте полным предложением.","A táskám a ruhatárban van.","Моя сумка в гардеробе.","A ruhatárban van a táskám."],
     ["Hová mész? A ruhatár a célod.","Куда вы идёте? Вам нужно в гардероб.","A ruhatárba megyek.","Я иду в гардероб.","Megyek a ruhatárba."]],
    "a2-csomagpont":[
     ["Mondd el, hogy a saját csomagodért jöttél!","Скажите, что пришли за своей посылкой.","A csomagomért jöttem.","Я за своей посылкой.","Én a csomagomért jöttem."],
     ["Mondd el, hogy holnap mész a levélért!","Скажите, что завтра пойдёте за письмом.","Holnap megyek a levélért.","Завтра я пойду за письмом.","A levélért holnap megyek."]],
    "a2-idopontcsere":[
     ["Mondd meg, hogy ötre foglaltál időpontot!","Скажите, что записались на пять часов.","Ötre foglaltam időpontot.","Я записался на пять часов.","Ötre foglaltam egy időpontot."],
     ["Erősítsd meg, hogy csütörtökön ötkor jössz!","Подтвердите, что придёте в четверг в пять.","Csütörtökön ötkor jövök.","Я приду в четверг в пять.","Csütörtökön öt órakor jövök."]],
    "a2-szomszed":[
     ["Kérdezd meg a szomszédodat tegezve, hogy nem zavarod-e!","Спросите соседа на «ты», не мешаете ли вы ему.","Nem zavarlak?","Я тебе не мешаю?","Nem zavarlak téged?"],
     ["Ígérd meg a barátodnak, hogy este felhívod!","Пообещайте другу, что позвоните ему вечером.","Este felhívlak.","Я позвоню тебе вечером.","Felhívlak este."]],
    "a2-elveszett":[
     ["Mondd el, hogy egy piros táskát keresel!","Скажите, что ищете красную сумку.","Egy piros táskát keresek.","Я ищу красную сумку.","Keresek egy piros táskát."],
     ["Most a saját piros táskádat keresed. Mit mondasz?","Теперь вы ищете свою красную сумку. Что вы скажете?","A piros táskámat keresem.","Я ищу свою красную сумку.","Keresem a piros táskámat."]]
   };
   const pen=node(body,"details","");pen.className="nextStep writing";
   node(pen,"summary","Önálló mondatalkotás / Составьте предложение");
   const sheet=node(pen,"div","");
   const clean=t=>t.normalize("NFC").toLocaleLowerCase("hu").trim().replace(/[.!?]+$/,"").trim().replace(/\s+/g," ");
   const plain=t=>clean(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"");
   const drafts=["",""];
   function compose(i){
    sheet.replaceChildren();
    const [task,translation,model,meaning,alternative]=writing[slug][i];
    const label=node(sheet,"label",(i+1)+" / 2 · "+task);label.htmlFor="ownSentence";
    hint(sheet,translation);
    const input=node(sheet,"textarea","");input.id="ownSentence";input.lang="hu";input.rows=3;input.maxLength=250;input.value=drafts[i];
    input.style.cssText="box-sizing:border-box;width:100%;font:inherit;padding:.5em;margin:.5em 0;resize:vertical";
    const tip=node(sheet,"details","");node(tip,"summary","Nyelvtani segítség / Подсказка");node(tip,"p",rule);hint(tip,ruleRu);
    const response=node(sheet,"div","");response.setAttribute("role","status");
    const check=button(sheet,"Ellenőrzés / Проверить",()=>{
     const found=[model,alternative].find(x=>plain(x)===plain(input.value));
     response.replaceChildren();
     if(!clean(input.value)){input.focus();return;}
     if(found&&clean(found)===clean(input.value)){
      node(response,"p","✓ A válaszod megfelel a mintának. / Ваш ответ соответствует образцу.");
      node(response,"p",found);hint(response,meaning);
     }else if(found){
      node(response,"p","Figyelj az ékezetekre! / Проверьте диакритические знаки.");
      node(response,"p",found);hint(response,meaning);
     }else node(response,"p","Másképp fogalmaztál. Ez is lehet jó. Hasonlítsd össze a mintával! / Ваш вариант тоже может быть верным. Сравните с образцом.");
     example.hidden=false;
    });
    const example=node(sheet,"details","");node(example,"summary","Megoldási minta / Образец");node(example,"p",model);hint(example,meaning);
    function edit(){drafts[i]=input.value;response.replaceChildren();check.disabled=!clean(input.value);example.hidden=true;example.open=false;}
    input.oninput=edit;edit();
    button(sheet,i?"← Első helyzet / Первая ситуация":"Második helyzet / Вторая ситуация →",()=>{compose(1-i);sheet.querySelector("textarea").focus();});
   }
   compose(0);
   const scenes={"a1-pekseg":[["Mit adhatok?","Что вам дать?"],["Két kiflit kérek.","Дайте, пожалуйста, два рогалика."],["Már csak egy van. Megfelel?","Остался только один. Подойдёт?"],["Igen, egy is elég.","Да, одного хватит."],["Tessék, itt a kifli.","Вот ваш рогалик."],["Akkor inkább két zsemlét kérek.","Тогда лучше две булочки."],["Tessék, két friss zsemle.","Вот две свежие булочки."],["Egy kávét kérek.","Мне кофе, пожалуйста."],["Itt issza meg vagy elviszi?","Здесь будете пить или с собой?"],["Itt iszom meg.","Выпью здесь."],["Akkor csészében adom.","Тогда подам в чашке."],["Elviszem, köszönöm.","С собой, спасибо."],["Tessék, itt a fedél is.","Пожалуйста, вот и крышка."]],"a1-ruha":[["Jó a méret?","Размер подходит?"],["Kicsi az ing.","Рубашка мала."],["Van nagyobb, de csak fehér. Megnézi?","Есть на размер больше, но только белая. Посмотрите?"],["Igen, felpróbálom.","Да, я примерю."],["Tessék, itt a fehér ing.","Вот белая рубашка."],["Nem, köszönöm. Kéket keresek.","Нет, спасибо. Я ищу синюю."],["Kék talán holnap lesz.","Возможно, завтра будут синие."],["Igen, jó. Mennyibe kerül?","Да, подходит. Сколько стоит?"],["Ötezer forint. Kéri?","Пять тысяч форинтов. Берёте?"],["Igen, megveszem.","Да, беру."],["A pénztár balra van.","Касса слева."],["Még gondolkodom.","Я ещё подумаю."],["Rendben, nézzen körül nyugodtan!","Хорошо, посмотрите ещё, не спешите!"]],"a1-ruhatar":[["Mit szeretne itt hagyni?","Что вы хотите оставить?"],["Csak a kabátomat.","Только пальто."],["Üres a zsebe?","В кармане ничего нет?"],["Igen, üres.","Да, карман пуст."],["Köszönöm, itt a száma.","Спасибо, вот ваш номерок."],["Egy pillanat, kiveszem a kulcsot.","Минутку, я достану ключ."],["Rendben, most már felakasztom.","Хорошо, теперь повешу пальто."],["A táskámat.","Сумку."],["Van benne laptop?","В ней есть ноутбук?"],["Igen, van.","Да, есть."],["A laptopot vigye magával!","Ноутбук возьмите с собой!"],["Nincs, csak egy könyv.","Нет, только книга."],["Akkor itt hagyhatja.","Тогда можете оставить её здесь."]],"a2-csomagpont":[["Megkapta az átvételi kódot?","Вы получили код для получения посылки?"],["Igen, de otthon maradt a telefonom.","Да, но телефон остался дома."],["Emlékszik a kódra?","Помните код?"],["Igen, hat, kettő, négy, nyolc.","Да, шесть, два, четыре, восемь."],["Ez az, már hozom is a csomagot.","Всё верно, сейчас принесу посылку."],["Nem, inkább visszajövök.","Нет, лучше зайду позже."],["Hatig itt vagyunk.","Мы здесь до шести."],["Még nem. Megnézné, hogy ide érkezett-e a csomag?","Пока нет. Посмотрите, пожалуйста, сюда ли пришла посылка."],["Melyik utcát írja az értesítő?","Какая улица указана в уведомлении?"],["A Fő utcát.","Улица Фё."],["Akkor jó helyen jár. Ellenőrzöm a rendelést.","Тогда вы пришли по адресу. Проверю заказ."],["A Petőfi utcát.","Улица Петёфи."],["Az a másik pont, a posta mellett.","Это другой пункт, рядом с почтой."]],"a2-idopontcsere":[["A szerda helyett melyik nap lenne jó?","Какой день вам подойдёт вместо среды?"],["Csütörtök délután ráérek.","В четверг после обеда я свободен."],["Csak fél négyre van hely. Megfelel?","Есть место только на половину четвёртого. Подойдёт?"],["Igen, akkor csütörtökön fél négykor jövök.","Да, тогда я приду в четверг в половине четвёртого."],["Beírtam csütörtökre, tizenöt harmincra.","Записала вас на четверг, на пятнадцать тридцать."],["Sajnos csak négyre érek oda.","К сожалению, смогу прийти только к четырём."],["Akkor nézzük meg a jövő hetet!","Тогда давайте посмотрим следующую неделю!"],["Pénteken délelőtt tudnék menni.","Я мог бы прийти в пятницу до обеда."],["Kilenc vagy tizenegy lenne jobb?","Лучше в девять или в одиннадцать?"],["Kilencet kérek.","На девять, пожалуйста."],["Várjuk pénteken kilenckor.","Ждём вас в пятницу в девять."],["Inkább tizenegyre jönnék.","Я бы лучше пришёл к одиннадцати."],["Rendben, pénteken tizenegykor találkozunk.","Хорошо, увидимся в пятницу в одиннадцать."]],"a2-szomszed":[["Szia! Miben segíthetek?","Привет! Чем могу помочь?"],["Kölcsönadnád az esernyődet?","Одолжишь мне зонт?"],["Persze. Mikor hozod vissza?","Конечно. Когда вернёшь?"],["Még ma este.","Сегодня вечером."],["Jó, hét után itthon leszek.","Хорошо, после семи буду дома."],["Holnap reggel jó lesz?","Завтра утром подойдёт?"],["Igen, de nyolc előtt, kérlek!","Да, только до восьми, пожалуйста!"],["Átvennéd helyettem a csomagomat?","Получишь за меня посылку?"],["Mikor jön a futár?","Когда приедет курьер?"],["Kettő és három között.","Между двумя и тремя."],["Akkor itthon leszek, szívesen átveszem.","Я буду дома, с удовольствием получу."],["Még nem tudom. Írhatok később?","Пока не знаю. Можно написать позже?"],["Persze, küldj egy üzenetet!","Конечно, пришли сообщение!"]],"a2-elveszett":[["Mit hagyott a buszon?","Что вы оставили в автобусе?"],["Egy fekete esernyőt.","Чёрный зонт."],["Kettőt is találtunk. Milyen a nyele?","Мы нашли два. Какая у него ручка?"],["Sárga szalag van rajta.","На ней жёлтая лента."],["Ezen van egy sárga szalag. Nézze meg!","На этом жёлтая лента. Посмотрите!"],["Fából van, és görbe.","Она деревянная, изогнутая."],["Sajnos mindkettőnek egyenes a nyele.","К сожалению, у обоих ручки прямые."],["A kulcscsomómat keresem.","Я ищу свою связку ключей."],["Hol ült a buszon?","Где вы сидели в автобусе?"],["Hátul, az ablak mellett.","Сзади, у окна."],["Ott találtunk három kulcsot egy karikán.","Там мы нашли три ключа на кольце."],["Elöl, a sofőr mögött.","Спереди, за водителем."],["Megkérem a sofőrt, hogy nézze meg az ülés alatt.","Попрошу водителя посмотреть под сиденьем."]]};
   const scene=scenes[slug];
   if(cardBox&&scene)renderCards(cardBox,slug,scene);
   if(scene&&!daily){
    const game=node(body,"details","");game.className="nextStep roleplay";
    node(game,"summary","Szerepjáték / Ролевая игра");
    node(game,"p","Mondd ki, majd válaszd ki a válaszodat! / Произнесите ответ, затем выберите его.");
    const chat=node(game,"div","");chat.setAttribute("aria-live","polite");
    const actions=node(game,"div","");
    function turn(index,mine=false){
     const row=node(chat,"div","");row.className=mine?"mine":"partner";
     row.style.cssText="margin:.6em 0;padding:.6em;border-radius:12px;background:"+(mine?"#d3eee7;margin-left:10%":"white;margin-right:10%");
     node(row,"small",mine?"Te / Вы":"Beszélgetőtárs / Собеседник");
     const body=node(row,"div","");paired(body,...scene[index]);
     return row;
    }
    function playScene(path=[]){
     chat.replaceChildren();actions.replaceChildren();
     path.forEach((v,i)=>turn(v,i%2===1));
     const last=path.length?path[path.length-1]+1:0;
     const current=turn(last);
     if(path.length) {current.tabIndex=-1;current.focus();}
     if(path.length===4){
      const recall=button(actions,"Válaszaim elrejtése / Скрыть мои ответы",()=>{
       const hide=recall.getAttribute("aria-pressed")!=="true";
       for(const row of chat.querySelectorAll(".mine")){
        row.lastElementChild.hidden=hide;
        row.firstElementChild.textContent=hide?"Te / Вы · …":"Te / Вы";
       }
       recall.setAttribute("aria-pressed",String(hide));
       recall.textContent=hide?"Válaszaim mutatása / Показать мои ответы":"Válaszaim elrejtése / Скрыть мои ответы";
       if(hide)chat.scrollIntoView({block:"start"});
      });
      button(actions,"Új beszélgetés / Начать заново",()=>{playScene();game.querySelector("summary").focus();});
     }else{
      for(const choice of last?[last+1,last+3]:[1,7]){
       const opt=node(actions,"div","");
       button(opt,scene[choice][0],()=>playScene([...path,last,choice]));
       hint(opt,scene[choice][1]);
      }
     }
     if(path.length)button(actions,"← Másik válasz / Другой ответ",()=>playScene(path.slice(0,-2)));
    }
    playScene();
   }
  }
  node(body,"h3","Érted a párbeszédet? / Вы поняли диалог?");
  const progress=node(body,"p","");progress.setAttribute("role","status");
  const area=node(body,"div","");
  const saveStatus=node(body,"p","");saveStatus.setAttribute("role","status");
  const version=bookVersion;
  const guarded=revisioned(slug)&&!daily;
  let synced=saved,restartButton;
  let queue=Promise.resolve();
  function saveGuarded(index,answer,nextButton){
   let entry,key;
   if(restartButton)restartButton.disabled=true;
   const retry=button(area,"Повторить сохранение",()=>submit());
   retry.hidden=true;
   const reload=button(area,"К сохранённому прогрессу аккаунта",()=>work(()=>loadBook(slug)));
   reload.hidden=true;
   function submit(){
    if(version!==bookVersion||!token)return;
    try{
     if(!learner||(!synced&&index!==0)||(synced&&!uuid(synced.revision)))throw Error();
     key=answerKey(slug);
     const existing=readAnswer(slug);
     if(existing&&existing.operation!==entry?.operation){saveStatus.textContent="На этом устройстве уже есть ожидающий ответ. Откройте урок заново.";reload.hidden=false;return;}
     entry??={index,answer,expected:synced?.revision??null,operation:crypto.randomUUID()};
     localStorage.setItem(key,JSON.stringify(entry));
    }catch{saveStatus.textContent="Не удалось сохранить ответ на устройстве. Проверьте доступ к хранилищу и повторите.";retry.hidden=false;return;}
    retry.hidden=true;retry.disabled=true;
    saveStatus.textContent="Сохраняем ответ в аккаунте…";
    queue=deliverAnswer(slug,entry,key).then(p=>{
     if(version!==bookVersion)return;
     synced=p;saveStatus.textContent="✓ Сохранено в аккаунте";retry.remove();reload.remove();nextButton.disabled=false;if(restartButton)restartButton.disabled=false;
    }).catch(e=>{
     if(version!==bookVersion)return;
     retry.disabled=false;
     if(e.status===409||e.status===400){saveStatus.textContent="Прогресс изменился на другом устройстве или обновился урок. Ответ сохранён здесь; откройте урок для проверки.";reload.hidden=false;}
     else{saveStatus.textContent="Ответ сохранён на этом устройстве. Повторите отправку, когда появится интернет.";retry.hidden=false;}
    });
    latestSave=queue;
   }
   submit();
  }
  function save(index,answer){
   const session=generation;
   saveStatus.textContent="Mentés… / Сохранение…";
   queue=queue.then(async()=>{
    if(session!==generation||!token)return;
    try{
     const r=await call({action:"progress",slug,index,answer});
     if(!r.saved)throw Error();
     if(version===bookVersion)saveStatus.textContent="✓ Mentve a fiókodba / Сохранено";
    }catch{if(version===bookVersion)saveStatus.textContent="Nem sikerült menteni. Nyisd meg újra a leckét. / Не удалось сохранить. Откройте урок заново.";}
   });
   latestSave=queue;
  }
  let rows=schedule(slug).filter(r=>r.i<a.quiz.length);
  if(beginner&&keys.length){
   const byId=reviewRows(slug,"quiz:");
   const merged=new Map((studyReady?[]:rows).map(r=>[r.i,r]));
   keys.forEach((key,i)=>{const entry=byId[key];if(entry){if(entry.stage<4)merged.set(i,{i,step:entry.stage,day:entry.day});else merged.delete(i);}});
   rows=[...merged.values()];
  }
  const due=rows.filter(r=>r.day<=today()).map(r=>r.i);
  const missed=new Set(daily?[]:rows.filter(r=>!r.step).map(r=>r.i));
  const note=node(body,"small","");
  function remember(i,ok){
   const old=rows.find(r=>r.i===i);
   if(ok&&old&&old.day>today())return;
   if(old)rows.splice(rows.indexOf(old),1);
   const sequence=ok?Math.min(4,(old?.step||0)+1):0;
   const step=Math.min(sequence,3), days=[0,1,3,7,21][sequence];
   rows.push({i,step,day:today()+days});
   try{
    if(!learner)throw Error();
    localStorage.setItem(reviewKey(slug),JSON.stringify(rows));
    note.textContent=step?"Következő ismétlés / Следующее повторение · "+days+" nap múlva / дн.":"Ismétlésre mentve ezen az eszközön / Сохранено для повторения на этом устройстве";
   }catch{note.textContent="Az ismétlés mentése nem sikerült. / Не удалось сохранить повторение.";}
   if(beginner&&keys[i])queueStudy(slug,"quiz:"+keys[i],{stage:step,day:today()+days},msg=>note.textContent=msg);
  }
  function round(i,score,retry=null){

   area.replaceChildren();progress.textContent="Pont / Баллы · "+score+" / "+a.quiz.length;
   if(i===a.quiz.length){
    if(missed.size){
     node(area,"p","Javítsd ki a hibákat! Az eredeti pontszám megmarad. / Исправьте ошибки. Исходный результат сохранится.");
     button(area,"Hibák gyakorlása / Работа над ошибками · "+missed.size,()=>round([...missed][0],score,[...missed]));
    }else if(retry)node(area,"p","✓ Minden hibát kijavítottál! / Все ошибки исправлены!");
    if(daily){
     button(area,"Mai lista / Список на сегодня",()=>work(()=>loadBook()));
     return;
    }
    node(area,"h3","Most te jössz! / Ваша очередь!");
    const [task,taskRu]=a.task.split(" / ");paired(area,task,taskRu);
    const example=node(area,"details","");node(example,"summary","Mintaválasz / Пример ответа");paired(example,a.model,a.modelRu);
    button(area,"Újra / Ещё раз",()=>round(0,0));return;
   }
   const [q,answers,correct,clue]=a.quiz[i];
   node(area,"p",(i+1)+". "+q);const ru=a.ru?.[i];hint(area,ru?.[0],"Вопрос по-русски");
   const opts=node(area,"div",""), feedback=node(area,"p","");feedback.setAttribute("role","status");
   const answerHints=[];
   if(retry)node(area,"p","Ismétlés / Повторение · "+retry.length+" kérdés van hátra / Осталось вопросов · "+retry.length);
   const order=answers.map((_,j)=>j);if(retry)order.push(order.shift());
   order.forEach(j=>{const entry=node(opts,"div","");entry.className="answerRow";button(entry,answers[j],()=>{
    for(const b of opts.querySelectorAll("button"))b.disabled=true;
    if(!retry&&!guarded)save(i,j);
    const ok=j===correct;
    StudyHabit.answer("quiz:"+slug+":"+i,ok);
    remember(i,ok);
    if(ok)missed.delete(i);else missed.add(i);
    const next=score+Number(ok&&!retry);
    progress.textContent="Pont / Баллы · "+next+" / "+a.quiz.length;
    feedback.textContent=(ok?"✓ Helyes! / Верно!":"Helyes válasz / Ответ · "+answers[correct])+(beginner?"":"\n„"+a.lines[clue][0]+"”");
    if(beginner){
     for(const [slot,translation] of answerHints)hint(slot,translation,"RU");
     paired(area,...a.lines[clue]);
    }else hint(area,ru?ru[correct+1]+" · «"+a.lines[clue][1]+"»":null,"Ответ и пояснение по-русски");
    if(retry){
     button(area,retry.length>1?"Tovább / Дальше":"Eredmény / Итог",()=>round(retry[1]??a.quiz.length,score,retry.slice(1)));
     return;
    }
    const nextButton=button(area,i+1===a.quiz.length?"Beszédpróba / Практика речи":"Tovább / Дальше",()=>round(i+1,next));
    if(guarded){nextButton.disabled=true;saveGuarded(i,j,nextButton);}
   });if(beginner)answerHints.push([entry,ru?.[j+1]]);else hint(entry,ru?.[j+1],"RU");});
  }
  if(daily){
   round(due[0]??a.quiz.length,saved?.score||0,due);
   requestAnimationFrame(()=>{if(area.isConnected)progress.scrollIntoView({block:"start"});});
   return;
  }
  if(saved&&saved.total===a.quiz.length){round(saved.answered,saved.score);if(saved.answered<a.quiz.length)restartButton=button(body,"Elölről / Сначала",()=>round(0,0));}else round(0,0);
 }
 const levels=["A1","A2","B1","B2"];
 let selectedLevel=new URLSearchParams(location.search).get("course");
 if(!levels.includes(selectedLevel))selectedLevel="all";
 const courseGuide={
  A1:["Kérj valamit, érts meg egy egyszerű árat, időt vagy helyet. / Попросите нужное и поймите простую цену, время или местоположение.","elo-magyar-a1-parbeszedek.html","Élő magyar párbeszédek / Простые диалоги"],
  A2:["Intézz csomagot vagy időpontot, és pontosíts egy félreértést. / Решите вопрос с посылкой или записью и уточните недоразумение.","a2-communication-lab.html","Hétköznapi kommunikáció / Общение в быту"],
  B1:["Indokold a kérésedet, és ajánlj másik megoldást. / Обоснуйте просьбу и предложите другой вариант.","b1-communication-lab.html","Társalgási gyakorlás / Разговорная практика"],
  B2:["Mérlegelj több szempontot, és javasolj kompromisszumot. / Учтите разные интересы и предложите компромисс.","b2-beszed-es-erveles.html","Beszéd és érvelés / Речь и аргументация"]
 };
 function catalog(data){
  const progress=new Map((data.progress||[]).map(p=>[p.slug,p]));
  const levelOf=x=>x.slug.slice(0,2).toUpperCase();
  const order=['a1-pekseg','a1-ruha','a1-ruhatar','a1-konyvtari-jegy','a2-idopontcsere','a2-csomagpont','a2-szomszed','a2-elveszett','a2-szallitasi-cim'];
  const rank=x=>order.includes(x.slug)?order.indexOf(x.slug):order.length;
  const lessons=[...data.lessons].sort((a,b)=>levels.indexOf(levelOf(a))-levels.indexOf(levelOf(b))||rank(a)-rank(b)||a.slug.localeCompare(b.slug));
  const partial=x=>{const p=progress.get(x.slug);return p&&p.answered<p.total;};
  const bar=node(book,'div','');bar.className='levelBar';bar.setAttribute('role','group');bar.setAttribute('aria-label','Уровень');
  const list=node(book,'div','');
  function openTools(parent,title,url){
   const b=button(parent,title,()=>{
    const frame=document.createElement('iframe');frame.title=title;frame.className='workshop-frame';frame.dataset.workshop='';frame.allow='microphone';
    frame.src=url;
    const panel=node(list,'div','');
    const back=button(panel,'← К маршруту',()=>{draw();list.querySelector('.nextStep button')?.focus();});
    panel.append(frame);contents.hidden=true;back.focus();
   });
  }
  let contents;
  function draw(){
   list.replaceChildren();contents=node(list,'div','');
   const items=lessons.filter(x=>selectedLevel==='all'||levelOf(x)===selectedLevel);
   for(const b of bar.children)b.setAttribute('aria-pressed',String(b.dataset.level===selectedLevel));
   if(!items.length){node(contents,'p','На этом уровне пока нет опубликованных уроков. Выберите другой уровень.');return;}
   const review=items.map(x=>{
    const quiz=reviewRows(x.slug,'quiz:');
    const onlineQuiz=Object.keys(quiz).length&&studyReady;
    const quizCount=onlineQuiz?Object.values(quiz).filter(r=>r.stage<4&&r.day<=today()).length:
     Math.max(schedule(x.slug).filter(r=>r.day<=today()).length,Object.values(quiz).filter(r=>r.stage<4&&r.day<=today()).length);
    const cards=Object.hasOwn(cardPicks,x.slug)?Object.values(cardState(x.slug)).filter(r=>r.day<=today()).length:0;
    return {lesson:x,quiz:quizCount,cards};
   });
   const clinicDue=StudyHabit.due('clinic:').length;
   const due=review.filter(r=>r.quiz||r.cards);
   const waiting=x=>{try{return !!readAnswer(x.slug);}catch{return false;}};
   const target=items.find(waiting)||items.find(partial)||items.find(x=>progress.get(x.slug)?.best==null)||items.reduce((a,b)=>{
    const ratio=x=>{const p=progress.get(x.slug);return p.total?(p.best??p.score)/p.total:1;};
    return ratio(b)<ratio(a)?b:a;
   });
   const first=!waiting(target)&&target.slug==='a1-pekseg'&&!starterDone('first')&&!items.some(x=>levelOf(x)==='A1'&&progress.get(x.slug)?.answered>0);
   const card=node(contents,'section','');card.className='nextStep';
   node(card,'h4',first?'A1 · Первые слова':target.title);
   const p=progress.get(target.slug);
   node(card,'p',first?'Сначала выучите несколько слов, затем соедините их в короткую фразу.':
    waiting(target)?'Есть ответ, ожидающий отправки в аккаунт.':partial(target)?'Следующий вопрос: '+(p.answered+1)+' из '+p.total+'.':p?.best!=null?'Маршрут пройден. Можно закрепить этот урок.':'Следующий урок вашего маршрута.');
   button(card,first&&!starterPosition('first')?'Начать со слов':'Продолжить',()=>{
    if(!first){work(()=>loadBook(target.slug));return;}
    card.replaceChildren();StudyHabit.track(()=>card.isConnected&&!contents.hidden);
    const finish=()=>{saveStarter('first');work(()=>loadBook(target.slug));};
    renderStarter(card,firstWords,firstSentences,finish,finish,'first');
   });
   const done=items.filter(x=>progress.get(x.slug)?.best!=null).length;
   const meter=node(contents,'progress','');meter.max=items.length;meter.value=done;meter.setAttribute('aria-label','Пройденные уроки');
   node(contents,'p','Пройдено уроков: '+done+' из '+items.length+' · '+Math.round(100*done/items.length)+'%');
   StudyHabit.mount(node(contents,'div',''));
   const total=due.reduce((sum,r)=>sum+r.quiz+r.cards,clinicDue);
   const repeat=node(contents,'details','');repeat.className='study-tools';node(repeat,'summary','Повторить сегодня · '+total);
   if(!total)node(repeat,'p','На сегодня всё повторено. Новые слова и конструкции появятся здесь в день повторения.');
   for(const r of due){
    if(r.quiz)button(repeat,r.lesson.title+' · Вопросы: '+r.quiz,()=>work(()=>loadBook(r.lesson.slug,true)));
    if(r.cards)button(repeat,r.lesson.title+' · Карточки: '+r.cards,()=>work(()=>loadBook(r.lesson.slug,false,true)));
   }
   if(clinicDue)openTools(repeat,'Грамматика · '+clinicDue,'kontrasztiv-nyelvtan.html?review=1');
   const path=node(contents,'details','');path.className='study-tools';node(path,'summary','Карта уроков');
   const map=node(path,'ol','');map.className='route-map';
   for(const item of items){
    const row=node(map,'li',''), b=button(row,item.title,()=>work(()=>loadBook(item.slug)));
    b.className='chapter';
    if(item===target)b.setAttribute('aria-current','step');
    const state=progress.get(item.slug);
    node(b,'small',partial(item)?'В процессе · '+state.answered+'/'+state.total:state?.best!=null?'✓ Пройдено · '+state.best+'/'+state.total:item===target?'Следующий урок':'Можно начать');
   }
   const extra=node(contents,'details','');extra.className='study-tools';node(extra,'summary','Практика с пояснениями преподавателя');
   openTools(extra,'Грамматика для русскоязычных','kontrasztiv-nyelvtan.html?level='+selectedLevel);
   openTools(extra,'Венгерский в повседневной жизни','elethelyzet-missziok.html');
   if(courseGuide[selectedLevel]){
    const [goal,href,label]=courseGuide[selectedLevel];
    node(extra,'p',goal);const link=node(extra,'a',label+' ↗');link.href=href;link.target='_blank';link.rel='noopener noreferrer';
   }
  }
  for(const level of ['all',...levels]){
   const b=button(bar,level==='all'?'Все':level,()=>{selectedLevel=level;draw();});
   b.dataset.level=level;
  }
  draw();
 }
 let latestSave=Promise.resolve();
 async function loadBook(slug,daily=false,openCards=false){
  closeBook();const v=bookVersion;await latestSave;if(v!==bookVersion||!token)return;
  const data=await call(slug?{action:"lesson",slug}:{action:"catalog"});
  await reviewWrites;
  if(v!==bookVersion||!token)return;
  await pullStudy();
  if(v!==bookVersion||!token)return;
  let keys=[];
  if(data.activity?.quiz&&Object.hasOwn(cardPicks,slug)){
   try{keys=await quizKeys(data.activity.quiz);await importOldReview(slug,keys);}catch{studyReady=false;}
  }
  if(v!==bookVersion||!token)return;
  if(data.until){
   const remain=Date.parse(data.until)-Date.now();
   if(!(remain>0))return;
   expiryTimer=setTimeout(()=>{closeBook();say("Ellenőrizd újra a hozzáférést. / Обновите статус.");},Math.min(remain,3600000));
  }
  if(!slug){
   node(book,"h3","Мой маршрут");
   catalog(data);
  }else{
   button(book,"← К маршруту",()=>work(()=>loadBook()));
   node(book,"h3",data.title);
   StudyHabit.track(()=>!!token&&book.childElementCount>0);
   if(data.activity){
    if(revisioned(slug)){
     let attempted;
     try{attempted=readAnswer(slug);}catch{
      node(book,"p","Не удалось прочитать ожидающий ответ. Ваши результаты в аккаунте не изменены.");return;
     }
     if(attempted){
      const key=answerKey(slug),local=node(book,"section","");local.className="nextStep";
      const status=node(local,"p","Найден ответ, который ещё не подтверждён аккаунтом.");status.setAttribute("role","status");
      const op=attempted;
      const send=button(local,"Отправить сохранённый ответ",()=>work(async()=>{
       try{await deliverAnswer(slug,op,key);if(v===bookVersion)await loadBook(slug,daily,openCards);}
       catch(e){if(v!==bookVersion)return;if(e.status===409){status.textContent="На другом устройстве уже сохранён новый результат. Чтобы не перезаписать его, этот ответ не отправлен.";discard.hidden=false;}else if(e.status===400){status.textContent="Этот ответ больше не подходит к текущей версии урока. Результат аккаунта не изменён.";discard.hidden=false;}else status.textContent="Ответ остаётся на устройстве. Повторите отправку позже.";}
      }));
      const discard=button(local,"Удалить только ожидающий ответ и открыть прогресс аккаунта",()=>work(async()=>{
       forgetAnswer(key,op);await loadBook(slug,daily,openCards);
      }));discard.hidden=true;
      // Exact returned operation is proof of a previous successful save.
      if(data.progress?.revision===op.operation&&data.progress.answered===op.index+1){
       forgetAnswer(key,op);local.remove();
      }else{
       if((data.progress?.revision??null)!==op.expected){status.textContent="Прогресс изменился. Ответ остаётся на устройстве; не перезаписываем результат аккаунта.";send.hidden=true;discard.hidden=false;}
       return;
      }
     }
    }
    activity(data.activity,slug,data.progress,data.recorded,daily,keys);
   }else node(book,"p",data.text);
   if(openCards){const prep=book.querySelector(".a1-prep");if(prep){prep.hidden=true;prep.nextElementSibling.hidden=false;}const target=book.querySelector(".flashcards");if(target){target.open=true;requestAnimationFrame(()=>target.scrollIntoView({block:"start"}));}}
  }
  button(book,"Закрыть",closeBook);
  if(!daily)book.scrollIntoView({block:"start"});
 }
 $("lesson").textContent="Мой маршрут";
 $("lesson").onclick=()=>work(()=>loadBook());
 $("signout").onclick=()=>work(async()=>{await latestSave;try{await fetch(cfg.projectUrl+"/auth/v1/logout",{method:"POST",cache:"no-store",signal:AbortSignal.timeout(15000),headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+token}});}finally{clear();say("Вы вышли из аккаунта.");}});
 window.addEventListener("pagehide",clear);
 window.addEventListener("offline",()=>{closeBook();say("Internetkapcsolat szükséges. / Требуется интернет.");});

 const expired="A hivatkozás lejárt vagy érvénytelen. Kérj újat ugyanebben a böngészőben. / Ссылка недействительна. Запросите новую в этом браузере.";
 const key="tanmuhely.reset.v1", inputs=["password","fresh","repeat"];
 let recovery="";
 function wipe(){for(const id of inputs){$(id).value="";hide(id);}recovery="";$("reset").hidden=true;}
 function hide(id){$(id).type="password";$(id+"Eye").setAttribute("aria-pressed","false");}
 for(const id of inputs){
  const field=$(id), box=document.createElement("div"), eye=document.createElement("button");
  box.className="pw";field.before(box);box.append(field,eye);
  eye.id=id+"Eye";eye.type="button";eye.title="Показать пароль";eye.setAttribute("aria-label",eye.title);eye.setAttribute("aria-controls",id);
  eye.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12Q12 -3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
  hide(id);eye.onclick=()=>{if(field.type==="text")hide(id);else{field.type="text";eye.setAttribute("aria-pressed","true");}};
 }
 document.addEventListener("visibilitychange",()=>{if(document.hidden)inputs.forEach(hide);});
 const b64=bytes=>btoa(String.fromCharCode(...new Uint8Array(bytes))).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"");
 const mailButton=$("forgot"), originalLabel=mailButton.textContent;
 let until=0, timer;
 try{until=Number(localStorage.getItem(key+".pause"))||0;}catch{}
 function updateMail(){
  clearTimeout(timer);
  const seconds=Math.ceil((until-Date.now())/1000);
  mailButton.disabled=busy||seconds>0;
  mailButton.textContent=seconds>0?"Újabb kérés / Повторный запрос · "+seconds+" s":originalLabel;
  if(seconds>0)timer=setTimeout(updateMail,1000);
 }
 function pauseMail(seconds){
  until=Date.now()+1000*Math.max(60,seconds);
  try{localStorage.setItem(key+".pause",String(until));}catch{}
  updateMail();
 }
 updateMail();
 $("forgot").onclick=()=>work(async()=>{
  if(!$("email").reportValidity())return;
  wipe();say("Levél kérése… / Запрашиваем письмо…");
  const verifier=b64(crypto.getRandomValues(new Uint8Array(48)));
  const challenge=b64(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(verifier)));
  const dest=location.origin+location.pathname;
  const previous=localStorage.getItem(key);
  localStorage.setItem(key,JSON.stringify({verifier,at:Date.now()}));
  try{await auth("recover?redirect_to="+encodeURIComponent(dest),{email:$("email").value.trim(),code_challenge:challenge,code_challenge_method:"s256"});}
  catch(e){if(previous)localStorage.setItem(key,previous);else localStorage.removeItem(key);throw e;}
  pauseMail(60);
  say("Ha van ilyen fiók, most nézd meg a leveleidet és a spam mappát. A legújabb linket ugyanebben a böngészőben nyisd meg. Az új oldalon írd be kétszer az új jelszót, majd kattints a Jelszó mentése gombra. / Проверьте почту и спам. Откройте последнюю ссылку в этом браузере, дважды введите новый пароль и нажмите «Сохранить пароль».");
  $("status").scrollIntoView({block:"nearest"});
 });
 async function finish(){
  const session=recovery;wipe();
  if(session)await auth("logout?scope=local",{},session).catch(()=>{});
  location.replace(location.pathname+"?v=3");
 }
 $("fresh").onkeydown=e=>{if(e.key==="Enter")$("repeat").focus();};
 $("repeat").onkeydown=e=>{if(e.key==="Enter")$("saveReset").click();};
 $("cancelReset").onclick=()=>work(finish);
 $("saveReset").onclick=()=>work(async()=>{
  if(!recovery)throw Error(expired);
  if($("fresh").value.length<12)throw Error("Legalább 12 karakter szükséges. / Минимум 12 символов.");
  if($("fresh").value!==$("repeat").value)throw Error("A két jelszó eltér. / Пароли не совпадают.");
  say("Mentés… / Сохранение…");
  await auth("user",{password:$("fresh").value},recovery);
  const old=recovery;wipe();say("Jelszó mentve. / Пароль сохранён.");
  await auth("logout?scope=global",{},old).catch(()=>{});
  location.replace(location.pathname+"?v=4&updated=1");
 });
 const params=new URLSearchParams(location.search), code=params.get("code");
 const failed=params.has("error")||/error=|access_token=/.test(location.hash);
 if(code||location.hash||failed)history.replaceState(null,"",location.pathname);
 show(false);
 if(code&&!failed){
  $("login").hidden=true;say("Hivatkozás ellenőrzése… / Проверяем ссылку…");
  work(async()=>{
   try{
    const saved=JSON.parse(localStorage.getItem(key)||"null");
    if(!saved?.verifier||Date.now()-saved.at>3600000)throw Error(expired);
    const r=await auth("token?grant_type=pkce",{auth_code:code,code_verifier:saved.verifier});
    if(!r.access_token)throw Error(expired);
    localStorage.removeItem(key);recovery=r.access_token;
    $("reset").hidden=false;say("Még egy lépés! Írd be kétszer az új jelszót, majd válaszd a Jelszó mentése gombot. / Дважды введите новый пароль и нажмите «Сохранить пароль».");$("fresh").focus();
   }catch(e){show(false);throw e;}
  });
 }else{
  say(failed?expired:params.get("updated")==="1"?"Jelszó mentve. Lépj be az új jelszóval. / Пароль изменён. Войдите с новым паролем.":"Войдите в учебный аккаунт или зарегистрируйтесь.");
  const sdk=document.createElement("script");sdk.src="https://cdn.paddle.com/paddle/v2/paddle.js";sdk.onload=()=>{initPay();if(token&&!busy)work(refresh);};document.head.append(sdk);
 }
})();
