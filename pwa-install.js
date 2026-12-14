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