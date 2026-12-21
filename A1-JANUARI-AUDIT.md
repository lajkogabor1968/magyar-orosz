# A1 – januári pedagógiai audit (2026-12-20)

Alapállapot: 6ec0e0468949793300fd8ed7b63473994b094d25. A ténylegesen betöltődő 46 lecke szókincskártyáit vizsgáltuk, nem önmagában a leckék words mezőjét.

- 46 leckében van kötelező szókincs, nyelvtan, fordított párbeszéd, olvasás és ellenőrző kérdés.
- Terhelési mutató: az első tíz kötelező kártyából hány különböző magyar címszó nem szerepelt korábbi leckék kötelező kártyái között. A választható kártyákat nem számítjuk előzetes kötelező tanulásnak; a visszatérő címszó nem bizonyít tudást.
- 24 leckében 9–10 ilyen címszó található: 1–6, 10–13, 15, 30–40, 42, 46. A 7. lecke 46 választható kártyát tartalmaz.
- Minden A1 lecke kap rövid, eredeti orosz nyelvű nyelvtani fókuszt. A teljes magyarázat és a további táblázatos minták kinyithatók. A választható szókincs legfeljebb ötös blokkokban jelenik meg.
- Változatlan: a kötelező kártyák sorrendje és száma, azonosítók, ellenőrző feladatok és teljesítési küszöb. A2 tananyaghoz nem nyúltunk.
- Újrafuttatás: `node tools/a1-pedagogy-audit.mjs`; a böngészős smoke teszt külön ellenőrzi a megjelenítést.

Ez elsősorban szerkezeti és terhelési audit, nem független orosz nyelvi lektorálás és nem tanulókkal végzett pedagógiai hatásvizsgálat.

## 2026-12-21 – Jelentésérzékeny szókincsterhelés és rövid visszahívás

Alapállapot: `1ef7508f3922acfab61cd28cf704792f14bd8163`. A teljes 46 leckés szerkezeti audit ismét lefutott. A magas terhelésű leckék száma továbbra is 24; a korábbi címszóhoz eltérő orosz fordítást/jelentést tartalmazó kötelező kártya a 16. és 45. leckében található (egy-egy). Ez óvatos jelzés, nem automatikus szemantikai azonosságvizsgálat.

- A terhelési útmutató elkülöníti az új címszót, a korábbi címszó eltérő fordítását, az ismétlést és a korábban ellenőrzött írásbeli tudást. Az ötszavas blokkon belül is kijelzi a terhelést.
- A két kötelező rövid ellenőrzőkérdés prioritása: eltérő fordítás/jelentés, új szó, korábban látott szó, írásban ellenőrzött jelentés. Azonos prioritásnál megmarad a történeti 2. és 4. pozíció preferenciája. A kötelező kártyák száma, sorrendje, leckeazonosítók, pontozás és mentések változatlanok.
- Az A1-es kártya fordításának megnyitása után külön opcionális magyar–orosz példamondat nyitható meg. Nem növeli a kötelező követelményt, nem generál új hangot.
- Ellenőrzés: `node tools/a1-pedagogy-audit.mjs`: 46/46 szerkezeti ellenőrzés, 24 magas terhelés, 46 maximum opcionális kártya. A mobil/asztali böngészős ellenőrzés külön fut a PR-ban. További pedagógiai feladat: a 24 magas terhelésű lecke konkrét mintamondatai, előtanítása és nyelvi lektorálása; a jelen javítás nem csökkenti a kötelező szókincs tényleges mennyiségét.

## 2026-12-21 – Első hat A1-es lecke példamondatainak felülvizsgálata

- 1. és 6. lecke: a meglévő egyszerű mondatmintákat megtartottuk.
- 2. lecke: a bemutatkozás és a lenni ige mintái váltják a későbbi nyelvtant használó példákat. A magyar / magyarul különbséget és a te vagy megfelelő orosz értelmezését külön magyarázat támogatja.
- 3. lecke: egyszerűbb olvasásmondat és nemhez nem kötött testvér-példa.
- 4. lecke: tárgymegnevezés a már tanult Ez egy szerkezettel; az asztalon helyhatározó a kulcsos párbeszédhez kapcsolódik. Először az egyes számú helymegadásra összpontosítunk.
- 5. lecke: a víz, tea, tej, sajt és tojás példái a kérek / iszom mintára épülnek, három további tárgyeseti minta került a részletes táblázatba.
- Összesen 19 példamondat-csere. A címszavak, orosz jelentéscímkék, kötelező sorrend, ellenőrzőkérdések, párbeszédek és mentési kulcsok megmaradtak. A2 változatlan. Új hangfelvétel nem készült; a példák hangminőségét nem lektoráltuk.
- Automatikus ellenőrzés: az A1 szerkezeti audit konkrét példamondat-ellenőrzésekkel bővült. Ez a szerkesztői áttekintés nem független anyanyelvi lektorálás.

