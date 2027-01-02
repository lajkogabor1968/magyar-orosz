# A2 olvasás és szókincs – második kör
A 49-es PR-ra épülő elkülönített fejlesztés, az eredeti A1 és A2 leckesorrend, kártyaazonosítók, pontok és hangfelvételhez tartozó magyar mondatok megtartásával.

- A 4–13. lecke 10 új önálló, egyenként ötsoros szövegértési gyakorlata: csomagátvétel, időpont-egyeztetés, piac, vasút, szerelő, meghívás, talált tárgy, gyógyszertár, ruhavásárlás, munkahely.
- 50 új kétnyelvű mondat; a magyar szöveg az elsődleges, az orosz segítség nyitható. Három válasz, első hibánál önálló újrapróbálkozás, második hibánál indokolt megoldás. Nem kötelező és nem pontozott. A meglévő hangos olvasási feladat és párbeszéd változatlan. Az új olvasmányokhoz nincs hang.
- A2 szótár 0–199. indexének áttekintése; 16 címszó orosz jelentésének és/vagy példafordításának pontosítása, változatlan magyar címszó-, példa- és indexsorrenddel.
- Kiemelt nyelvi javítás: keddi időpont áthelyezése (nem „keddre áthelyezni”), délelőtt és délután nem az étkezés idejétől függ, az udvarias kérés és orosz nemi variánsok pontosítása.
- Következő: a fennmaradó 36 lecke külön olvasási/kommunikációs minőségellenőrzése és a szótár 200–950. indexeinek részletes lektorálása. Nem állítjuk, hogy a teljes A2 kész vagy anyanyelvi lektorálás történt.

Helyi ellenőrzés: verify-a2.mjs, verify-a2-complete-path.mjs, verify-a2-context-phrases.mjs, verify-a2-independent-reading.mjs, audit-a1-release.mjs, verify-a1-card-meaning.mjs és a1-quality-audit.cjs mind PASS. A szótári diff kizárólag az A2 16 indexén módosít orosz mezőt; a magyar címszavak és példamondatok változatlanok. A teljes böngészős teszt még szükséges.

## Harmadik kör: 14–23. lecke
- 10 önálló, műfajában változatos olvasmány (50 új magyar–orosz mondat): munkahelyi üzenet, időbeosztás, lakáshirdetés, koncerttájékoztató, időpont-emlékeztető, érzelmek és segítség, technikai helyzet, kívánságok, elveszett tárgy, vásárlás.
- Összesen 20 független olvasási gyakorlat. A válaszok helye eltérő, a korábbi választási keverés és visszajelzés megmarad. A 14–23. lecke alapvető olvasmánya, párbeszédhangja és pontozása nem változik.
- A szótár 200–399. indexének áttekintése után 18 bejegyzés orosz mezőjének pontosítása (szintszámozás, gulyás, feltételes/jövő idő, udvariasság, természetes fordítás). A magyar címszó és a magyar példamondat változatlan.
- A 14–23. leckében további orosz fordítási és nyelvtani magyarázati pontosítások, különösen a magyar emeletszámozás, a tárhely, a feltételes mód és az orvosi regisztráció kapcsán. Új hangfelvétel nincs; a lektorálás nem anyanyelvi hitelesítés.

- A harmadik kör után 400/951 data.js-beli A2 szótári bejegyzés áttekintve (a kiegészítésekkel együtt 1200 A2 szócikk van); 26 további lecke vár önálló olvasási feladatra. A hét helyi ellenőrzés ismét sikeres, a böngészős kiadási ellenőrzés még folyamatban van.
