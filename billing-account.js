"use strict";
(()=>{
 const $=id=>document.getElementById(id), cfg=window.TANMUHELY_BILLING||{};
 const say=s=>$("status").textContent=s;
 if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(cfg.projectUrl||"")||!cfg.publishableKey||!/^test_/.test(cfg.sandboxClientToken||"")){
  say("A biztonságos fiókrendszer konfigurálásra vár. / Настройка аккаунтов ещё не завершена. A meglévő tanfolyam továbbra is használható.");return;
 }
 let token="", busy=false, checkId=0, checkoutOpen=false, paddleReady=false, premium=null;
 const purchaseButtons=()=>["monthly","yearly"].forEach(id=>{$(id).hidden=premium===true;$(id).disabled=busy||!paddleReady||checkoutOpen||premium!==false;});
 const clearLesson=()=>{$("lessonText").textContent="";$("lesson").hidden=true;};
 const auth=async(path,body)=>{const r=await fetch(cfg.projectUrl+"/auth/v1/"+path,{method:"POST",headers:{apikey:cfg.publishableKey,"Content-Type":"application/json"},body:JSON.stringify(body)});if(!r.ok)throw Error("Ellenőrizd az adatokat, vagy az e-mail megerősítését.");return r.json();};
 const call=async(body)=>{const r=await fetch(cfg.projectUrl+"/functions/v1/tanmuhely-billing",{method:"POST",headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(body)});if(r.status===401){token="";show(false);throw Error("A munkamenet nem érvényes. Erősítsd meg az e-mail-címed, majd lépj be újra.");}if(!r.ok)throw Error("A kérés nem teljesült ("+r.status+").");return r.json();};
 function show(signed){++checkId;checkoutOpen=false;premium=null;$("login").hidden=signed;$("member").hidden=!signed;clearLesson();purchaseButtons();}
 function lock(v){busy=v;["signin","signup","refresh","lesson","signout"].forEach(id=>$(id).disabled=v);purchaseButtons();}
 async function work(fn){if(busy)return;lock(true);try{await fn();}catch(e){say(e.message);}finally{lock(false);}}
 async function refresh(){const current=token;let r;try{r=await call({action:"status"});}catch(e){if(token===current){premium=null;clearLesson();purchaseButtons();}throw e;}if(token!==current)return false;premium=r.premium===true;purchaseButtons();$("access").textContent=r.premium?"Aktív tesztelőfizetés / Активна":"Nincs aktív előfizetés / Нет подписки";$("lesson").hidden=!r.premium;if(!r.premium)$("lessonText").textContent="";return r.premium;}
 async function confirmPayment(){
  const id=++checkId;
  checkoutOpen=true;purchaseButtons();
  say("A tesztfizetés megérkezett. Ellenőrzöm a hozzáférést… / Проверяем доступ…");
  try{
   for(let i=0;i<10&&id===checkId&&token;i++){
    if(i)await new Promise(resolve=>setTimeout(resolve,3000));
    if(id!==checkId||!token)return;
    try{if(await refresh()){if(id===checkId)say("A prémium hozzáférés aktív. / Премиум-доступ открыт.");return;}}catch(e){if(!token){say(e.message);return;}}
   }
   if(id===checkId&&token)say("A szerver még nem igazolta a hozzáférést. Próbáld az Állapot ellenőrzése gombot, ne fizess újra.");
  }finally{if(id===checkId){checkoutOpen=false;purchaseButtons();}}
 }
 try{if(window.Paddle){Paddle.Environment.set("sandbox");Paddle.Initialize({token:cfg.sandboxClientToken,eventCallback:e=>{
  if(e.name==="checkout.completed"&&token){void confirmPayment();}
  else if(e.name==="checkout.closed"||e.name==="checkout.error"){checkoutOpen=false;purchaseButtons();if(e.name==="checkout.error")say("A próbafizetés hibát jelzett.");}
 }});paddleReady=true;}}catch{/* Sign-in and lesson access still work. */}
 $("signin").onclick=()=>work(async()=>{const r=await auth("token?grant_type=password",{email:$("email").value.trim(),password:$("password").value});token=r.access_token||"";$("password").value="";if(!token)throw Error("Sikertelen belépés.");show(true);await refresh();say("Beléptél.");});
 $("signup").onclick=()=>work(async()=>{if($("password").value.length<12)throw Error("Legalább 12 karakteres jelszó szükséges.");await auth("signup",{email:$("email").value.trim(),password:$("password").value});$("password").value="";say("Ellenőrizd az e-mail-fiókodat, majd jelentkezz be.");});
 for(const plan of ["monthly","yearly"])$(plan).onclick=()=>work(async()=>{if(!paddleReady||premium!==false||checkoutOpen)return;checkoutOpen=true;purchaseButtons();try{const r=await call({action:"checkout",plan});Paddle.Checkout.open({transactionId:r.transactionId});}catch(e){checkoutOpen=false;purchaseButtons();throw e;}});
 $("refresh").onclick=()=>work(async()=>{await refresh();say("Állapot ellenőrizve.");});
 $("lesson").onclick=()=>work(async()=>{const r=await call({action:"lesson"});$("lessonText").textContent=r.title+" — "+r.text;});
 $("signout").onclick=()=>work(async()=>{try{await fetch(cfg.projectUrl+"/auth/v1/logout",{method:"POST",headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+token}});}finally{token="";show(false);say("Kiléptél.");}});
 show(false);say(paddleReady?"Tesztfiók: jelentkezz be. A munkamenet csak a megnyitott oldalon él.":"Beléphetsz, de a próbafizetés most nem érhető el.");
})();
