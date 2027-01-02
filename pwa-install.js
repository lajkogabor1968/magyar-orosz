"use strict";
(function(){
 let promptEvent=null;
 const button=document.getElementById("tanmuhelyInstall");
 const help=document.getElementById("tanmuhelyInstallHelp");
 if(!button||!help)return;
 const account=document.createElement("a");
 function linkCourse(){
  const selected=document.querySelector('input[name="landingLevel"]:checked')?.value;
  const level=["A1","A2","B1","B2"].includes(selected)?selected:"all";
  account.href="./billing-account.html?course="+level;
  account.textContent="Премиум "+(level==="all"?"":level)+" →";
 }
 linkCourse();
 document.addEventListener("change",linkCourse);
 window.addEventListener("pageshow",linkCourse);
 account.addEventListener("click",linkCourse);
 account.style.cssText="display:inline-flex;align-items:center;min-height:44px;padding:4px 10px;color:#165246;background:#fff;border-radius:12px;font-weight:650";
 button.after(account);
 const offlineButton=document.createElement("button");
 offlineButton.type="button";offlineButton.textContent="Подготовить A1–A2 офлайн";
 offlineButton.id="tanmuhelyOfflinePrepare";offlineButton.disabled=true;
 const offlineStatus=document.createElement("p");offlineStatus.id="tanmuhelyOfflineStatus";
 offlineStatus.setAttribute("role","status");
 offlineStatus.textContent="Без интернета: тексты и задания без аудио после загрузки. Готовые записи выбранного урока можно загрузить отдельно. Другие аудиотренировки, видео, аккаунт и премиум требуют интернета.";
 button.after(offlineButton,offlineStatus);
 function shellMessage(type,id){
  return new Promise((resolve,reject)=>{
   const worker=navigator.serviceWorker?.controller;
   if(!worker){reject(Error("No controller"));return;}
   const channel=new MessageChannel();
   const timer=setTimeout(()=>{channel.port1.close();reject(Error("timeout"));},type.endsWith("-prepare")?180000:10000);
   channel.port1.onmessage=event=>{clearTimeout(timer);channel.port1.close();resolve(event.data);};
   worker.postMessage({type,id},[channel.port2]);
  });
 }
 let busy=false;
 async function shellStatus(){
  if(busy)return;
  offlineButton.disabled=!navigator.serviceWorker?.controller;
  try{
   const result=await shellMessage("shell-status");
   offlineStatus.textContent=result.ready?
    "Готово: тексты и задания A1–A2 без аудио доступны офлайн. Готовые записи выбранного урока можно загрузить отдельно. Другие аудиотренировки, видео, аккаунт и премиум требуют интернета.":
    "Подготовьте тексты и задания A1–A2 без аудио. Готовые записи выбранного урока можно загрузить отдельно. Другие аудиотренировки, видео, аккаунт и премиум требуют интернета.";
  }catch{offlineStatus.textContent="Офлайн-подготовка пока недоступна. Откройте курс при подключении к интернету.";}
 }
 offlineButton.addEventListener("click",async()=>{
  if(busy)return;busy=true;offlineButton.disabled=true;
  offlineStatus.textContent="Загружаем материалы… Не закрывайте страницу.";
  try{
   const result=await shellMessage("shell-prepare");
   if(!result.ready)throw Error("incomplete");
   offlineStatus.textContent="Готово: тексты и задания A1–A2 без аудио доступны офлайн. Готовые записи выбранного урока можно загрузить отдельно. Другие аудиотренировки, видео, аккаунт и премиум требуют интернета.";
  }catch{offlineStatus.textContent="Не удалось загрузить все материалы. Подключитесь к интернету и повторите. Прогресс не удалён.";}
  finally{busy=false;offlineButton.disabled=!navigator.serviceWorker?.controller;}
 });
 const audioPanel=document.createElement("details");audioPanel.style.cssText="flex:1 1 100%;min-width:0;max-width:100%;";
 const audioTitle=document.createElement("summary");audioTitle.textContent="Аудио одного урока офлайн";audioTitle.style.cssText="min-height:44px;padding:10px 0;cursor:pointer";audioPanel.append(audioTitle);
 const label=document.createElement("label");label.textContent="Выберите урок: ";
 const select=document.createElement("select");select.id="tanmuhelyOfflineAudioLesson";select.style.cssText="min-height:44px;width:100%;max-width:100%;font:inherit";
 for(const level of ["A1","A2"])for(let i=1;i<=46;i++){
  const opt=document.createElement("option");opt.value=level+":"+i;opt.textContent=level+" · Урок "+i;select.append(opt);
 }
 label.append(select);const audioButton=document.createElement("button");audioButton.type="button";audioButton.id="tanmuhelyOfflineAudioPrepare";audioButton.textContent="Загрузить аудио урока";audioButton.disabled=true;
 const audioStatus=document.createElement("p");audioStatus.id="tanmuhelyOfflineAudioStatus";audioStatus.setAttribute("role","status");
 const limit=document.createElement("p");limit.textContent="Готовые женские записи: слова, примеры, реплики основного диалога, мини-текст и отдельное аудирование A2 (до 8 МБ). Записи есть не для всех мини-текстов; текст доступен без звука. Прежний аудиопакет заменяется; при необходимости добавится базовый пакет.";
 audioPanel.append(label,audioButton,limit,audioStatus);offlineStatus.after(audioPanel);
 let audioBusy=false, audioToken=0;
 async function refreshAudio(){
  if(audioBusy)return;
  const token=++audioToken,id=select.value;
  audioButton.disabled=!navigator.serviceWorker?.controller;
  try{
   const result=await shellMessage("audio-status",id);if(token!==audioToken)return;
   audioStatus.textContent=result.ready?
    "Готово: "+result.count+" записей. "+(result.missing?"Нет готовой записи для фраз: "+result.missing+". ":"")+"Для фраз без записи доступен текст; другие аудиотренировки требуют интернета.":
    (result.available?"Доступно записей: "+result.count+". Нет готовой записи для фраз: "+result.missing+". ":"Сначала загрузите материалы или нажмите кнопку загрузки. ")+(result.selected?"Сохранён урок: "+result.selected+".":"");
  }catch{if(token===audioToken)audioStatus.textContent="Подключитесь к интернету для подготовки.";}
 }
 select.addEventListener("change",refreshAudio);audioPanel.addEventListener("toggle",()=>{if(audioPanel.open)refreshAudio();});
 audioButton.addEventListener("click",async()=>{
  if(audioBusy)return;audioBusy=true;++audioToken;select.disabled=true;audioButton.disabled=true;audioStatus.textContent="Загружаем записи…";
  try{
   const result=await shellMessage("audio-prepare",select.value);
   if(!result.ready)throw Error("incomplete");
   audioStatus.textContent="Готово: "+result.count+" записей. "+(result.missing?"Нет готовой записи для фраз: "+result.missing+". ":"")+"Для фраз без записи доступен текст; другие аудиотренировки требуют интернета.";
   await shellStatus();
  }catch{audioStatus.textContent="Не удалось загрузить записи. Повторите при подключении к интернету.";}
  finally{audioBusy=false;select.disabled=false;audioButton.disabled=!navigator.serviceWorker?.controller;}
 });
 if("serviceWorker" in navigator){
  navigator.serviceWorker.addEventListener("controllerchange",()=>{shellStatus();refreshAudio();});
  navigator.serviceWorker.ready.then(()=>{shellStatus();refreshAudio();}).catch(()=>{});
 }
 const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
 function refresh(){button.hidden=standalone();if(standalone())help.hidden=true;}
 window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();promptEvent=event;refresh();});
 window.addEventListener("appinstalled",()=>{promptEvent=null;button.hidden=true;help.hidden=true;});
 button.addEventListener("click",async()=>{
  if(standalone()){refresh();return;}
  if(promptEvent){const event=promptEvent;promptEvent=null;try{await event.prompt();await event.userChoice;}catch(e){help.hidden=false;}refresh();}
  else{help.hidden=!help.hidden;}
 });
 refresh();
 if("serviceWorker" in navigator&&window.isSecureContext){window.addEventListener("load",()=>navigator.serviceWorker.register("./pwa-sw.js",{scope:"./"}).catch(error=>console.warn("Magyar–orosz Tanulóműhely PWA:",error)));}
})();