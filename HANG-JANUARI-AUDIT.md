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


## 2026-12-29 – A2 önálló hallásértés, 14–46. lecke: teljes hangfájl-lefedettség

Alap: `bce69b0019a243f5322ed2dbccec84dbd92133ff` (#56, még nem éles kiadás). A friss manifest és a 46 tényleges hallásértési feladat szövegének pontos egyezése alapján 33 hiányzó tételre indult generálás, Noémi / eleven_flash_v2_5, két változat/szöveg. Mind a 66 generált felvételhez tartozó szolgáltatói szóidőzítés pontosan a feladatszöveget adta; mind a 66 forrás letöltve és dekódolva. A 33 kiválasztott felvétel hangerő-korrekciója, csúcskorlátja, MP3-dekódolása és Git-blob SHA egyezésvizsgálata sikerült. Költség: **2345.7654 kredit** (szolgáltatói adat, a mai előző 420,9579 kreditet nem tartalmazza). A teljes mai A2 8–46. csomag költsége 2766.7233 kredit. Az aktuális fiókegyenleg nincs közvetlenül ellenőrizve.

| Lecke | Szöveg | Átlag / csúcs (dBFS) | Idő (s) | MP3 |
|---|---|---|---|---|
| 14 (new-colleague) | Péter vagyok, hétfőn kezdtem itt dolgozni. Korábban egy étteremben dolgoztam. | -21.4 / -3.5 | 5.669 | `audio/elevenlabs/b4b451c1858c8e8aff1c52cbd72ca792.mp3` |
| 15 (weekday) | Reggel hétkor kelek, nyolctól négyig dolgozom. Este magyarul tanulok. | -21.8 / -3.2 | 5.433 | `audio/elevenlabs/9a24595634febcf2449b5a4a1d685d48.mp3` |
| 16 (neighbourhood) | A házunk mellett van egy kis bolt, a gyógyszertár pedig a tér túloldalán található. | -21.8 / -1.7 | 5.433 | `audio/elevenlabs/5ca242b9e3c69d0bebbc85d78e453e52.mp3` |
| 17 (culture-leisure) | A koncert pénteken hétkor kezdődik. A bejáratnál fél hétkor találkozunk. | -21.4 / -4.4 | 5.277 | `audio/elevenlabs/ed09d790ed4cbbbedc03b8d4248b6e90.mp3` |
| 18 (doctor) | Jó napot! Tegnap óta fáj a torkom, ezért szeretnék időpontot kérni. | -21.7 / -3.4 | 4.310 | `audio/elevenlabs/d215db9f975e4596e05d7231e66ed10e.mp3` |
| 19 (emotions) | Reggel féltem a vizsgától, de most örülök, mert sikerült. | -21.5 / -3.5 | 3.474 | `audio/elevenlabs/8932dcb4148acc3359b4c3107bcd66d1.mp3` |
| 20 (technology) | Nyisd meg a beállításokat, válaszd ki a hálózatot, és írd be a jelszót! | -21.5 / -3.5 | 4.963 | `audio/elevenlabs/96dca3a9563b7e7eb526dc7d958f82cd.mp3` |
| 21 (wishes) | Ha lenne egy hónap szabadságom, elutaznék a tengerhez, és megtanulnék úszni. | -21.5 / -3.5 | 5.042 | `audio/elevenlabs/32d16fb1a6e52338d25a9098f4ce09ff.mp3` |
| 22 (lost-past) | Tegnap a buszon felejtettem az esernyőmet. Ma visszakaptam a végállomáson. | -21.9 / -2.6 | 5.460 | `audio/elevenlabs/4c313be37b091743c2aac09d9a8eefd9.mp3` |
| 23 (market-quantity) | Kérek fél kiló sajtot és három kiflit. Kártyával fizetek. | -21.5 / -3.3 | 3.944 | `audio/elevenlabs/b63cf7eab4f0df9f0bf8ffc08ccc22ef.mp3` |
| 24 (weekend-future) | Szombaton kirándulni fogunk. Ha esik az eső, inkább otthon társasjátékozunk. | -21.6 / -3.5 | 6.583 | `audio/elevenlabs/f57519bca7fc917b2fee5a6f9c252d00.mp3` |
| 25 (travel-personal) | Pécsre utazunk, de előtte át kell szállnunk. Húsz percünk lesz a csatlakozásig. | -21.5 / -3.5 | 5.799 | `audio/elevenlabs/9b81b9556a343f6ae9f9c1d17712447b.mp3` |
| 26 (professions-role) | Öt évig szakácsként dolgoztam. Most olyan állást keresek, ahol délelőttös műszak van. | -21.4 / -2.7 | 5.669 | `audio/elevenlabs/b233aec932d05623d6ad4b92ad26e738.mp3` |
| 27 (family-possessive) | Vasárnap a testvéreim és a barátaim is eljönnek hozzám ebédre. | -21.4 / -3.5 | 4.023 | `audio/elevenlabs/07518af206eb4c29ada03ce047b99e42.mp3` |
| 28 (memorable-day) | Reggel elindultunk, de délben visszafordultunk, mert elromlott a biciklim. | -21.5 / -2.8 | 4.833 | `audio/elevenlabs/cfc9d7c969a45f780b33fb2ce47a6e7e.mp3` |
| 29 (restaurant-order) | Kérem a halat rizzsel! Desszertet most nem kérek, csak egy kávét. | -22.0 / -2.9 | 4.310 | `audio/elevenlabs/b4c9c96b88681a0473a54e1fbc360cbb.mp3` |
| 30 (city-village) | A faluban olcsóbb a lakhatás, viszont a városban több a munkalehetőség. | -21.5 / -3.6 | 5.251 | `audio/elevenlabs/858b71c334b823b73e9bb34f3f120926.mp3` |
| 31 (clothing-description) | A kék cipők kényelmesebbek, de a feketék olcsóbbak. | -21.5 / -3.9 | 3.657 | `audio/elevenlabs/f922ca7db17aaccd38d626b7a09a2c29.mp3` |
| 32 (hotel-planning) | Két éjszakára foglaltunk szobát. A reggeli benne van az árban, a parkolásért külön fizetünk. | -21.6 / -3.1 | 6.531 | `audio/elevenlabs/da6b93ff34333de871d48c1006e9ea69.mp3` |
| 33 (unexpected-meeting) | Öt évvel ezelőtt találkoztunk utoljára. Ő fél éve költözött Magyarországra. | -21.5 / -3.5 | 5.695 | `audio/elevenlabs/23a8d6aee4466456fbd351bd271530e0.mp3` |
| 34 (life-experience) | Már jártam Szegeden és Pécsen, de Győrben még soha nem voltam. | -21.4 / -4.4 | 3.944 | `audio/elevenlabs/a1d06d3b0cbd65e275afd9b805972d51.mp3` |
| 35 (library) | A könyvet két hétre kölcsönöztem ki. Jövő pénteken már visszaviszem. | -21.5 / -4.5 | 4.545 | `audio/elevenlabs/f1d744ec2c2e0a8b44ba5b9169285e2a.mp3` |
| 36 (weather-change) | Az erős szél miatt elmarad a szabadtéri koncert. Helyette a művelődési házban lesz program. | -21.6 / -2.9 | 6.766 | `audio/elevenlabs/add2eed711adf532476b9dffae0a102b.mp3` |
| 37 (moving-home) | A szekrényt a falhoz toljuk, a fotelt pedig az ablak mellé tesszük. | -21.4 / -4.1 | 4.833 | `audio/elevenlabs/80d50f4eab8e9170c4f875a55ce5baad.mp3` |
| 38 (course-enrolment) | Az esti magyarórák hétfőn és csütörtökön hatkor kezdődnek. | -21.9 / -3.3 | 3.762 | `audio/elevenlabs/ec8557c355f70484066887861dc86422.mp3` |
| 39 (gift) | A húgom születésnapjára könyvet vettem, anyukámnak pedig virágot. | -21.7 / -3.5 | 4.206 | `audio/elevenlabs/c4a9022a0929764a90da7e6dce5955a4.mp3` |
| 40 (sports) | Tudok úszni, de ma nem mehetek az uszodába, mert zárva van. | -21.8 / -3.5 | 3.527 | `audio/elevenlabs/fcdf5a0cff36c80bf963fdd17d1c9bcc.mp3` |
| 41 (directions) | Menjen egyenesen a bankig, majd forduljon jobbra! A posta a bank mellett van. | -21.5 / -3.6 | 5.460 | `audio/elevenlabs/9795d9c98452ac031c2187322f941d65.mp3` |
| 42 (phone-message) | Anna azt üzente, hogy később érkezik. Kérte, hogy négykor hívjam vissza. | -21.7 / -3.5 | 4.676 | `audio/elevenlabs/8f8bb4e42efd8a2fd399cc4935e8f2af.mp3` |
| 43 (rules) | A teremben szabad fényképezni, de vakut használni tilos. Enni csak az előtérben lehet. | -21.6 / -3.0 | 5.851 | `audio/elevenlabs/063f80f9aec4b750345794b6a1c27291.mp3` |
| 44 (shopping-online) | A csomag még nem érkezett meg. Az értesítés szerint holnap átvehetem. | -21.8 / -2.9 | 5.433 | `audio/elevenlabs/6e2658114df19feb914dc6ae4ceda201.mp3` |
| 45 (help-neighbour) | A szomszédom kölcsönadta a létráját. Este visszaviszem neki. | -21.8 / -2.7 | 4.180 | `audio/elevenlabs/12f72343da2cc3b0d49fad0276ad037d.mp3` |
| 46 (a2-recap) | Tegnap megvettem a jegyet, holnap Pécsre utazom. Ha jó idő lesz, sokat sétálok. | -21.4 / -4.4 | 6.087 | `audio/elevenlabs/b38e9b0cd1d946011f00992cb884250f.mp3` |

Az A2 önálló hallásértéseknél a pontos női hangkulcsok száma **46/46**; a régi kulcsok, trackek és a női-only szabály változatlan. Az index cache-verziója frissült. Ez a konkrét kategória technikai fájl-lefedettsége, nem az összes A1/A2 hanganyag teljessége, és nem akusztikai lektorálás. A természetesség, a kiejtés és a valódi Android lejátszás ellenőrzése, valamint a teljes CI még szükséges. A következő ütemben A1 kezdő kifejezések és kötelező szavak prioritása, majd A2 kötelező szókincs és párbeszéd.


## 2026-12-29 – A1 első 12 lecke kötelező szókincse, bevezető és hallásértési jelzések

Alap: `49af7f818992a9b0664600931784da1e1549d061` (#56, nem éles kiadás). 37 hiányzó kötelező szó (8–12. lecke), 2 bevezető kifejezés és 1 hallásértési segítségmondat. 36 új MP3 (Noémi, eleven_flash_v2_5, két változat/szöveg), 4 meglévő azonos szóhang újrahasznosítva. 72 szolgáltatói szóidőzítés megfelelt a szövegnek; 70 forrás dekódolási vizsgálata sikerült, két változatot elvetettünk, mind a 36 kiválasztott felvétel dekódolható. Hangerő-ellenőrzés, MP3 és Git blob SHA egyezés sikeres. Költség: **274.9727 kredit** (szolgáltatói adat, aktuális egyenleg nincs ellenőrizve). A régi manifest-kulcsok és trackek változatlanok, a cache-verzió frissült.

| Szöveg | Átlag / csúcs (dBFS) | Idő (s) | MP3 |
|---|---|---|---|
| Magyarul tanul. | -21.4 / -5.4 | 1.384 | `audio/elevenlabs/dab24f1bb928ae8e4bc29a8a9cfb780c.mp3` |
| Elnézést, nem értem. | -21.5 / -7 | 1.332 | `audio/elevenlabs/1fa84c0491f0805478dc826aed4dee61.mp3` |
| Kérem, mondja lassabban! | -21.4 / -3.5 | 1.698 | `audio/elevenlabs/b952efc0e50fe28df95a2f517d250677.mp3` |
| osztály | -21.5 / -7.4 | 0.784 | `audio/elevenlabs/d5f8b908ea59517ae485c7eae896ddbc.mp3` |
| budapesti | -21.4 / -5.1 | 1.019 | `audio/elevenlabs/e50b3de7c55a2d911a7efde8ce0d4520.mp3` |
| cím | -21.5 / -4 | 0.549 | `audio/elevenlabs/456f6cebf7d12395a437034b848d852b.mp3` |
| diák | -21.4 / -5.6 | 0.731 | `audio/elevenlabs/56ea8424ec87a541c64683ae12a0340e.mp3` |
| hív | -21.5 / -6.8 | 0.731 | `audio/elevenlabs/635e82ed5a3365361b4818286760f3de.mp3` |
| tanár | -21.4 / -5.4 | 0.679 | `audio/elevenlabs/67d827a8c730938ff9d157c9fdf97f98.mp3` |
| utca | -21.4 / -5.7 | 0.731 | `audio/elevenlabs/c0e2fc4fa3c453b83eae68d7f159715a.mp3` |
| város | -21.5 / -8 | 0.731 | `audio/elevenlabs/a1f8f3faffcf32d99405ae93a69005b6.mp3` |
| francia | -23.8 / -3.6 | 0.784 | `audio/elevenlabs/1792cb5ab88d3c73fd1bf33bacd4d83a.mp3` |
| Franciaország | -21.4 / -3.9 | 1.254 | `audio/elevenlabs/4af8ead2870d4ad581cef899e781d4e9.mp3` |
| Magyarország | -21.4 / -3.9 | 1.149 | `audio/elevenlabs/0ce35b62ac5ef8648db4c1b3b8d8c299.mp3` |
| német | -21.5 / -7.4 | 0.784 | `audio/elevenlabs/4918f4de6be491dd7117a63d4349abd2.mp3` |
| Németország | -21.4 / -4.6 | 1.097 | `audio/elevenlabs/dda727582560e253c8d549dfdd33acd2.mp3` |
| nyelv | -21.5 / -8 | 0.549 | `audio/elevenlabs/d8977d5db752097c68afce0f5262798b.mp3` |
| Olaszország | -21.6 / -3.7 | 1.097 | `audio/elevenlabs/92e61aa898b846658fd3cb6119c0a731.mp3` |
| ország | -21.4 / -3.6 | 0.731 | `audio/elevenlabs/9957be6f344efb59b30ca83ac006d4a7.mp3` |
| egy | -21.5 / -9.3 | 0.549 | `audio/elevenlabs/e898ed20c7c3c7a5cf89d6dac2f0ba75.mp3` |
| három | -21.5 / -9.7 | 0.601 | `audio/elevenlabs/6d18a797060f52990a317a17ec56487c.mp3` |
| hat | -23.1 / -3.3 | 0.496 | `audio/elevenlabs/784cb57fec0af395619567c084fbbc46.mp3` |
| kettő | -21.4 / -4.1 | 0.731 | `audio/elevenlabs/3f07cd15cc0d3eaf1983414ef0fdfaa2.mp3` |
| kilenc | -21.4 / -6.5 | 0.679 | `audio/elevenlabs/c03bd1842430cb1c85ed71560a029a11.mp3` |
| négy | -21.4 / -7.1 | 0.653 | `audio/elevenlabs/78457ea2ffec964dba944f2672fde42f.mp3` |
| öt | -21.5 / -11 | 0.679 | `audio/elevenlabs/2899f52bca82eb7284c914d135dd0d65.mp3` |
| tíz | -21.5 / -4.5 | 0.549 | `audio/elevenlabs/9aa82ac4aa11e4d0146c044cc140a046.mp3` |
| húsz | -21.4 / -8.1 | 0.496 | `audio/elevenlabs/4a6ad13ea7d3433681a6836adf1a77b2.mp3` |
| tizenegy | -21.5 / -5 | 0.836 | `audio/elevenlabs/806acbf3420bdaaffa313a17cd1bd822.mp3` |
| tizenhárom | -21.5 / -4.6 | 1.019 | `audio/elevenlabs/7fd9c14dfa7069abd75b981fd19828d8.mp3` |
| tizenhat | -21.4 / -5.1 | 0.784 | `audio/elevenlabs/85108ae23622fd5002f98f67f9a6996a.mp3` |
| tizenhét | -21.5 / -6.2 | 0.862 | `audio/elevenlabs/283b9d777107f164d7eb32c961d23f28.mp3` |
| tizenkilenc | -21.5 / -3.3 | 1.019 | `audio/elevenlabs/46d7cd8705e57f538ba134bda86d92e7.mp3` |
| tizennégy | -21.4 / -5 | 0.967 | `audio/elevenlabs/a9d1c686f6284caa599b113e481f0a42.mp3` |
| tizenöt | -21.5 / -3.8 | 0.784 | `audio/elevenlabs/ce035f70d55ce302d9e16484d589fc15.mp3` |
| tizennyolc | -21.4 / -4.2 | 1.071 | `audio/elevenlabs/ca06396c3f2e7961b53b8bf5a52397cb.mp3` |

Újragenerálás nélkül hozzárendelt, dekódolással ellenőrzött meglévő hangok:
- angol ← Angol.: `audio/elevenlabs/d5cedf74225e4275bb510b540cf9a9cc.mp3`
- hét ← Hét.: `audio/elevenlabs/79d3c7d3559b3f80c8cf6e00838735c7.mp3`
- nyolc ← Nyolc.: `audio/elevenlabs/d54cb04367775abb711b65c5cc74589a.mp3`
- tizenkettő ← Tizenkettő.: `audio/elevenlabs/a78c0d671b1b4f210ac91b6e5dd363e7.mp3`

A friss manifest-only leltár szerint az első tizenkét A1 lecke kötelező szavai 100%-ban leképezettek; A1 kötelező szókincs összesen 139/334, bevezető 5/5, hallásértési jelzés 57/57, A2 önálló hallásértés 46/46. A1 teljes: 595/1955; A2 teljes: 372/1276; szintek közötti duplikációt kiszűrve 900/3120. A1 ábécé 39 hiányzó betűjét külön fonetikai ellenőrzéssel kell kezelni, a további szókincs és példamondatok még hiányosak. A két kiválasztott változat közötti döntés technikai mutatók alapján történt, a természetesség, kiejtés, Android-lejátszás és teljes CI továbbra is ellenőrzendő.
