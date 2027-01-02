# A1–A2 januári technikai kiadási jelölt – 2027. január 2.

**Review-only, nem élesítés.** A main ellen nyitott teljes draft, az összes korábbi változás megőrzésével. A 9,5/10 cél még nem igazolt. A fiókszinkron és jogosultsági tesztek szintetikusak; nincs új ElevenLabs-felhasználás, nincs tényleges pénzügyi tranzakció vagy élő adatbázis-módosítás.

## Pontos alap és megőrzés

- Main: `789e5702134b204c412c5a2773ff0fb3e0a77762`.
- #65: `d40cf525b9f17e29219ba19cb71cb4ecd4816dbb` (materializált #56–64 összevont jelölt).
- #66: `0dedb08e4c81123efc19e6c84ada5517efddf6cb` (ChatGPT 12 kontrasztív kontextusjavítása).
- #79: `e3d89a7cf618826d1b2184e1d1a8923243e9cb33`, tree `07fa34f282ae8da46def8d3e37f577a6ea5a701b`.
- A main és minden #62–79 commit őse a #79-nek. A #62 korábbi integrációjának tartalma, valamint a #66 utáni adat- és audiofájlok változatlanok: `data.js` 517bda2e…, `a2-guided-lessons.js` b5dd83d8…, `a2-grammar-drills.js` 1b2cb224…; `audio/elevenlabs-pilot.js` e55c74ac…; 9195 MP3.
- A draft új fájljai kizárólag ez a dokumentum és a valódi aktuális fán futó összesített technikai kapu. A szokásos main-PR A1 release-review is elindul a teljes fán. A korábbi független ágak és PR-ek nyitva, nem írjuk át őket.

## Lezárt, igazolt technikai munkák

| Prioritás | PR | Igazolt eredmény |
|---|---|---|
| Megőrzés és helyi folytatás | #67, #69, #70, #72, #79 | Régi eredmény/best/attempt megmarad, leckeazonosító szerinti import; félbehagyott helyesírás és kvíz pontos visszatérése; quota/retry/vészfájl; párhuzamos lapok ütközésvédelme, mini-szöveg formális ellenőrzésének pontos visszaállítása. #79 [11 zöld job](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/53284715248), 40 összetett Chromium + regresszió, [96 smoke](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/53284715081). |
| Fiók és Premium | #68, #71, #63 | CAS/idempotencia, szerver-ACK előtt nincs továbblépés; két szintetikus profil és Postgres motor; #71 kézi, jóváhagyott lezárt szintű eredményszinkron, nem teljes automatikus aktív szinkron. |
| Mobilfelület | #73, #74 | 460 leckenézet, 2760 szakasz, 920 szimulált billentyűzetfókusz; 360/390/412/768/820 px. 30 tényleges böngészős hanglejátszás/navigáció ellenőrzés; régi clip megáll, Next látható. |
| Ismétlés | #75 | Hibás első válaszhoz újrapróba és előresorolás; javítás nem ad új XP-t vagy hamis sikert; meglévő 1/3/7/21 nap, 289/289 typed A2 kontextus változatlan. |
| Navigáció | #76 | A1 végéről konkrét A2 ajánlás; Anna 3 opcionális lépés, A1 ismétlés továbbra elérhető; 13+5 böngészőteszt (szintfelmérő, régi draft és eredmény). |
| Audio | #74, #78 | Manifest 8786 kulcs, 8747 külön hivatkozott fájl, 9195 követett MP3, 0 törött manifest-hivatkozás. 749 kötelező szó- és 744 példahelyen 0 hiányzó exact női kulcs. A1 opcionális kulcshiány 743 lecke-szintű előfordulás (nem 743 külön felvétel). |
| PWA | #64, #77, #78 | 86 hash-elt nyilvános fájl, opt-in offline A1/A2 út; egy kiválasztott lecke hangcsomagja, 92/92 katalógus, 1460 meglévő klip; A1.1/A2.1 valódi offline lejátszás és range. Fiók/fizetés kizárt, korábbi mentés marad. |

