# A2 szókincs tényleges tanulási útvonala – első célzott fejlesztés, 2026-12-27

Bázis: a #56 PR `integration/a1-a2-january-20261227`, `097c1e2074066393be74dc2a3eff24a7a843ce2e`. Doti #8 teljes 46-os auditja, a hat integrált recept, 46 kifejezés-önellenőrzés és a #4–23 meglévő 20 olvasmány változatlan. Nem élesítés, nem KER-minősítés. A cél a tényleges 1200 címszó/szótári sor fokozatos, mérhető tanítása, nem a szótár mechanikus duzzasztása.

## Mért alapállapot és változás

`node audit-a2-vocabulary-route.mjs --json`: soronkénti (index, HU, RU jelentés, leckék szerinti kötelező/opcionális kártya, pontos jelentés, aktív minta, kontextus, külön hallásszöveg, kézileg ellenőrzött inflexió) leltár. Az eredeti 951 data.js + 249 ECL kiegészítés = 1200 sor / 1183 egyedi címszó. A három Quizlet-kiegészítéssel a tényleges futás 1227 sor / 1210 egyedi címszó. A leltár a friss kód tényleges `rowsFor` kártyageneráló függvényét, a Quizlet-leckekapcsolást és az A1/A2 tankönyvi kiegészítést futtatja, nem a régi lekciószámot feltételezi.

| 1200 alap-szótári sor | #56 alap | jelen jelölt |
|---|---:|---:|
| Kötelező kártya címszó-egyezés | 79 | 79 |
| Kártya pontos HU+RU sztringegyezés | 49 | 49 |
| Aktív mintában pontos címszóalak | 81 | 94 |
| Látható szövegben pontos címszóalak | 212 | 229 |
| Kártya vagy látható szöveg pontos címszóalak | 239 | 255 |
| Ilyen pontos találat nélküli sor | 961 | 945 |
| Külön hallásszöveg pontos címszóalak | 55 | 55 |

A mutatók **szigorú alsó korlátok és egyezési jelzések**, nem CEFR vagy tényleges elsajátítás. Ragozott szóalakok, különírt igekötők, homonimák és eltérő, de helyes RU fordítások miatt a puszta címszó-sztringegyezés nem bizonyít teljes szemantikai lefedettséget vagy hiányt. A 945 sor nem automatikusan 945 tanítatlan szó. Az aktív minta az írásminta, a már létező orosz→magyar előhívás és opcionális mondatalkotás; nem igazolt tanulói produktum. A még hiányzó hang nem számít látható szövegfedettségnek. Az egész 1227 soros futó szótárban 85 kötelező, 4 opcionális címszó-egyezés, 59 pontos HU+RU kártya, az összes megjelenített kártya 289 kötelező / 6 opcionális; ezek nem változnak. A látható kártya/kontextus pontos találata 249→265.

## #24–28: öt új, önálló, ötsoros szöveg és 17 új produktív mondat

Az eddig pontosan nem kapcsolt 20 szótári sort kézzel azonosítottuk, mindet a megfelelő leckében kétszer: önálló olvasásban és orosz→magyar előhívás/írás mintában. A következő minták valódi magyar mondatok; az orosz súgó természetes, a nyelvtani magyarázat a leckecélhoz kötött. A szótári indexet és a célnyelvi alakot az audit ellenőrzi.

| Lecke | Szótári indexek és kifejezések |
|---|---|
| 24 Hétvégi tervek | 956 közös program, 1195 attól függ, 990 elhalasztja a kirándulást, 989 kulturális program |
| 25 Vonat / átszállás | 1087 késés miatt, 1083 átszállási idő, 1082 csatlakozás, 1095 visszaútra jegyet vesz |
| 26 Állás és munkatapasztalat | 1127 álláshirdetés, 1130 munkatapasztalat, 1133 részmunkaidő, 1128 önéletrajzot küld |
| 27 Család és többes birtok | 873 unoka, 874 unokatestvér, 183 esküvő, 223 fénykép |
| 28 Egy emlékezetes nap | 1187 útközben, 1188 váratlanul, 1186 időben odaér, 1189 mindenképpen |

