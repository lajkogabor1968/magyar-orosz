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

## 2026-12-22 – első Noémi hangpróba és az „anya” jelszintjének javítása

Alap: `0e5656f6d66dc26ace7fc242f894f1c928189748`. Az előző munkamenetben az eredeti hangkatalógusban beazonosított Noémi hanggal, eleven_flash_v2_5 modellel két változat készült az A2 1. lecke önálló hallásértési mondatához: „Holnap délután háromkor találkozunk a könyvtár előtt.” A szolgáltató mindkét változatot befejezettnek jelezte; a szóidőzítések a hét szót a megfelelő sorrendben tartalmazzák. A két változat jelentett költsége összesen **52,9947 kredit**. A második munkamenetben nem indítottunk további fizetős generálást. Ez a közvetlenül készült két próba költsége, nem a régebbi GitHub Actions-kreditnapló része.

A nyers első változat átlaga -37,5 dBFS, csúcsa -20,4 dBFS; a másodiké -36,7/-18,1 dBFS. Az elsőt választottuk a tágabb csúcstartalék miatt; kíméletes erősítés és csúcskorlát után -21,0 dBFS átlag, -3,9 dBFS csúcs, 3,422 s. MP3 dekódolási vizsgálat hibamentes. Fájl: `audio/elevenlabs/1acf63420e0c66682840fe699a7553d4.mp3`. Az első önálló A2 hallásértési szöveghez pontos női manifestkulcs került; a leltár most 1/46 pontos kulcsot, 45 hiányzót mutat.

A kisbetűs anya felvételnél a meglévő MP3 dinamika-korrekciója -25,9-ről -21,1 dBFS-re emelte az átlagot (+4,8 dB), a csúcs -2,9 dBFS, az időtartam változatlan (0,653 s). Az apa referencia -20,3 dBFS átlag; a különbség 0,8 dB. A korábbi Anya. és Anya! változatok szintje -17,5 és -17,1 dBFS, ezért azokhoz nem nyúltunk. Új fájl: `audio/elevenlabs/43c3b6ca2f320fe2213b95c1d0db2660.mp3`; az eredeti MP3 megmaradt. Nem állítjuk, hogy a hangképzés problémája kizárólag hangerő volt, a hallgatási próba és a független minőségellenőrzés még szükséges.

A manifest női-hang szabálya, összefűzött párbeszédei és többi kulcsa változatlan. Az index és a családos YouTube-átirat a friss manifest-verziót tölti. A helyi leltár sikeresen futott, a két új MP3 fájl dekódolható. A böngészős teszt külön fut; az A2 tananyaghoz nem nyúltunk.

## 2026-12-22 – A2 önálló hallásértés, 2–7. lecke

Alap: `e577230e6f0848c875dff623c504e1c694259b3f`. Hat új szöveg, Noémi / eleven_flash_v2_5, két változat szövegenként. Mind a 12 szolgáltatói szóidőzítés teljes szövegegyezést mutatott. A választás a nyers átlaghoz viszonyított kisebb csúcs alapján történt. A fájlok erősítést, csúcskorlátot és MP3-dekódolási vizsgálatot kaptak. A közvetlenül generált 12 felvétel szolgáltatói költsége összesen **367,9632 kredit** (nem a régi GitHub-keretnapló része).