A korábbi PR-ek részletes logjai továbbra a fán; az itt szereplő sejtszámok különböző mérőszámok, nem adhatók össze minőségi pontszámmá.

## Élesítés előtti nyitott kapuk

1. **Teljes automatikus fiókszinkron:** a #71 kézi lezárt eredményátvitel és a #83 kézi, kiválasztott aktív lecke átvitele nem azonos a folyamatos automatikus többeszközös szinkronnal. A névtelen közös böngészőadatokat nem szabad automatikusan fiókhoz rendelni. Külön profil/consent és izolált tesztkörnyezet szükséges.
2. **Paddle/Supabase elkülönített sandbox E2E:** siker/hiba/megszakítás/lejárat valódi jogosultságát izolált tesztfiókokkal és tesztkörnyezettel kell validálni. A meglévő SQL migrációk review-only; nem futtattuk élő DB-ben. Itt csak helyi Postgres és Edge-mock bizonyíték áll rendelkezésre.
3. **Fizikai Android/iOS, tablet:** valódi billentyűzet/hanglejátszás, lezárt app újranyitása, telepíthetőség, repülő mód és PWA frissítés. Böngésző-viewport nem fizikai készülék.
4. **Tartalmi/hang QA:** külön natív orosz/magyar lektor, természetes kiejtés, tanulói pilot. A PWA offline csomag csak egy kiválasztott lecke szókártyaanyagát garantálja; teljes hangos párbeszéd/hallásértés offline nem igazolt.
5. A1/A2 további nyelvi/pedagógiai javításokat a másik asszisztens ágaiból célzottan, konfliktusvizsgálattal kell beemelni, a shell-manifest újragenerálásával; a kiadási jelöltet újratesztelni. Főágra merge/élesítés nem automatikus.

## 12:26 – frissített, teljes jelölt (#83 után)

A main és a #56–83 headek újraellenőrizve. A #83 pontos alapja `41a034af8cc5f1261d595b9f687ac0e20e9304c0`, tree `25151be1b574a064a2763005a810bbf8e5415905`. A main és minden #62–83 commit (23 ellenőrzés) őse; a #66 utáni tananyag/audio teljes egyezése és 9195 Noémi/egyéb felvétel megőrzése igazolt. Az új diff csak e dokumentum és a kiterjesztett keresztregressziós workflow.

- #80 korábbi standard kapujának 7 audit contract hibáját #82 javította; a korábbi piros eredmény megmarad. [#82 teljes standard kapu SUCCESS](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/53288799890/job/165028258779): 113 audit/verify/quality ellenőrzés és a 96/96 Chromium smoke. A1: 0 kritikus automatikus audit hiba, 21 pedagógiai review jelzés nyitott. Nem ez jelenti a 9,5/10 minőséget.
- #81 [11/11 CI](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/53287587094), 25 composite A1/A2 Chrome vizsgálat: a szókártya és fordítás, A1 mini-check konkrét kérdése, opciói, hibás válasza és sikerállapota visszaáll. A korábbi pontok sértetlenek.
- #83 [6/6 CI SUCCESS](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/53289426330), 30 actual A1/A2 composite Chromium öt viewporton; 31/31 PGlite + Edge mock, 19 regressziós browser próba; [96/96 smoke](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/53289426305). A #71 egyetlen privát fióksora/revision CAS megmarad: külön kifejezett hozzájárulású, kiválasztott félbehagyott lecke menthető/visszaállítható másik tiszta profilba, korábbi eredmény és másik szint/fiók nem íródik felül. A tanulói szöveg külön consenthez kötött. Sem automatikus szinkron, sem élő Supabase migráció nem történt.
- A jelen jelölt standard main-PR gate és kiterjesztett keresztregresszió **új futás eredményére vár**. Korábbi igazolást nem állítunk be új futásként.

## Következő munkafázis

Aktuális teljes jelölt CI lezárása (main-PR meglévő release-review + technikai keresztregresszió), majd fiókszinkron biztonságos további fejlesztése és fizikai/sandbox QA előkészítése. A release engedélyezéséről a tulajdonos dönt.
