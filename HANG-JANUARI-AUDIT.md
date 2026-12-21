# Januári hanganyag-leltár – A1/A2

2026-12-21. Alap: `77340f57e7ed86aca16788e9c1f671f461e0b750`. Felhasználói közlés: kb. 17 000 ElevenLabs-kredit maradt. Ebben a munkamenetben **0 kredit** felhasználása.

## Módszer és korlátok

A ténylegesen betöltött 46+46 vezetett lecke adattábláit, az ott megszólaltatott szavakat, példákat, előtanító kifejezéseket, feldarabolt párbeszéd- és olvasásmondatokat, a kezdő kifejezéseket és betűket, az A1 hallásértési segítségmondatait és a 46 A2 önálló hallásértési szöveget vetettük össze az ElevenLabs manifesttel. Pontos NFC/whitespace normalizálás a speech.js logikája szerint; írásjelet, kis-/nagybetűt és ékezetet nem cserélünk automatikusan. Egy szöveget csak egyszer kell felvenni; kategóriák között van átfedés. A különálló játékok, szótárak, B1/B2, videóoldalak és speciális szerepjátékok nem részei ennek a leltárnak.

Újrafuttatás a repó gyökeréből:

`node tools/audio-release-inventory.mjs --manifest-only > audio-inventory.json`

Teljes klónban elhagyható a --manifest-only: a script a hivatkozott fájlok létezését és nem nulla méretét is ellenőrzi. Ez még nem akusztikai vagy tartalmi lektorálás. A mostani futás manifestalapú; a 3 konkrét, alább mért MP3-at ténylegesen letöltöttük a rögzített commitból. A 814 pontos női hangkulcs nem egyenlő 814 meghallgatott felvétellel.

## Eredmény

| Szövegek | Egyedi | Pontos női manifestkulcs | Hiányzik |
|---|---:|---:|---:|
| A1 | 1955 | 555 | 1400 |
| A2 | 1275 | 326 | 949 |
| A1+A2 deduplikálva | 3119 | 814 | 2305 |

A 2305 hiányzó egyedi szöveg összesen **45 268 karakter**; 26-nál van eltérő kisbetűs/írásjeles közeli manifestkulcs, amelyet nem szabad ellenőrzés nélkül újrafelhasználni. Globális manifest: 7258 női, 184 férfi kulcs és 19 összefűzött track. A sok globális felvétel önmagában nem jelent teljes A1/A2 lefedettséget.

| Kiemelt kategóriák | Pontos női kulcs / egyedi |
|---|---:|
| A1 párbeszéd | 181 / 181 |
| A1 olvasás | 190 / 190 |
| A1 kötelező szavak | 102 / 334 |
| A1 kötelező példák | 100 / 431 |
| A1 hallásértési segítségmondatok | 56 / 57 |
| A2 párbeszéd | 60 / 269 |
| A2 kötelező szavak | 95 / 274 |
| A2 önálló hallásértési szövegek | 0 / 46 |

Az A1 külön hallásértési modulja 28 teljes szöveghez örökölt tanári/Piper útvonalat használ közvetlenül; mind a 28 rendelkezik útvonal-bejegyzéssel, de egyik teljes szöveghez sincs pontos női ElevenLabs kulcs. A 28 teljes szöveg összesen 2657 karakter. A fájlok fizikailag létezését, hangidentitást, minőséget és kérdés–hang egyezést külön kell ellenőrizni; a modul későbbi hangváltása kódváltozást és tesztet igényel. Nem állítjuk, hogy a 28 hang rossz vagy hogy férfi mindegyik.

## Első, költségkímélő csomag

A script firstBatch mezője az egyedi, rangsorolt, ténylegesen hiányzó szövegeket is felsorolja. Az alábbi számok karakterek, **nem garantált kreditek**; a kiválasztott ElevenLabs-modell díjazását és a tényleges egyenleget új generálás előtt ellenőrizni kell. Az első csomag az aktuális A2-audit után újrafuttatandó, hogy az átírt szövegre ne költsünk kétszer.

| Sorrend | Tétel | Új felvétel | Karakter |
|---|---|---:|---:|
| 1 | A2 önálló hallásértések + 1 A1 segítségmondat | 47 | 3203 |
| 2 | A1 kezdő kifejezések és betűk | 41 | 93 |
| 3 | A1 kötelező szavak | 232 | 1578 |
| 4 | A2 kötelező szavak (átfedés levonva) | 163 | 1216 |
| 5 | A2 párbeszédek | 209 | 5441 |
| | Összesen | 692 | 11531 |

A 28 örökölt A1 teljes szöveg esetleges újrafelvételével együtt 14 188 karakter (plusz az anya újrafelvétele és ellenőrzés). Névleges 1 kredit/karakter feltételezéssel kb. 2812 kredit maradna, de ez csak tervezési forgatókönyv; újrapróbálkozáshoz és minőségi javításhoz tartalék szükséges. A hiányzó példák és opcionális anyagok későbbi csomagba kerülnek. A gyártás előtt kis próbaadag, meghallgatás, tartós fájl és pontos manifest, majd fokozatos bővítés.

## „anya” – konkrét hangerőmérés

A felhasználó által jelzett halk felvételt és két összehasonlító fájlt letöltöttük az alapcommitból. FFmpeg volumedetect, a teljes MP3 átlag- és csúcsszintje:

| Szöveg | Átlag dBFS | Csúcs dBFS | Időtartam |
|---|---:|---:|---:|
| anya | -25,9 | -3,0 | 0,653 s |
| apa | -20,3 | -2,9 | 0,653 s |
| anyukám | -21,2 | -5,1 | 0,862 s |

Az anya átlagosan 5,6 dB-lel halkabb az apa mintánál, a csúcsszint viszont hasonló. Ez indokolja a külön kezelését; egyszerű +5,6 dB erősítés levágná a csúcsokat. Fájljel: `audio/elevenlabs/1c06e9f5ff85832fd1922f2ed7468168.mp3`. Meghallgatás és kíméletes dinamika-korrekció vagy új felvétel szükséges; a mért hangerő nem bizonyítja önmagában a suttogó hangképzést. Egyelőre nem cseréltük a felvételt.

## A2-pedagógiai egyeztetési pont

A betöltött A2 18. lecke (doctor, У врача) 9 magyar párbeszédreplikához csupán 4, cím alapján elért orosz fordítást ad. Az A1 39. lecke ugyanezt az orosz címet használja; a cím alapú kulcs ütközésének gyanúja miatt a párbeszéd sorait és fordításait javító Doti-doki/A2 ág ellenőrzése szükséges. Nem módosítottuk az A2-forrást és nem generálunk végleges hangot az érintett párbeszédhez a javítás előtt.

A script futott és a fenti számokat adta; a tényleges klón fájlellenőrzése és böngészős teszt külön kapu. A felvételek tartalmi lektorálása, megértési feladatok és valós Android lejátszás még hátravan.
