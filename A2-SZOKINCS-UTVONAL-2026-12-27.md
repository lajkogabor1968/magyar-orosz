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

## 2026-12-27 11:20 – #29–46 önálló olvasás és 81 további, kézileg hozzárendelt szótári sor

Bázis: #57 `353c1c635299275bf8955c2c6e64abe40937b537` (továbbra #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`). A korábbi 20 célzott szótári sor és 25 önálló olvasás megmaradt. Az eredeti kötelező leckekártyák, olvasás, hallás, dialógus, pontszámok, ID-k, mentés és minden más adat ugyanaz; a három blokk külön-külön és együtt JSON-azonos, ha a kizárólag új opcionális grammarTable-sorokat és olvasmányokat eltávolítjuk.

| Új blokk | Új olvasás | Új produktív mondat | Új, korábban nem igazolt szótári sor |
|---|---:|---:|---:|
| #29–33 | 5 | 18 | 26 |
| #34–38 | 5 | 18 | 25 |
| #39–45 + 46 ismétlés | 8 | 28 | 30 |
| Összesen | 18 | 64 | 81 |

Minden új szótári sor két tényleges tanulási elemhez kötődik: a meglévő opcionális mondatalkotási mintában és az új, önálló, ötsoros szövegben található. A ragozott és igekötős alakot a szótári sorszámmal együtt kézzel megfeleltettük, majd a leltár program mindkét szövegben ellenőrzi. Példák:
- #29 étterem: *gulyásleves, halászlé, rántott hús, bankkártya, kifizet*; #30 *vidék, lakást bérel, lakótárs, lakó, közlekedési lámpa*; #31 *pulóver, farmernadrág, ruhadarab, esőkabát, másik méretet kér*; #32 *szállásfoglalás, be-/kijelentkezik a szállodába/-ból, reggelit tartalmaz, szobakulcsot kér*; #33 *régen, találkozik, időközben, még mindig, már nem, találkozót egyeztet*.
- #34 *megtanul, elolvas, megpróbál, sikerül*; #35 *regény, visszaad, határidőt betart/módosít*; #36 *időjárás-előrejelzés, esős, hűvös, napos idő várható, áttesz egy programot*; #37 *polc, dolgozószoba, konyhaasztal, előszoba, bútorozott, beköltözik*; #38 *nyelviskola, nyelvtan, szavakat ismétel, mondatot alkot, kérdést feltesz, lassabban beszél*.
- #39–45: virág- és ékszerbolt, ajándék becsomagolása; edző, úszás és bérlet; járda, gyalogosátkelő és útvonal; telefonos üzenet, visszahívás; diákigazolvány, ruhatár és fényképezés; online rendelés, rendelésszám, szállítási díj, visszaigazolás és követés; szerelőt hív, előre szól, segítséget ajánl és megköszöni. A #43 múzeumi szabály kifejezetten kitalált, nem valós intézményi előírás.
- #46 nem növeli az új szókincset: a #25/#26/#34/#44 korábbi kifejezéseinek aktív, távoli ismétlése a múlt, jövő, udvarias kérés és tapasztalat összefoglalásában. Kézzel ellenőrzött horgonyok: *megtanultam magyarul időpontot kérni, álláshirdetéseket, visszaigazolták a rendelést, csatlakozás miatt*; a szövegben még *önéletrajzot küldött*. Nem új szótári célpont.

### Aktuális leltár (1200 alap-sor / 1227 runtime sor)
| Mutató | #56 alap | #57 korábbi | #29–33 | #34–38 | #39–46 |
|---|---:|---:|---:|---:|---:|
| Kötelező kártya címszó | 79 | 79 | 79 | 79 | 79 |
| Kártya pontos HU+RU | 49 | 49 | 49 | 49 | 49 |
| Aktív minta pontos alak | 81 | 94 | 105 | 112 | 118 |
| Látható szöveg pontos alak | 212 | 229 | 248 | 256 | 270 |
| Kártya vagy látható szöveg pontos alak | 239 | 255 | 274 | 282 | 294 |
| Kártya/kontextus vagy célzott kézi megfeleltetés | 239 | 262 | 294 | 321 | **353** |
| Aktív minta pontos vagy kézi megfeleltetés | 81 | 104 | 133 | 160 | **192** |
| Kézileg hozzárendelt szócikk | 0 | 20 | 46 | 71 | **101** |

A fenti mutató továbbra is szigorú egyezési és kézi megfeleltetési bizonyíték, **nem elsajátítás vagy teljes szemantikai lefedettség**. 906 alap-sor nem egyezik pontosan a látható kártya vagy kontextus címszavával, a kézi inflexiók után 847 sor nincs még ezeken a feltételeken igazolva. Ezeket nem szabad mind tanítatlannak nevezni. A 289 kötelező és 6 opcionális létező kártya nem nőtt; a hangforrás hiányát nem számoltuk látható tanításnak. A teljes runtime szótári sorok pontos kártya/kontextus mutatója 249→304; 55 külön hallásszöveg pontos címszóegyezés változatlan.

