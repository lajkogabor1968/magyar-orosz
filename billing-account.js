"use strict";
(()=>{
 const $=id=>document.getElementById(id), cfg=window.TANMUHELY_BILLING||{};
 const say=s=>$("status").textContent=s;
 if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(cfg.projectUrl||"")||!cfg.publishableKey||!/^test_/.test(cfg.sandboxClientToken||"")){
  say("A biztonságos fiókrendszer konfigurálásra vár. / Настройка аккаунтов ещё не завершена. A meglévő tanfolyam továbbra is használható.");return;
 }
 if(!window.Paddle){say("A Paddle nem tölthető be.");return;}
 let token="", busy=false;
 const auth=async(path,body)=>{const r=await fetch(cfg.projectUrl+"/auth/v1/"+path,{method:"POST",headers:{apikey:cfg.publishableKey,"Content-Type":"application/json"},body:JSON.stringify(body)});if(!r.ok)throw Error("Ellenőrizd az adatokat, vagy az e-mail megerősítését.");return r.json();};
 const call=async(body)=>{const r=await fetch(cfg.projectUrl+"/functions/v1/tanmuhely-billing",{method:"POST",headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+token,"Content-Type":"application/json"},body:JSON.stringify(body)});if(!r.ok)throw Error("A kérés nem teljesült ("+r.status+").");return r.json();};
 function show(signed){$("login").hidden=signed;$("member").hidden=!signed;$("lesson").hidden=true;$("lessonText").textContent="";}
 function lock(v){busy=v;["signin","signup","monthly","yearly","refresh","lesson","signout"].forEach(id=>$(id).disabled=v);}
 async function work(fn){if(busy)return;lock(true);try{await fn();}catch(e){say(e.message);}finally{lock(false);}}
 async function refresh(){const r=await call({action:"status"});$("access").textContent=r.premium?"Aktív tesztelőfizetés / Активна":"Nincs aktív előfizetés / Нет подписки";$("lesson").hidden=!r.premium;$("monthly").hidden=r.premium;$("yearly").hidden=r.premium;if(!r.premium)$("lessonText").textContent="";return r.premium;}
 Paddle.Environment.set("sandbox");Paddle.Initialize({token:cfg.sandboxClientToken,eventCallback:e=>{if(e.name==="checkout.completed"){say("A fizetés befejeződött. A hozzáférést a szerver ellenőrzi; kattints az Állapot ellenőrzése gombra.");}else if(e.name==="checkout.error")say("A próbafizetés hibát jelzett.");}});
 $("signin").onclick=()=>work(async()=>{const r=await auth("token?grant_type=password",{email:$("email").value.trim(),password:$("password").value});token=r.access_token||"";$("password").value="";if(!token)throw Error("Sikertelen belépés.");show(true);await refresh();say("Beléptél.");});
 $("signup").onclick=()=>work(async()=>{if($("password").value.length<12)throw Error("Legalább 12 karakteres jelszó szükséges.");await auth("signup",{email:$("email").value.trim(),password:$("password").value});$("password").value="";say("Ellenőrizd az e-mail-fiókodat, majd jelentkezz be.");});
 for(const plan of ["monthly","yearly"])$(plan).onclick=()=>work(async()=>{const r=await call({action:"checkout",plan});Paddle.Checkout.open({transactionId:r.transactionId});});
 $("refresh").onclick=()=>work(async()=>{await refresh();say("Állapot ellenőrizve.");});
 $("lesson").onclick=()=>work(async()=>{const r=await call({action:"lesson"});$("lessonText").textContent=r.title+" — "+r.text;});
 $("signout").onclick=()=>work(async()=>{try{await fetch(cfg.projectUrl+"/auth/v1/logout",{method:"POST",headers:{apikey:cfg.publishableKey,Authorization:"Bearer "+token}});}finally{token="";show(false);say("Kiléptél.");}});
 show(false);say("Tesztfiók: jelentkezz be. A munkamenet csak a megnyitott oldalon él.");
})();
