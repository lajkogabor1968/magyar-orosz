# A2 kontextus és kiadási tesztek — 2026. december 21.

Kiindulás: main 0d7dd212e59ac34949a7c06ee592afb13695621a. A 50867469244 számú release futás naplójában 28 hibás ellenőrzés jelent meg. A tesztkörnyezetből hiányzott a refaktorált szókártya-renderelő courses változója, a böngészős DOM és esemény egyes részei; a kezdőfelületen a menü új panelekre került (a korábbi landingExtras-útvonal már nem megfelelő). A befejezési képernyő már az előző lecke eredményét rögzítő snapshotból számol.

## A2 változtatások
- 46/46 lecke témájához egy új, eredeti magyar mondat, természetes orosz megfelelő és rövid orosz szó-/nyelvtani magyarázat. Aktív előhívás: az orosz feladat után a magyar mintát csak a tanuló nyitja meg.
- 16 orosz nyelvtani fejezetcím és két nyelvtani visszajelzés kiegészítése.
- A meglévő szókártyák, leckék sorrendje, pontozása, mentett azonosítók és kötelező vizsgák nem változnak. Az új kifejezés önellenőrző, nem ad pontot. Új hangfelvétel nem készült.
- A1/A2 átmenetek (45-45) szerkezeti ellenőrzése sikeres.
- A 43 bővített A2 lecke meglévő kártyái: 258; olvasmánysorok: 330; párbeszédmondatok: 250. Ez nem CEFR-minősítés. A szótár 1200 elemének teljes nyelvi lektorálása, olvasás-/hallás-/beszéd-/írásgyakorlatok egyenkénti auditja, élő hang és valódi tanulói próbák továbbra is szükségesek.

## Ellenőrzések
Helyben Node 24 alatt sikeres: audit-a1-release, audit-a1-rendered-vocabulary, verify-a1-card-meaning, verify-a1-guided-extension, verify-a1-units 13–16/17–20/21–24/25–28, verify-a1-card-chunks, verify-a1-teach-before-test, verify-a1-load-guide, verify-clean-interface, verify-a2-complete-path, verify-a2-context-phrases és a1-quality-audit.cjs (15 külön parancs). A régi 28 leckés audit nem a teljes A1-t fedi; a teljes A1 release audit külön fut.

A böngészőtesztek az új route, review, practice, dictionary, settings panelek tényleges felhasználói navigációját követik (mobilon az Egyéb/Ещё menüvel). Ezek teljes futása még nem igazolt. Nem lazítottuk a nyelvi tartalom vagy pontozás ellenőrzését. A PR teljes CI-futása és a párhuzamos A1-változások integrációja a kiadás előfeltétele.

Integráció: b1c866b8bfe6add243399d45059ba71a71b4cb5b main-változás után az A1-es javításokat megőrizve illesztettük a két közös fájl A2-részét.