| Lecke | Szöveg | Átlag / csúcs (dBFS) | Idő (s) | Fájl |
| --- | --- | --- | --- | --- |
| core-2 | Az új lakásunk a harmadik emeleten van. Sajnos nincs lift. | -21.4 / -2.7 | 3.762 | `audio/elevenlabs/3abe075eaaf34653b9a294a4020c6872.mp3` |
| core-3 | Tegnap délelőtt dolgoztam, este pedig a barátommal sétáltam. | -21.4 / -2.4 | 3.997 | `audio/elevenlabs/9beb2a54b3065e6798b4ce1fa527ecba.mp3` |
| parcel | A csomag átvételéhez hozza magával az igazolványát és a kódot! | -21.4 / -4.1 | 4.127 | `audio/elevenlabs/fa3ca76048aee6deb5230a6c94816581.mp3` |
| appointment | A keddi időpont nem jó nekem. Szerdán kettőtől négyig ráérek. | -21.5 / -2.8 | 4.911 | `audio/elevenlabs/fae675ce2fe395d6830297c620952a24.mp3` |
| market | A piros alma édesebb, de a zöld alma kétszáz forinttal olcsóbb kilónként. | -21.5 / -2.8 | 5.512 | `audio/elevenlabs/e249d9f8ee6cfb0e52b45e9b73aec307.mp3` |
| train | A vonat tíz percet késik. Kecskeméten át kell szállni. | -21.4 / -3.2 | 3.997 | `audio/elevenlabs/853cbcb9c3719e62b6c946f5b4a2432c.mp3` |

Csak a hat új pontos női kulcs került hozzáadásra; a meglévő kulcsok, hangfájlok és szövegek változatlanok. Az A2 önálló hallásértés lefedettsége 7/46, 39 hiányzó. A böngészős teszt külön kapu; a természetesség és a valós eszközön való hangminőség független meghallgatása még szükséges.


## 2026-12-29 – A2 önálló hallásértés, 8–13. lecke

Alap: `097c1e2074066393be74dc2a3eff24a7a843ce2e` (#56 integrációs ág). A friss manifest és a 46 feladatszöveg pontos egyezése alapján a hat felvétel hiányzott. Noémi / eleven_flash_v2_5, két változat szövegenként; mind a 12 szóidőzítése szöveghű. A kiválasztott hat fájl hangerő-korrekciót, csúcskorlátot, MP3-dekódolási vizsgálatot és Git-blob SHA egyezésvizsgálatot kapott. Szolgáltató által jelentett költség: **420.9579 kredit**; aktuális egyenleg nem volt közvetlenül lekérdezhető, a felhasználó utolsó közlése 16 343 kredit.

| Lecke | Szöveg | Átlag / csúcs (dBFS) | Idő (s) | MP3 |
|---|---|---|---|---|
| 8 (repair) | Azért telefonálok, mert csöpög a csap. Este hat után otthon leszek. | -21.7 / -2.7 | 4.441 | `audio/elevenlabs/392f93675017f46eec355ad8fbe1a72c.mp3` |
| 9 (invitation) | Szombaton este vacsorát szervezünk. Ha ráérsz, hozz egy kis süteményt! | -21.6 / -3.2 | 4.833 | `audio/elevenlabs/b73ad5009e87ade82e3cb2204f2219ea.mp3` |
| 10 (lost) | Tegnap elveszítettem a fekete táskámat. Két külső zseb van rajta. | -21.6 / -3.2 | 4.676 | `audio/elevenlabs/248c4cf00a08003d86356d5d2633c90f.mp3` |
| 11 (pharmacy) | Kérem, olvassa el a dobozon lévő utasítást! Ha kérdése van, kérdezze meg a gyógyszerészt! | -21.5 / -3.2 | 6.034 | `audio/elevenlabs/6fbd7181940784d13a8c1af96829f416.mp3` |
| 12 (clothes) | Ez a kabát túl szűk. Egy számmal nagyobb méretet szeretnék felpróbálni. | -22.2 / -2.9 | 5.042 | `audio/elevenlabs/0cc0d8e2411bd66d7282fde591906d31.mp3` |
| 13 (workhelp) | Tudnál segíteni a feladatban? Nem értem az utolsó mondatot. | -21.5 / -3.8 | 3.840 | `audio/elevenlabs/0f176efc49a1a2e81146d6c36459f717.mp3` |

A manifest pontos női kulcsai 7-ről 13-ra nőttek a 46 A2 önálló hallásértésben; 33 hiány maradt. Minden korábbi kulcs, track, hangszöveg és női-hang szabály változatlan. Az index hangmanifest cache-verziója frissült. A természetesség, a kiejtés és a valódi Android lejátszás független meghallgatása még szükséges; a teljes böngészős CI külön kapu. A #56 nem éles kiadás.
