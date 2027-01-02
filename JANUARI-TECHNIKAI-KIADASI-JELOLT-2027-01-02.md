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

1. **Teljes, aktív fiókszinkron:** a #71 kézi lezárt eredményszinkron nem azonos a félbehagyott lecke automatikus többeszközös szinkronjával. A névtelen közös böngészőadatokat nem szabad automatikusan fiókhoz rendelni. Külön profil/consent és izolált tesztkörnyezet szükséges.
2. **Paddle/Supabase elkülönített sandbox E2E:** siker/hiba/megszakítás/lejárat valódi jogosultságát izolált tesztfiókokkal és tesztkörnyezettel kell validálni. A meglévő SQL migrációk review-only; nem futtattuk élő DB-ben. Itt csak helyi Postgres és Edge-mock bizonyíték áll rendelkezésre.
3. **Fizikai Android/iOS, tablet:** valódi billentyűzet/hanglejátszás, lezárt app újranyitása, telepíthetőség, repülő mód és PWA frissítés. Böngésző-viewport nem fizikai készülék.
4. **Tartalmi/hang QA:** külön natív orosz/magyar lektor, természetes kiejtés, tanulói pilot. A PWA offline csomag csak egy kiválasztott lecke szókártyaanyagát garantálja; teljes hangos párbeszéd/hallásértés offline nem igazolt.
5. A1/A2 további nyelvi/pedagógiai javításokat a másik asszisztens ágaiból célzottan, konfliktusvizsgálattal kell beemelni, a shell-manifest újragenerálásával; a kiadási jelöltet újratesztelni. Főágra merge/élesítés nem automatikus.

## Következő munkafázis

Aktuális teljes jelölt CI lezárása (main-PR meglévő release-review + technikai keresztregresszió), majd fiókszinkron biztonságos további fejlesztése és fizikai/sandbox QA előkészítése. A release engedélyezéséről a tulajdonos dönt.
