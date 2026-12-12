"use strict";
(()=>{
 const $=id=>document.getElementById(id), cfg=window.TANMUHELY_BILLING||{};
 const say=s=>$("status").textContent=s;
 if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(cfg.projectUrl||"")||!cfg.publishableKey||!/^test_/.test(cfg.sandboxClientToken||"")){
  say("A biztonságos fiókrendszer konfigurálásra vár. / Настройка аккаунтов ещё не завершена. A meglévő tanfolyam továbbra is használható.");return;
 }

 let token="", busy=false, ready=false, generation=0, pending=false;
 const auth=async(path,body)=>{const r=await fetch(cfg.projectUrl+"/auth/v1/"+path,{method:"POST",cache:"no-store",signal:AbortSignal.timeout(15000),headers:{apikey:cfg.publishableKey,"Content-Type":"application/json"},body:JSON.stringify(body)});if(!r.ok)throw Error("Ellenőrizd az adatokat, vagy az e-mail megerősítését.");return r.json();};
 const call=async(body)=>{const r=await fetch(cfg.projectUrl+"/functions/v1/tanmuhely-billing",{method:"POST",cache:"no-store",signal:AbortSignal.timeout(15000),headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(body)});if(r.status===401){clear();throw Error("Jelentkezz be újra, és erősítsd meg az e-mail-címed. / Войдите снова и подтвердите почту.");}
 if(r.status===429)throw Error("Várj egy percet az újabb próbával. / Повторите через минуту.");
 if(!r.ok)throw Error("A kérés nem teljesült ("+r.status+").");return r.json();};
 function clear(){generation++;token="";pending=false;show(false);$("password").value="";}
 function show(signed){$("access").textContent="";plans(false);$("login").hidden=signed;$("member").hidden=!signed;$("lesson").hidden=true;$("lessonText").textContent="";}
 function lock(v){busy=v;["signin","signup","monthly","yearly","refresh","lesson","signout"].forEach(id=>$(id).disabled=v);}
 async function work(fn){if(busy)return;lock(true);try{await fn();}catch(e){say(e.message);}finally{lock(false);}}
 function plans(visible){for(const id of ["plans","monthly","yearly"])$(id).hidden=!visible||!ready||pending;}
 async function refresh(){const session=generation;const r=await call({action:"status"});if(session!==generation)return false;$("access").textContent=r.premium?"Aktív tesztelőfizetés / Активна":"Nincs aktív előfizetés / Нет подписки";$("lesson").hidden=!r.premium;if(r.premium)pending=false;plans(!r.premium);if(!r.premium)$("lessonText").textContent="";return r.premium;}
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
 try{Paddle.Environment.set("sandbox");Paddle.Initialize({token:cfg.sandboxClientToken,eventCallback:e=>{
 if(e.name==="checkout.completed")verify();
 if(e.name==="checkout.error")say("Sikertelen próbafizetés. / Ошибка тестовой оплаты.");
 }});ready=true;}catch{ready=false;}
 function credentials(){if(!$("email").reportValidity()||!$("password").value)throw Error("Add meg az e-mail-címed és jelszavad. / Введите почту и пароль.");return {email:$("email").value.trim(),password:$("password").value};}
 $("password").onkeydown=e=>{if(e.key==="Enter")$("signin").click();};
 $("signin").onclick=()=>work(async()=>{const r=await auth("token?grant_type=password",credentials());token=r.access_token||"";$("password").value="";if(!token)throw Error("Sikertelen belépés.");generation++;show(true);await refresh();say(ready?"Beléptél. / Вы вошли.":"A fizetési modul nem töltődött be. / Оплата недоступна.");});
 $("signup").onclick=()=>work(async()=>{if($("password").value.length<12)throw Error("Legalább 12 karakteres jelszó szükséges.");await auth("signup",credentials());$("password").value="";say("Ellenőrizd az e-mail-fiókodat, majd jelentkezz be. / Подтвердите почту и войдите.");});
 for(const plan of ["monthly","yearly"])$(plan).onclick=()=>work(async()=>{const r=await call({action:"checkout",plan});Paddle.Checkout.open({transactionId:r.transactionId});});
 $("refresh").onclick=()=>work(async()=>{await refresh();say("Állapot ellenőrizve.");});
 $("lesson").onclick=()=>work(async()=>{const r=await call({action:"lesson"});$("lessonText").textContent=r.title+" — "+r.text;});
 $("signout").onclick=()=>work(async()=>{try{await fetch(cfg.projectUrl+"/auth/v1/logout",{method:"POST",cache:"no-store",signal:AbortSignal.timeout(15000),headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+token}});}finally{clear();say("Kiléptél.");}});
 window.addEventListener("pagehide",clear);
 window.addEventListener("offline",()=>{$("lessonText").textContent="";say("Internetkapcsolat szükséges. / Требуется интернет.");});
 show(false);say("Tesztfiók: jelentkezz be. A munkamenet csak a megnyitott oldalon él.");
})();
