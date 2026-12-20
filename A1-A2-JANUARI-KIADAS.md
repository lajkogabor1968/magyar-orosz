# A1–A2 – közös munkaterv a januári kiadáshoz

Dátum: 2026. december 20. • Cél: 2027. január második felére zárt béta, január végére fizetős web/PWA kiadás, **csak a kiadási feltételek teljesülésekor**.

## Döntések és ellenőrzött kiindulás

- Saját magyar–orosz kurzus; a Headway Elementary és Pre-Intermediate **módszertani minták**, nem másolandó tankönyvek. A magyar nyelv sajátosságai és az orosz anyanyelvű tanulók szükségletei határozzák meg a tananyag sorrendjét.
- A1 és A2 prioritás; B1–B2 új funkcióit egyelőre nem bővítjük.
- Terjesztés: web/PWA, nem Google Play; Paddle előfizetés, tervezetten 2 990 Ft/hó és 24 990 Ft/év. A decemberi Sandbox-vásárlás, aktiválás és lemondás korábbi tesztje sikeres volt; éles tranzakció és jogosultság-ellenőrzés még külön kapu.
- A 2026-12-20-i [GitHub Actions futás](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/50595725732) sikeres a `d113dc4e8e302ed7f06cef189fcf65a58ce7fc81` commiton; 38 böngészős smoke-forgatókönyv teljesült. A1: 46 vezetett lecke, 463 tanított szó/kifejezés, 221/580 szintbeli címszó (38,1%); A2: 46 lecke, 268 szó/kifejezés, 78/1183 címszó (6,6%). A mutató a vezetett leckék címszó-egyezése, nem KER-minősítés. Az A1-audit 0 szerkezeti hibát, 21 felülvizsgálati jelzést talált, 19 leckénél magas új-szószámot.
- Hang: a 2026-12-20-i felhasználói közlés szerint 17 475 ElevenLabs kredit maradt. Ez pillanatnyi adat, új generálás előtt ellenőrizendő. A női hangszabályt megőrizzük; nincs automatikus helyettesítés a szigorú módban. A napló két elavult régi MP3-szövegkulcsot is jelzett. Nem állítjuk, hogy minden hang elkészült vagy meghallgatva ellenőriztük.

## Feladatmegosztás

### Doti-doki – A2 pedagógiai és nyelvi audit (javasolt első feladat)

- [ ] Olvasd végig a 46 A2 lecke tartalmát, leckeazonosítókkal és sorrenddel. Készíts cél–nyelvtan–szókincs–hallás–olvasás–írás–beszéd ellenőrzést. A Pre-Intermediate fokozatosságot vesd össze a magyar A2 célokkal; ne másolj tankönyvi szöveget.
- [ ] Ellenőrizd a magyar példákat, természetes orosz fordítást, a magyarázat és a feladat sorrendjét, egyértelmű kérdéseket, válaszvariánsokat. Javítsd a bizonyított tartalmi hibákat kis, visszakereshető commitokban; tartsd meg a leckeazonosítókat és mentési kulcsokat.
- [ ] A2-es szókincs: külön jelöld a hiányzó, valóban A2-es hétköznapi kifejezéseket és azok tanulási helyét; ne duzzaszd meg mechanikusan a leckéket. Ellenőrizd az A1–A2 előismereti láncot.
- [ ] Az audit és teszteredményeket írd a saját `A2-JANUARI-AUDIT.md` fájlba, a commit SHA-val, teszttel, hátralévő hibákkal. Doti-doki kezdetben az A2-es forrásokra koncentrál; a közös hangmotorhoz, fizetéshez és A1-es forrásokhoz csak egyeztetett változtatással nyúljon.

### ChatGPT – A1, technika és kiadási integráció

- [ ] Az A1 46 lecke pedagógiai auditja; 19 magas szókincsterhelésű lecke felülvizsgálata; az Elementary jellegű fokozatos tanítás, célzott ismétlés és helyes válaszok biztosítása.
- [ ] A1–A2 hanghiányok pontos leltára, a ténylegesen hiányzó és hibás felvételek rangsorolása. Először a kezdő szavak, kötelező párbeszédek, hallásértési feladatok és az „anya” halk hangja. ElevenLabs-kreditet ne költsünk duplikátumra; előbb költségbecslés, utána kis adag, ellenőrzés, tartós fájl és pontos manifest.
- [ ] Mobil- és asztali böngésző, PWA, mentés/visszaállítás, navigáció, hanghiba, pontozás, mikrofon, hozzáférhetőség. A szintzárás nem jelent automatikus kiejtésminősítést.
- [ ] Paddle és Supabase: éles checkout előtti biztonsági kapuk, jogosultságok, visszajelzések, lemondás, webhook és a teszt/éles környezet szétválasztása. Ne tegyél titkos kulcsot GitHubba; ne indíts éles tranzakciót külön tulajdonosi jóváhagyás nélkül.
- [ ] A magyar tanári és orosz anyanyelvi lektorálás, valós próbatanulók, valamint teljes kiadási teszt koordinálása.

## Együttműködési szabályok

1. Minden munkamenet elején olvasd el ezt a fájlt, a legfrissebb main commitot és a másik auditnaplóját, ha már létezik. Ne dolgozz elavult fájlverzióból. Ne írj felül friss javítást.
2. Kis, elkülönített változtatás; lehetőleg külön ág, pull request és teszt. Közös fájloknál előzetes egyeztetés. Az A1/A2 leckék azonosítóját és a tanulói mentéseket ne módosítsd migráció nélkül.
3. Minden javításhoz rögzíts hibát, változtatást, ellenőrzést és eredményt. A meglévő teszt áthangolása nem pótolja a hibajavítást. Ha teszt nem futott, ezt egyértelműen jelöld.
4. A kiadási dokumentumokban a historikus 28/3 lecke adatokat ne tekintsd aktuális összállapotnak; az aktuális tesztlefedettséget mérd.
5. A teljesülés jelölése csak igazolt eredményre vonatkozik. A párhuzamos munkák összefésülése után az összes audit, verify és böngészős teszt fusson.

## Kiadási kapuk

- 0 ismert kritikus technikai, nyelvi, pontozási vagy adatvesztési hiba; 46+46 lecke teljes tartalmi ellenőrzése.
- Kétnyelvű utasítások, érthető visszajelzés, előzetes tanítás, helyes válaszok, tananyaghoz illő szókincs és nyelvi progresszió.
- Kötelező hallásértések működő, szöveghű, meghallgatva is megfelelő hanggal; hibás lejátszás nem adhat pontot.
- Független orosz nyelvi lektorálás és 6–10 valós próbatanuló visszajelzése, valódi Android és asztali próba.
- Biztonságos éles előfizetés és lemondás, jogosultság-visszaállítás, adatkezelési és ügyféltájékoztatási feltételek; tulajdonosi jóváhagyás a fizetős rajthoz.

## Céldátumok (becslés, nem garancia)

December 20–27: audit és tartalmi javítás; december 28. – január 5.: hang és fordítás; január 6–15.: integráció és teszt; január második fele: béta és lektorálás, javítás. Január vége: csak a kapuk teljesülése után élesítés.

