# A1–A2 technikai QA: haladásmentés és kézi átvitel
2027-01-02 • Alap: #66 `0dedb08e4c81123efc19e6c84ada5517efddf6cb`, amely a #65 teljes zöld integrált jelöltjén alapul. Elkülönített review ág, nem élesítés.

## Igazolt probléma
A korábbi importáló a már létező `magyarorosz.lesson-route.v1` rekordot egészében kihagyta. Ha a fogadó böngészőben már akár egy A1 lecke eredménye megvolt, a forráseszköz más A1/A2 lezárt leckéi és újabb félbehagyott leckéi csendben kimaradtak. A tényleges régi import viselkedése öt méretben reprodukálva (360/390/412/768/820 px): „Нет новых данных” és két hiányzó lezárt lecke.

## Javítás
- Leckeazonosítóhoz kötött A1/A2 lezárt eredmények összevonása, legjobb igazolt pontszám és nevező megőrzése. Biztosan későbbi dátumú próbálkozás lehet az aktuális eredmény, a legjobb külön megmarad. Próbálkozásszám a két ismert érték maximuma (nem adjuk össze az esetleg átfedő másolatokat).
- A fogadó aktív leckehelye, megkezdett próbálkozása, kvízsorrendje és írásos piszkozata konfliktus esetén nem változik. A még nem létező leckék egyben kerülnek át, a forrás mentett lépése és piszkozata helyreállítható. Másik eszköz aktív kvíze nem töltheti ki a helyi hiányzó kvízt. Új szintnél a létező bookmark/frontier megmarad. Az opcionális lecke-játék legjobb pontja is megmarad.
- Az A1 bevezető egység előtti/régi azonosítóverziót nem keverjük összeférhetetlen számozással. A konfliktusok láthatók az orosz előnézetben; később külön tiszta profilba továbbra importálható a forrásmentés. A lokális friss változásnál a korábban nyitott előnézet érvénytelen; nincs csendes felülírás. A korábbi fájl-/szövegátvitel, 1–3 verzió, Anna és B1–B2 meglévő logika/legjobb pont, valamint fiókadatok kizárása megmarad. Manuális mentés, **nem automatikus fiókszinkron**.
- A két belépőoldal orosz leírása és script-cache URL célzottan frissült; a tananyag, leckeazonosítók, pontozási logika, audio, #63/#64 fizetés/PWA és #66 nyelvtani módosítások nem változtak.

## Tesztek
- Valódi Chromium lokálisan, izolált profilokkal: eredeti hiba 5/5, javított útvonal 5/5 méret. Valódi fájl-export/import, megszakítás, legjobb pont megőrzés, idempotencia, eltérő aktív próbálkozás, elavult előnézet, újratöltés és A2 #9 tényleges 5/6. lépésű íráspiszkozat.
- Külön: inkompatibilis régi A1 számozás (A2 továbbra átvihető), hiányzó helyi kvíz nem keveredik másik eszköz próbájával, tényleges Chromium persistent profile bezárása és új folyamatban megnyitása (A2 #9, pontos piszkozat, korábbi eredmény).
- Meglévő `verify-progress-transfer.mjs`: 320/390/820 PASS; B1–B2 és Anna korábbi átviteli működés, legacy és token kizárás, hibás fájl/szöveges átvitel. Node szintaxis PASS.
- Külön read-only CI: `.github/workflows/january-a1a2-progress-merge.yml`, a két böngészős teszt tényleges review checkouton; eredmény külön ellenőrzendő.

## Következő
A prioritás továbbra a haladásmentés: fiókhoz kötött A1/A2 automatikus szinkron, az eredmények és megszakadt próbálkozások szerveroldali biztonsága. Vizsgálni a meglévő Premium queue-mentést, konfliktus és hálózatvesztés, két izolált tesztfiók; ne élesíts, ne küldj tanulói adatot. A teljes 92 lecke 5 méretben, fizikai mobil/billentyűzet és hang, a valódi sandbox és lektor/pilot még külön kapu. Nincs ElevenLabs-költés.
