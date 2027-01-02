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
 offlineStatus.textContent="Без интернета: тексты и задания без аудио после загрузки. Звук, видео, аккаунт и премиум требуют интернета.";
 button.after(offlineButton,offlineStatus);
 function shellMessage(type){
  return new Promise((resolve,reject)=>{
   const worker=navigator.serviceWorker?.controller;
   if(!worker){reject(Error("No controller"));return;}
   const channel=new MessageChannel();
   const timer=setTimeout(()=>{channel.port1.close();reject(Error("timeout"));},type==="shell-prepare"?180000:10000);
   channel.port1.onmessage=event=>{clearTimeout(timer);channel.port1.close();resolve(event.data);};
   worker.postMessage({type},[channel.port2]);
  });
 }
 let busy=false;
 async function shellStatus(){
  if(busy)return;
  offlineButton.disabled=!navigator.serviceWorker?.controller;
  try{
   const result=await shellMessage("shell-status");
   offlineStatus.textContent=result.ready?
    "Готово: тексты и задания A1–A2 без аудио доступны офлайн. Звук, видео, аккаунт и премиум требуют интернета.":
    "Подготовьте тексты и задания A1–A2 без аудио. Звук, видео, аккаунт и премиум требуют интернета.";
  }catch{offlineStatus.textContent="Офлайн-подготовка пока недоступна. Откройте курс при подключении к интернету.";}
 }
 offlineButton.addEventListener("click",async()=>{
  if(busy)return;busy=true;offlineButton.disabled=true;
  offlineStatus.textContent="Загружаем материалы… Не закрывайте страницу.";
  try{
   const result=await shellMessage("shell-prepare");
   if(!result.ready)throw Error("incomplete");
   offlineStatus.textContent="Готово: тексты и задания A1–A2 без аудио доступны офлайн. Звук, видео, аккаунт и премиум требуют интернета.";
  }catch{offlineStatus.textContent="Не удалось загрузить все материалы. Подключитесь к интернету и повторите. Прогресс не удалён.";}
  finally{busy=false;offlineButton.disabled=!navigator.serviceWorker?.controller;}
 });
 if("serviceWorker" in navigator){
  navigator.serviceWorker.addEventListener("controllerchange",shellStatus);
  navigator.serviceWorker.ready.then(shellStatus).catch(()=>{});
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