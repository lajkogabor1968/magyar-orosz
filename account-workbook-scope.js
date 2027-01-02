/* A dedicated authenticated study session never reads guest browser records.
   Same-origin application isolation, not a protection against hostile scripts
   running on the app's origin. Credentials remain in the parent closure. */
(()=>{"use strict";
 const prefix="tm:account-workbook:v1:";
 function storageFor(raw,identity,live,onWrite=()=>{}){
  if(typeof identity!=="string"||! /^[A-Za-z0-9_-]{1,100}$/.test(identity))throw Error("Invalid account identity");
  const base=prefix+identity+":";
  const check=()=>{if(!live())throw new Error("Account session ended")};
  const key=k=>base+String(k);
  const keys=()=>{check();const out=[];for(let i=0;i<raw.length;i++){const k=raw.key(i);if(k?.startsWith(base))out.push(k.slice(base.length));}return out};
  return Object.freeze({getItem(k){check();return raw.getItem(key(k))},
   setItem(k,v){check();raw.setItem(key(k),String(v));onWrite(String(k));},
   removeItem(k){check();raw.removeItem(key(k));onWrite(String(k));},
   key(i){return keys()[i]??null},get length(){return keys().length},
   clear(){for(const k of keys()){raw.removeItem(key(k));onWrite(k);}}});
 }
 window.TanmuhelyAccountStorage={storageFor};
 // Only the specific parent-owned frame can receive an account scope.
 if(!new URLSearchParams(location.search).has("account-study")&&!window.frameElement?.hasAttribute("data-account-workbook"))return;
 let scope;
 try{scope=window.parent!==window&&window.parent.TanmuhelyAccountWorkbook?.scopeFor(window)}catch{}
 const fail=()=>{try{scope?.fail()}catch{};try{Object.defineProperty(window,"localStorage",{configurable:false,get(){throw Error("Account scope unavailable")}})}catch{};location.replace("./billing-account.html");};
 if(!scope?.storage){fail();return;}
 try{Object.defineProperty(window,"localStorage",{configurable:false,get:()=>scope.storage});
  if(window.localStorage!==scope.storage)throw Error("Scope not installed");
 }catch{fail();return;}
 document.documentElement.classList.add("account-workbook-mode");
 // This first phase supports the integrated A1/A2 route. Separate pages
 // would use guest storage; prevent leaving the controlled workbook.
 document.addEventListener("click",event=>{
  const target=event.target.closest?.("a,button");
  if(!target)return;
  // Course routing programmatically selects the requested A1/A2 tab on
  // initial load. Do not swallow that initialization (otherwise A2 opens A1).
  const levelButton=target.closest(".welcome .level");
  if(levelButton&&!event.isTrusted&&["A1","A2"].includes(levelButton.dataset.level))return;
  const externalButton=["integratedSpeakPractice","integratedGrammarMore","integratedCoachPause","studyBack","lessonCompletionLater"].includes(target.id)||(target.id==="lessonCompletionContinue"&&!target.dataset.nextLevelHref&&document.getElementById("lessonCompletionNext")?.hidden);
  if(target.tagName==="A"&&target.hasAttribute("download")&&target.href.startsWith("blob:"))return;
  if(target.tagName==="A"||externalButton||target.closest(".welcome .level")){
   event.preventDefault();event.stopImmediatePropagation();scope.notice();
  }
 },true);
 document.addEventListener("submit",event=>{event.preventDefault();event.stopImmediatePropagation();scope.notice();},true);
 document.addEventListener("DOMContentLoaded",()=>{
  // The actual integrated workbook remains unchanged. Other tools are
  // kept outside this account-mode UI until their storage is integrated.
  for(const id of ["landingScreen","listView","reviewView","integratedShortPractice","lessonRelatedMaterials","integratedSpeakPractice","integratedGrammarMore","integratedCoachPause","integratedQuickSections","lessonListenOnly","lessonConversation","studyBack"]){const n=document.getElementById(id);if(n)n.style.setProperty("display","none","important");}
 });
})();