## 2026-12-21 – 7–12. A1-lecke: kérdés, hely, bemutatkozás, nyelvek, számok

Alap: `8afd6a68fbc614403c12f994a810c7e709fc9f64`. A ténylegesen betöltődő hat lecke első tíz kártyáját, párbeszédét, olvasását, ellenőrző- és fogalmazási feladatát vizsgáltuk.

- 7. lecke: kilenc kártya a Hol? Mikor? Mit? kérdéseket vagy a hozzájuk tartozó válaszokat ismétli; kiemeltük a Mi?–Mit? és Hol?–Mikor? különbséget.
- 8. lecke: kilenc kártya a -ban/-ben helyragot gyakoroltatja a már ismert mondatmintákban; külön példa az a → á nyúlásra.
- 9. lecke: hat rövidebb bemutatkozó minta (név, lakóhely, foglalkozás); a diák fordítása nem feltételez feleslegesen nemet vagy iskolatípust.
- 10. lecke: négy kártya a beszél + nyelv mintát erősíti, külön táblázatos példa a nemzetiség és a nyelv megkülönböztetésére.
- 11. lecke: megtartottuk a jó számpéldákat, és összevetettük a kettő rövid választ a két alma szerkezettel.
- 12. lecke: a húsz kártya ismert egzisztenciális mintát használ; számképzés és az életkor számmal írt alakjának kimondása kiegészítve.

29 célzott példamondat és fordítás került a meglévő kártyákhoz. A 46 leckés audit mindet ellenőrzi. Összehasonlítottuk a betöltött A1 kártyaazonosságot/sorrendet, olvasást, párbeszédet, fogalmazást, ellenőrző kérdést és az A2 leckéket a módosítás előtti állapottal: egyeznek. A böngészős teszt külön fut. A nyelvi ellenőrzés szerkesztői, nem független anyanyelvi lektorálás; új hangfelvétel nem készült.

## 2026-12-21 – 13–18. A1-lecke: család, munka, tulajdonságok, birtoklás, hely és irány

Alap: `e9725a1d5a717c411b4c142fb1ca25427830bcf8`. A betöltött 13–18. lecke tíz kötelező kártyáját, nyelvtanát, párbeszédét, olvasását, ellenőrző- és fogalmazási feladatát vizsgáltuk.

- 13.: öt célzott családi példa, a szülő/szüleim és nagyszülő/nagyszüleim alaktani különbsége.
- 14.: kilenc foglalkozáshoz és munkahelyhez kötött példa, dolgozom/dolgozol összevetése.
- 15.: négy személyleíró mondat; jelző és állítmány, egyes és többes szám kontrasztja.
- 16.: kilenc kártya a van/nincs és személyjeles birtok szerkezetet gyakorolja, azonos birtokkal állító és tagadó mondat.
- 17.: kilenc célzott helymegadó példa; az új tárgy bemutatása és az ismert tárgy helye közti különbség.
- 18.: kilenc irányt megadó példa; az utca külön ragpárja (utcán/utcára), továbbá a fogalmazási utasítás és modell javítása: ugyanaz a hely, két különböző kérdés (Péter a konyhában van. / Anna a konyhába megy.).

45 célzott példamondat és fordítás, hat nyelvtani táblázat, a 18. lecke egy fogalmazási utasítása és mintája módosult. Az A1 46 leckés audit a 45 párt is ellenőrzi. Az eredeti/candidate betöltött adatok összehasonlítása igazolta: minden A1 kártya címszava, jelentéscímkéje, sorrendje, olvasás, párbeszéd, ellenőrzőkérdés, eredeti minimumpont vagy mondatszám és az A2 leckék változatlanok; az egyetlen szándékos feladatmódosítás a 18. fogalmazási minta és utasítás. Új hangfelvétel nem készült, a jelen ellenőrzés nem független anyanyelvi lektorálás. A böngészős teszt külön fut.

## 2026-12-21 – 19–24. A1-lecke: helyviszonyok, jelen idő, kedvelt tevékenység, időpont, vásárlás

Alap: `34aa57c10953819fbf7dbf921ebbbebcf7efc770`. A betöltött 19–24. lecke tíz kötelező kártyáját, nyelvtanát, párbeszédét, olvasását, ellenőrző- és fogalmazási feladatát vizsgáltuk.