### Teszteredmény és kiadási helyzet
- Node öt ellenőrző + szintaxis zöld. A 35. lecke eredeti három nyelvtani mintáját védő exact assertet a három új mintával kiegészítettük; a 46. összefoglaló eredeti négy mintáját prefixként változatlanul ellenőrizzük és a három új ismétlő mondatot külön pontosan ellenőrizzük. A 101 egyedi, indexelt kézi megfeleltetés és az új szintzáró ismétlés is zöld.
- Chromium 320/820, ugyanaz a #56 integrált index és könyv, elkülönített A2 adat: **36/36** új lecke–méret pár (#29–33 10/10; #34–38 10/10; #39–42 8/8; #43–46 8/8), 128 produktív mondat hibás→egyező minta, 180 billentyűs RU megnyitás, 36 önálló olvasás hibás→helyes, változatlan helyi mentés, konzolhiba 0. Az #29–38 korábbi fokozatos jelöltjein bizonyított minták és szövegek a végső forrásban változatlanok. Összesen a #57 két szakasza 23 új ötsoros szöveget és 81 új opcionális produktív mondatot tartalmaz; 43 független olvasás a 43 bővítési leckében (#4–46). Az eredeti 3 törzslecke külön olvasása nem része ennek a banknak, a renderer csak extension-ID alapján nyitja. Az új olvasás nem kötelező és nem pontozott.
- [#56 CI](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/52078899201/job/161032795875) 28 helyett 7 hibás ellenőrzés, továbbra red: A1 conversations/listening recall, A2/B1/B2 five-minute, mission-spacing, trainer-review-links. A2 five-minute 390px rendben, 820-nál a „Пять минут A2: разобрать ошибки” review-link várakozása lejár; trainer-review-links link létezik, de rejtett; mission-spacing A1 link létezik, de rejtett. Ez közös navigációs/teszthám kivizsgálás az integrátor hatókörében, nem saját A2 tartalomjavítás. A #57 korábbi headhez nem látszik külön Actions PR-futás (az integrációs base nem main). Kiadási kapuk változatlanul nyitottak: 39 hallásanyag, teljes közös regresszió, valós eszköz és orosz lektor/pilot, élő fizetés. Nem módosítottunk A1-et, hangmotort, közös felületet, main-t vagy #56-ot.
- Következő: a friss #56/#57 állapotát ellenőrizd. Az A2 1200 tétel tényleges, fokozatos gyakorlására a következő legfontosabb munka az eddigi pontos egyezés nélküli, ragozott/igekötős, már tényleges példákban megjelenő kifejezések kézi szemantikai auditja; emellett a még nem tanított hétköznapi kifejezések csoportosítása és opcionális, rövid aktív ismétlése. A szótári 1200 célt nem érjük el pusztán a 43 olvasmány kipipálásával; több differenciált, leckénként 4–6 szavas kis csomaghoz meglévő tanulói felület újrafelhasználása vagy egyeztetett integráció kell, a kötelező 6–10 kártya és pontozás módosítása nélkül. A három törzslecke opcionális második olvasása a közös renderer egyedi core-ID feloldását igényli, integrátornak átadva.


## 2026-12-27 14:20 – #4–8, #11–13 aktív szókincs és már meglévő ragozott alakok

Alap: #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 előző head `703ecc0e9eb6721793e66b254a91e9237fbb1b1b` (mindkettő frissen ellenőrizve). A 43 önálló olvasás kész; nem ismételtük. Az A2 meglévő nyelvtani példák és opcionális, orosz→magyar önálló mondatalkotás felületére nyolc korai leckében 4–4 rövid, eredeti példamondat került. Beépített gyakorlás, nem szótári listázás. 49 szótári sor konkrét, ragozott alakja (48 előzőleg nem igazolt kártya/kontextus, mind a 49 előzőleg nem igazolt aktív); ezenfelül 3 már korábban aktív és 8 már korábbi olvasásban jelen lévő, kézzel vizsgált inflexiós horgony. Ezek részben átfednek, ezért külön mezőben és unióként számoljuk, nem adjuk mechanikusan össze. Az új modellekhez nem állítunk új, önálló olvasási előfordulást, csak ahol ténylegesen létezik a korábbi szövegben.

| Lecke | Új aktív linkek | Példák |
|---|---:|---|
| 4 | 8 | átvételi értesítő, csomagkövetési szám, címzett, ajánlott levél, normál szállítás |
| 5 | 6 | orvosi időpontot módosít, lemond, új időpontot kér, várakozási idő |
| 6 | 4 | árak összehasonlítása, nem éri meg, fizetési mód, málna |
| 7 | 6 | közvetlen járat, menetrend, kijelző, járat lekésése, másodosztályú jegy, érvényesítés |
| 8 | 7 | vízóraállás, áramszünet, megfelelő működés, felmelegítés, meghibásodás, garanciális javítás |
| 11 | 5 | gyógyszer kiváltása, recept, adagolásról kérdés, mellékhatás, étkezés után (nyelvi példa, nem gyógyszerelési tanács) |
| 12 | 6 | felpróbálás, kiárusítás, hibás termék, visszavitel, pénzvisszatérítés |
| 13 | 7 | feladatot kap/elvégez, megbeszélés, visszajelzés, hibajavítás, szabadnap |

Korábban jelen lévő inflexiós horgonyok például *át kell szállni/átszállnia*, *megérkezett a csomag*, *ezt megveszem*, *magyarázza el neki az utasítást*, *kijelzőt*, *feladatot kapott*, *felpróbálja*, *megnézi a menetrendet*. Az utolsó a #46 összegző olvasásban visszatérő #7 szókincs. Nem új teljesítményként, hanem ellenőrzött létező tananyagként jelezzük.

### Bizonyított összesített leltár
- 1200 alap-sor: kötelező kártya címszó 79, pontos HU+RU 49, változatlan 289 kötelező + 6 opcionális kártya; aktív pontos alak 118→135, látható pontos 270→285, kártya/kontextus pontos 294→309, manuálisan igazolt formákkal **353→406** (+53); aktív minta pontos/kézi **192→247** (+55); 891 nincs pontos látható egyezésben, 794 a jelen mérés feltételei szerint még nem igazolt. Nem elsajátítás, nem teljes szemantikai audit. 1227 runtime sor kártya/kontextus pontos 304→319. A korábbi 101 produktív+olvasás megfeleltetés és 43 külön olvasás érintetlen.
- Belső regressziót a baseline-összehasonlítás megfogta: a korai leckék grammarTable és preparation tömbje ugyanarra az objektumra mutatott, így a kezdeti push a hangos előkészítésbe is modelleket tett volna. A végleges változat új grammarTable tömbbe másol, a régi preparation érintetlen; `A2_EARLY_BASE=./a2-guided-lessons.before-early.js node verify-a2-early-production.mjs` teljes JSON-egyezés a 32 új modell eltávolítása után. Sem a HU audio-kulcsok, sem a kötelező anyag, ID, pontok és eredmények nem változnak.
- Node szintaxis, öt korábbi ellenőrzés + új pontos modell/baseline teszt sikeres. Chromium az aktuális #56 index/lesson-book és végleges A2 jelöltön, 320/820 px: **16/16** célzott lecke–méret pár; 64 modell hibás beírás→egyezés, 64 magyar első / RU billentyűs megnyitás, változatlan localStorage, 0 konzolhiba. Az eredeti első böngészőfutás 16/16 volt, a fenti aliasjavítás után a teljes célzott mátrix újra 16/16. Nem fizikailag tesztelt készülék, automatikus beszédértékelés vagy teljes közös regresszió.
- A2 forrás commit `237521dd54a61ba397cbbc4b16f3b83b3480365b`, leltár `01abe3c96353fc9251cae11f15212a054de281d6`, tesztek `a348a573482ac00746f803c83f8f53dea73f0184` és `3fd143f2b9f2aae34044cadadca7006ef2f2596b`, pontos blobok visszaellenőrizve. #56 CI változatlanul 7 hibás script (run 52078899201); #57 előző headhez PR CI nem látható. Nincs A1/shared/main/#56 módosítás, új audio, kredit, merge vagy élesítés.

Következő: a friss #56/#57 és nyilvántartás ellenőrzése után #9–10 és #14–23 témáin belül további, eddig nem aktívan igazolt kifejezésekből 4 rövid modell/leckés csomagok és a #4–8/#11–13 kulcsszavainak későbbi tényleges visszahívása. Minden új tömbkiegészítésnél az audio-előkészítés aliasát vizsgálni; ne növeld a 6–10 kötelező kártyát. A 794 fennmaradó, nem igazolt sorhoz továbbra is kellenek szemantikai ellenőrzések és kis adagú ismétlők; a három törzslecke külön olvasása közös rendererhez kötött, integrátornak átadva.


## 2026-12-27 16:20 – Jelentés szerinti leltár és későbbi önálló előhívás

A #56 változatlan `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 előző head `2aa78c553e414526ea880e9d381e3d5181414859`. A korábbi 406 és 247 nem jelentés szerinti lefedettség, hanem **alak- vagy kézi kapcsolat / aktív mintajelölt**. A címszó-alapú találat mindkét jelentéshez hozzárendelheti ugyanazt a mondatot, a ragozott alakok pedig elkerülhetik a keresést. Ezért a régi mérőszámokat a változások összehasonlíthatósága miatt megőrizzük, de nem használjuk pedagógiai teljesültségi mutatóként vagy alsó korlátként.

- Új `senseEvidence` mező: pontos HU+RU kártya vagy kézzel szemantikailag megfeleltetett, ténylegesen létező HU/RU szövegpár, lecke és típus. A 101 korábbi modell+olvasás és 49 korai modellkapcsolat megőrzése; kézi inflexiók és szó szerinti RU kártyaegyezés külön. Csak az ilyen sorok kerülnek a megerősített jelentések közé. Nem független lektorálás, nem tanulói teljesítmény.
- Regressziós próbák: #36 `erős` = сильный, nem острый; #24/#36 `esik` = идёт дождь, nem падать; #24 `fog` = jövőidejű segédige, nem зуб; #2 `világos` = светлый, nem ясный/понятный. Mind a négy helyes jelentéshez tényleges magyar–orosz mondat, a négy másikhoz nincs megerősített bizonyíték. A #18 `Beteg:` két és #23 `Vásárló:` egy szótári sorának dialóguscímkéje nem elhangzó szó; a tisztított kontextus ezeket nem számítja. Ez nem bizonyítja, hogy a kifejezések más alakban sehol nincsenek.
- Nyers aktív jelöltek 247; ebből 213 egyetlen leckében, 34 legalább két leckében; 33-nál a leckeindex-távolság ≥4. Ez még nem időbeli ismétlést vagy önálló előhívást igazol.
- Új `laterRecall` mező: először tényleges kétnyelvű modell, majd egy új helyzetű, későbbi felszólítás a jelentés kifejezésére. A #7→25 meglévő két explicit ismétlést külön jelöljük (nem kötelező és nem garantált modellmentes); #46 összegzésben új orosz, pontozatlan, önkéntes háromlépéses vasúti visszahívási feladat **a példák megtekintése előtt**: hol kell átszállni, vágány, átszállásra rendelkezésre álló idő és miért kell korábban indulni. A négy szótári sorhoz (#25, #975, #1083, #1082, nulla alapú index) összesen hat korai→későbbi kapcsolat, négy a #46-ban. Elfogadható bármely természetes magyar megfogalmazás, az önellenőrzés a korábbi leckékre irányít. A példák hozzáférhetők; a modell nélküli teljesítés a tanuló választása, nem technikai lezárás vagy mérési eredmény.
- Új leltár: **208/1200** sorhoz van pontos kétnyelvű vagy kézzel igazolt jelentéskapcsolat, ebből **156** aktív mondatmodellhez kötve. **4/1200** tényleges későbbi, példák előtti felidéző felszólításhoz kapcsolt sor (= hat dokumentált kapcsolat együtt a #25-tel). Tisztított pontos kártya/kontextus találat 306, raw 309; régi 406/247 jelölt változatlan. Az 1200-as elvárás még nincs teljesítve. A 43 független olvasás, 289 kötelező +6 opcionális kártya változatlan.
- Forrás `e566ff9f7630297c5514b752968efddcf5b8264b`, leltár `72aad7de99f22ae2bd9b60911422e2c696829b44`, teszt `1b8694b9cbccbe03a396450c636d37beeb1b2f6e` és böngésző `78233e5f767c94cb0c9aae980f120e3e6df7cb15`, pontos blobok ellenőrizve. Node új negatív/pozitív fixture-k, korábbi 6 ellenőrző teszt, szintaxis zöld. Baseline JSON változatlan az egyetlen opcionális RU mondatalkotási utasítás visszaállítása után. Chromium 320/820 **2/2** a valódi #46 composition nézetben: új RU feladat, mind a nyolc régi kétnyelvű minta (billentyűs megnyitás), nulla pont/mentés változás vagy konzolhiba. Nem tanulói próba, nem automatikus beszéd/írásértékelés. Nincs A1/shared/main/#56 módosítás vagy audio/credit/merge.

Következő: a friss #56/#57-ből #9–10 és #14–23 hiányzó témaszókincsének aktív használata. Minden új célsorhoz HU/RU szövegpár, jelentésre helyes index; leckénként kis csomag, lehetőség szerint későbbi opcionális, modell előtti retrieval. A 43 olvasást vagy #7→25→46 láncot ne ismételd. A 208/156/4 értékeket külön növeld, ne pusztán a 406/247 alakjelöltet. A 7 CI-hiba, 39 hallásanyag, független orosz lektor/pilot, eszközpróba és fizetés továbbra nyitott.


## 2026-12-27 17:20 – #9–10 és #14–23: 85 aktív szókapcsolat és négy új ismétlési lánc

Friss #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 előző head `0c6ef1c4257f9e9475e64603d06de4352addd76a`. 12 leckéhez 4–4 rövid, eredeti magyar mondat és orosz fordítás/magyarázat, a létező opcionális mondatalkotási felületen. 85 különböző indexelt szemantikai hozzárendelés, 84 új kétnyelvű jelentéskapcsolat (a desszert már meglévő jelentés, most aktív előhívható modell). Nem növeli a kötelező kártyákat és nem ad új hangos előkészítést.

| Lecke | Célsor | Példák |
|---|---:|---|
| 9 | 6 | ha ráérsz, cukrászda, citromtorta, különleges étel, desszert, meglepetés |
| 10 | 6 | elfelejt, irodakulcs, bőrönd, napszemüveg, személyi igazolvány, keres |
| 14 | 6 | munkaszerződés, teljes munkaidő, műszak, munkarend, túlóra, szabadság |
| 15 | 7 | felkel, rendet rak, házimunka, mosogat, porszívózik, takarít, rendszeresen mozog |
| 16 | 9 | kiadó lakás, lakást keres, négyzetméter, berendezett, bérleti díj, rezsi, parkolóhely, kaució és fizetése |
| 17 | 7 | vígjáték, színházi előadás, szabadidő, természetfotózás, magyar hagyomány, podcast, tájékozódik |
| 18 | 8 | orrfolyás, torokfájás, vizsgálat, vérnyomás, tünet, testhő, igazolás, betegszabadság (kitalált nyelvi szituáció, nem tanács) |
| 19 | 8 | ideges, vizsga, szerencsére, ne haragudj, rosszkedvű, nyugodt, jókedvű, mosolyog |
| 20 | 7 | fájlletöltés, melléklet, bejelentkezési adatok (nem megosztani), kapcsolat, videóhívás, belépés, jelszó |
| 21 | 5 | külföldön él, parton sétál, munkahelyet vált, dönt, jövőbeli terv |
| 22 | 8 | pénztár, szatyor, hiányzik, visszamegy, könyvtáros, megtalál, készpénz, zsebkendő |
| 23 | 8 | deka, uborka, sárgabarack, fokhagyma, zöldséges, szilva, kártyával fizet, nyugta |

Négy új, a példák megtekintése előtt megoldható opcionális RU önellenőrző felszólítás, mindegyik három ponttal és későbbi, eltérő helyzetben:
- #9→17: meghívás előadás után, ha ráérsz, desszert/cukrászda (3 index).
- #5→18: fiktív orvosi időpont áthelyezése, lemondása, új időpont (3).
- #10→22: buszon felejtett bőrönd, napszemüveg, igazolvány (3).
- #6→23: két árus, ár-összehasonlítás, nem éri meg, fizetési mód (3).
A tanuló szabadon fogalmazhat, megjelölt korábbi leckében ellenőrizheti magát; a példák továbbra hozzáférhetők, az előzetes modellmentesség nem kényszerített, nem mért elsajátítás. A #7→25→46 eredeti lánc változatlan.

### Mérési eredmények
| Jelentés/alkalmazás mutató | előző #57 | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentéskapcsolat | 208 | **292** |
| Megerősített aktív mondatmodell | 156 | **241** |
| Későbbi, példák előtti opcionális felidéző felszólításhoz kötött sor | 4 | **16** |
| Raw alak/kézi kártya vagy kontextusjelölt | 406 | 480 |
| Raw aktív mintajelölt | 247 | 337 |
| Tisztított pontos kártya/kontextus | 306 | 320 |

Raw aktív jelöltekből 298 egy lecke, 39 legalább két lecke, 36 legalább négynyi leckeindex-távolság; a gyakorlók közötti idő és tanulói előhívás nincs mért adatban. 908 sor jelentése még nem igazolt ezen feltételekkel, nem automatikusan tanítatlan. 43 külön olvasás, 289 kötelező +6 opcionális kártya, korábbi 101 produktív/olvasás és 49 korai modellkapcsolat, homonima és szereplőcímke-negatív kontrollok megőrizve.

### Tesztek, átadás
- Az új grammarTable mindenhol új tömb, a hangos preparation nem módosul. Új statikus tesztben a 48 modell és négy opcionális RU felszólítás eltávolítása után az összes korábbi A2-adat JSON-azonos; leckeazonosító, hangszöveg, mandatory score, régi szöveg és mentés érintetlen. Node szintaxis, hét korábbi/új ellenőrző és leltár zöld; az első ellenőrző két csak HU alakból álló magyarázatot jelzett, ezekbe tényleges RU ragmagyarázat került és az egész mátrix újra futott.
- Chromium valódi #56 könyv/index, elkülönített végleges A2 jelölt, 320/820 **24/24**; 96 hibás beírás→egyező modell, 96 új magyar első / RU billentyűs megnyitás, 8 composition újhelyzetű RU felszólítás és 40 régi kétnyelvű minta (billentyűs megnyitás), nulla konzolhiba és mentésváltozás. Fizikai eszköz/pilot/automatikus értékelés nem igazolt. A forrás commit `7bbc56379ee415895e55ccfe71cc3809dcb163f1`, audit `5dd17ffe0a60d5949e70b7ec6d23f48cbb212bce`, statikus teszt `1392790bc01356bc1eb5f1a97cc2fd2149370d9f`, böngésző `b8a1acab0e223bfc3eca11ea3173f8de0e8b883a`, pontos blobok visszaellenőrizve. #56 CI 7 hiba változatlan, #57 előző headhez PR CI nem látható; nincs main/#56/A1/shared/audio/kredit/fizetés módosítás.

Következő: a friss #56/#57 alapján ne ismételd újra #4–46 kész olvasásait vagy a 20 korai/middle lecke 4–4 új mondatát. A nagy fennmaradó szókincshez tényleges rövid, témánként elkülöníthető aktív gyakorlócsomagok szükségesek, nem vég nélkül hosszabb grammarTable. Vizsgálandó a már létező, A2 saját `a2-grammar-drills.js` opcionális 4 formaválasztása (#1–3 is támogatott) és a közös rendererhez kötött kis csoportosítás; konkrét többletaktív mondat- és RU magyarázat csak a valódi tanulói felületen, megőrzött kötelező kártyákkal. Különösen a most még nem igazolt ellentétes szójelentések (erős étel, világos magyarázat, fog mint testrész, esik mint fizikai esés) jól körülhatárolt A2 hiányok. Az új tananyaghoz későbbi előhívó kapcsolatokat, jelentésbizonyítékot és ellenőrzött tanulási adagot készíts; 39 hang, 7 közös CI-hiba, független lektor, fizikai eszköz/pilot, fizetési kapu nyitott.


## 2026-12-27 20:20 – Opcionális szókincs-sprint, a három törzslecke és a jelentéskülönbségek

Friss #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 előző head `233a217084b97ac0cbce09c1422ba6eb072c3753`. A meglévő közös rendererhez nem nyúltunk: az A2 saját `a2-grammar-drills.js` minden kiválasztott leckében az eredeti négy feladat után négy új, kontextusos, RU jelentésjelzéssel ellátott, háromválasztásos szó-/alakfelidézést ad. Egyszerre egy feladat látszik; az opcionális sprint 8 kérdéses, nem növeli a kötelező kártyákat, nem ír leckeeredményt. A visszajelzés teljes HU mondat + RU fordítás + nyelvi magyarázat, így az indexelt szótári jelentések tényleges felületen jelennek meg, nem szótári listaként. A megoldás kiválasztása **nem** szabad írás/beszéd vagy aktív mondatmodell, ezért külön `reviewedSelection` mérőszám.

| Lecke | Új célsorok |
|---|---|
| 1 törzs | 834 tervez, 385 jövő hét, 961 egyeztet, 1194 nem vagyok benne biztos |
| 2 törzs | 500 lépcsőház, 1044 lakásbérleti szerződés, 1049 beköltözési dátum, 1050 közös költség |
| 3 törzs | 590 múlt héten, 164 elutazik, 242 foglal, 371 ismerős (személy) |
| 4 posta | 982 csomagot felad, 983 gyorsított szállítás, 1039 kézbesítési cím, 1040 csomagot kézbesít |
| 11 gyógyszertár | 239 fog (testrész), 241 fogkrém, 243 fogorvos, 1118 napi kétszer (nyelvi példa, nem adagolási útmutató) |
| 13 munkahely | 928 világos (érthető), 1177 mondatot megismétel, 1180 félreért, 1181 pontosít |
| 18 orvos | 181 esik (fizikai esés), 995 panasz, 1122 rosszul érzi magát, 1123 jobban van |
| 23 piac | 177 erős (csípős étel), 374 ízlik, 948 zöldség, 126 édesség |
| 29 étterem | 294 gyorsétel, 752 sült, 1075 számlát kér, 1008 étkezési szokás |
| 37 lakás | 1045 szerződést aláír, 1046 havi bérleti díj, 1047 rezsiköltség, 1051 közműóra |
| 38 tanulás | 1166 szöveget összefoglal, 1168 választ megindokol, 1169 véleményt mond, 1170 egyetért |
| 42 telefon | 1072 ügyfélszolgálatot felhív, 1073 panaszt tesz, 1074 megoldást javasol, 1159 értesítést kap |

A 48 sor mind új jelentésbizonyíték; mindhárom törzslecke új, valóban megjelenő kiegészítést kapott. A négy eredetileg tévesen azonosítható homonima explicit új kontextusban szerepel (*fáj a fogam* vs jövő segédige; *most már világos* vs fény; *a földre estem* vs eső; *paprika túl erős* vs erős szél). A negatív kontroll továbbra is kizárja a korábbi puszta címszó-találatot, csak az új teljes HU/RU választ fogadja el az eltérő jelentéshez. A három szereplőcímke-negatív kontroll és minden korábbi audit megmaradt.

Négy új későbbi, előzetes példák nélküli önkéntes RU felszólítás (+8 index): #11→18 fog/fogorvos, #18→40 esés/jobban van, #23→29 erős (étel)/ízlik, #13→38 világos/megismétel. Ezek a felismerő feladatból önálló, újhelyzetű szóbeli megfogalmazást kérnek, a korábbi sprinthez irányítanak ellenőrzésre. A #18 meglévő másik opcionális felszólítás és minden minta megmaradt. A no-model teljesítés tanulói választás, nem zárt technikai vizsga.

| Mutató | előző | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentés | 292 | **340** |
| Aktív mondatmodell-jelentés | 241 | **241** |
| Új kontextusos választásban igazolt jelentés | 0 | **48** |
| Későbbi példák előtti felidéző felszólításhoz kötött sor | 16 | **24** |
| Külön választás→későbbi szabad megfogalmazás | 0 | **8** |

Raw kártya/kontextus/aktív modellek 480/337 jelölt, tisztított pontos 320 változatlan: a sprintet külön mérjük, nem infláljuk vele a korábbi modellmutatókat. 860 jelentés még nem igazolt (nem automatikusan tanítatlan). 43 önálló olvasás, 289 kötelező + 6 opcionális kártya, szabad írás/beszéd modellek és korábbi feladatok érintetlenek.

### Teszt és átadás
- Új Node statikus ellenőrzés: az eredeti 46×4 sprintpont és sorrend teljes JSON-egyezés a 48 tétel törlése után; a teljes A2 forrás az egyetlen négy opcionális RU felszólítás kivételével JSON-azonos. Szintaxis, nyolc korábbi/új ellenőrző teszt, HU/RU jelentés- és korábbi/későbbi horgonyok zöld.
- Chromium tényleges #56 index/könyv és jelölt A2/sprint adat, **26/26** 320/820 próba: 24 lecke–méret párban 96 eredeti helyes és 96 új hibás→helyes választás, 24 elsőre 4/8 helyi összegzés és újrakezdés, 8 composition új felidéző felszólítás és 40 régi kétnyelvű minta (billentyűs megnyitás), nulla konzolhiba. Az első próba 25/26: a már létező tanulási időmérő létrehozta az üres vendég napi rekordot. A végleges teszt csak az `ms/end` időmezőket és kizárólag üres alapértelmezett napi rekordot normalizálja; minden cél, válasz, gyakorlásjelző, review, lecke pont és egyéb mentés változatlanságát továbbra is ellenőrzi. Nem kapcsoltuk ki a működő időmérőt, runtime változtatás nem történt.
- Forrás `4f724430659fd913820924977e4132cd34405b95`, sprint `dae86c98ddffaa5e158fcf6c651f3843b67794d4`, audit `ea52d9eee1f2aaf5d3fbe3891632e92a9d1ad540`, teszt `ffe7ef7584cca4e451bcbbc3b3e7786e99005d04`, böngésző `e8d337566a2f8e04866301ef4d4de57213f755cd`, pontos blobok ellenőrizve. #56 CI 7 hiba red, #57 előző headhez PR CI nem látható. Nincs A1/shared/main/#56, új hang/kredit vagy élesítés; integrátori cache-verzió/final CI/pilot/lektor/39 hang fizetési kapu hátra.

Következő: a friss #56/#57-ből a még 34 négypontos, eredeti A2 sprint közül a legfontosabbak (pl. időpont, bank/ügyintézés ahol a téma illik, közlekedés, szállás, vásárlás, munka, kapcsolattartás) új négyes csomagjai. A 12 nyolckérdéses sprintet ne ismételd és ne növeld mechanikusan; az új jelentések későbbi szabad szóbeli/írásos felszólításához is köss bizonyítékot. A választás nem önálló mondatalkotás; a 340/241/48/24 mutatókat külön kezelni. A három törzslecke külön olvasása változatlanul integrátori rendererhez kötött.


## 2026. december 27. 22:58 – második opcionális szókincs-sprint

Kiindulás: #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 előző head `481c7048b30ff3a0594435fa9bb251f77caad043`; mindkettő ellenőrizve, a közös munkaterv és napló áttekintve. A 12 korábban nyolckérdéses sprintet változatlanul hagytuk. Az alábbi tíz lekcióban a négy meglévő opcionális kérdés után négy új, eredeti háromválaszos kontextusos formaválasztás következik. A RU jelentésjelzés egyértelműsíti a mondatot; a helyes válasz után külön teljes HU/RU mondat és rövid orosz rag-/szórendi magyarázat jelenik meg.

| Lecke | Új, index alapján ellenőrzött szótári jelentések |
|---|---|
| 5 Időpont | szabad időpont, ügyfélfogadás, sorszámot húz, űrlapot kitölt |
| 6 Piac | dió, gomba, kóstol, vásárló |
| 7 Utazás | jegyellenőr, végállomás, forgalmi dugó, vasútállomás |
| 8 Javítás | csöpög a csap, elromlik, villanyszerelő, felkapcsolja a villanyt |
| 9 Meghívás | csokitorta, pogácsa, névnap, buli |
| 10 Talált tárgy | enyém, tied, miénk, talál |
| 12 Ruházat | divatos, elegáns, sál, szakadt |
| 14 Munkahely | állásinterjún részt vesz, rugalmas munkaidő, fizetési nap, fizetés |
| 15 Napirend | ébred, felöltözik, lefekszik, lekapcsolja a villanyt |
| 16 Lakókörnyezet | földszint, belváros, épület, parkoló |

Négy későbbi, önkéntes, példák előtti szabad orosz felszólítás (+8 céljelentés): #8→45 csöpögő csap/egy másik hiba miatti villanyszerelő keresése; #12→31 meleg sál/szakadt nadrág; #14→26 állásinterjú/rugalmas munkaidő; #16→41 földszint/belváros. Szabad megfogalmazás, pontozatlan, a modell nem technikailag elrejtett; önellenőrzés, nem automatikus beszédértékelés.

| Mutató | előző | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentés | 340 | **380** |
| Aktív mondatmodell-jelentés | 241 | **241** |
| Új kontextusos választásban igazolt jelentések | 48 | **88** |
| Későbbi példák előtti felidéző felszólításhoz kötött sor | 24 | **32** |
| Választás→későbbi szabad megfogalmazás | 8 | **16** |

820 sor még nem jelentésigazolt; ez nem jelenti automatikusan, hogy egyik sem tanított. A nyers modell/kontextus/kártya jelöltek és 43 külön olvasás, 289 kötelező és 6 opcionális kártya változatlan. Az új formaválasztásokat nem számítjuk szabad aktív mondatalkotásnak, a fenti mutatók nem elsajátítási mérőszámok.

### Ellenőrzés
- Node szintaxis + nyolc tartalmi/szerkezeti teszt + teljes jelentésaudit zöld. Az új 40 kérdés és négy RU felszólítás eltávolítása után az előző, #57 teljes A2/sprint adat JSON-azonos; a 46 lecke eredeti kérdései és a korábbi 48 új kérdés megtartva. ID, HU audiókulcs, kötelező pontozás, mentés nem módosult.
- Chromium tényleges #56 index/data/lesson-book és jelölt A2 snapshot 320/820 **28/28**: 20 sprint-lecke/méret (80 eredeti helyes, 80 új hibás→helyes, 20 helyi 4/8 összegzés és újrakezdés), 8 későbbi composition próba régi HU/RU mintákkal és billentyűs fordításmegnyitással; konzolhiba 0, pont/haladás/answer/review változatlan. Az előzőleg dokumentált vendég időmérő normalizálás maradt. A default browser-regresszió most mindkét hullámot tartalmazza; ebben a körben az új hullámot futtattuk.
- Commitok: `a2-guided-lessons.js` c292042369cf5baa19b5b9f7a008e164700c51df; `a2-grammar-drills.js` 85dcec92d93a79390825d35b4cd9b1bc953d55f7; `audit-a2-vocabulary-route.mjs` 9ae2bab48581e19e7c5295ff35b3feca20931d4b; `verify-a2-vocabulary-sprint.mjs` f632f328d87f176970916060b4c3bb4be40d28a4; `a2-vocabulary-sprint-browser-review.mjs` 219b671b60bcae977359d1fa158549dc8e5dc9a9. #56, main, A1, közös felület és audio, fizetés, új kredit, élesítés nem érintett. A teljes integrált CI korábban 7 hibás; 39 hang, független lektor, fizikai eszköz, pilot, fizetési kapu hátra.

**Következő**: a 24 még alap négykérdéses sprintből új témacsomagok, különösen technológia/ügyintézés ahol illeszkedik, élethelyzetek, utazás, munka, szállás, szabályok és online vásárlás. A már 22 nyolckérdéses sprintet ne ismételd; az új jelentések későbbi szabad megfogalmazási horgonyait bővítsd. Ezzel párhuzamosan a szabad mondatalkotás és önálló szövegértés tényleges szókincsbeépítése; ne téveszd össze a jelentésigazolást, választást, aktív modellt és elsajátítást. Három törzslecke külön olvasása integrátori rendererhez kötött.


## 2026. december 28. 08:20 – harmadik opcionális szókincs-sprint

Kiindulás: változatlan #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 előző head `e6c54c1123bc152d29ae81525ebf069bd3a189fd` és friss fejlesztési napló. A 22 meglévő nyolckérdéses sprintet változatlanul hagytuk; 12 új négyes csomag készült a meglévő, összecsukható, egyenként megjelenő, pontozatlan A2 gyakorlatban. A RU jelentésjelzés és a teljes HU/RU mondat, orosz nyelvtani magyarázat valódi tanulási kapcsolatot ad, nem pusztán szótári jelenlét.

| Lecke | Új, külön indexelt szótári jelentések |
|---|---|
| 17 Kultúra | gitározik, klasszikus zene, zenész, színész |
| 19 Érzelmek | mérges, örül, büszke, borzalmas |
| 20 Technológia | fájlt feltölt, képernyőt megoszt, elfelejtett jelszó, alkalmazást frissít |
| 21 Vágyak | külföldön, nyaral, tengerpart, ötlet |
| 22 Elveszett tárgy | hagy, sehol, letesz, valahol |
| 24 Hétvége | kirándul, biciklis, erdő, napos |
| 25 Utazás | lefoglal, poggyászt felad, kézipoggyász, útlevél |
| 26 Munka | cég, gyár, mérnök, munkaruha |
| 27 Család | édesapa, ötéves, baba, meglátogat |
| 28 Események | elindul, másnap, hamarabb, siet |
| 30 Város és falu | falu, városi, széles, troli |
| 31 Ruházat | dzseki, öltöny, visel, vékony |

Négy új későbbi önkéntes, példák előtti szabad orosz felszólítás (+8 céljelentés): #19→33 örül/büszke új találkozáskor; #20→44 fájlfeltöltés/alkalmazás frissítése; #22→35 hagy/sehol a könyvtárban; #25→32 lefoglal/kézipoggyász szálláshelyzetben. A minták továbbra hozzáférhetők, a felidézés szabad és nem pontozott. A választás nem önálló mondatalkotás vagy automatikus beszédértékelés.

| Mutató | előző | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentés | 380 | **428** |
| Aktív mondatmodell-jelentés | 241 | **241** |
| Új kontextusos választásban igazolt jelentések | 88 | **136** |
| Későbbi példák előtti felidéző felszólításhoz kötött sor | 32 | **40** |
| Választás→későbbi szabad megfogalmazás | 16 | **24** |

772 sor még nem jelentésigazolt; ez nem jelenti automatikusan, hogy egyik sem tanított. A nyers modell/kontextus/kártya jelöltek, 43 külön olvasás, 289 kötelező és 6 opcionális kártya változatlan. 34 nyolckérdéses sprint, 12 eredeti négypontos hátra.

### Ellenőrzés
- Node szintaxis + nyolc tartalmi/szerkezeti teszt + teljes jelentésaudit zöld. Az új 48 kérdés és négy RU felszólítás eltávolítása után az előző, #57 teljes A2/sprint adat JSON-azonos; a 46 lecke eredeti kérdései és a korábbi 88 új kérdés megtartva. ID, HU audiókulcs, kötelező pontozás, mentés nem módosult. Az audit egy utólag pontosított jelszó-kérdésnél kimutatta az eltérő válaszhorgonyt; az indexelt horgonyt az új valós kérdéshez igazítottuk, végső teljes audit zöld.
- Chromium tényleges #56 index/data/lesson-book és jelölt A2 snapshot 320/820 **32/32**: 24 sprint-lecke/méret (96 eredeti helyes, 96 új hibás→helyes, 24 helyi 4/8 összegzés és újrakezdés), 8 új composition próba plusz 4 korábban ellenőrzött #26/#31 composition próba, régi HU/RU mintákkal és billentyűs fordításmegnyitással; konzolhiba 0, pont/haladás/answer/review változatlan. A vendég időmérő korábban dokumentált normalizálása maradt. Default browser-regresszió most mindhárom hullámot tartalmazza; ebben a körben a harmadik hullám futott.
- Commitok: `a2-guided-lessons.js` 1149f95662523641521cc9214cb80049dc434715; `a2-grammar-drills.js` 7261a894786384499067d52fee5901f75af94227; `audit-a2-vocabulary-route.mjs` 334bea881776f5226caee8f6ac988684a17a52ac; `verify-a2-vocabulary-sprint.mjs` 91e3c42be214becd03ba542a65f20537d817c004; `a2-vocabulary-sprint-browser-review.mjs` c647e2d1dd47476698aa85562ad9e53a7a8b9ed9. #56, main, A1, közös felület és audio, fizetés, új kredit, élesítés nem érintett. Friss #56 CI futás 52078899201 továbbra failure, korábban igazolt 7 hiba; #57 előző headhez PR workflow nem látható. 39 hang, független lektor, fizikai eszköz, pilot, fizetési kapu hátra.

**Következő**: a 12 még négykérdéses sprint (#32–36, #39–41, #43–46) közül a témához illeszkedő új négyes csomagok; a 34 bővítettet és 43 külön olvasást ne ismételd. Az utolsó tizenkettő után a választás helyett legyen nagyobb hangsúly a saját magyar mondat tényleges előhívásán: meglévő aktív modellben a szókincs, önálló olvasás, majd új kontextusban szabad beszéd/írás, a HU hangkulcsok, kötelező pontok és közös felület megőrzésével. A 428/241/136/40 különböző mutatók, nem elsajátítás. Három törzslecke külön olvasása integrátori rendererhez kötött.


## 2026. december 28. 11:20 – mind a 46 opcionális szókincs-sprint bővítve

Kiindulás: változatlan #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 előző head `19f188c3c5616cfc8eb74bfaa36253a6df510f7b` és friss fejlesztési napló. A 34 korábban bővített sprintet változatlanul hagytuk; az utolsó 12 az eredeti négy kérdés után négy rövid HU/RU kontextusos formaválasztást kapott. Az utolsó összefoglaló egység szándékosan nem tanít új szavakat: négy, korábban tanított szót új helyzetben idéz fel.

| Lecke | Új, külön indexelt szótári jelentések / #46 ismétlés |
|---|---|
| 32 Szállás | panzió, törölköző, szobát cserél, folyosó |
| 33 Találkozás | nemrég, utoljára, régóta, ezelőtt |
| 34 Tapasztalat | elkezd, abbahagy, él, sikeres |
| 35 Könyvtár | szótár, oldal, fordít, rész |
| 36 Időjárás | felhős, havazik, szeles, évszak |
| 39 Ajándék | gyűrű, fülbevaló, csokor, váza |
| 40 Sport | fut, konditerem, teniszezik, uszoda |
| 41 Útbaigazítás | Merre?, fordul, mögött, átmegy |
| 43 Szabályok | tilos, szabad, látogató, használ |
| 44 Online vásárlás | vásárlói vélemény, ingyenes szállítás, részletre fizet, banki átutalás |
| 45 Szomszéd | egymás, visszajön, zavar, nyugodtan |
| 46 Összefoglaló – **nem új jelentés** | űrlapot kitölt (#5), jegyellenőr (#7), rugalmas munkaidő (#14), fájlt feltölt (#20) |

Négy önkéntes, példák előtti szabad orosz felszólítás (+8 céljelentés): #33→39 nemrég/régóta; #34→37 elkezd/abbahagy; #35→43 szótár/oldal; #36→42 havazik/szeles. A minták továbbra hozzáférhetők, a felidézés szabad és nem pontozott. A #46 négy új helyzetű választása külön mérőszám; nem számít új jelentésnek vagy szabad mondatalkotásnak.

| Mutató | előző | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentés | 428 | **472** |
| Aktív mondatmodell-jelentés | 241 | **241** |
| Új kontextusos választásban igazolt külön jelentések | 136 | **180** |
| Külön záró választásos ismétlés | 0 | **4** |
| Későbbi példák előtti felidéző felszólításhoz kötött sor | 40 | **48** |
| Választás→későbbi szabad megfogalmazás | 24 | **32** |

728 sor még nem jelentésigazolt; ez nem jelenti automatikusan, hogy egyik sem tanított. A nyers modell/kontextus/kártya jelöltek, 43 külön olvasás, 289 kötelező és 6 opcionális kártya változatlan. **Mind a 46 sprint 8 kérdéses** (184 eredeti + 184 hozzáadott, ebből 180 külön új jelentés és 4 összefoglaló ismétlés). Nem elsajátítási mérőszám.

### Ellenőrzés
- Node szintaxis + nyolc tartalmi/szerkezeti teszt + teljes jelentésaudit zöld. Az új 48 kérdés és négy RU felszólítás eltávolítása után az előző, #57 teljes A2/sprint adat JSON-azonos; a 46 lecke eredeti kérdései és a korábbi 136 új kérdés megtartva. ID, HU audiókulcs, kötelező pontozás, mentés nem módosult. Az audit a #46 négy ismétlését külön, az eredeti korábbi jelentéshorgony megőrzésével igazolja.
- Chromium tényleges #56 index/data/lesson-book és jelölt A2 snapshot 320/820 **28/28**: 24 új sprint-lecke/méret és 4 korábban már tesztelt #37/#42 sprint, összesen 112 eredeti helyes, 112 új hibás→helyes (a most hozzáadott 96 és regresszió 16), 28 helyi 4/8 összegzés és újrakezdés. Nyolc új composition próba és tizennégy korábbi composition ellenőrzés, régi HU/RU mintákkal és billentyűs fordításmegnyitással; konzolhiba 0, pont/haladás/answer/review változatlan. A vendég időmérő korábban dokumentált normalizálása maradt. Mind a 46 sprint két méretben végigpróbálva a négy fejlesztési hullámban, a végleges snapshot teljes 92-es újrafuttatása az integrációs regresszió része, jelen körben nem futott.
- Commitok: `a2-guided-lessons.js` 0d7b39b825ef8449883a4ea5f56fa29ee72e2726; `a2-grammar-drills.js` 83d5e77eedc3ca28d4d628ebba42c1593a55438f; `audit-a2-vocabulary-route.mjs` b2f8e3b7b8bb3afd29f85d687acf24c868b6eb5d; `verify-a2-vocabulary-sprint.mjs` 52805e9eb2e9b0b53228ebac544e7457f3ed60b5; `a2-vocabulary-sprint-browser-review.mjs` 3dc438be706135004614cb7a2758f1c897a37d50. #56, main, A1, közös felület és audio, fizetés, új kredit, élesítés nem érintett. #56 CI utolsó ellenőrzés 52078899201 failure, 7 közös hiba; 39 hang, független lektor, fizikai eszköz, pilot, fizetési kapu hátra.

**Következő**: a 46 bővített sprintet ne ismételd és ne növeld mechanikusan; váltás aktív előhívásra. A 472 jelentéshez (külön 241 aktív modellben) és a 728 még nem igazolt sorhoz válassz következő tematikus csomagot: 2–3 eredeti magyar mondatmodell, amely több hétköznapi, még nem igazolt jelentést és korábbi sprint-szót új természetes helyzetben használ, orosz fordítással és kontrasztív magyarázattal. Meglévő A2-only grammarTable/typed production felület, másolt tömb, a hanghoz kötött preparation és teljes régi modellek megőrzése; a korábbi tesztek modellhorgonyait ne lazítsd, ellenőrizd a korábbi sorok sorrendjét és teljes JSON baseline-t. Lehetőleg külön szabad előhívás és önálló szövegértés, a tanuló választása szerint. A három törzslecke külön olvasása integrátori rendererhez kötött.


## 2026. december 28. 14:20 – aktív szókincselőhívás #24–33

Kiindulás: változatlan #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 előző head `dcd93a0484833c470b4c78b6ed7f135ecb9289c6` és friss fejlesztési napló. A 46 nyolckérdéses sprintet változatlanul hagytuk; az aktív előhívás és természetes hétköznapi mondatok felé váltottunk. Tíz tematikus leckében 3–3 új, eredeti magyar–orosz mondatmodell, orosz kontrasztív grammatikai magyarázattal. A meglévő magyar első, RU kattintásra, válaszmezős modell-összevetésben elérhető; más helyes megfogalmazások megengedettek. Az új modellek nem kerülnek a kötelező szókártyákba vagy a hanghoz kötött preparation tömbbe, nincs új kredit. A mondatmodell megértése és reprodukálása nem automatikusan szabad beszédkészség.

| Lecke | Új modellek témái (válogatott tényleges indexhorgonyok) |
|---|---|
| 24 Hétvége | tó mellett napozni; erős szél, sátor; Tisza-parton pihen |
| 25 Utazás | repülőtér, útlevél, beszállókártya, biztonsági ellenőrzés; buszra felszáll/buszról leszáll, végállomás |
| 26 Munka | szerződés aláírása, összes oldal; programozó, számítógép előtt dolgozik; fizetési nap, ebédszünet, főnök |
| 27 Család | nyugdíjas nagyszülők látogatása; sógor, kisgyerek, óvoda; aranyos babák, néha éjjel |
| 28 Események | baleset miatt megáll, azonnal; másnap megint elkésik, hall; megkérdez rendőrt |
| 29 Étterem | pincérnő, szalvéta, villa; főtt/sült krumpli, rendel; szénsavas/szénsavmentes víz |
| 30 Város és falu | tér, templom, belváros; parkol, garázs; troli, több turista, utazik |
| 31 Ruházat | szandál, papucs; vastag/vékony sál; öltöny, sportos, öltözik |
| 32 Szállás | piszkos/tiszta törölköző; klíma, elektromos ventilátor; mosdó, tükör |
| 33 Találkozás | körülbelül két éve; Mióta?, tavaly; magyarul tanul, megszokik, városi élet |

85 explicit HU/RU modellhorgony, 84 külön szótári sor (a belváros két modellhelyen), közülük 68 új jelentésigazolás és 16 korábbi sprint-jelentés aktív modellben is. Három új önkéntes, példák előtti orosz, szabad szóbeli/írásos felszólítás (+6 sor): #24→36 sátor/erős szél; #30→41 tér/templom; #33→34 Mióta?/tavaly. A példák hozzáférhetők, nincs automatikus értékelés vagy pontozás; valódi új helyzetű előhívási ajánlat.

| Mutató | előző | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentés | 472 | **540** |
| Aktív mondatmodell-jelentés | 241 | **325** |
| Új kontextusos választásban igazolt külön jelentések | 180 | **180** |
| Külön záró választásos ismétlés | 4 | **4** |
| Későbbi példák előtti felidéző felszólításhoz kötött sor | 48 | **54** |
| Választás→későbbi szabad megfogalmazás | 32 | **32** |
| Korábbi választás → új aktív modell ebben a hullámban | 0 | **16** |

660 sor még nem jelentésigazolt; ez nem jelenti automatikusan, hogy egyik sem tanított. Raw kártya/kontextus/kézileg igazolt forma 547, raw aktív jelölt 415 (külön a 325 kétnyelvű aktív jelentéstől), tisztított pontos 342. A 43 külön olvasás, 184+184 sprintkérdés, 289 kötelező és 6 opcionális kártya változatlan.

### Ellenőrzés
- A grammarTable mindenütt másolt tömb; a 30 új modell és három RU felszólítás eltávolítása után a teljes előző A2 adat JSON-azonos. A korábbi modellek sorrendje, ID, HU audiókulcs, kötelező pontok, tanulói mentések változatlanok. Node szintaxis + 9 kapcsolódó ellenőrző teszt + teljes jelentésaudit zöld. Az audit első próbája a ragozott orosz «у церкви» horgonyt eltérő alak miatt jelezte; az eredeti tényleges prompt pontos kifejezésére javítva újrafuttattuk, végleges zöld.
- Chromium tényleges #56 index/data/lesson-book és jelölt A2 snapshot 320/820 **26/26**: 20 új modell-lecke/méret (60 hibás modell→egyezés, 60 külön RU fordítás billentyűs megnyitása), 6 új composition próba régi HU/RU mintákkal és fordításmegnyitással; konzolhiba 0, pont/haladás/answer/review változatlan (vendég időmérő korábban dokumentált normalizálás). Nincs A1/shared/main/#56, új hang/kredit vagy élesítés. A korábbi négy sprint-hullám és 43 külön olvasás nem ismétlődött.
- Commitok: `a2-guided-lessons.js` 02dc5811d4a697c694b2457084d2bc2229cc026b; `audit-a2-vocabulary-route.mjs` 4d519e9c8fbcf540d60cd88dae8d4b5104fdf7c1; `verify-a2-active-production.mjs` c66a9fa47926c85b360687ebe69858e0bd082ea4; `a2-active-production-browser-review.mjs` 16e220b0348b383a16da620f154e721c09e2fff6. #56 CI utolsó ellenőrzés 52078899201 failure/7 közös hiba; 39 hang, független lektor, fizikai eszköz, pilot, fizetési kapu hátra.

**Következő**: a 10 most bővített #24–33 leckét, 46 sprintet, 43 külön olvasást ne ismételd. Válassz következő #34–45 tematikus csomagot, de #35 és #46 modelleinek korábbi pontos listáját csak koordinált új, szigorú baseline-teszttel módosítsd (ne lazítsd a horgonyokat). 2–3 új HU/RU aktív mondat modellenként több értelmes, még nem igazolt szó és korábbi kiválasztott jelentés, pl. digitális, hivatali/banki ügyek, könyvtár, időjárás, kölcsönzés, vásárlás, beszéd/írás. Külön szabad felidézés, lehetőleg meglévő útvonalakon és kevés új terheléssel. A három törzslecke külön olvasása integrátori rendererhez kötött.


## 2026. december 28. 16:27 – önálló felidézés: megjelenítési ellenőrzés és integrátori átadás

A #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e` és a #57 `c58be78842d52939d162c9a87264f2f860a12a8e` pontos forrásain ellenőrizve. A korábbi mutatók értelmezése pontosítandó: **540/1200 igazolt kétnyelvű jelentés, 325 aktív mondatmodell-jelentés, 54 külön szótári sor későbbi önálló felidézésre felszólító prompttal**. Az 54 sor 26 külön korábbi→későbbi leckepárban, 23 célleckében található. A 325 modelljelentésből a jelenlegi audit 324-nél egy modell-leckét, 25-nél későbbi promptkapcsolatot jelez. Ezek nem tanulói elsajátítási adatok. A még nem jelentésigazolt 660 sorból 130-nál tisztított kontextusbeli címszójelölt található: először a már meglevő kétnyelvű példák jelentését kell ellenőrizni, nem automatikusan beszámítani vagy új példát írni ugyanarra.

**Feltárt megjelenítési rés (közös felület, integrátori hatáskör):** [lesson-book.js 1775–1783](https://github.com/lajkogabor1968/magyar-orosz/blob/c58be78842d52939d162c9a87264f2f860a12a8e/lesson-book.js#L1775-L1783) a kompozíciós modelleket a válaszmező előtt helyezi el ([index.html 501](https://github.com/lajkogabor1968/magyar-orosz/blob/c58be78842d52939d162c9a87264f2f860a12a8e/index.html#L501)); [a2Pair 533–537](https://github.com/lajkogabor1968/magyar-orosz/blob/c58be78842d52939d162c9a87264f2f860a12a8e/lesson-book.js#L533-L537) csak az orosz fordítást csukja be, a magyar minta látható. #34 például a „Tavaly először ettem halászlevet”, #36 a „Ma erős szél fúj” mondatban már megadja a felidézendő szót; #41 nem adja meg közvetlenül mindkét célválaszt. A 26/26 meglévő böngészőteszt a promptot, a régi mintákat, az RU megnyitást és a mentést ellenőrzi, **nem** a magyar modellek kezdeti rejtését. Ennek megfelelően a korábbi „példák előtti” megnevezés a felszólítás tartalmát jelenti: az első próbálkozás modellek nélküli lehetősége még nincs igazolva.

**Átadás az integrátornak:** csak A2 kompozíciónál, ahol opcionális felidéző felszólítás van, a meglévő HU minták egy kezdetben csukott, billentyűvel megnyitható „Показать примеры” elembe kerüljenek. Nem kell beírni vagy menteni semmit a megnyitáshoz. A korábbi magyar szöveg, RU fordítás-megnyitás, mentés, pontszám és az A1 felület ne változzon. Elfogadási próba 320/820 px-en: #34 és #36 kezdetben a képernyőn és hozzáférhetőségi fában nem mutatja a magyar mintákat, a válaszmező elérhető; Enterrel megjelennek a változatlan HU minták, az RU fordítás továbbra is nyitható; már mentett szöveg visszaállítása, nincs új pont/haladás/mentésírás; egy szokásos A2 és A1 kontroll változatlan. A közös fájlokhoz ezen az ágon nem nyúltunk, a javítás nem kész. A tesztterv a korábbi sikeres teszteket nem lazítja.

**Következő tartalmi fókusz:** a #7→#25 közlekedési szókincs új helyzetű felidézése a #42 telefonüzenet opcionális alternatívájaként (ne növelje a kötelező terhelést): „Оставьте короткое сообщение другу: скажите, где он должен сесть в автобус и где выйти. Он едет от вокзала до конечной остановки.” Magyar lehetséges megoldás „Az állomásnál szállj fel a buszra, és a végállomáson szállj le!” vagy „Az állomásnál kell felszállnod a buszra, és a végállomáson kell leszállnod.” A felszállás és leszállás jelentése külön értékelhető önellenőrzéssel; más természetes válasz is elfogadható. 1086 végállomás (#7/#25), 221 felszáll a buszra és 502 leszáll a buszról (#25). Ez előkészített feladat, még nem beépített vagy letesztelt változás. A következő A2 hullámnál a már tanított, de eddig csak egyszer modellbe kötött jelentések új, szabad kommunikációs helyzetben való felhasználása élvezzen elsőbbséget az új, elszigetelt minták helyett. Független lektor és valós tanulói próba továbbra is szükséges, #56 kiadási kapu piros. A jelen ellenőrzés dokumentációs, a forráshelyek egyeztetése megtörtént; új böngészős teszt vagy tananyag-módosítás nem történt.


## 2026. december 28. 17:20 – késői A2 aktív szóhasználat és korábbi kontextusok jelentésellenőrzése

Kiindulás: #56 változatlan `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 `dee6f6b2f3f6784bca801081ce68280e9a931588`, friss központi napló. A 16:27-es megjelenítési átadást megőrizve, a tartalmi fókusz a már tanított jelentések új helyzetű használata és a redundancia kerülése. Minden korábban ellenőrzött sprint, külön olvasás, pontozás és hangkulcs változatlan.

### Tényleges módosítások

- #34, #36–45: 11 leckében 2–2 új, eredeti HU/RU aktív mondatmodell, orosz kontrasztív grammatikai magyarázattal. 79 pontos modellhorgony, 75 külön szótári sor, 45 korábban jelentésigazolt; ezek közül 16-nál a mostani modell olyan leckében ad jelentéshez kötött használatot, ahol a korábbi audit nem jelölt ilyen bizonyítékot. #35 és #46 pontos modelllistái érintetlenek.
- Nem írtunk új példát pusztán a címszó kipipálásához: a korábban nem igazolt 67 szótári sorhoz meglévő, konkrét magyar–orosz párt egyeztettünk (27 modellpár, 40 egyéb tanulási kontextus). Mindegyikhez pontos lecke, szótári index, HU/RU szöveg és előfordulási típus szerepel az auditban; a teszt nem enged másik fordítást vagy puszta szótalálatot helyettesítésként. 67 + 9 csak az új modellekből igazolható külön jelentés = +76. A két azonos „már” szótári sorból csak az egyik számít; a másik nem külön jelentés.
- #42 telefonüzenet: opcionális, a már létező plusz felidéző feladat **helyett választható** új RU felszólítás a #7→25→42 felszállás–leszállás–végállomás láncra. Az órai grammatikai modell: „Az állomásnál szállj fel a buszra, és a végállomáson szállj le a buszról!” RU fordítással, igekötő és irányrag szembeállításával. A kompozíció eredeti kötelező eleme, korábbi mintái és fordításai változatlanok. Más természetes válasz megengedett; nincs pontozás vagy felvétel. A minta nélküli első próbálkozás nem igazolt, a közös rendererhez nem nyúltunk.

| Lecke | Új modellek témái |
|---|---|
| 34 | egyedül jegyet venni, legközelebb megpróbálni; állásinterjú és magyar önéletrajz |
| 36 | felhős ég, alternatíva; szeles idő, biciklizés, halasztás |
| 37 | fotel mellé tenni asztalt; szőnyeg, függöny, mozgás helyragjai |
| 38 | esti tanfolyam kezdete/időtartama; mondatismétlés, szöveg összefoglalása |
| 39 | torta és virág, ajándék címzettje; fülbevaló vs gyűrű |
| 40 | konditerem és park, túl/inkább; tenisz és uszoda, gyakran |
| 41 | templom mögötti könyvesbolt; pályaudvar, buszról leszállás, udvarias irány |
| 42 | buszra felszállás, buszról leszállás, végállomás; üzenetküldés vonatkéséskor |
| 43 | diákjegy és igazolvány (elképzelt hely szabálya); szabad jegyzetelni vs tilos lefényképezni |
| 44 | vásárlói vélemény, szállítási díj; banki átutalás, rendelési szám ellenőrzése |
| 45 | egyelőre nem jön a szerelő; csöpögő csap, elromló bojler, előre szólás |

| Mutató | előző | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentés | 540 | **616** |
| Aktív mondatmodell-jelentés | 325 | **397** |
| Több, külön leckében igazolt aktív modelljelentés | 1 | **19** |
| Aktív modelljelentés + későbbi felidéző prompt | 25 | **32** |
| Opcionális választásban igazolt külön jelentések | 180 | **180** |
| Felidéző prompthoz kötött külön szótári sor | 54 | **57** |
| Korábbi választás → aktív modell a két új modellhullámban együtt | 16 | **38** |

584 sor még nem jelentésigazolt; közülük 61 tisztított kontextusjelölt, további konkrét szemantikai vizsgálatra (nem automatikus bizonyíték). Raw kártya/kontextus/kézileg igazolt 568; raw aktív jelölt 453 (64 több leckében, 60 legalább 4 lecke távolsággal); tisztított pontos 348. Külön a 616, 397 ténylegesen kétnyelvű, indexhez kötött jelentéstől. A felidéző prompt nem független felidézés vagy elsajátítás bizonyítéka.

### Ellenőrzés
- Node szintaxis + 10 kapcsolódó ellenőrző teszt + teljes audit, végleges zöld. `A2_LATE_BASE` összehasonlítással a teljes előző A2 adat JSON-azonos, ha a 22 új opcionális grammarTable sort és az egy #42 orosz felszólítást eltávolítjuk. A másolt tömbökkel az audio/preparation, összes régi modell, olvasás, ID, pontok és haladás változatlan.
- Chromium tényleges #56 index/data/lesson-book és jelölt A2 snapshot 320/820 **22/22**: 44 hibás→mintával egyező válasz, 44 RU fordítás billentyűs megnyitása, #42 két méretben az alternatív RU prompt + korábbi HU/RU írásmodellek megőrzése; nulla konzolhiba, régi pont/haladás/answer/review változatlan (vendég időmérő dokumentált normalizálás). Nem állítja, hogy a HU minták kezdetben rejtve vannak. 46 sprint, 43 külön olvasás, 289 kötelező + 6 opcionális kártya változatlan.
- Commitok: `a2-guided-lessons.js` 7536053b3bf84add2799f50e69e32a34f40ae17c; `audit-a2-vocabulary-route.mjs` 5fe7932a800379aff4da65c8e8fd1e42427a770c; `verify-a2-late-reuse.mjs` 54dc7f862980e88fb90815e1e80ddb693a52283f; `a2-late-reuse-browser-review.mjs` 942fe2ca956b4a267a7eef46ad318c57a6d44409. Nincs A1/shared/main/#56, új hang/kredit/fizetés/merge/élesítés. #56 CI utolsó igazolt 52078899201 failure/7 közös hiba; 39 hang, független lektor, fizikai eszköz, pilot, fizetési kapu hátra.

**Következő**: a 43 külön olvasást, 46 kész sprintet, #4–34 és #36–45 már bővített modellcsomagokat ne duzzaszd meg mechanikusan. A fennmaradt 61 tisztított kontextusjelölt szemantikai ellenőrzése (a kétértelmű homonimák kihagyásával, eltérő jelentés explicit bizonyítékkal); aztán tematikus, korábbi modellből új élethelyzetbe átvitelt kérő, kevés terhelésű önálló felidézés és kommunikáció. A #1–3 külön olvasás és a modellek kezdeti rejtése integrátori rendererhez kötött. Fókusz csak A1/A2, a portál többi területét egyelőre mellőzni.


## 2026. december 28. 20:20 – kontrasztív jelentések és új helyzetű felidézés

Kiindulás: változatlan #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 `2c726a33e810c8a9cdf37c7a58bc464de515d51e`. Nem újabb nagy szólista vagy sprint, hanem a megmaradt konkrét jelentési bizonytalanságok és a külön leckék közötti felidézés.

- Az előző 61 tisztított kontextusjelöltből 37 konkrét meglévő kétnyelvű pár jelentését ellenőriztük (11 aktív modell-, 26 egyéb kontextuspár). Minden sor eredeti szótári indexet, pontos HU/RU szöveget és leckét kapott; pl. közben (időhatározói névutó: vacsora közben) vs közben (eközben: Andrej közben sokat tanult); aki/ahol/amikor, benne, egész nap, fél kiló, ne, sem, majd, vissza. Nem puszta szótalálat. 
- Nyolc leckében **9 célzott kontrasztív HU/RU modellel** 31 pontos horgony, 29 külön szótári sor, 16 további, csak e modellek alapján először igazolt jelentés. A korábbi modellcsomagok sorrendje és pontos teszthorgonya megmarad: az új kontrasztokat a korábbi kiegészítő sorok elé, másolt tömbbe illesztettük.
- #16 alatt = под (hely) vs #38 alatt = во время (idő); körül = вокруг; áll = стоять. #29 Mivel? = Чем? (nem az okhatározói mivel), még egy = további egy. #31 egész télen = всю зиму, hord = rendszeresen hordani; #34 egész jól = довольно хорошо, még mindig = всё ещё. #37 fel/le és el/be irányigekötő, felszólításban az orosz–magyar különbség (igekötő az ige után), földszint = az utcaszint. #38 előadás = лекция a tanfolyam kontextusában. #39 meg = köznyelvi kötőszó „а”, nem a befejezettséget jelölő meg igekötő. #41 át = через, erre = в эту сторону. Az egész, közben, meg, még külön jelentéshorgonyokhoz eltérő tényleges magyar–orosz bizonyíték kell; a teszt tiltja ugyanazon pár kétszeres jelentésigazolását.
- Öt rövid, önkéntes újhelyzetű szabad felidéző felszólítás, korábbi kötelező írásfeladat változatlan: #13→14 visszajelzést ad és hibát kijavít (új munkatárs); #8→15 áramszünet és megfelelően működik (másnapi rutin); #9→27 különleges étel és desszert (családi ebéd); #7→28 közvetlen járat és lekésett járat (tegnapi kirándulás); #16→30 kiadó lakás, bérleti díj és rezsi (falusi lakáskeresés). A 11 új, explicit korábbi modellhez kapcsolt prompt-horgony 10 új külön szótári sort ad az összes későbbi prompt mérőszámához. A felidézés szabadon válaszolható, pontozatlan, nem igazolt minta nélküli teljesítmény; a közös UI-átadás továbbra is nyitott.

| Mutató | előző | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentés | 616 | **669** |
| Aktív mondatmodell-jelentés | 397 | **427** |
| Több, külön leckében igazolt aktív modelljelentés | 19 | **22** |
| Aktív modelljelentés + későbbi felidéző prompt | 32 | **43** |
| Opcionális választásban igazolt külön jelentések | 180 | **180** |
| Felidéző prompthoz kötött külön szótári sor | 57 | **67** |

531 sor még nem jelentésigazolt; már csak nyolcnál van tisztított **pontos címszó** találat: 62 biztos (adverbiumi szótári jelentés, jelen példában melléknévi „biztos benne”), 142 éjjel (főnévi „ночь”, a jelenlegi éjjel adverbiumi, 141 már igazolt), 147 elég (átfedés a 148 már igazolt „достаточно, хватает” jelentéssel), 316 haza (átfedés a 317 irányjelentésével), 332 hív (jelen találat visszahív igekötős szó, önálló tő pontos új bizonyítéka kell), 384 jövő (jelen találatok időjelző módosítók, nem jövő főnév), 524 már (azonos jelentés a már igazolt 523-mal), 686 próbál (jelenben felpróbál, nem önálló próbál). Nem számoltuk be automatikusan és nem ismételtünk fölösleges modellt a duplikátumok miatt. Raw kártya/kontextus/kézileg igazolt 568; raw aktív jelölt 460; tisztított pontos 348. Külön a jelentés- és modellmutatótól.

### Ellenőrzés
- Node szintaxis + 11 kapcsolódó ellenőrző teszt, teljes audit zöld. `A2_CONTEXT_BASE` mellett a teljes előző A2 adat JSON-azonos, ha a 9 új, célzott grammarTable sort és az öt RU felszólítást eltávolítjuk; korábbi sorok sorrendje, preparation, stabil ID, audiókulcs, pontok és haladás változatlan. Az audit homonima/azonos jelentés negatív kontrollokkal és pontos szövegpárokkal ellenőriz.
- Chromium tényleges #56 index/data/lesson-book és jelölt A2 snapshot 320/820 **26/26**: 16 modell-lecke/méret (18 hibás→mintával egyező válasz, 18 RU fordítás billentyűs megnyitása), 10 composition próba az öt új felszólítással, régi HU/RU modellek megőrzése; konzolhiba0, pont/haladás/answer/review változatlan (vendég időmérő dokumentált normalizálás). Nincs kezdeti modelleltakarási állítás. 46 sprint, 43 külön olvasás változatlan.
- Commitok: `a2-guided-lessons.js` a2e6ad0c4825a9e284bf3e17655da8a7012d1814; `audit-a2-vocabulary-route.mjs` 4df0bd9da707c1ea4dd77730fa7e3c4ffecf23b3; `verify-a2-context-transfer.mjs` 0c74c1ba348744a0a4755891b7edf0aa2750d377; `a2-context-transfer-browser-review.mjs` ea6eb60c60d28b510377bddd3b916389d928c1ed. Nincs A1/shared/main/#56, új hang/kredit/fizetés/merge/élesítés. #56 CI utolsó 52078899201 failure/7 közös hiba; 39 hang, független lektor, fizikai eszköz, pilot, fizetési kapu hátra.

**Következő**: a nyolc megmaradt pontos címszójelöltből a négy valóban különálló, még hiányzó jelentés (biztos, hív, jövő, próbál) legyen célzottan igazolva; a többi átfedés/homonima külön döntést igényel, nem mechanikus beszámítást. Ezután a 531 még nem igazolt sorhoz ragozott szóalakok és természetes kollokációk kétnyelvű előfordulásának felderítése (jelölt ≠ bizonyíték), tematikus gyakori élethelyzetekben. Kis, eredeti, áttehető kommunikációs feladatok és kontrollált ismétlés, ne a már 46×8 kész sprintet és a 43 önálló olvasást írjuk újra. A #1–3 külön olvasás és a modellek kezdeti rejtése integrátori rendererhez kötött. Fókusz csak A1/A2.


## 2026. december 29. 08:20 – ragozott szóalakok, hétköznapi ügyintézés és átvitel

Kiindulás: #56 változatlan `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 `c235047109288d96f9cc0b4e66cc7a42079339f7`. A 531 korábban nem jelentésigazolt sor valódi, már meglevő kétnyelvű előfordulásainak felderítése: szűk magyar tő-, toldalék- és elváló igekötőjelöltek, az orosz kontextus alapján rangsorolva, kizárólag kézzel ellenőrzött konkrét egyezésekkel. A jelöltkeresés nem lemmatizációs bizonyíték. Nem számoltunk be puszta szókezdetet, összetett szóban más jelentést vagy egyéb téves találatot (pl. keres valamit ≠ pénzt keres, szállítás ≠ kiszáll a járműből, porszívózik ≠ porszívó).

- **50 új, már létező konkrét HU/RU pár jelentésigazolás** (28 aktív modell-, 22 egyéb kontextuspár), exact index, alak, lecke és mindkét szöveg ellenőrzésével. Példák: arcot, darabot, fájlt, falhoz, hídnál, kártyával, kilométerre; bemutatom, cseréltünk, felírja, hallgatni, kávéztak, kicserélhetem, nyitják ki, megbeszéljük, megkóstolom; megmondaná, szabadságot, vállamnál, orvosi igazolást kérni, ügyintézőt. A hív külön tő (szerelőt hívunk) és jövő főnév (a jövőben) ténylegesen már létező, pontos modellben volt, ezért nem gyártottunk rá ismétlődő példát.
- **9 célzott új HU/RU mondatmodell nyolc leckében**, 33 pontos link/32 külön szótári sor, 18 további új jelentés. #5 városháza/ügyintézés: kérelem beadása, nyomtatvány kitöltése, hiányzó dokumentum bemutatása, aláírás; #7 „Biztos késik a busz” (köznyelvi adverbium, nem „biztos benne”); #20 nyomtató, be- és kikapcsolás, nyomtatás; #31 egyik sem vs mindkettő megfelel; #37 nappali, falhoz, porszívó, polcra rak; #38 házi feladat felírása és mondatok lefordítása; #42 „Próbálok telefonon időpontot kérni” (nem felpróbál), nehezen hallható ügyintéző, lassabb beszéd kérése; #44 lejáró kártya, online rendelés és banki átutalás. Minden modell eredeti, kontrasztív grammatikai RU magyarázattal, nem a kötelező kártyákhoz vagy audio-preparationhöz kapcsolódik; az előző aktív/kontrasztív sorok pontos horgonyai előtt beillesztett, másolt tömb.
- Két rövid, önkéntes újhelyzetű szabad előhívás: #6→12 kabát ára és elfogadott fizetési módok; #17→24 színházi előadásra hívás és zenehallgatás. Négy későbbi promptkapcsolat, három új külön szótári sor, nem kötelező és nem pontozott. A modell kezdeti elrejtését továbbra is az integrátor kezeli, nem bizonyított minta nélküli teljesítmény.

| Mutató | előző | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentés | 669 | **737** |
| Aktív mondatmodell-jelentés | 427 | **477** |
| Több, külön leckében igazolt aktív modelljelentés | 22 | **26** |
| Aktív modelljelentés + későbbi felidéző prompt | 43 | **46** |
| Opcionális választásban igazolt külön jelentések | 180 | **180** |
| Felidéző prompthoz kötött külön szótári sor | 67 | **70** |

463 nem jelentésigazolt sor (nem automatikusan tanítatlan). Öt maradék tisztított pontos címszójelölt: 142 éjjel főnév, 147 elég mértékjelentés (külön példa kell a már igazolt 148-hoz képest), 316 haza és 524 már átfedő/azonos jelentésű sorok, 319 házi (a friss házi feladat modellben megjelent; célzott önálló melléknévi kontextus még nincs). A korábbi nyolc jelöltből biztos/hív/jövő/próbál tényleges külön jelentése most igazolt. Raw kártya/kontextus/kézileg igazolt 631, raw aktív jelölt 510, tisztított pontos 354, külön a 737/477 kétnyelvű jelentésmutatótól. A 43 független olvasás, 46 bővített sprint és 289+6 kártya változatlan.

### Ellenőrzés
- Node szintaxis + 12 kapcsolódó ellenőrző teszt, teljes audit zöld. `A2_INFLECTED_BASE` összehasonlítással a teljes előző A2 adat JSON-azonos, ha a 9 új grammarTable modellt és 2 RU felszólítást eltávolítjuk; a korábbi horgonyok sorrendje, preparation, HU audiokulcs, ID, pontok és haladás változatlan. Az összes korábban igazolt jelentés megmaradt, homonima/duplikátum negatív kontrollok zöldek.
- Chromium tényleges #56 index/data/lesson-book és jelölt A2 snapshot 320/820 **20/20**: 16 modell-lecke/méret (18 mismatch→match és 18 külön RU fordítás billentyűvel), 4 composition próba az új felszólításokkal, régi HU/RU minták változatlanok; konzolhiba0, pont/haladás/answer/review változatlan (vendég időmérő dokumentált normalizálás). Nincs kezdeti modelleltakarási állítás.
- Commitok: `a2-guided-lessons.js` 7eb36b2bda18591e056a3009a63dceb4b02bfc63; `audit-a2-vocabulary-route.mjs` cbd8826a2c45024b09019c3181a40e2216409066; `verify-a2-inflected-transfer.mjs` ac5583342f39a54c71393aa0a6bf37c61a9dbadf; `a2-inflected-transfer-browser-review.mjs` 099445c9f714a5ecd84005d72da7cd4d2d7b5dca. Nincs A1/shared/main/#56, új hang/kredit/fizetés/merge/élesítés. #56 CI utolsó 52078899201 failure/7 közös hiba; 39 hang, független lektor, fizikai eszköz, pilot, fizetési kapu hátra.

**Következő**: a fennmaradó 463 nem igazolt sorból a kétnyelvű ténylegesen használható, gyakori, hétköznapi tematikus csoportok lépcsőzetes beépítése. A bizonytalan alak- és tőjelölteket ne számoljuk automatikusan. Először orvos/egészség (testtájak, tünetek, háziorvos, recept, orosz kontraszt), hétköznapi ügyintézés/bank (fennmaradt 1025–1033), közlekedés és munka; aztán lakás, szabadidő, étel, kulturális program. Legyen rövid, kommunikációs céllal, meglévő tanulói útvonalakon és későbbi átvitelben. Ne duzzasszuk mechanikusan a már elkészült 46 sprintet, ne írjuk újra a 43 önálló olvasást. A #1–3 külön olvasása és a modellek kezdeti rejtése integrátori rendererhez kötött. Fókusz csak A1/A2.


## 2026. december 29. 11:20 – egészség, ügyintézés, bank, közlekedés és munka

Kiindulás: változatlan #56 `097c1e2074066393be74dc2a3eff24a7a843ce2e`, #57 `0b75236145e0193a67741198679646e16472aad1`, 737/1200 jelentésigazolás. A valóban hiányzó gyakori jelentéseket eredeti, helyzetbe ágyazott rövid mondatmodellekben tanítjuk, az összes régi kártya, pontszám, audio/preparation és korábbi modellhorgony megtartásával.

**19 új opcionális HU/RU kommunikációs modell 12 leckében**, 65 explicit szótár–mondatkapcsolat, 61 külön szótári sor, 50 új jelentés. Minden új modell háromrészes: természetes magyar mondat, orosz fordítás, orosz grammatikai/használati magyarázat. Az orvosos és banki mondatok fiktív nyelvi szituációk, nem diagnózis, egészségügyi kezelés, valódi számlaadat vagy pénzügyi utasítás.

| Lecke | Új modellek témái |
|---|---|
| 5 Időpont | háziorvos, doktornő, felnőtt beteg |
| 7 Közlekedés | taxiba beszállni, sofőr, út ára |
| 11 Gyógyszertár | gyógyszert bevenni (múlt), hányinger, száraz torok, bedugult orr |
| 13 Munka | irodavezető, e-mail továbbítása, igazgató |
| 14 Bemutatkozás | közgazdász, újságíróként pénzt keres |
| 18 Orvos | has, hát, gyenge, fájdalom, beteg mint főnév, köhögési roham, láz, fok, fázik, torokgyulladás |
| 25 Utazás | autópálya, útlezárás, kerülőút, taxiból kiszáll, csomagtartó |
| 26 Foglalkozások | titkárnő, konferencia, egyeztet |
| 34 Élettapasztalat | bankszámla nyitása, készpénz felvétele, pénz befizetése, aláírás |
| 40 Sport | boka, térd, torna, kar, lábfej, comb |
| 42 Telefonüzenet | fiktív továbbadott üzenet: mentő, valaki, rosszullét |
| 44 Online vásárlás | elveszett bankkártya letiltása, számlaszám, közlemény rovat |

A korábbi banki hiányok 1025–1028, 1031–1032 mind konkrét magyar–orosz modellel igazoltak. A közlekedésben beszáll/kiszáll, a beteg esetén a főnévi „пациент” elkülönül a még nem külön igazolt beteg melléknévtől („больной”). A változatlan párbeszéd szereplőcímkéje önmagában nem szóhasználat.

Három rövid, önkéntes, új helyzetű felidéző felszólítás (+6 új, külön szótári sor): #7→10 elveszett táska taxiban, beszállás és sofőr; #5→13 új munkatárs kérése, nyomtatvány kitöltése, aláírása; #14→21 vágyott foglalkozás (közgazdász, újságíró). A korábbi írásfeladat és az összes régi modell megmaradt. Nem kötelező, nem pontozott és nem bizonyított minta nélküli teljesítmény.

| Mutató | előző | jelen |
|---|---:|---:|
| Megerősített HU/RU jelentés | 737 | **787** |
| Aktív mondatmodell-jelentés | 477 | **530** |
| Több, külön leckében igazolt aktív modelljelentés | 26 | **35** |
| Aktív modelljelentés + későbbi felidéző prompt | 46 | **52** |
| Opcionális választásban igazolt külön jelentések | 180 | **180** |
| Felidéző prompthoz kötött külön szótári sor | 70 | **76** |

413 sor még nem jelentésigazolt; az előző 737 igazolt sorból egy sem veszett el. Raw kártya/kontextus/kézileg igazolt 682, raw aktív jelölt 566, tisztított pontos 370; nem azonos a kétnyelvű jelentésmutatóval. A 46 nyolckérdéses sprint, 43 független olvasás, 289+6 kártya megőrizve. Egy lecke modelljének megértése/reprodukálása nem automatikusan szabad beszédkészség.

### Ellenőrzés
- Node szintaxis + 13 kapcsolódó ellenőrző teszt, teljes audit zöld. `A2_HEALTH_BASE` mellett a teljes előző A2 adat JSON-azonos, ha a 19 új grammarTable sort és 3 RU felszólítást eltávolítjuk; minden korábbi modellhorgony, ID, audio/preparation, pontok és haladás változatlan. Az audit első futása a korábbi teljes-lecke „beteg” tisztított negatív kontrollnál megállt, mert #18 most valódi, explicit beteg főnévi mondatot is tartalmaz. A kontrollt a változatlan eredeti párbeszédre szűkítettük: nyers szereplőcímke bizonyított, a címke eltávolítása utáni párbeszédben továbbra sincs szóelőfordulás, a kétnyelvű jelentés csak a külön ellenőrzött új modellel igazolódik. A beteg melléknév továbbra is negatív kontroll. Végleges audit zöld; egyetlen korábbi jelentés sem veszett el.
- Chromium tényleges #56 index/data/lesson-book és jelölt A2 snapshot 320/820 **28/28**: 24 modell-lecke/méret (38 mismatch→match és 38 külön RU fordítás billentyűvel), 6 composition próba új felszólítással; #13 mindkét szakasz egyazon próba során. A 28 külön lecke/méret-eset mind sikeres; régi HU/RU írásminták, pont/haladás/answer/review változatlan, konzolhiba0 (vendég időmérő dokumentált normalizálás). Nincs kezdeti modelleltakarási állítás.
- Commitok: `a2-guided-lessons.js` 28436e09bccd20a91d4bc0e14aa3e0f42d651b4f; `audit-a2-vocabulary-route.mjs` 9b3d3fb295fc6cae82b21b9584f7cb8e3b09e05b; `verify-a2-health-bank-transfer.mjs` 6b3fd9b98060d2de9ca0fe5a7f238ebb5cae7c64; `a2-health-bank-transfer-browser-review.mjs` f80763d7f4bb6c88a81f00632211c410c9b5f48a. Nincs A1/shared/main/#56, új hang/kredit/fizetés/merge/élesítés. #56 CI utolsó 52078899201 failure/7 közös hiba; 39 hang, független lektor, fizikai eszköz, pilot, fizetési kapu hátra.

**Hangkoordináció**: a december 29-i tulajdonosi közlés szerinti 16 343 maradék ElevenLabs-kredit kizárólag A1/A2 hiányzó hanganyagra használható; ez nem API-val ellenőrzött élő egyenleg. Aki az integrációs hangcsomagot kezeli, a már létező felvételek és beállított női hang ellenőrzése után dolgozzon, ne legyen párhuzamos vagy duplikált generálás. Doti ebben a körben nem generált és nem használt kreditet, a hangkulcsokat megőrizte.

**Következő**: a 413 fennmaradó sorból elsősorban háztartás, hétköznapi étel/ital, ruházat, szabadidő, testápolás, kulturális program és a gyakran használt igék természetes tematikus csoportja. Külön figyelem a már nagyon bővült #18/#44 leckék terhelésére; új anyag kis, választható kommunikációs modellekben és korábbi→későbbi átvitelben. Ne írjuk újra a 46 sprintet/43 külön olvasást. #1–3 külön olvasás és modellek kezdeti rejtése integrátori rendererhez kötött. Fókusz csak A1/A2.


## 2026-12-29 14:20 — mindennapi kommunikáció: étkezés, otthon, kultúra, ruházat, sport

- #56 integrációs alap változatlan `097c1e2074066393be74dc2a3eff24a7a843ce2e`; #57 kiindulás `f600013506089b6d2ddde864b523847ccb959409`. A 46 sprint és 43 külön olvasás nem változott.
- #6,9,15,17,23,27,29,31,37,40: 21 saját, opcionális, természetes magyar–orosz mondatmodell, orosz kontrasztív grammatikai magyarázattal. 83 ellenőrzött horgony / 82 külön, korábban jelentés szinten nem igazolt szótári sor: piaci gyümölcs és hús, meghívás, napi rutin és igekötők, fesztivál, művészet/irodalom, hozzávalók, család/háziállat, büfé/étterem, ruhaváltás, otthon, sport. A meggy/cseresznye, becsuk/bezár, bent/kint, felvesz/levesz és haza/itthon külön jelentéskörnyezetet kap. Nem eredménypontozás.
- Három szabadon választható későbbi kommunikációs feladat #15→16 felébred/tusol, #17→19 fesztivál/műsor, #31→32 felvesz/kesztyű/levesz. 7 külön szótári sor. A prompt előbb próbálkozásra kér, de a közös renderer kezdeti HU modell-rejtésének hiánya továbbra integrátori feladat.
- **869/1200** igazolt kétnyelvű jelentés (+82, a 787 korábbi mind megőrizve), **612** aktív modellben (+82), **35** több modell-leckében, **83** későbbi felidéző promptkapcsolat (+7), **59** modelljelentéshez későbbi prompt, **180** külön kontextuális választás + 4 ismétlés. A nyers kártya/kontextus/kézi unió 765, nyers aktív 651, tisztított pontos kártya/kontextus 391. 331 sor még nem igazolt; nem automatikusan tanítatlan, és egyik mérőszám sem tanulói elsajátítás.
- Node szintaxis, 13 korábbi tartalomteszt, új `verify-a2-daily-life-transfer.mjs`, teljes előző A2 adategyezés a 21 modell és 3 RU prompt kivételével; audit zöld, korábbi igazolt jelentések nem vesztek el. Chromium 320/820 **26/26** tényleges lecke/méret (42 mismatch→match és 42 billentyűs RU megnyitás, 6 composition ellenőrzés), konzolhiba0, pont/haladás/answer/review változatlan, kizárólag vendég időmérő dokumentált normalizálása. HU hangszöveg, ID, kártyák, pontozás, A1 és közös fájlok érintetlenek.
- Commitok: `a2-guided-lessons.js` a469057834d6c4ecdacaca4d2fea876036482eaa; `audit-a2-vocabulary-route.mjs` 72b75c00e610c485e0b7d65cab2a74d432112d75; `verify-a2-daily-life-transfer.mjs` 1becee1483fd90e45b1ff1eba8ae8656bf60604a; `a2-daily-life-transfer-browser-review.mjs` 51190e76a43e78e88b60e9674fa2c63384d519e9. Külön #57, nem merge/élesítés. #56 utolsó ismert CI piros (7 közös hiba), 39 hallásanyag, független lektor, fizikai eszköz/pilot/fizetési kapu hátra. Doti 0 új hang/kredit.
- **Következő**: a 331 maradék jelentés gyakori hétköznapi igéi, helyhatározók/irányok, minőségjelzők és kommunikációs kötőszavai, különböző valós kontextusban. Kisebb, önkéntes modellcsomagok; ne duzzasszuk túl az adott leckét. Az országnevek/nemzetiségek és kulturális lexika csak természetes kommunikációs helyzetben; később külön szemantikai duplikációk ellenőrzése. #1–3 külön olvasás és kezdeti modelleltakarás integrátori handoff.


## 2026-12-29 17:20 — mindennapi igék, helyzetmondatok, pontos kommunikáció

- Kiindulás #56 `097c1e2` és #57 `bfeabfb`. A munkakör alatt az integrátor #56-ot `bce69b0019a243f5322ed2dbccec84dbd92133ff`-re frissítette: #8–13 pontos női hangkulcs elkészült, dokumentált 13/46, 33 még hiányzik. Az új #56 A2 guided, drills, independent-listening, lesson-book, data és ecl-vocab blobja a kiinduló #56-tal egyező; index.html változása csak ElevenLabs manifest cache-verzió. A #57 kizárólag saját A2 tartalom/teszt/audit; a párhuzamos hangmunkát nem írja felül. A mostani böngészős teszt a kör eleji #56 snapshotot használta, nem az új hangcsomagot. Integrátori teljes regresszió külön.
- #4,8,10,19,20,21,28,30,38,41,45: **22 új eredeti opcionális HU/RU kommunikációs modell**, 85 horgony / 85 külön, korábban jelentés szinten nem igazolt szótári sor. Név betűzése/azonosító, áram és javítás, elveszett tárgy leírása, érzelmek és udvarias megnyugtatás, technológia/irodai feladat, szándékok, váratlan esemény, város és táj, tanfolyam, irányok, szomszédsegítés. A helyhatározók, a be-/fel-/le-/el-igekötők, a beteg szó főnévi és melléknévi jelentésének szétválasztása, valamint a magyar földszint és orosz emeletszámozás kontrasztja külön kontextust kap. Nem önálló értékelési pont.
- Három opcionális újhelyzetű felidéző feladat #4→5 (betűzés/azonosító, fiktív adat), #21→39 (elmenni/dolgom van), #38→43 (tanterem/szünet). 6 külön szótári sor; közös rendererben kezdeti modellrejtés továbbra integrátori handoff.
- **954/1200** igazolt HU/RU jelentés (+85, mind a 869 előző megmaradt), **697** aktív modellben (+85), **35** több modell-leckében, **89** későbbi felidéző promptkapcsolat (+6), **65** aktív modelljelentéshez későbbi prompt, **180** kontextuális választás +4 ismétlés. Nyers kártya/kontextus/kézi unió 847, nyers aktív 734, tisztított pontos kártya/kontextus 441. 246 sor még nem igazolt, nem automatikusan tanítatlan; nem tanulói elsajátítás.
- Node szintaxis + 14 előző tartalomteszt + új `verify-a2-common-usage-transfer.mjs` teljes előző A2 baseline (22 modell és három RU prompt kivételével), audit zöld. Chromium 320/820 **28/28** (44 mismatch→match és 44 külön RU billentyűs megnyitás, 6 composition próba), konzolhiba0, pont/haladás/answer/review változatlan (vendég időmérő normalizálása). 46 sprint, 43 külön olvasás, hangkulcsok, kötelező kártyák, stabil ID, pontok és korábbi tanulói adatok érintetlenek.
- Commitok: `a2-guided-lessons.js` 769faa408fe7e3709e08ceda17177d00cff24d29; `audit-a2-vocabulary-route.mjs` f177602f0303ae87e09c8bc5bb0293a58fb25c6b; `verify-a2-common-usage-transfer.mjs` bfef954c7ef76588cd710228e875946506769792; `a2-common-usage-transfer-browser-review.mjs` b858c11e95968d521fd84405c017ac9aadf1e12c. Külön #57, nem merge/élesítés. Egyetlen új hang vagy kredit sem Doti oldalán; a tulajdonos másik beszélgetésben indítást kért, az integrátor már ténylegesen dolgozik rajta, ne duplikáljuk. #56 korábbi CI 7 hiba; 5 közös stale test-action oka 390/820-on reprodukált és átadva, teljes CI, független lektor, fizikai eszköz/pilot, fizetési kapu hátra.
- **Következő**: a 246 még jelentés szinten nem igazolt tételből országok/nemzetiségek, munka/iskola, személyleírás, étel, egészség és kulturális lexika természetes minihelyzetben. Külön vizsgálni a pontos duplikált címszó/index sorokat, homonim jelentéseket, hogy valódi jelentéskapcsolat legyen; ne adjunk mesterséges példát pusztán számláló kedvéért. A korábbi lezárt sprintek/olvasások és másik asszisztens munkájának megőrzése.


## 2026-12-29 20:20 — nemzetközi kommunikáció és kulturális élethelyzetek

- Friss #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `062b4352ea651df3d211c3b5d588cd51f0dd043d`. A2 guided/drills/independent-listening, lesson-book, data és ecl-vocab blobja a korábbi #56-tal egyező; index csak audio-manifest cache paraméterben változott. A #56 aktuális index és ElevenLabs manifest pontos blobjaival végeztem a célzott böngészőpróbát (további helyi A2 jelölt és egyéb assetek élő forrásból); a manifestet kizárólag helyi tesztsnapshotba töltöttem, nem a #57 módosításai közé.
- #14,17,23,25,27,29,32,33,36,38,40,43: 24 saját, opcionális, HU/RU kommunikációs modell, 96 pontos, külön, korábban jelentés szinten nem igazolt szótári horgony. Kolléga/nemzetiség/ország, utazás, kulturális program, állatkert, piaci vásárlás, különféle bankjegyek, éttermi étel/ital, család, nyári pihenés, sport, tanfolyam, évszakok. A földrajzi nevek/nemzetiségek kis/nagybetűs és irányragos használata, barack két jelentésének kifejtése, jogász/ügyvéd, nemzetközi helyragok természetes szituációban.
- Három opcionális újhelyzetű felidéző feladat #14→26 (berlini/debreceni/ügyvéd), #17→31 (színésznő/fantasztikus), #23→37 (összesen/húszezres/ötezres). 8 külön szótári sor, nem pontozott és nem kezdetben rejtett modell nélküli teljesítmény.
- **1050/1200** igazolt HU/RU jelentés (+96; a 954 korábbi jelentés mind megmaradt), **793** aktív modellben (+96), **35** több modell-leckében, **97** későbbi felidéző promptkapcsolat (+8), **73** aktív modelljelentéshez későbbi prompt, **180** kontextuális választás +4 ismétlés. Nyers kártya/kontextus/kézi unió 946, nyers aktív 839, tisztított pontos kártya/kontextus 494. 150 sor még nem igazolt, nem automatikusan tanítatlan; nem elsajátítás.
- Node szintaxis, 15 korábbi tartalomteszt és új `verify-a2-culture-transfer.mjs`, teljes előző A2 baseline 24 modell/3 RU prompt kivételével; az első statikus próba egy teljesen magyar grammatikai magyarázatot talált, ezt oroszra fordítottam, utána teljes Node és audit zöld. Chromium 320/820 **30/30** (48 mismatch→match és 48 billentyűs RU, 6 composition próba), konzolhiba0, pont/haladás/answer/review változatlan (vendég időmérő normalizálás). 46 sprint, 43 külön olvasás, hangkulcsok, kötelező kártyák, stabil ID, pontok és korábbi tanulói adatok érintetlenek.
- Commitok: `a2-guided-lessons.js` 3d8dc1afda12ecbebd983197c2dd07cb146c2061; `audit-a2-vocabulary-route.mjs` 37eb362fceef4f59ad3d0c0a62f3784a8f70ee6b; `verify-a2-culture-transfer.mjs` 5f07c06eee6a863f8c3fc81d3ccc1147def68f07; `a2-culture-transfer-browser-review.mjs` c6e32bd257544063d4bfb0ced324d23736f00ab1. Külön #57, nem merge/élesítés. #56 integrátor aktuális hangnaplója: **46/46** A2 önálló hallásértési pontos női kulcs, A1 kötelező szókincs 333/334, A2 kötelező szókincs 111/274. Ez manifest/fájl-lefedettség, nem teljes hanganyag vagy független akusztikai ellenőrzés. #56 CI run 52573877855 / job 162672780114 továbbra failure, ugyanaz a 7 teszt; az 5 stale menu action handoff marad. Doti 0 új hang/kredit, független lektor/fizikai készülék/pilot/fizetés kapuk nyitva.
- **Következő**: a 150 nem igazolt sorból a még hiányzó hétköznapi kommunikációs igék, határozók, szolgáltatások, személyleírás, étel, egészség, szabadidő. Külön szemantikai audit: `elég` #147 mérték vs #148 elegendő, `levél` #506 növényi levél vs #507 levél (küldemény), `más` #527 melléknév vs #528 névmási használat, #523/#524 pontos `már` duplikációt ne számoljuk kétszer elhallgatva; a 1200 nyers sor és 1183 külön címszó külön mutató. Ne írjuk át az indexet vagy a régi kulcsot, a többi homonim jelentés megőrizve. Továbbra #1–3 külön olvasás és kezdeti modelleltakarás integrátori handoff; az utolsó lefedettségi körök után több leckén át aktív visszahívás, szókincs-ismétlés és terhelés felülvizsgálata, nem további mechanikus modellhalmozás.


## 2026-12-30 08:20 — fennmaradó hétköznapi szókincs és jelentéskontrasztok

- Friss #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `afca67474f0577b72fe4d520e1dba5bf8e00a30d`. A pontos aktuális #56 index és ElevenLabs-manifest helyi tesztforrása változatlan. Az integrátor hanggyártási ágát nem módosítjuk.
- #5,6,7,8,9,11,12,13,15,16,19,22,24,39,42: **28 új opcionális HU/RU aktív modell**, 90 külön korábban jelentés szinten nem igazolt szótári horgony. Időpont/fodrász, élelmiszer, készpénz, taxi/busz, javítás, meghívás, gyógyszertár/orvos (nyelvi helyzet, nem egészségügyi tanács), ruhapróba, tiszteletteljes megszólítás, vélemény/egyet nem értés, napi rutin, lakás, érzelmek, elveszett tárgy, szabadidő, ajándék, telefon. Kifejezett `elég hosszú` #147 (mérték) szemben #148 (elegendő), `levél` #506 (növényi) szemben #507 (küldemény), `valami más` #528 (névmási) szemben #527 (másik), `Ön` és `maga` stíluskülönbség, `se/sincs` tagadó alakok. Nem új kötelező pontozás.
- Három opcionális újhelyzetű felidéző feladat #5→7 (fodrász/háromnegyed kilenc/félóra), #16→25 (lakást megnéz/felett/föld), #24→40 (lovaglás/pihenés). 8 külön sor, nem kezdetben rejtett modell nélküli teljesítmény.
- **1140/1200** igazolt HU/RU jelentés (+90; az 1050 korábbi mind megmaradt), **883** aktív modell (+90), **35** több modell-leckében, **105** későbbi felidéző promptkapcsolat (+8), **81** aktív modelljelentéshez későbbi prompt, **180** kontextuális választás +4 ismétlés. Nyers kártya/kontextus/kézi unió 1033, nyers aktív 929, tisztított pontos kártya/kontextus 551. 60 sor még nem igazolt, nem automatikusan tanítatlan; #524 `már` pontos duplikációja külön, nem új jelentésként számítandó. Nem elsajátítás.
- Node szintaxis + 16 korábbi tartalomteszt + új `verify-a2-remaining-terms-transfer.mjs`, teljes előző A2 baseline 28 modell/3 RU prompt kivételével; az első statikus próba a generáláskor véletlenül megismételt train objektumkulcsot elkapta, az eredeti modellblokkot helyreállítottam, visszamértem az összes korábbi rögzített horgonyt, majd végleges Node és audit zöld. Chromium 320/820 **34/34** (56 mismatch→match és 56 billentyűs RU, 6 composition próba), konzolhiba0, pont/haladás/answer/review változatlan (vendég időmérő normalizálás). #7 mindkét szakasz egy esetben. 46 sprint, 43 külön olvasás, hangkulcsok, kötelező kártyák, stabil ID, pontok és korábbi tanulói adatok érintetlenek.
- Commitok: `a2-guided-lessons.js` 8b54251478489183394807a5fdb99043e25b98b3; `audit-a2-vocabulary-route.mjs` 8fbed7adf5d9bdc25dec2ff3c419d05144b7960b; `verify-a2-remaining-terms-transfer.mjs` 6ed1570bdaf7f451abac6000ced273727c09aa2b; `a2-remaining-terms-transfer-browser-review.mjs` 9f72558f48dc4fb638ee30a54c5c8f6265a37f13. Külön #57, nem merge/élesítés. #56 integrátor aktuális hangnaplója: 46/46 A2 önálló halláskulcs, A1 kötelező szókincs 333/334, A2 111/274. 2026-12-30 tulajdonos a másik beszélgetésben folytatott hangosítást kért a meglévő egyenlegből, az integrátor feladata; Doti 0 új hang/kredit, ne duplikáljuk. #56 utolsó CI run 52573877855 / job 162672780114 failure (7); 5 stale menu action handoff, független lektor/fizikai eszköz/pilot/fizetés kapuk nyitva.
- **Következő**: a 60 nyers sor közül 59 valódi jelentés (alkohol/dohányzás semleges kulturális/szabálykontextusban, egészség, állatok, közlekedés, kultúra, személyleírás, gyakori kifejezések) és #524 pontos `már` duplikáció külön alias-audit. Az eredeti #523/#524 ID és szöveg maradjon; a nyers 1200 sor, 1183 külön címszó és jelentés/alias elkülönítve. Csak azt követően a pedagógiai terhelés és valódi több leckés aktív előhívás megerősítése, #1–3 külön olvasás és kezdeti mintaelrejtés integrátori handoff; ne halmozzunk modelleket számért.

## 2026-12-30 10:13 — mind az 1200 forrássor feloldva, nem elsajátítás

- Friss #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `92b284ade04c4bf762ac46234a47caa4c2c0f77e`. Külön A2 ág; #56 pontos index és hangmanifest helyi, csak olvasási tesztsnapshotban, a friss integrátor munkája változatlan. Az új élő main anya-javítás és #58/#59 hanganyagok nem kerültek a #57 módosításaiba.
- **30 eredeti opcionális HU/RU aktív mondatmodell 17 leckében**, #9,13,16,17,18,19,24,25,26,28,29,30,31,34,38,43,45. 59 külön, korábban nem igazolt HU/RU jelentéshorgony: házi vendégség, gondolkodás, szomszédok, kultúra, egészségnyelv (nem orvosi tanács), érzelem, állatgondozás, földrajz, munkatapasztalat, váratlan esemény, éttermi menü és szabályok, öltözködés, tanfolyam, segítségnyújtás. Alkohol és dohányzás semleges felnőtt kommunikációs/szabálykontextus; személyleírás tiszteletteljes. Orosz kontrasztív magyarázat és pontos természetes HU forma, szótag/ékezet és ragozás; a feladat nem új kötelező pont.
- Három opcionális újhelyzetű felidéző prompt #17→33 (vicces/unalmas film), #25→44 (Sydneyről és az Eiffel-toronyról képeslap rendelése), #18→45 (gyógyulás/segítségre szükség), 6 külön szótári sor. A közös rendererben a kezdeti mintaelrejtés továbbra integrátori feladat; a felidézési lehetőség önmagában nem késleltetett, független teljesítmény.
- **1200/1200 forrássor auditja feloldva: 1199 igazolt HU/RU jelentéskapcsolat és 1 pontos duplikáció.** A nullától indexelt #524 és #523 `már` / `уже` címszó és jelentés azonos; a két eredeti külön példamondat és ID szándékosan megmarad, #524 alias a ténylegesen tanított #523-ra. Az audit asserteli a 1200 forrássort, 1199 külön címszó–jelentés párt, egy duplikációt, és a hiánytalan jelentés/alias kapcsolatot. 1183 külön címszó; 942 jelentés aktív modellben (+59), 257 egyelőre nem aktív modellként igazolt; 35 jelentés több külön modell-leckében, 87 aktív jelentéshez későbbi prompt, 111 külön promptkapcsolat. 180 kontextuális választás +4 recap, nyers unió 1093, nyers aktív 993, tisztított pontos kártya/kontextus 584. Nem jelenti, hogy 1200 kötelező aktív szó, vagy elsajátított szókincs.
- Node szintaxis, 17 korábbi A2 tartalomteszt + új `verify-a2-final-distinct-terms.mjs`, teljes előző A2 baseline 30 modell/3 RU prompt kivételével; audit zöld. **38/38 Chromium 320/820** a friss integrált-forrás snapshotban (60 mismatch→match és 60 RU magyarázat billentyűs megnyitása, 6 válaszmodell-felfedés/kompozíció próba), konzolhiba 0, mentett pont/haladás/answer/review változatlan (vendég időmérő normalizálása). Az első kör 32/38: a frissen provisionált Chromium a fontcache hiánya miatt a p elemek magassága 0 volt, noha a szakasz látható állapotú volt; a tényleges DOM-diagnózis után írható fontcache és cirill/magyar fontok konfigurálásával teljes, konkrét RU magyarázatot is ellenőrző újrapróba zöld. 46 sprint, 43 önálló olvasás, hangkulcsok, kötelező kártyák, stabil ID, pontok és korábbi tanulói adatok érintetlenek.
- Forrásblobok: `a2-guided-lessons.js` 0793b32ca38cdaee6f3627667b41ae312eaed67f; `audit-a2-vocabulary-route.mjs` a2f563f89ca20c7e8bd8fbfa7e56cbf664769db3; `verify-a2-final-distinct-terms.mjs` e23adcb189ad3cd1d49b4aa7bf85351d043fe3a5; `a2-final-distinct-terms-browser-review.mjs` c6aab5fc78b0c21c48d90d657d24630291bd062c. #56 CI 52573877855 továbbra failure, 7 közös/A1 hiba integrátori handoff; teljes integrált regresszió, független lektor, fizikai mobil és tanulói próba, fizetési kapu nyitva. Nem merge/élesítés, 0 új hang/kredit.
- **Következő**: a minden szócikkre igazolt jelentéskapcsolat után ne növeljük mechanikusan a leckék hosszát. Auditáljuk a 257 még nem aktív modellként igazolt jelentést hasznosság/előismeret szerint, a 35 több leckében aktív jelentés és a 111 felidéző kapcsolat valódi időközös/önálló előhívását, az opcionális gyakorlatok terhelését. 46 teljes lecke + 46 nyolckérdéses sprint végső integrált visszajátszása; #1–3 külön önálló olvasás és kezdetben rejtett HU írásmodellek integrátori feladat. A #1124 szótári orosz `питаться более здорово` helyett a természetes új válaszmodellben `питаться здоровее`; a külön közös szótári sor javítása az integrátori ellenőrzésre átadva, HU szöveg és ID változatlan.

## 2026-12-30 10:23 — valódi késleltetett, önálló toldalékos előhívás a meglévő ismétlési körben

- Friss #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `c15545712885caaa8f2f4f6f6d76832660d4131a`. A #58/#59 változatlan külön hangágak, main anya célzott hotfix megőrizve. A 1200-soros jelentésaudit újbóli futtatásának teljes JSON-ja változatlan: 1199 igazolt jelentés + egy alias, 942 aktív modelljelentés. Nincs új kötelező szó, hallásanyag, pont vagy feladat.
- **Konkrét hiba:** a meglévő `CourseReview.variant` harmadik időközös átismétléskor csak olyan HU címszót tudott begépeltetni, amely pontosan egyetlen, változatlan betűtokenként szerepel a már tanított mondatban. A ragozott szó, több szóból álló kifejezés és hátravált igekötő esetében visszaesett választásra. A 46 A2 lecke 289 pontozható szókártya-pozíciójából **117** jutott el a szövegbevitelhez, **172** nem (nem azonos a külön hangkulcsok számával).
- **Javítás:** 172 egyenként ellenőrzött hiányzó toldalékos/összetett alak, őrzött pontos leckeindex, címszó, RU jelentés, meglévő HU példa, fordítás és ténylegesen kitörölt alak. Például `Péter a szomszédom, …` → `szomszédom`; `Itt írok alá.` → `írok` (az igekötő a mondatban marad); `Kétágyas szobát kérek.` → `Kétágyas szobát`. A kitöltés minden esetben pontosan rekonstruálja a meglévő HU mondatot; nem új hang- vagy leckeanyag. Orosz utasítás: a tanított mintát rekonstruálja, nem szabadfordítás automatikus értékelése. Korábbi/eltérő mentett példa, RU jelentés vagy fordítás esetén nincs találgatás, az eredeti választási út marad.
- A `a2-guided-lessons.js` végén izolált, tiszta `A2ReviewedSpacedForms.variant` adat/funkció, az eredeti közös `course-review.js` **nem módosult**. A meglévő 1/3/7/21 napos ütemezést, ötös csoportot és első két felismerési lépcsőt megőrizve a közös integrátornak célzott, SHA-őrzött háromsoros adapterrecept `a2-spaced-context-januari-review.mjs`: `node a2-spaced-context-januari-review.mjs course-review.js course-review.candidate.js ff9839d6725a4c4b3d29123a7634ebeb9cbfdc38`, a #56 pontos source blob alapján; jelölt blob **38892b1d59f427cc1f83eaad8ca5350554d2723a**. Eltérő közös forrásnál álljon meg és vizsgálja újra; nem felülírás. Integráció után **289/289** ismert kötelező kártya tud későbbi önálló beírást adni (117 meglévő +172 javított). Ahol a tanuló megnyitja a mintát, nincs XP és a következő ismétlés esedékes marad; helyes válasz a meglévő lépcsőt folytatja, nem új scoring. Tényleges bevezetés csak egyeztetett integrációban; ez a külön jelölt még nem az élő oldal.
- Node `verify-a2-spaced-context-forms.mjs` 289/289 pontos rekonstrukció, mind a 172 tanári alak és 117 eredeti eset, korábbi 1./2. lépcső, elavult/hiányos rekord és szemantikai negatív kontroll; A1 és B1 kontroll, teljes előző A2 adat-azonosság az új izolált adatbank kivételével. `verify-a2-spaced-vocabulary.mjs` meglévő 1/3/7 nap, hiba reset, túl korai siker nem tolja el, profilok külön, ötös ismétlés zöld. Összes korábbi 18 A2 célzott tartalomteszt + új teszt és teljes jelentésaudit sikeres.
- A friss #56 index/manifest + #57 adat és generated shared adapter Chromium-jelölt : **10/10 tényleges feladatkör 320/820**, két teljes ismétlési kör (helyes válasz → 21 nap, hiba → minta/ismétlés ma, közvetlen minta → nincs pont, pontos eredeti alak); két visszatöltés után a 2 továbbra esedékes tétel igazolt, a jövőre ütemezett elem, A1 ütemezés, külön profil és tényleges tanulói eredménykulcs változatlan; konzolhiba 0. Az első böngészőteszt az azonos tartalmú, de más JS realm-prototípusú tesztadat összehasonlításán állt meg; JSON-tartalmi, pontos mentésinvariancia és az eredeti tanulói eredménykulcs ellenőrzésével teljes újrafuttatás sikeres. Nem natív Android vagy független tanulói teszt.
- A 257 még nem aktív mondatmodellként igazolt szótári jelentésből 46-nak már van ténylegesen értékelt, pontos HU/RU egyező kötelező kártyája; közöttük 30 most újonnan feloldott ragozott késői felidézési eset (a jelentésaudit mutatója szándékosan nem emelkedett). **Következő**: a további 211 nem ilyen pontos kötelező kártyás jelentés közül a gyakori élethelyzeti kifejezések priorizálása; a 46 már értékeltet ne tanítsuk újra feleslegesen. A meglévő 46 rejtett-válaszos mondatgyakorlat és a későbbi újhelyzetű felidézés auditja; #1–3 külön olvasás és kezdeti írásminta-elrejtés integrátori handoff; teljes közös CI és lektor/pilot továbbra nyitott. Nincs új hang/kredit vagy élesítés.

## 2026-12-30 10:34 — 15 rövid, önálló, kezdetben rejtett válaszos újhelyzetű kommunikáció

- Friss #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `62e26818f57001b8e19af9bd7a281dee3946c79a`. A 211 eddig nem aktív mondatmodellként és nem pontosan egyező kötelező kártyaként igazolt jelentésből 47 hasznos élethelyzeti tétel ténylegesen új, önálló felidézésbe került. Mindegyiknek korábbi igazolt HU/RU jelentéstanítása van, 3–40 leckével később kerül új helyzetbe (leckeszámbeli távolság, nem igazolt naptári időköz vagy elsajátítás). Nem újabb mechanikus, látható mintamondat-halmaz.
- 15 rövid válaszhelyzet #14,16,20,25,26,29,32,35,37,38,41,43,44,45,46. Munkahelyi ügyintézés/ügyfélfogadás, sorszám és űrlap; bérleti szerződés, beköltözés, közös költség; online űrlap félreértése és pontosítás; vasút, jegyellenőr és közlekedési késés; állásinterjú rugalmas munkaidő/kereset; éttermi íz; hotel és poggyász; könyvtári online fiók; lakás és villanyszerelő; online óra; lefoglalt jegy és útbaigazítás; bérleti díj, rezsi, közműóra; csomagküldés, gyorsított szállítás, cím; ügyfélszolgálat panasz és megoldás; véleménymondás/egyetértés/indoklás. Kontrasztív orosz önellenőrző magyarázat és természetes eredeti HU/RU válasz. 15 x 1–2 perc, **opcionális**: Anna 3 lépése oroszul, először önálló beszéd, igény szerint írás, majd összehasonlítás. A minta és fordítás fizikailag zárt natív details mögött, bármikor felfedhető, nincs automatikus szabadfordítás-/kiejtésértékelés, XP vagy tanulói szöveg mentése/küldése.
- A meglévő A2-specifikus `a2-clothing-roleplay.js` dialogue render hook használata, nem új menüpont vagy közös runtime javítás. #56 eredeti A2 roleplay blob `07be89d5c4184405dd81c948651373c9616f123d`, a teljes eredeti 3 roleplay és audio út byte-azonos, az új bank és izolált renderhívás kivételével. Az A1 és nem célzott A2 leckéken nincs új panel; másik leckére váltáskor korábbi panel eltűnik. Közös `lesson-book.js`, index/manifest, pontozás, ütemezés, leckeazonosítók, kötelező kártyák és hangkulcsok változatlan. Az integrátor a kiadási cache-verziót egyeztesse a közös release-ben, ne veszítse el a friss A2 roleplay JS-t.
- Új audit külön mutatóval: **47 igazolt kezdetben rejtett, újhelyzetű felidézési jelentés**; 942 korábbi aktív mondatmodell maradt, a diszjunkt egyesített **989 aktív modell vagy rejtett felidézési jelentés**. Az 1200/1200 forrássor feloldása továbbra 1199 HU/RU jelentés és egy pontos alias; a korábbi 111 szöveges felidéző kapcsolat és 46 sprint/43 olvasás változatlan, így nem számoljuk kétszer az eltérő mutatókat. A 47 új tétel nem pontosan már értékelt kötelező kártyás és nem korábbi aktív modell; a 211-ből 164 maradt ilyen értelemben igazolatlan. A 46 pontos kötelező kártyás, korábban nem aktív modellként igazolt jelentés külön marad (a #57 172 toldalékos késleltetett recall adapter az integrátoré).
- Node szintaxis, 20 korábbi A2 célzott tartalom/ismétlés teszt + `verify-a2-hidden-transfer-recall.mjs`, 47 egyedi pontos korábbi/új HU/RU horgony, egész audit sikeres; eredeti roleplay/audio byte-invariáns. **38/38 Chromium 320/820** (30 valódi új panel, 6 régi roleplay és 2 A1 kontroll): zárt panel és HU/RU válasz, billentyűs megnyitás, előzetes írás vagy azonnali önkéntes minta, minta visszazárása, eredeti mentett pont/haladás/írás/ismétlés invariáns, 0 JS hiba és nincs vízszintes túlcsordulás. A korábbi roleplay-térkép teszt külön **2/2** ugyanilyen snapshotban: 3 közvetlen helyzet, billentyűs fókusz és visszatérés, mentett útvonal/piszkozat érintetlen. A friss cloud checkout közvetlen Playwright-importja először hiányzott; a rendelkezésre álló futtatókörnyezetből azonos teszt, lokális pinned asset-intercepttel sikeres. Nem fizikai eszköz vagy független tanulópróba.
- Forrásblobok: `a2-clothing-roleplay.js` c596ee7f170a8ca0842ea54c8b94503c7416af7b; `audit-a2-vocabulary-route.mjs` 4f176992aa4c338090d78c209a910b705189604b; `verify-a2-hidden-transfer-recall.mjs` f2cc603f4e1e0241eb81d11dff6ef7874499941e; `a2-hidden-transfer-recall-browser-review.mjs` 54254041c27b6f7fee45d1b98ba0ad8f8079d611. Külön #57, nem merge/élesítés, 0 új hang/kredit. #56 CI 52573877855 failure (7); teljes kombinált regresszió, független lektor, fizikai mobil és valós tanuló, fizetési kapu nyitva. **Következő**: a fennmaradó 164 ilyen jelentésből a leggyakoribb napi kommunikációs ige/melléknév, helyhatározó, időviszony, önálló olvasás és beszéd felidézése a meglévő A2 mechanizmusban, legfeljebb egy rövid opcionális transzfer per érintett lecke; ne duplázzuk a 15 most lezárt helyzetet. Közös #1–3 külön olvasás, írásminta elrejtése, 172 toldalékos adapter és CI integrátori handoff.

## 2026-12-30 11:21 — további 17 rövid önálló hétköznapi felidézés

- Friss #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `0440a8aa55a762c130b37c8b0dc2ff1a70e85a77`; #58/#59 változatlan. Az előző 15 feladat és a meglévő roleplay/renderer byte-azonos; csak 17 új adatrekord az A2-only meglévő hookban, nem új menüpont vagy kötelező feladatterhelés. #8,13,17,18,19,21,22,23,24,28,30,31,34,36,39,40,42: lakásjavítás időpontja, tárgyak tulajdonosa, névnap, fogorvos, félreértés és érzelmek, tervek, elveszett tárgy, piac, zene, kirándulás, ruházat, utazás, időjárás, ajándékcsere, sport, hoteltelefon. 51 további külön jelentés, legalább három leckével a korábbi igazolt előfordulás után; egyik sem korábbi aktív modell/rejtett transzfer vagy pontos HU/RU egyező kötelező kártya. Nem igazolt naptári időköz vagy elsajátítás. Anna három orosz lépése és önálló beszéd vagy opcionális írás, kezdetben rejtett HU/RU minta, magyarázat, bármikor nyitható; nincs pont vagy automatikus szabad válaszértékelés.
- Audit: 32 opcionális helyzet / 98 külön rejtett felidézési jelentés; **1040 külön aktív modell vagy rejtett felidézési jelentés (942 +98)**, 1199 igazolt jelentés +1 pontos alias =1200/1200 forrássor feloldva, 111 korábbi szöveges felidéző kapcsolat, 46 sprint, 43 önálló olvasás változatlan. Az eredetileg 211-ből most 113 nem ilyen aktív/nem pontos kötelező kártyás jelentés maradt. Nem kétszeres számlálás, nem elsajátítási százalék. Az előző 15 pontos adatbank és az A2-roleplay teljes megjelenítő része változatlan, 0 közös runtime-, hangkulcs-, leckeazonosító-, pont- vagy mentésmódosítás.
- 20 korábbi A2 célzott Node + friss teszt és teljes jelentésaudit, a bank előző 15 bejegyzése szigorúan változatlan. **42/42 Chromium 320/820** (34 új, 6 régi roleplay, 2 A1 kontroll) az eredeti friss #56 index/manifest + #57 jelölt snapshotban. Két nyelvi finomítás (#23 piaci helyzet természetes első mondata és #40 orosz sportkontextus) után külön **12/12** megismételt célzott próba, végső teljes audit. Kezdetben rejtett minta, önkéntes közvetlen felfedés/írás, billentyű, nulla horizontális túlcsordulás, meglévő eredmény, írás és ismétlési mentés érintetlen. Nem új audio, nem fizikai készülékpróba, nem integrált release. A közös cache-verziót az integrátor frissítse. #56 CI 52573877855 failure (7); a lektor/pilot/CI és kiadási kapuk változatlanul nyitottak.
- Forrásblobok: `a2-clothing-roleplay.js` 2b47b87d368f6f21f09e367f8bceac4e104c0c96; `audit-a2-vocabulary-route.mjs` 4c0cc1d1f274896265a67de07d8d00e47d4c6912; `verify-a2-hidden-transfer-recall.mjs` 3c2ce0cead8176666004fc8fb8a95de88f1990d6; `a2-hidden-transfer-recall-browser-review.mjs` d3737d8aacce5f8c5976b7eb86b143feb4670811. Következő: a még hiányzó 113 jelentésből a legfontosabb kommunikációs elemeket válasszuk a még le nem zárt 11 A2 kiterjesztett leckéhez, de csak valóban korábban tanított, természetes helyzetben; ahol nincs elegendő előismeret, ne erőltessünk szókincset vagy újabb panelt. Ezután a 32 önálló helyzet terhelése és a tényleges integrált A2 visszajátszás, olvasás/írás/hallás, #1–3 külön olvasás és rejtett írásmodellek integrátori handoff; szóismétlés 172 alakos adaptere és teljes CI továbbra integrációra vár. Hangkeret lezárt, nincs merge vagy élesítés.

## 2026-12-30 12:20 — a még célzott leckék önálló felidézése

- #56 aktuális `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `1349f0e62678b3a7e7b9529484c1a87932e48e99`. Hét új rövid, önkéntes kommunikációs helyzet, #6 piac, #10 elveszett kulcs, #11 gyógyszertár (nyelvi segítségkérés, nem egészségügyi tanács), #12 szabóság, #15 indulás, #27 családi ebéd, #33 régi ismerős. 15 külön, legalább három leckével korábban jelentés szinten már tanított, még nem aktív mondatmodell/rejtett transzfer és nem pontosan egyező kötelező kártyás jelentés. A #4,5,7,9 helyzethez ebben a körben nem erőltetünk új feladatot; az első kettőhöz kevés az előismeret, a többinél a már meglevő feladatokat és természetes szókincset részesítjük előnyben.
- Összesen **39 opcionális rövid helyzet, 113 külön rejtett-válaszos jelentés + 942 korábbi aktív modell = 1055**. Az 1200/1200 forrássor feloldása (1199 igazolt jelentés + egy pontos alias), 111 korábbi promptkapcsolat, 46 sprint, 43 külön olvasás megmaradt. 98 ilyen értelemben fennmaradó nem aktív/nem pontos kötelező kártyás jelentés; nem elsajátítás vagy naptári időköz. Az előző 32 adatbejegyzés és a teljes meglévő roleplay-megjelenítő és audio-kód byte-azonos; #12 régi szerepjáték és az új opcionális panel egymás mellett. Anna három orosz lépése, rejtett minta, nincs új kötelező feladat, pont, mentés, hang, közös UI/runtime-módosítás vagy élesítés.
- Node 20 korábbi célzott A2 regresszió + friss teszt, korábbi 32 bejegyzés és eredeti roleplay baseline byte-invariáns, teljes 1200-soros audit sikeres. **86/86 Chromium 320/820** teljes ismételt próba: mind a 39 panel két méreten (78), 3 régi A2 roleplay mindkét méreten (6; #12 együtt az újjal), A1 kontroll mindkét méreten (2). Kezdetben rejtett válasz, billentyűs megnyitás, önkéntes válasz vagy közvetlen felfedés, mentett útvonal/pont/írás/ismétlés érintetlen, nincs JS-hiba vagy vízszintes túlcsordulás. Friss #56 index/manifest, #57 jelölt forrás. Nem teljes közös CI vagy fizikai eszközpróba.
- Következő: a 39 opcionális feladat teljes tanulói terhelésének, a 46 lecke tényleges tanulási útjának minőségi auditja, nem további mechanikus darabszámnövelés. Kiemelt integrátori átadás: a kompozíciós magyar minták előzetes elrejtése (önkéntes felfedés, változatlan piszkozat/értékelés), #1–3 külön olvasás, 172 toldalékos késleltetett alak adapter és a teljes CI. Független HU/RU lektor, fizikai mobil és tanulói kipróbálás továbbra nyitott. Hangkeret lezárt, #58/#59 manifest-unió és a végső anya megőrzendő. Nincs merge/élesítés.

## 2026-12-30 13:07 — nyelvtani mondatkiegészítések kiadási minőségbiztosítása

- #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `517d4068e0296c3f32da4b7052963be549464fb7`, a másik asszisztens #60 `c802f3ac2803cdf18a0c61e7a465a686961f338c`. A #60-ban már javított G1–G11-et nem végeztük el újra: a pontos 184 eredeti feladatbankot (blob `82738b1e660b2435b3224d8a104c990ca0f752d6`) beépítettük a #57 184 korábbi plusz feladatát megőrző bankba, és az egyetlen egyező orosz `lábam` hibaüzenetet célzottan vettük át a #60 guided fájlból. #60 A2-szótári 32 RU javítását, HTML- és a2.html-gyakorlat javításait nem módosítjuk: integrátori águk marad.
- **11 további tartalmi pontosítás a #60-on felül:** #1 `tervről` magánhangzó-harmónia magyarázata nem egyetlen e-betűből következtet; #5 `Szerdán`, #15 `műhelybe`, #17 `Szombaton`, #24 `moziba`, #25 `vonattal`, #39 `barátaimnak`, #45 `szomszédommal` explicit orosz idő/hely/irány/eszköz/címzett/együttesség-súgóval. #28 `Nem indultunk el időben` esetében a másik is helyes `meg` opciót a jelentésben különálló `vissza` opció váltja, és az orosz út/oda-vissza megkülönböztetés és igekötőszabály szerepel. #29 `céges ebéd` nem feltétlenül a cég költségére történik, természetesebb `корпоративный обед`; #38 `összefoglalom` = kiemelem a lényeget, szemben az `elmesélem` = elmondom/újramesélem. Az utóbbi két RU pontosítás auditbeli horgonyai is egyeznek.
- Összesen **368 nyelvtani feladat / 46 lecke**, 22 módosult tétel (11 #60-ból változatlanul átvett +11 saját), +1 egyező RU guided hibaüzenet. Minden megoldásérték és sorrend változatlan, kizárólag #28 egy korábban nyelvtanilag szintén helyes disztraktorát cseréltük. A 368 tételes szerkezeti teszt korábban még négyet várt, ezt a valós nyolcra javítottuk. A #60 saját tesztjét úgy vittük át, hogy a 184 eredeti plusz 184 kiegészítő változatot is ellenőrizze, az összes G1–G11 állítása megtartva. 23 célzott Node regresszió, #60 átvett teszt, #57 és #60 baseline összehasonlítás, teljes jelentésaudit (1200, 1055, 113, 39 helyzet, 111 korábbi prompt) sikeres. A magyar hangszövegek/kulcsok, kötelező kártyák, megoldásindexek és mentés nem módosultak.
- Integrátor: az aktuális #60 SHA esetén a `a2-grammar-drills.js` #57 változata **mindkét ág teljes összeillesztett 368-as bankja**, és a #57 guided fájl tartalmazza a #60 egyetlen célzott RU hibajavítását. A #60 `verify-a2-claude-grammar.mjs` add/add esetén a #57 184/368-kompatibilis tesztje megőrzi az összes nyelvi állítást. Ha #60 tovább változik, soronkénti összehasonlítás szükséges; a #60 többi fájlja változatlanul integrálandó, a négy ág összevonása után teljes jelentésaudit és CI. Közös runtime, A1, hang, cache, fizetés nincs módosítva és nincs élesítés. Független lektor és valós tanulópróba továbbra nyitott.
- **68/68 tényleges Chromium próba** 320/820: mind a 17 érintett lecke teljes nyolctételes sprintje két méreten egérrel 34/34 és billentyűs újrapróbával 34/34. Az összes 22 módosult tételnél rossz válasz → magyarázat/újrapróba → helyes válasz → pontos első próbálkozási eredmény; a többi tétel végigjátszva, ismétlés működik, opcionális sprint nem írja a tanulói eredményt vagy haladást. #18 kötelező kérdésből megnyitott „Анна: почему так?” panelen a *lábam* tényleges orosz kontrasztív visszajelzése, majd *lábaim* helyes javítása külön mindkét méreten a billentyűs körben. Nincs JS-hiba vagy vízszintes túlcsordulás; a valódi készülék és teljes #56–#60 integrált CI más ellenőrzés.
- Következő: a teljes tanulási út minőségi auditja, független olvasás/hallás, írásminta-elrejtés pontos integrátori receptje, #1–3 külön olvasása; az #60 további tananyagi nyelvi ellenőrzésével összehangoltan, a már javított elemek duplikálása nélkül.

## 2026-12-30 13:22 — önálló írásbeli felidézés, rejtett minta

- #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `078a56031f67f18132587596819fe13b0ce2f671`, #60 `c802f3ac2803cdf18a0c61e7a465a686961f338c`. Valódi pedagógiai hiba: a 111 korábbi szöveges felidéző kapcsolatban előzetes önálló válaszra kérjük a tanulót, de a közös kompozíciós renderer a magyar mondatmintákat előre láthatóan megjelenítette. A rejtett-válaszos 39 párbeszédhelyzet már helyesen működik, nem módosítjuk.
- A #57-ben elkészült az SHA-őrzött A2-specifikus **integrátori recept**, `a2-writing-models-januari-review.mjs`: csak két pontos megjelenítési pontot cserél a közös `lesson-book.js` fájl jelöltmásolatában. Anna 3 orosz lépése: először önállóan írj, szükség esetén nyisd meg a mintát, hasonlítsd össze. Az összes magyar minta alapértelmezésben natív, zárt `details#a2WritingModels` panelbe kerül, a meglévő orosz fordítások egyenként továbbra zártak. A minta azonnal és önkéntesen megnyitható, nem kell hozzá gépelni vagy menteni, nincs új kapu, pont, gombnyomásra automatikus értékelés vagy plusz feladat. A1, a HU/RU szövegek, a közös írás-ellenőrző, draft/mentés, pontok és haladás byte-azonosak.
- **Integrátori parancs** (a 2026-12-30-i, ellenőrzött közös forrás esetén): `node a2-writing-models-januari-review.mjs lesson-book.js lesson-book.candidate.js 086676a370ebf19d8f33ca80678e007c5d078848`. A várt jelölt Git-blob SHA: `13c0cc1bea019457af6b000d41350b35aff0d1ed`. Az integrátor a többi runtime-változtatással együtt egyesítse, és frissítse a cache-verziót. Ha a közös forrás időközben változott, a recept hibával leáll, előtte újra ellenőrizendő a két egyedi horgony; nem felülírás. A #57 közös `lesson-book.js` változatlan maradt. `verify-a2-writing-models-review.mjs` az eredeti és a pontos jelölt esetén is működik, igazolja, hogy a két csere visszafordításával az eredeti byte-azonos forrást kapjuk; eltérő forrást elutasít. Új közös baseline esetén, ellenőrzés után `A2_WRITING_MODELS_BASE_SHA` beállítható.
- A 15 korábbi A2-modelleket ellenőrző böngészőteszt csak feltételes, billentyűs megnyitást kapott (`a2-writing-test-helper.mjs`), a korábbi HU/RU, interakciós és mentési állítások változatlanok. A segéd a régi megjelenítő mellett nem csinál semmit; jelöltben ellenőrzi a valódi elrejtést, majd önként nyitja. Ideiglenes tesztkönyvtárba a teszttel együtt ezt a segédfájlt is másolni kell. Az összes érintett teszt szintaktikai ellenőrzése és 25 célzott Node-regresszió (az új guard és #60 kompatibilis tesztje is) sikeres; ez nem a 15 korábbi teljes böngészőteszt újrafuttatását jelenti.
- **96/96 Chromium 320/820** a #56 pontos index/manifest + #57 forrás + ellenőrzött jelölt snapshotján: mind a 46 A2 lecke két méreten (92), az A1 #1/#3 közvetlen kontrollja mindkét méreten (4). A2 **233/233 magyar és orosz minta** pontos szövege egyezik mindkét méreten; minden magyar minta ténylegesen rejtett kezdetben, a minta azonnal és egérrel/billentyűvel nyitható, a fordítás külön marad zárva. A 46 korábban elmentett szintetikus piszkozat visszatöltődött, megnyitás/visszazárás nem írt tanulói eredményt vagy piszkozatot. A #34/#46 négy külön írásellenőrző próbában hibás cirill válasz → szerkezetileg megfelelő magyar szöveg → a változatlan strukturális ellenőrzés pontos visszajelzése, mentés/visszatöltés, lezárt minta; A1 eredeti minta és önellenőrző jelölés változatlan. 0 JS-hiba, nincs vízszintes túlcsordulás. Az első böngészőfutás teszthám VM-tömb prototípuseltérését javítottuk `Array.from`-mal, végső teljes újrafuttatás sikeres. Nem fizikai eszközpróba, nem teljes közös CI és nem élesítés.
- Következő: a három A2 alaplecke (#1–3) önálló olvasásának integrátori receptje, majd teljes A2 útvonal terhelési/önálló hallás-írás-beszéd minőségi audit. A 1200/1055/113/39 és a 111 korábbi promptkapcsolat adatmutatói változatlanok; az írásmodellek tényleges rejtettsége a jelöltben igazolt, integráció után újramérendő. #60 további javításait meg kell őrizni; a 172 alakos spaced-review adapter, #58/#59 manifest-unió és végleges anya, teljes CI, lektor/pilot továbbra nyitott. Nincs új hang/kredit vagy élesítés.

## 2026-12-30 14:20 — mindhárom A2 alaplecke önálló szövegértése

- #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `ca64c01c7d95e871be218b4b4c88a3695e4dcf21`, #60 `c802f3ac2803cdf18a0c61e7a465a686961f338c`. A 43 kiterjesztett leckéhez már külön olvasási szöveg volt, az első három A2 alapleckénél viszont a fő dialógus ismétlése nem szolgált újhelyzetű szövegértésként. Az eredeti 43 bejegyzés és az összes korábbi guided forrás byte-azonos; 3 önálló, ötsoros eredeti magyar–orosz olvasmányt adtunk hozzá a meglévő `A2IndependentReading` bankhoz a #1–3 stabil core-kulcsával: találkozó egyeztetése (idő és hely együtt következtetése), lakásköltözés (miért lépcső, hely/irány/kiindulás), tegnapi és mai tevékenység (időviszony és igeidő elkülönítése). A magyar második emelet orosz számítás szerint harmadik; külön jelölve, a másik asszisztens javításaival összhangban. Mindhárom szöveg különbözik az eredeti párbeszédtől, a jó válasz helye 1,2,0; életszerű választási lehetőségek, orosz magyarázat és újrapróba. Nem automatikus beszéd/írásértékelés, nem új kötelező kapu vagy pont.
- A meglévő közös renderelő csak a kiterjesztett leckék azonosítóját ismeri. **SHA-őrzött A2-specifikus integrátori recept:** `node a2-core-reading-januari-review.mjs lesson-book.js lesson-book.core-reading.candidate.js 086676a370ebf19d8f33ca80678e007c5d078848` → `e7bb1b099377ef0801b8cabfa20991cadc29cef0` jelölt. Egyetlen A2 olvasásazonosító sor módosul a jelöltmásolatban, a meglévő natív zárt panel, külön RU fordítás, kétpróbás opcionális szövegértés, a rögzített fő szöveg és hangkulcsok, kötelező feladat/mentés/pontozás változatlan. Az eredeti közös `lesson-book.js` nem módosult. Az előző írásminta-jelölttel is ellenőrzött kombináció: `node a2-writing-models-januari-review.mjs lesson-book.js lesson-book.writing.candidate.js 086676a370ebf19d8f33ca80678e007c5d078848`, majd `node a2-core-reading-januari-review.mjs lesson-book.writing.candidate.js lesson-book.combined.candidate.js 13c0cc1bea019457af6b000d41350b35aff0d1ed` → `93b9aa530b3c3c40ceed3be8aba0289874cadfb4`. Új integrációs SHA esetén a recepten belüli egyedi horgonyt ellenőrizni kell; közös cache-verzió az integrátor feladata.
- A 46 olvasmány strukturális és a tényleges renderer izolált Node-tesztje, mind a három core-válasz hibás→helyes, A1 kontroll, eredeti 43 és guided forrás byte-invariáns, guard eltérő SHA elutasítva, és az eredeti/összevont jelölt esetére mindkét statikus teszt kompatibilis. 25 célzott Node-regresszió és teljes jelentésaudit zöld; 1200/1055/113/39, 111 korábbi prompt, nyers unió1093/aktív993/tisztított584 változatlan. A magyar hangszövegek és kulcsok megmaradtak, új olvasmányok opcionális, egyértelműen hang nélküli szövegek; 0 kredit.
- **96/96 Chromium 320/820** teljes 46×2 A2 + négy A1 kontroll a pontos #56 index/manifest, #57 adatok és a két A2-only recept együttes jelöltjén. Az önálló 230/230 magyar–orosz olvasási sorpár pontosan egyezett mindkét méreten; zárt opcionális panel, RU külön zárva, egér/billentyű, hibás→helyes (mind a 46), a #1–3 esetében két hibás próbánál egyértelmű helyes válasz magyarázattal (6/6), újratöltés lezárt panellel. Minden eredeti fő olvasási kérdés/opció és felolvasógomb megmaradt, az opcionális gyakorlat nem módosította a mentett haladást, pontot, ismétlést vagy piszkozatot. A1 #1/#3 mindkét méreten nem kap A2 panelt. Nulla JS-hiba, nincs vízszintes túlcsordulás. Az első böngészőfutás tévesen a szókincs szakaszán kereste a már korábban a kompozícióhoz mozgatott olvasási panelt; a tényleges kompozíciós belépőn teljes újrafuttatás sikeres. Nem fizikai eszközpróba, nem teljes közös CI vagy élesítés.
- Következő: a teljes hatlépéses, normál A2 tanulói út (nem csak review deep link) első teljesítése/mentése/visszatérése az aktuális #57 adatok és a két jelölt runtime-recept mellett, a meglévő `a2-full-lesson-browser-review.mjs` tesztből, friss pinned asset-snapshotban, a 46 lecke részletekben való 320/820-as ellenőrzésével. Először #1–3 + néhány kritikus kapu (#11,18,40,46), majd a maradék. A #60 további javításait meg kell őrizni; a 172 alakos spaced-review adapter, #58/#59 manifest-unió és végleges anya, teljes CI, lektor/pilot továbbra nyitott. Nincs új hang/kredit vagy élesítés.

## 2026-12-30 15:22 — teljes normál A2 tanulói út (első regressziós hullám)

- #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `365e21ddd8643f3d2e086e5a8b8570026c877007`, #60 `c802f3ac2803cdf18a0c61e7a465a686961f338c`. Az előző két, A2-only SHA-őrzött jelölt együttes runtime-ja `93b9aa530b3c3c40ceed3be8aba0289874cadfb4`, aktuális #57 adatokkal, #56 index/manifest. Nem közös runtime- vagy tananyagmódosítás: a meglévő `a2-full-lesson-browser-review.mjs` teszthám a lokális, rögzített snapshot kiszolgálásával, választható billentyűs aktiválással, párhuzamos elkülönített vendégprofilokkal, az opcionális panelek tényleges kezdeti rejtettségével és az újranyitásnál a piszkozat/egyéb leckék eredményének ellenőrzésével bővült. Alapértelmezésű régi viselkedése és eredeti állításai megmaradtak.
- Használat: a dokumentált két receptből előállított `lesson-book.js` könyvfájl a snapshotban (nem repo közös fájl), az aktuális #57 többi helyi fájlja, #56 `index.html` és `audio/elevenlabs-pilot.js`. `A2_FULL_BOOK=lesson-book.js A2_FULL_ENTRY=learner A2_FULL_FIRST_ONLY=1 A2_FULL_NUMBERS=1,2,3,11,18,40,46 A2_FULL_PINNED_ASSETS=1 A2_FULL_KEYBOARD=1 A2_FULL_SHARDS=2 A2_FULL_OPTIONAL_MODELS=1`. A normál, egyes indexű tanulói belépőből 6 tényleges lépés: összes értékelt szókártya, nyelvtani hibás→helyes, párbeszéd önellenőrző megismétlés (nem kiejtés-/hangellenőrzés), három szó íráspróbája hibás→helyes, fő olvasmány hibás→helyes + szerkezeti miniírás, pontozott szóteszt, mentés. Visszatérés valódi útvonallal a mentett hatodik lépésre, öt visszalépés, pont változatlan. A két új opcionális panel kezdetben rejtett és érintésük nem kötelező. Szintetikus helyi tesztprofilok, nincs valódi tanulói adat vagy új audio/kredit.
- **22/22 teljes normál tanulói út** 320/820: első futás #1,2,3,11,18,40,46 (14/14), a továbbfejlesztett teszthám második futása #4,5,6,7 (8/8, `A2_FULL_SHARDS=1`). Vagyis 11 külön lecke, mindegyik valóban a hatodik lépés végéig eljutott és elmentette az első teljes pontszámot; #1–3 10/10, nyolc további lecke 6/6. Az első háromnál 30, a többinél 48, összesen **78/78 értékelt szópozíció méretenként (156/156 válasz)** a már tanított kártyákból. Minden eredménynek helyes max, bestScore, bestMax és attempts=1, nincs JS-hiba. Húsz próba visszatért a mentett hatodik lépésre és öt valódi vissza gombbal korábbi eredményvesztés nélkül a szókincshez; a #46 mindkét méreten a meglévő szintzáró kód (`else{step=0;save();render()}`) szerint a kezdőlépéshez tér vissza, a 6/6 eredmény és 100%-os jelölés megmaradt. A #2 toldalékos magyarázat és a #18 orosz olvasómondat kontrollja 2/2; a második hullám új állításai a korábbi leckék pontjainak érintetlenségére és az íráspiszkozat tényleges visszatöltésére 8/8. A 25 célzott Node-regresszió zöld; a #57 közös runtime és adatok változatlanok, az előző 1200/1055/113/39 és a 46 olvasás/46 zárt írásjelölt nem ismétlődött. Nem 46/46 teljes útvonal-jelentés, nem vizsga, valós tanuló, fizikai mobil vagy teljes kombinált CI.
- Következő: a még nem újrajátszott 35 teljes normál útvonal, #8–10, #12–17, #19–39, #41–45, részletekben 320/820. Elsőként #8–10, #12–17; a már lezárt #1–7,11,18,40,46-próbák ne ismétlődjenek csak a külön későbbi retake/legacy-best score regressziónál. A fennmaradó teljes CI, #60 egyéb javítások, közös cache és 172 toldalékos adapter, #58/#59 manifest-unió végső anya, független lektor és valós tanulói/fizikai próba integrátori kapuk. Nincs új hang/kredit vagy élesítés.
