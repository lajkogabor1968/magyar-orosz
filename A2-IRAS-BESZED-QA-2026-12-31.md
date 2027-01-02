# A2 önálló írás és beszéd – célzott pedagógiai QA (2026-12-31 06:42)

Kiindulás: #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 `8bc9d514a91ca5d61ec67b9c96271a76feed25bb`, #60 `c802f3ac2803cdf18a0c61e7a465a686961f338c`, #58/#59 változatlan. A 46 kötelező produkciós instrukciót és HU/RU mintákat végigolvastuk; az önkéntes háromlépéses beszéd és a korábbi felidézés megmarad. Helyes, önálló válasz nem egyetlen kötelező mintára korlátozott; automatikus grammatikai vagy beszédértékelés nincs.

## 16 konkrét javítás 15 leckében

11 RU instrukció és 5 RU modellfordítás pontosítása, **0 magyar modell- vagy hangkulcsmódosítás**.

| Lecke | Javított probléma |
|---|---|
| 10 | „На моей два кармана” elliptikus; „На моей сумке два кармана” egyértelmű. |
| 16 | Az idegen járókelőnek felesleges lenne az emelet; új ismerősnek bemutatni lakóhelyet és útbaigazítani életszerű. Magyar emeletszámozás előre jelölve. |
| 18 | Mióta? nem egyszerűen mikor kezdődött; „Как давно вас беспокоят симптомы?” pontosabban jelzi a fennálló időtartamot. |
| 23 | A fizetésnél a minta egy választott módra kérdez rá. Pontosítva: egy mód, a mennyiség után egyes számú főnév, tárgy -t. |
| 27 | Testvéreim és barátaim példák nem egyszerűen -im végű formák. A „мои” és a teljes -eim/-aim alak látható, nem téves általánosítás. |
| 28 | Elállt az eső → „дождь перестал идти”, természetesebb orosz. |
| 31 | A jelzői melléknév nem kap többesjelet, miközben a főnév többes. Bő kabát → „слишком широкое”, nem tágas térre utaló „просторное”. |
| 35 | Könyvtári határidő: „До какого дня я могу оставить книгу у себя?” természetesebb, -ig/-ra kontraszt marad. |
| 36 | A minta jelenbeli szándékot (`szeretnék`) mond, nem befejezett múltbeli tervet. A feladat öt mondatban a tervet, az időjárási okot és alternatívát kéri. |
| 37 | Öt mondatot kér az öt térviszonyhoz. |
| 39 | Öt mondatot kér az öt ajándékvásárlási kommunikációs lépéshez. |
| 40 | A harmadik modell gyakoriságot ad meg; az instrukció most kifejezetten kéri ezt, és az öt külön tartalmi elemet. |
| 41 | Öt mondat a kérdés és útbaigazítás, a meglévő öt minta mellett. |
| 42 | Öt fázisú telefonüzenet, a meglévő ötödik kérés (várják meg Mártát) már kifejezett feladat. Ki kinek telefonál, egyértelmű. |
| 46 | 8–10 cél, a valós strukturális küszöb 8 külön mondat. A feladat ezt közli, nem állít grammatikai/szemantikai értékelést. |

## Ellenőrzések

- `verify-a2-writing-quality.mjs`, baseline `A2_WRITING_QUALITY_BASE` a rögzített `d1e0abeb46d549ccb3f624ded2b60fc52d8ffb38` forrásmásolat: a 16 célzott mezőn kívül teljes VM data deepEqual, az összes magyar szöveg és minta, ID, min, régi szókincs és 111 korábbi felidézési kapcsolat változatlan. Minden módosult prompt optional beszéd/recall farkának pontos azonossága. A 42 kiterjesztett egység min=5, a zárólecke min=8. A régi #27 ellenőrző teszt téves -im elvárása a helyes kontrasztra frissítve.
- 26 további Node regresszió, teljes jelentésaudit változatlan (1200 feloldott sor =1199+1 alias, 942 modell +113 rejtett transzfer =1055, 39 helyzet, 180 külön választás). A #60 további javításait tartalmazó snapshot.
- **34/34 valódi Chromium** 320/820, 15 érintett lecke ×2 +4 A1 kontroll; a korábbi négy recept kombinált runtime `c307fa251e527dbbbb842a0b555c1a75692c5201`, form adapter `38892b1d59f427cc1f83eaad8ca5350554d2723a`, #56 index/manifest. Pontos új instrukció és RU modell, kezdetben rejtett HU/RU, önálló piszkozat, billentyű/egér, nincs vízszintes túlcsordulás, felfedés nem ír mentést. #46 új küszöbpróba: 7/8 elutasítva, 8/8 elfogadva, majd 10 mondat mentése/reload, 2/2; csak a saját íráspiszkozat módosul. Ez nem automatikus nyelvtani értékelés és nem független lektor/tanulópróba.
- Nincs A1/shared/hang módosítás, új hang/kredit vagy élesítés. #56 CI 52573877855 még failure.

**Következő konkrét teendő:** a produkciós instrukciókban 16 kiterjesztett leckénél >700 karakter, négy leckénél >1000 karakter, mert a szükséges feladatra rákerült a háromlépéses beszéd és a későbbi önkéntes felidézés. A felhasználó egy egyszerű, nem kényszerített tanulási utat kér. A2-only SHA-őrzött jelöltben válasszuk szét a kötelező instrukciót és a meglévő önkéntes beszéd/ismétlés blokkokat, lehetőleg alapból zárt, világos orosz címmel ellátott panelszakaszban; **az összes korábbi opcionális prompt szó szerint megmarad**, nem kell új feladat. A1, pont/mentés, min, magyar hangkulcs, másik asszisztens munkája változatlan. Friss integráció, teljes CI/lektor/pilot továbbra nyitott.