- 19.: kilenc kártya a helyet jelölő -on/-en/-ön/-n raghoz kapcsolódik, a tábla táblán alakja és a földön beltéri jelentése a táblázatban.
- 20.: tíz tantermi kártya a névutókat gyakorolja, különbség az asztalon/az asztal alatt/az asztal alá között.
- 21.: nyolc kártya az alanyi ragozásra épül, kerülve a még nem tanított határozott ragozású példát; olvasok/olvasol/olvas kontraszt.
- 22.: tíz kártya a szeret + infinitívusz szerkezetet erősíti, két új kifejezés (filmet nézni, zenét hallgatni) előzetes magyarázattal. A szeret kártya korábbi, tárgyas ragozású példája helyett egyszerűbb minta szerepel.
- 23.: kilenc időhöz kapcsolódó kártya; időpont és óraállás, a hét napjainak ragos alakja, elkerülve a korábbi múlt idejű este példát.
- 24.: hét bolti kártya az egyszerű rendelési mintára és a -t tárgyragra koncentrál; a tárgyeset és a megnevezés, valamint a kávé/tea/víz/tej kérése összevethető.

53 magyar–orosz példamondat-pár és hat nyelvtani táblázat módosult. Az A1 46 leckés audit mind az 53 párt ellenőrzi; a módosítás előtti és utáni állapotban a teljes A1 kártyaazonosság, sorrend, ellenőrzőkérdés, párbeszéd, olvasás, fogalmazás és minimum, illetve az A2 leckék azonosak. Új hangfelvétel nem készült, a jelen ellenőrzés nem független anyanyelvi lektorálás. A böngészős teszt külön fut.

## 2026-12-21 – 25–30. A1-lecke: udvarias kérés, mennyiség, étterem, piac, város és útbaigazítás

Alap: `40b0c2e6e5d5f4279ea2f650a2a212a6ec070974`. A betöltött 25–30. lecke tíz kötelező kártyáját, nyelvtanát, párbeszédét, olvasását, ellenőrző- és fogalmazási feladatát vizsgáltuk.

- 25.: hét kártya a szeretnék udvarias kéréshez igazítva (infinitívusz vagy tárgy); a kéri előtanítása és a magyarul maradt fogalmazáscím oroszra javítása.
- 26.: három kártya a mennyiségi kéréshez; Hány liter? és Mennyi? összehasonlítása, a mértékegység tárgyragja, ha a termék elmarad.
- 27.: hét éttermi példa, étlap/menü megkülönböztetése, rizst/húst tárgyeset.
- 28.: öt piaci kártya a kérés és árkérdés szerkezetével; narancs/narancsot kontraszt.
- 29.: négy városi példa, táblázatban utcán/téren/parkban és a különírt mellett.
- 30.: három új útbaigazítási példa; udvarias menjen és tegező menj, sarok/sarkon, -nél és méter/métert magyarázata.

29 célzott magyar–orosz példamondat-pár és hat nyelvtani táblázat módosult. Az A1 46 leckés audit mind a 29 párt és a javított orosz fogalmazáscímet ellenőrzi. Az eredeti és új betöltött adatokban egyeznek a kártyaazonosságok, a sorrend, ellenőrzőkérdés, párbeszéd, olvasás, fogalmazási tartalom és minimum, illetve az A2 leckék. Az egyetlen szándékos feladatfelirati változás a 25. fogalmazáscíme. Új hangfelvétel nem készült; nem független anyanyelvi lektorálás. A böngészős teszt külön fut.

## 2026-12-21 – 31–36. A1-lecke: közlekedés, szabadidő, sport, időjárás és tervek

Alap: `af265d9cac2b551c581503e3b56936ccaf6e780a`. A betöltött 31–36. lecke első tíz kártyáját, nyelvtanát, párbeszédét, olvasását, ellenőrző- és fogalmazási feladatát vizsgáltuk. A jól illeszkedő példák változatlanok.

- 31.: két kártya a -val/-vel eszközhatározóhoz; raghasonulás és Mivel?/Hová? különbsége.
- 32.: két kártya indulás és késés témában; tízkor/tíz percet/tíz perc múlva elkülönítése, negyed óra értelmezése, vágányról és átszállás.
- 33.: egy kártya a szeret + infinitívusz ismétléséhez, külön minták a cselekvés, kedvelés és képesség különbségére.
- 34.: három sportpélda, a tudok/szeretek/szeretnék kontraszt, foci/focizik/focizni.
- 35.: négy kártya a hónapok és jövő idejű időjárásmondatok gyakorlására; példák nem valós előrejelzések.
- 36.: négy kártya időpont és tervek témában; a lesz/leszünk külön tanítása, a kirándulás múlt idejű előtanító mintáját a leckéhez illő, már létező jövő idejű kártyapélda váltotta fel.