A 20 kézzel kötött szócikket (a ragozott alakokat is) beleszámítva a kártya/kontextus vagy célzott kézi hozzárendelés **262/1200**, az aktív minta pontos alak vagy kézi hozzárendelés **104/1200**; ez nem 262 elsajátított szó. A manuálisan célzott szócikkek mind hiányoztak az alap pontos látható/aktív egyezéséből. Az 1200 tétel fennmaradó része további morfológiai és szemantikai ellenőrzést és célzott tanítási útvonalakat igényel. A 46 korábbi kifejezés és 20 korábbi olvasás változatlan, most összesen **25** külön olvasási feladat (egységek 4–28), 25 új kétnyelvű sor és 17 önállóan előhívható, nem pontozott mondatmodell. A 20 kifejezés konkrét ragozott formáit a gépi audit a valódi modellekben és olvasásban is igazolja.

## Ellenőrzés és védelem

- A forrás csak az A2 saját adatfájljához append-only 5 olvasmányt és 17 grammarTable-modellt ad. A bázis összes A2 objektuma, a meglévő modellelemek visszaállítása és az új olvasmányok eltávolítása után JSON-azonos; 46 ID, 258 bővítési kártya, 295 renderelt kártya, kötelező szóteszt, HU hangkulcsok, kötelező párbeszéd, olvasás, pontozás, haladás és A1 érintetlen. Új hangot nem generáltunk, az olvasmányok hang nélküli gyakorlók.
- Node: `verify-a2-independent-reading.mjs`, `verify-a2-january-content.mjs`, `verify-a2-complete-path.mjs`, `verify-a2-context-phrases.mjs`, `audit-a2-vocabulary-route.mjs` és JS szintaxis sikeres. A 25 olvasmány létezése, öt sor, RU, 3 változó válaszpozíció, retry, visszajelzés, pontmentés hiánya tesztelt. A vizsgált 20 szótári index és ragozott alak mind két eltérő tanulási elemhez kötött.
- Chromium 320/820, aktuális #56 index/data/lesson-book és A2 jelölt, a tényleges integrált felület célzott review leckeútvonalán: **10/10** lecke–méret pár (#24–28). 34 új mondatpróba hibás beírás→egyező modell, az eltérő megfogalmazást nem nevezi automatikus hibának; 50 orosz fordítás billentyűs megnyitása, mind 10 olvasási kérdés hibás→helyes, változatlan helyi mentés; 0 konzolhiba. Az első böngészős teszt túl tág summary/locator miatt megállt; a célzott közvetlen summary kiválasztása után hibátlan, runtime változtatás nélkül. Ez nem fizikailag tesztelt készülék, nem a teljes integrált 46+46 regresszió, és nem automatikus beszédértékelés.
- A #56 élő ágát / A1-et / közös felületet, hangmotort, fizetést nem módosítjuk. A végleges integrációban a cache-verziót az integrátor emelje; 39 hiányzó A2 hallásfelvétel, CI, valós eszköz/pilot, lektorálás és fizetési kapu külön.

## Következő konkrét feladat
A friss #56 és ennek a külön A2 PR-nak az állapotából folytasd: #29–33 önálló olvasása és legalább 20 új, előző pontos/ellenőrzött lefedettséggel nem rendelkező, témához illő szó aktív használata. Étterem/fizetés, város és falu, ruházat, szállás, időviszonyok. Már megszerzett eredmény és az előző 20 hozzárendelés megőrzése. A leltárt az új forráson újrafuttatni, a bizonyítható manuális ragozott alakokat bővíteni; az 1200-as útvonal lezárását csak ezt követően, a teljes szemantikai audit és tényleges tanulói ellenőrzés után szabad állítani.