16 példamondat-pár és hat nyelvtani táblázat változott. A 46 leckés audit mind a 16 párt és a 36. lecke javított előtanító mondatát ellenőrzi. Az eredeti és új betöltött adatokban egyeznek a kártyaazonosságok, a sorrend, ellenőrzőkérdés, párbeszéd, olvasás, fogalmazás és minimum, illetve az A2 leckék. Új hangfelvétel nem készült; nem független anyanyelvi lektorálás. A böngészős teszt külön fut.

## 2026-12-21 – 37–42. A1-lecke: egészségügyi kommunikáció és ismétlés

Alap: `0d7dd212e59ac34949a7c06ee592afb13695621a`. A ténylegesen betöltött 74 kártyát (60 kötelező és 14 opcionális), nyelvtant, ellenőrzőkérdést, párbeszédet, olvasást és fogalmazást tekintettük át. A jól működő példákat megőriztük.

- 37.: birtokos személyjelek, kéz/kezem, száj/szám, első és második személy; elütő előtanító mondat összhangba hozása a szókártyával.
- 38.: a tünetet megnevező főnév és a természetes magyar tünetleíró szerkezet kapcsolata (szédülés/szédülök, torokfájás/fáj a torkom); tagadás és időtartam.
- 39.: rendelőben/rendelőbe/orvoshoz, udvarias kérés, természetes orosz fordítás, időpontkérés.
- 40.: gyógyszertári vásárlási kérdések, tárgyrag, kell + főnévi igenév; az előtanítás és a kártyák összhangja. Nem tanítunk adagolást vagy diagnózist.
- 41.: szókincs ismétlése esetragokkal, hely- és iránykérdésekkel.
- 42.: határozott és határozatlan ragozás rövid kontextusban, hely/irány/kiindulópont, birtoklás, kívánság/jövő.

Hét célzott példamondat-pár és hat nyelvtani táblázat változott. A 46 leckés audit sikeres; az eredeti és új betöltött adatokban egyeznek a kártyaazonosságok, a sorrend, ellenőrzőkérdés, párbeszéd, olvasás, fogalmazás és minimum, illetve az A2 leckék. Új hangfelvétel nem készült; nem független anyanyelvi lektorálás. A böngészős teszt külön fut.

## 2026-12-21 – 43–46. A1-lecke: hangos ismétlés, napi rutin, segítségkérés, önálló bemutatkozás

Alap: `b1c866b8bfe6add243399d45059ba71a71b4cb5b`. A négy záróleckében 40 kötelező kártyát, nyelvtant, ellenőrzőkérdést, párbeszédet, olvasást és fogalmazást tekintettünk át.

- 43.: rövid hallgatás–ismétlés–visszaellenőrzés, magán- és mássalhangzópárok, szívesen két jelentése; nem állítjuk, hogy a hang megismétlése igazolja a kiejtést.
- 44.: három kártya igazítása az első személyű napirendhez; szótári alak és első személy, hazamegyek/otthon vagyok, után/utána, összefüggő előtanítás.
- 45.: három természetesebb orosz fordítás, tegező és udvarias segítségkérés, nem értem / nem tudom, helyzethez illő javító kifejezések.
- 46.: egy hétvégi tervet kifejező kártya, helyhatározó, birtoklás, számnév utáni egyes szám, nyelvtanulás, jövő idejű terv; a záró fogalmazás célját 6–8 mondattal és hétmondatos modellel, a választható fiktív személyt, valamint a változatlan ötmondatos automatikus formai minimumot egyértelműsítettük.

7 célzott példamondat-pár és négy nyelvtani táblázat változott. A 46 leckés audit sikeres; az eredeti és új betöltött adatokban egyeznek a kártyaazonosságok, a sorrend, ellenőrzőkérdés, párbeszéd, olvasás, minimum és az A2 leckék. A 46. lecke fogalmazási instrukciója és példája az egyetlen szándékosan módosított fogalmazás. A böngészős teszt külön fut.

Az A1 első, részletes pedagógiai átnézése 46/46 leckével lezárult. Eddig 205 célzott példamondat-pár változott a részletes etapokban. Ez nem igazolja a KER-szintet, a teljes hangfedettséget vagy a független orosz nyelvi lektorálást. Következő: a hanganyagok leltára és prioritási sorrendje, felesleges ElevenLabs-költés nélkül; később meghallgatás, lektorálás, valós próbatanulók és kiadási tesztek.
