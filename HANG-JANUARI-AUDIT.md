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


## 2026-12-29 – A1 kötelező szókincs 333/334

Alap: `25b3f03061182fbf4bfc472847c02b44f0bbe59e` (#56, nem éles kiadás). A friss leltárban 195 hiányzó kötelező A1-szó szerepelt. Nyolc meglévő, azonos szóalakú női hangfájl dekódolás után újrahasznosítva; a kérdő hangsúlyú Magas? változatot nem használtuk a magas szónál. 187 szót 24 rövid, mondatvégi írásjellel elválasztott csomagban generáltunk (Noémi, eleven_flash_v2_5, két változat csomagonként; összesen 48 eredeti felvétel). Szóidőzítések és a határmenti jelcsend alapján 186 egyedi kártyahang szétválasztása, hangerő-normalizálása, csúcskorlátozása, MP3-dekódolása és Git blob SHA ellenőrzése sikerült. 20 halkabb vagy határérték közeli szót ugyanazon forrásokból korrigáltunk, új generálás nélkül. A **busszal** szót a két változaton nem lehetett megbízható csendes szóhatárral leválasztani; nem került be a manifestbe. Költség: **1615.8384 kredit** (szolgáltatói adat, aktuális számlaegyenleg nincs ellenőrizve). A meglévő manifest-kulcsok és trackek változatlanok, a cache-verzió frissült.

A friss manifest-only leltár: A1 core-word **333/334** (99.7%, 1 hiány); A2 core-word **111/274** (16 közös szót is pótoltunk), A2 önálló hallásértés **46/46**. A1 teljes 789/1955; A2 teljes 388/1276; szintközi duplikációt kiszűrve 1094/3120. A 186 új MP3 technikai értékei: átlag -23.9 és -21.4 dBFS között, csúcs -10.5 és -1.3 dBFS között. A kiejtést és természetességet független meghallgatással nem ellenőriztük; Android és teljes CI ellenőrzendő. A fennmaradó szó külön felvételre vár, majd A2 kötelező szókincs és párbeszéd prioritás.

### Új, technikailag ellenőrzött MP3-ak

| Szó | Csomag / változat | Átlag / csúcs (dBFS) | Idő (s) | MP3 |
|---|---|---|---|---|
| feleség | 1/2 | -21.4 / -3.7 | 1.156 | `audio/elevenlabs/214adc8643cf4ff999c7a66fe62c7779.mp3` |
| férj | 1/2 | -21.5 / -3.7 | 1.036 | `audio/elevenlabs/819fa8c54346393631ad802203380ce9.mp3` |
| húg | 1/2 | -21.4 / -7.6 | 0.702 | `audio/elevenlabs/950060ceb74e0258fd0bf679e6a0b3d2.mp3` |
| nagyapa | 1/1 | -21.4 / -6.7 | 0.702 | `audio/elevenlabs/e33fcd7a32e7c75e41ad21a292120e09.mp3` |
| nagymama | 1/2 | -21.5 / -6.8 | 0.742 | `audio/elevenlabs/6dcb60c9c035df9f6baf8c5383a91d10.mp3` |
| nagyszülő | 1/1 | -21.9 / -2.2 | 0.885 | `audio/elevenlabs/9b28da6177cade19ef363d10c4e58222.mp3` |
| nővér | 1/1 | -21.5 / -7.8 | 0.900 | `audio/elevenlabs/8e68e64f725a7e82463ced66cf5bcae0.mp3` |
| szülő | 1/2 | -21.4 / -7.2 | 0.872 | `audio/elevenlabs/3d3361064de87517d51bdfdd2dacf722.mp3` |
| alacsony | 2/2 | -21.5 / -2.8 | 0.951 | `audio/elevenlabs/af644a92c232bb41d04f218e652a9dd8.mp3` |
| kórház | 2/2 | -21.4 / -6.2 | 0.915 | `audio/elevenlabs/c6c3e70bc46cfb7e487fbb3f936cab7a.mp3` |
| magyartanár | 2/2 | -21.5 / -6 | 1.066 | `audio/elevenlabs/63c0efb0f1c66a818fb749d4b514a7be.mp3` |
| munka | 2/1 | -21.4 / -4.3 | 1.040 | `audio/elevenlabs/ded0bc28658987f7a3dde5f62f0c17d4.mp3` |
| orvos | 2/1 | -21.4 / -7.1 | 0.877 | `audio/elevenlabs/ad2e543ce1826200b4dc042573c478c0.mp3` |
| öcs | 2/2 | -21.4 / -8 | 0.381 | `audio/elevenlabs/81a8ed427beed46440cb06b3d0903c8c.mp3` |
| pincér | 2/1 | -23.1 / -1.4 | 1.046 | `audio/elevenlabs/38d837f124b8168c1ce7bd9b3f67a479.mp3` |
| tanárnő | 2/1 | -21.4 / -3.8 | 0.983 | `audio/elevenlabs/e43cebc5275f2a2fa0c87235ea558363.mp3` |
| autó | 3/1 | -21.4 / -6 | 0.944 | `audio/elevenlabs/bcbedd00b5a706c1e3424c8fd8973ae1.mp3` |
| boldog | 3/1 | -21.4 / -5.2 | 0.818 | `audio/elevenlabs/15da348e100c073a3ca17830a15844a2.mp3` |
| fiatal | 3/1 | -21.4 / -2.9 | 0.866 | `audio/elevenlabs/8d2d4c9232d04162fa1eebde4e7b2c6a.mp3` |
| kedves | 3/1 | -21.4 / -4.3 | 0.850 | `audio/elevenlabs/5d1241c1466a608dc81f3c501acee04a.mp3` |
| kicsi | 3/1 | -21.4 / -3.4 | 0.768 | `audio/elevenlabs/d31d7a85b36cc95d285cd43528e1e553.mp3` |
| magas | 3/1 | -21.4 / -6.8 | 0.799 | `audio/elevenlabs/c282624410230a6b322cd1299239f709.mp3` |
| nagy | 3/1 | -21.4 / -8.5 | 0.638 | `audio/elevenlabs/8d5b9aef45afe077d4f15da7b3e5fe4e.mp3` |
| szép | 3/1 | -22.4 / -2.6 | 0.809 | `audio/elevenlabs/12d3d5a1275439f838e06a3d07e942d9.mp3` |
| ceruza | 4/2 | -21.9 / -3.5 | 0.916 | `audio/elevenlabs/db5c27b8893d242b4615e51a8fd2b9e3.mp3` |
| fürdőszoba | 4/2 | -21.4 / -2.7 | 1.340 | `audio/elevenlabs/a21dca47abb1c0e46de02bd86423e355.mp3` |
| hálószoba | 4/2 | -21.4 / -2.9 | 1.485 | `audio/elevenlabs/b3bfa80d65a7c55cd4d37bf2d7702110.mp3` |
| konyha | 4/1 | -21.4 / -5.4 | 0.868 | `audio/elevenlabs/e5c92a04cb2a8cc7a3cb26b8e04cdd46.mp3` |
| könyvtár | 4/2 | -21.4 / -6 | 0.984 | `audio/elevenlabs/330cff4e2dd9fcbcebcecf3e1cd9c924.mp3` |
| megy | 4/2 | -21.5 / -6.5 | 0.684 | `audio/elevenlabs/dccd88e72df4374e60f22469ee4382f9.mp3` |
| nappali | 4/2 | -21.4 / -5.7 | 0.954 | `audio/elevenlabs/ac3f1f73dcc31098485732f1220b10ff.mp3` |
| szekrény | 4/2 | -21.4 / -2.8 | 0.939 | `audio/elevenlabs/ac053bedd1d62a33662b96e3856ef089.mp3` |
| csütörtök | 5/2 | -21.4 / -6 | 0.895 | `audio/elevenlabs/3ba2612aa56c777d0fbc5fe834a83300.mp3` |
| fal | 5/1 | -21.5 / -9 | 0.370 | `audio/elevenlabs/3ef21c27a217cae1177e38c22087df28.mp3` |
| hétfő | 5/1 | -21.5 / -5 | 1.030 | `audio/elevenlabs/e087749848dbe92c64b9d38a4c9353fb.mp3` |
| ír | 5/1 | -21.4 / -7.1 | 0.535 | `audio/elevenlabs/1f9acdbc99ee732a57ef418de81b4cc0.mp3` |
| kedd | 5/1 | -21.5 / -5.5 | 0.680 | `audio/elevenlabs/5f20973a5de4a59f799b67583dc17fa3.mp3` |
| nap | 5/1 | -21.4 / -5.2 | 0.797 | `audio/elevenlabs/cad9a5e39f58305b1a6a6412d7146ef1.mp3` |
| szeret | 5/1 | -22.6 / -2.1 | 0.782 | `audio/elevenlabs/3c06c83622f0e42b403a9fd8c8fdef98.mp3` |
| tábla | 5/1 | -21.4 / -7.3 | 0.822 | `audio/elevenlabs/3246bc766b77dc5d2c41af9ffdbbfd78.mp3` |
| cukor | 6/1 | -21.9 / -3.5 | 0.917 | `audio/elevenlabs/78912365b6816b38b4737ec2ae3271aa.mp3` |
| óra | 6/1 | -21.4 / -7 | 0.744 | `audio/elevenlabs/9a6d90cb34c3b60ed52984aa52ef373d.mp3` |
| péntek | 6/2 | -21.5 / -3.6 | 0.882 | `audio/elevenlabs/eee7f386bdbe5d9327727e57b5814cd1.mp3` |
| pénz | 6/1 | -21.4 / -5.1 | 0.764 | `audio/elevenlabs/5f5e7f4ba3683d8827729a6c1918e4e5.mp3` |
| szerda | 6/2 | -23.8 / -3.2 | 1.191 | `audio/elevenlabs/c63c7645f951a330a9960faa593a2320.mp3` |
| szeretne | 6/1 | -23.4 / -3.7 | 1.139 | `audio/elevenlabs/324669220dc7cfe7711c15cd9b0ef8ab.mp3` |
| szeretnék | 6/1 | -22.3 / -2.9 | 1.199 | `audio/elevenlabs/5a940ea00302a724fd214135f6c0e9a3.mp3` |
| szeretnél | 6/2 | -21.9 / -3.5 | 1.158 | `audio/elevenlabs/bc6bd07a556ae6ffd8368f804e7410ce.mp3` |
| ásványvíz | 7/2 | -22.7 / -2.5 | 1.016 | `audio/elevenlabs/fe0235f46073a6f0de1c5787e2fca6a7.mp3` |
| étterem | 7/2 | -21.5 / -6.4 | 0.833 | `audio/elevenlabs/68753acfa238ae1ceed7c558d65c5f32.mp3` |
| főétel | 7/1 | -21.4 / -6.7 | 1.131 | `audio/elevenlabs/cfe948b0d6ffc00aff837895e62e38d5.mp3` |
| Hány? | 7/2 | -21.4 / -5 | 0.731 | `audio/elevenlabs/2aed12d1aa8ab1019a6eff1f5aeec6e9.mp3` |
| liter | 7/2 | -21.5 / -6.8 | 0.844 | `audio/elevenlabs/b3939a1051233c6eaa7c8eede5624c4a.mp3` |
| Mennyi? | 7/2 | -21.4 / -5.6 | 0.725 | `audio/elevenlabs/976faeaf99ee93c55f0c06381db3c200.mp3` |
| pohár | 7/2 | -21.4 / -5.2 | 0.741 | `audio/elevenlabs/0ea870c0f9065a7a89f835b56f87ea15.mp3` |
| üveg | 7/1 | -21.4 / -6.8 | 0.576 | `audio/elevenlabs/751bac92eaf53e7f1b1f4f24ffe77f0f.mp3` |
| étlap | 8/2 | -22.1 / -3.5 | 0.785 | `audio/elevenlabs/fb30aee228762cdf4fbf8b73b86cd3d5.mp3` |
| leves | 8/2 | -21.4 / -8.3 | 0.738 | `audio/elevenlabs/1b2cb32ffce88dfc29e333185dab1ca4.mp3` |
| menü | 8/1 | -21.5 / -4 | 1.048 | `audio/elevenlabs/743d449142c660b817712c5488d7eb64.mp3` |
| narancs | 8/2 | -21.4 / -4.4 | 0.920 | `audio/elevenlabs/57b68ce6e3a518657e899716db406070.mp3` |
| narancsot | 8/1 | -21.4 / -5.5 | 1.018 | `audio/elevenlabs/c23cf437be0f9ad7eb7d0edebc8fbc19.mp3` |
| paradicsomot | 8/1 | -21.4 / -2.6 | 1.250 | `audio/elevenlabs/54b088ca6c45a02b34bf03d81ff96f36.mp3` |
| rizs | 8/1 | -21.4 / -5.7 | 0.741 | `audio/elevenlabs/3b89b90b57013e087644f31c94a742d9.mp3` |
| saláta | 8/2 | -21.4 / -2.3 | 0.959 | `audio/elevenlabs/c308cf42b06f1a1c134fb606c2c6f1f7.mp3` |
| balra | 9/2 | -21.5 / -6.6 | 0.945 | `audio/elevenlabs/8f383b6c495eea88575a3471dc41f037.mp3` |
| buszmegálló | 9/2 | -23.8 / -2.6 | 1.321 | `audio/elevenlabs/85dfc21c0e0944415a50ba455796f837.mp3` |
| egyenesen | 9/2 | -22.9 / -3.5 | 0.923 | `audio/elevenlabs/7ba1fe56b5ee12f119061ebdf9176921.mp3` |
| előre | 9/2 | -21.5 / -8.9 | 0.706 | `audio/elevenlabs/ac327289f990f043f574eb52b3c9346d.mp3` |
| gyalog | 9/2 | -21.5 / -5.3 | 0.856 | `audio/elevenlabs/49e0524011dcbf0ea7db1fb73eb943ca.mp3` |
| összesen | 9/1 | -21.4 / -2.8 | 1.102 | `audio/elevenlabs/90f9271f67a2f87a15887cdd38f04aa4.mp3` |
| piac | 9/1 | -22.3 / -2.4 | 1.154 | `audio/elevenlabs/eb7833dadf304360fb8e7c91c26173cd.mp3` |
| posta | 9/2 | -21.4 / -5.5 | 0.896 | `audio/elevenlabs/449eac7bbd9b27380a2477d8e1f75408.mp3` |
| bérlet | 10/1 | -21.4 / -3.8 | 0.994 | `audio/elevenlabs/ffd75a8ef11d1261444bad680e1ac006.mp3` |
| jobbra | 10/2 | -21.5 / -5 | 1.155 | `audio/elevenlabs/01c62d7837acedb7bd0b77ee05a4a64d.mp3` |
| kereszteződés | 10/2 | -22.6 / -2.9 | 1.372 | `audio/elevenlabs/4d9c7efd677dabc112812ff51bde697d.mp3` |
| kocsi | 10/1 | -21.4 / -4.6 | 0.918 | `audio/elevenlabs/a9012d92608b422f5db4c5ab8e32f51f.mp3` |
| közel | 10/1 | -21.4 / -4.2 | 0.795 | `audio/elevenlabs/5dd1ccb9a635155842adc0c8e629d2c4.mp3` |
| messze | 10/1 | -22.9 / -3.3 | 0.894 | `audio/elevenlabs/b85ceb4b932066591348045e575e9a54.mp3` |
| méter | 10/1 | -21.5 / -5 | 0.865 | `audio/elevenlabs/2844a4dfeb9bea91881536d97cbf5c5c.mp3` |
| sarok | 10/1 | -21.4 / -6.5 | 0.851 | `audio/elevenlabs/c265365fa867839e5da76d9de09e09b4.mp3` |
| indul | 11/1 | -21.4 / -4.4 | 1.243 | `audio/elevenlabs/a2f3533d859dfc1fdaa5903820e71b0b.mp3` |
| következő | 11/2 | -22.2 / -2.5 | 1.068 | `audio/elevenlabs/02ed2161d96b2c648a472701d464582f.mp3` |
| közvetlen | 11/2 | -21.4 / -5.8 | 0.880 | `audio/elevenlabs/81edc9a7944f401daacc618bb940b116.mp3` |
| megálló | 11/2 | -21.4 / -3.6 | 1.192 | `audio/elevenlabs/13011489c9b4f00ba39bc4c22d597dee.mp3` |
| menetrend | 11/2 | -21.7 / -3.5 | 1.185 | `audio/elevenlabs/e7f8295d1aa0398dc9b46f683db5e91f.mp3` |
| pályaudvar | 11/2 | -22.6 / -2.4 | 1.001 | `audio/elevenlabs/0b3ceb2224b3601ecc5f03edc8a20bfb.mp3` |
| repülő | 11/2 | -21.8 / -2.8 | 0.845 | `audio/elevenlabs/9113c9565e881a04dda99ce935f049a7.mp3` |
| villamos | 11/2 | -21.5 / -6.3 | 1.012 | `audio/elevenlabs/75c07a346e1f6462a1e33ca3445de3ae.mp3` |
| átszállás | 12/2 | -23.9 / -2.3 | 1.063 | `audio/elevenlabs/3d41249f727feaea2cc07241d498d14a.mp3` |
| filmet nézni | 12/2 | -21.4 / -5.5 | 1.159 | `audio/elevenlabs/7262813894434a715ca1ece595eff7a0.mp3` |
| focizni | 12/2 | -21.4 / -2.4 | 0.826 | `audio/elevenlabs/6f882afae46bb975591e4c2e3e12d295.mp3` |
| főzni | 12/1 | -22.2 / -2.4 | 0.793 | `audio/elevenlabs/543a5bafd15d468e098d3fc29eab9db1.mp3` |
| mozijegy | 12/1 | -23.4 / -2.4 | 0.859 | `audio/elevenlabs/92db0d22581386c560d4dc6763b7d86a.mp3` |
| negyed | 12/1 | -21.4 / -5.4 | 0.919 | `audio/elevenlabs/fa295a70d6ff83271e1d18f0300613b8.mp3` |
| néz | 12/1 | -21.4 / -4.3 | 0.776 | `audio/elevenlabs/55c4b39454251a9e6872db0e71182c63.mp3` |
| perc | 12/1 | -21.4 / -3.2 | 0.775 | `audio/elevenlabs/0ca84a8718255cb2847b5b6aa7374e63.mp3` |
| foci | 13/1 | -22.9 / -2.3 | 0.700 | `audio/elevenlabs/07437527e794ae82b076db056628d4c6.mp3` |
| focizik | 13/1 | -23 / -1.7 | 0.805 | `audio/elevenlabs/758076eedd3417b675f1223e7caee81f.mp3` |
| futni | 13/1 | -21.5 / -3.6 | 0.959 | `audio/elevenlabs/5d2b33d81478ceb5b270150e6d297a16.mp3` |
| olvasni | 13/1 | -21.4 / -6 | 1.118 | `audio/elevenlabs/9a72a2ffba3c8c1a73e1d0c1e9e2f22a.mp3` |
| sétálni | 13/1 | -21.5 / -6.7 | 1.115 | `audio/elevenlabs/2de544745abf7f5091e9cfb9c7243847.mp3` |
| táncolni | 13/1 | -23.6 / -2.7 | 1.079 | `audio/elevenlabs/ae393ffd17765c0151ab3f30fd23d45c.mp3` |
| úszni | 13/2 | -22.1 / -1.3 | 0.999 | `audio/elevenlabs/a32fde0bf9aee82b304ab6dc12dfe54d.mp3` |
| zenét hallgatni | 13/1 | -21.5 / -4.4 | 2.457 | `audio/elevenlabs/3b22a540f24a2161bcbde1577f7490fe.mp3` |
| augusztus | 14/2 | -21.4 / -4.5 | 1.020 | `audio/elevenlabs/7c52d1a746ce20b9661d1f55f37926e0.mp3` |
| december | 14/2 | -22.1 / -3.5 | 0.858 | `audio/elevenlabs/3faac943a1316f70bc684300a237e53d.mp3` |
| esik az eső | 14/1 | -22.7 / -3.4 | 1.392 | `audio/elevenlabs/44cb41ee87e33502742c8343450907a2.mp3` |
| kerékpározni | 14/2 | -21.4 / -2.2 | 1.533 | `audio/elevenlabs/f80d23f600ddc1c0053347f46c9a1c0c.mp3` |
| kosárlabdázni | 14/1 | -21.4 / -6.6 | 1.329 | `audio/elevenlabs/772a64d0acb7758a30bff40d99e53d23.mp3` |
| lovagolni | 14/2 | -21.4 / -8 | 0.960 | `audio/elevenlabs/ac120898ba8b40d99da3aa694ebc75b4.mp3` |
| röplabdázni | 14/2 | -21.4 / -5.6 | 1.089 | `audio/elevenlabs/dca0793305810225196400e8d110cb9f.mp3` |
| teniszezni | 14/1 | -21.7 / -2.6 | 1.349 | `audio/elevenlabs/4462b3cd61a89f7c346772554653bac0.mp3` |
| fúj a szél | 15/1 | -21.4 / -3.2 | 1.162 | `audio/elevenlabs/a823522c7d0e543f78f7f5307f13ed1f.mp3` |
| havazik | 15/1 | -21.5 / -4.6 | 0.966 | `audio/elevenlabs/411293d035dd09e30b479cf64288f201.mp3` |
| hétvége | 15/1 | -21.4 / -5.9 | 1.158 | `audio/elevenlabs/fa124690f8c9e187a5e9bac89bfe2c82.mp3` |
| kirándulás | 15/2 | -21.6 / -2.5 | 1.218 | `audio/elevenlabs/7e86e69efceea18838ed74d22a90f880.mp3` |
| nyár | 15/1 | -21.4 / -3.2 | 0.725 | `audio/elevenlabs/1707c383115003a40bd6bcb45aabfdbb.mp3` |
| ősz | 15/1 | -21.4 / -5.8 | 0.573 | `audio/elevenlabs/536574e233a5949734a943c22ea15e1c.mp3` |
| süt a nap | 15/2 | -21.4 / -4.5 | 1.138 | `audio/elevenlabs/e45b81a020c360b7470b7564f7897a01.mp3` |
| tavasz | 15/2 | -21.4 / -5.6 | 0.944 | `audio/elevenlabs/8c4f656f6ea143be808d091e233b6d2c.mp3` |
| fej | 16/1 | -21.5 / -7.4 | 0.635 | `audio/elevenlabs/fe28e2939d0dd9c86811f1ea9fa31434.mp3` |
| fog | 16/2 | -21.4 / -4.8 | 0.720 | `audio/elevenlabs/29c307b68cdc7a53dc0758a949371c86.mp3` |
| mozi | 16/2 | -21.4 / -6.6 | 0.849 | `audio/elevenlabs/da1acb6ccc30604d3a60b33e67b29c7e.mp3` |
| múzeum | 16/2 | -21.4 / -4.7 | 0.948 | `audio/elevenlabs/7bab0d3e7690cd801e32fe0b6e1569c2.mp3` |
| program | 16/2 | -21.4 / -6.8 | 0.851 | `audio/elevenlabs/0255d2e23546f700ce1951e1511303b0.mp3` |
| színház | 16/1 | -21.7 / -2.2 | 0.895 | `audio/elevenlabs/526b896cb83e5b2c042b83bf5ebb0f48.mp3` |
| szombat | 16/2 | -21.7 / -3.8 | 0.792 | `audio/elevenlabs/c41fe704a0570d872594dae062ab8be1.mp3` |
| találkozó | 16/1 | -21.5 / -5.4 | 1.204 | `audio/elevenlabs/bfa1ab871bd9219f4f0d64d1ed480ec2.mp3` |
| fül | 17/2 | -21.4 / -8.9 | 0.413 | `audio/elevenlabs/3043320e77216ba20a33e8a015c904d1.mp3` |
| has | 17/2 | -21.4 / -4.3 | 0.663 | `audio/elevenlabs/0cd03ea61b3e7c8ab069e60b289dcda0.mp3` |
| hát | 17/2 | -21.5 / -2.9 | 0.569 | `audio/elevenlabs/d815cd73696122706f2cdc1b12b50eae.mp3` |
| kéz | 17/1 | -21.5 / -2.3 | 0.710 | `audio/elevenlabs/7a8909a988807b310789cc6aa570f0e3.mp3` |
| láb | 17/1 | -21.4 / -6.7 | 0.817 | `audio/elevenlabs/2e5cb3d82b20a46b2eb4f58be85ab744.mp3` |
| orr | 17/1 | -21.4 / -10.5 | 0.420 | `audio/elevenlabs/f936faff1cd89d3ffecc206b5f85d37d.mp3` |
| száj | 17/1 | -22.1 / -2.1 | 0.874 | `audio/elevenlabs/66c68504e5cb1065e4d4f632d0fb8fb4.mp3` |
| szem | 17/1 | -21.7 / -3 | 0.691 | `audio/elevenlabs/c1b2b52f01ee97b4c3343ad1ddc5375c.mp3` |
| fáradt | 18/2 | -22.3 / -3.5 | 0.914 | `audio/elevenlabs/b1be240dfd8c7a7230f068bdd2b38d70.mp3` |
| fejfájás | 18/2 | -22.8 / -2.5 | 1.138 | `audio/elevenlabs/df8819b26d162c31fb83aa59edfb234d.mp3` |
| hányinger | 18/1 | -21.5 / -3.9 | 1.018 | `audio/elevenlabs/29e0d5c3382e6e4d137bece3c5ad16c7.mp3` |
| köhögés | 18/1 | -21.4 / -3.8 | 0.915 | `audio/elevenlabs/3af492307a59eac307e5d6912b4d6231.mp3` |
| láz | 18/1 | -21.5 / -3.6 | 0.602 | `audio/elevenlabs/9989b4763dc19b61ee6576fbd3b44082.mp3` |
| nátha | 18/2 | -21.5 / -2.7 | 0.829 | `audio/elevenlabs/1979e3a7ceb5174b264c56a5188ddbcb.mp3` |
| szédülés | 18/2 | -21.5 / -5.7 | 1.009 | `audio/elevenlabs/ee564a04af159283ce372672a379be63.mp3` |
| torokfájás | 18/2 | -21.5 / -3.6 | 1.277 | `audio/elevenlabs/7d14b20ca84a6168067f7d2264b77ffb.mp3` |
| betegtájékoztató | 19/2 | -22.2 / -3.2 | 1.682 | `audio/elevenlabs/ff4fca9c00e35d95b3c073b120e6ee29.mp3` |
| lélegezni | 19/1 | -21.4 / -6.5 | 1.189 | `audio/elevenlabs/82fa84d9e9d269d80cd19a532e010e61.mp3` |
| leülni | 19/1 | -21.4 / -6.6 | 1.175 | `audio/elevenlabs/11bd6ffe8c42cb2f599b85d973bb3750.mp3` |
| panasz | 19/1 | -21.5 / -6.4 | 0.914 | `audio/elevenlabs/2d53a4550d4ba582b5620ee33038d1d8.mp3` |
| recept | 19/1 | -21.4 / -4.4 | 0.816 | `audio/elevenlabs/803689b92dcbb775270ffcde19cd75b5.mp3` |
| rendelő | 19/1 | -21.4 / -8.6 | 0.888 | `audio/elevenlabs/266d198c3e3798cc2f79a06f39c26860.mp3` |
| segítség | 19/1 | -21.4 / -4.1 | 1.049 | `audio/elevenlabs/31460f31d1d24797eb559eed90fac383.mp3` |
| vizsgálat | 19/2 | -21.4 / -6.1 | 0.753 | `audio/elevenlabs/5e640c2797013cd1cdbf4d4c3f84e690.mp3` |
| autóm | 20/2 | -21.4 / -8.1 | 0.628 | `audio/elevenlabs/f7736e9f0c1f6d483c169e116bf7eb2e.mp3` |
| bevenni | 20/2 | -21.4 / -4.4 | 1.136 | `audio/elevenlabs/427d1d1b61499a6ee134a814d7a8f081.mp3` |
| kenőcs | 20/2 | -21.4 / -4.2 | 0.880 | `audio/elevenlabs/d2c4cd6b3b33d48e7983a5e3bee1f17f.mp3` |
| lázmérő | 20/2 | -23.4 / -3.7 | 1.033 | `audio/elevenlabs/8bfe7d83fa683d82ae7a0ec87f97166c.mp3` |
| mellékhatás | 20/1 | -21.4 / -3.6 | 1.110 | `audio/elevenlabs/b2e88608031ab7df207cc09c69fbe3c8.mp3` |
| sebtapasz | 20/1 | -22.6 / -2.4 | 0.922 | `audio/elevenlabs/bf7b13f10bff60c367e08939ffb9ade0.mp3` |
| tabletta | 20/2 | -21.4 / -5.2 | 1.004 | `audio/elevenlabs/17d89be7971ec12c61d32d43a040f0c5.mp3` |
| bevásárol | 21/2 | -21.4 / -5 | 1.013 | `audio/elevenlabs/8d50439e3ff32bfeed6db45a219a5b4c.mp3` |
| ebédel | 21/1 | -21.4 / -3.7 | 0.975 | `audio/elevenlabs/21f61b88863963e3748f4d68ee3e038b.mp3` |
| fogok | 21/2 | -21.4 / -4.8 | 0.925 | `audio/elevenlabs/dc39df4af68502cadb8e1093e249dcfa.mp3` |
| kertbe | 21/1 | -21.4 / -6.6 | 1.058 | `audio/elevenlabs/ed0cba7c40cac27040304004d440334b.mp3` |
| kertben | 21/2 | -21.4 / -4 | 0.946 | `audio/elevenlabs/527807821f2df60b09e7927ae434a2f7.mp3` |
| kertből | 21/2 | -21.4 / -4.7 | 0.983 | `audio/elevenlabs/cc98bd7b2eff58aa781aad3cef0036c6.mp3` |
| olvasok | 21/1 | -21.4 / -6.9 | 0.755 | `audio/elevenlabs/5ebabe93a6873f9345e00c13fc015470.mp3` |
| olvasom | 21/2 | -21.4 / -6.8 | 0.816 | `audio/elevenlabs/c1ed249cd151bfdd3921e64a0983e52b.mp3` |
| hazamegy | 22/2 | -23.5 / -3.6 | 0.762 | `audio/elevenlabs/bfa319c678ed73b0b34c9a79ad784281.mp3` |
| jelent | 22/2 | -21.4 / -4.7 | 0.932 | `audio/elevenlabs/8f203fb7e8b99f9c191a55480dcc01e7.mp3` |
| lassabban | 22/1 | -22.4 / -2.4 | 1.021 | `audio/elevenlabs/99b11765b9e19f7f247852f0c23db71e.mp3` |
| lefekszik | 22/2 | -21.4 / -3.4 | 1.131 | `audio/elevenlabs/c621599e9256ea732945d1bca5214545.mp3` |
| magyarul | 22/1 | -21.4 / -8 | 1.007 | `audio/elevenlabs/a391573b5c1b3f43f6dbbec4174a0ba3.mp3` |
| reggelizik | 22/1 | -21.4 / -5.3 | 1.103 | `audio/elevenlabs/ee174bcddbc28da12737f079416e0907.mp3` |
| találkozik | 22/2 | -21.4 / -5.5 | 1.266 | `audio/elevenlabs/6c78fbb8eb2803e601c49612ffed73d4.mp3` |
| vacsorázik | 22/2 | -21.4 / -5.7 | 1.016 | `audio/elevenlabs/5e4985c93a75077db4f101b2920e8e42.mp3` |
| beszélek | 23/2 | -21.7 / -2.7 | 1.072 | `audio/elevenlabs/694094187627dbd8ae0f73718e84e9ef.mp3` |
| családom | 23/1 | -21.5 / -6.8 | 0.929 | `audio/elevenlabs/a6fdfc7d2d95108be3a9466a0e48f6fc.mp3` |
| dolgozom | 23/2 | -21.5 / -9.2 | 0.769 | `audio/elevenlabs/d1497f60f3123f30963620ba3a8d1f59.mp3` |
| gyerekem | 23/2 | -21.4 / -5 | 0.790 | `audio/elevenlabs/02fe1b9ad334b2203d3b25b0e91dca9d.mp3` |
| lakom | 23/2 | -21.4 / -5.4 | 0.921 | `audio/elevenlabs/659943f3cf9fc0cd78c76ffe91c687cc.mp3` |
| megismételné | 23/1 | -21.6 / -2.4 | 1.350 | `audio/elevenlabs/4af1d9760150cf89991ffdb10140256c.mp3` |
| otthon | 23/2 | -21.4 / -4.3 | 0.962 | `audio/elevenlabs/19414ae1a36afe5d806b7a430929496c.mp3` |
| segítene | 23/2 | -21.5 / -2.5 | 1.309 | `audio/elevenlabs/0f3c7f9b09c48e17ed52dfcc467ed4b1.mp3` |
| pihenek | 24/1 | -21.7 / -3.4 | 0.922 | `audio/elevenlabs/42d3bd17a9d5c7689b5569ee48ba6139.mp3` |
| szeretek | 24/1 | -22.5 / -2.7 | 0.931 | `audio/elevenlabs/c4a31cd1bf7289087ca705544294731f.mp3` |
| szombaton | 24/2 | -23.3 / -2.4 | 1.106 | `audio/elevenlabs/381b30d6dd52d99877681856c773d0e5.mp3` |

### Újragenerálás nélkül hozzárendelt hangok

- nem értem ← Nem értem.: `audio/elevenlabs/c15235e7c61d205af7c571cbbb023f9d.mp3`
- nem tudom ← Nem tudom.: `audio/elevenlabs/1597a2f12c7892abf334874399dcdaab.mp3`
- eladó ← Eladó.: `audio/elevenlabs/657e73b63aa46fc49ef781b2e285bc27.mp3`
- nyolckor ← Nyolckor.: `audio/elevenlabs/e66da385980cf8788e5c72a5aae3e396.mp3`
- elnézést ← Elnézést!: `audio/elevenlabs/ab862e6b658b94aac3a27e70a334ff5d.mp3`
- jó reggelt ← jó reggelt!: `audio/elevenlabs/6f4bfc972ee1528e06a9f65dcf5bd82c.mp3`
- köszönöm ← Köszönöm.: `audio/elevenlabs/babdbf98dfdcb2be703c96ccddcacdb6.mp3`
- viszontlátásra ← Viszontlátásra!: `audio/elevenlabs/f68f6d65f5763a12973a8f258bdfb791.mp3`


## 2026-12-29 – esti hanggyártás: A1 kötelező szókincs 334/334, A2 143/274

Alap: `49513e9be2317cde55e56be59c376cbe87a83a96` (#56, nem éles kiadás). A friss, 29 SHA-ellenőrzött forrásból futtatott manifest-only leltár az A1 egyetlen hiányzó kötelező szavát (`busszal`), továbbá 163 A2 kötelező szót jelezte. Az első 32 A2 szót és a `busszal` szót önálló, pontos magyar promptként generáltuk Noémi / eleven_flash_v2_5, hu nyelvi beállítással. Mindkét változat szövegidőzítése és hangazonosítója egyezett (66 forrás); mind a 66 MP3 letöltése sikerült, a 33 kiválasztott fájl dekódolása, hangerő- és csúcsellenőrzése, valamint Git-blob SHA egyezése sikerült. A természetesség, fonetikai lektorálás és valós Android lejátszás még szükséges. A 39 hiányzó ábécéhangot külön fonetikai ellenőrzés miatt nem generáltuk ebben az adagban; az A1/A2 leckeszövegek, korábbi kulcsok, trackek és a női-only szabály változatlan.

Kreditnapló (élő egyenleg az ElevenLabs Creator felületén ellenőrizve, Auto top up: Off):

| Adag | Előtte | Utána | Szolgáltatói költség |
|---|---:|---:|---:|
| busszal | 11747 | 11741 | 6.9993 |
| 32 A2 kötelező szó | 11741 | 11533 | 228.9771 |
| Összesen | 11747 | 11533 | 235.9764 |

A fiók egész kredites kijelzése 214 csökkenést, a generációs válaszok pontos összege 235.9764 kreditet mutatott. A plafonhoz a konzervatív, nagyobb szolgáltatói értéket számítjuk. A 2026-12-29-i, 16 343 kredites engedélyezett keretből a mai előző auditált 4657.5344 és e kör 235.9764 költségével kumulatívan 4893.5108 kredit fogyott; a korábbi keretből legfeljebb 11449.4892 kredit használható még, vagy az ennél kisebb élő egyenleg. Új pénz vagy automatikus feltöltés nem indult.

| Szöveg | Változat | Átlag / csúcs dBFS | Idő (s) | MP3 |
|---|---:|---:|---:|---|
| busszal | 2 | -21.8 / -5.7 | 0.784 | `audio/elevenlabs/c6a1bcff022aa7a32e2102b41077cb93.mp3` |
| aztán | 1 | -23.5 / -3.5 | 0.679 | `audio/elevenlabs/fbee5b5df969859ace40073b48af75cd.mp3` |
| éjszaka | 2 | -21.8 / -3.9 | 0.731 | `audio/elevenlabs/51f98ebddfdee909a2bec500037e0d11.mp3` |
| először | 2 | -21.8 / -6.2 | 0.784 | `audio/elevenlabs/72076b48f327cd4c0317149fabfa2847.mp3` |
| felkel | 2 | -21.8 / -3.4 | 0.731 | `audio/elevenlabs/25525f8a1c8ae0d8f7b9f8aa1821d2d3.mp3` |
| elfelejt | 2 | -21.8 / -7.5 | 0.862 | `audio/elevenlabs/3230d9cb71e0afe9d2587c91d63f2600.mp3` |
| mellett | 1 | -21.9 / -7.7 | 0.731 | `audio/elevenlabs/99e927641d31985e0b0440487d55b6d0.mp3` |
| blokk | 2 | -21.9 / -8.7 | 0.653 | `audio/elevenlabs/af5d6005cf8d87d604d75d84c1228f80.mp3` |
| kölcsönad | 2 | -21.9 / -6.8 | 0.862 | `audio/elevenlabs/5bf0999ec4052595c353c04ffc8b48e1.mp3` |
| pékség | 2 | -21.9 / -5.7 | 0.836 | `audio/elevenlabs/e57dc116d43b685553d649d065a47089.mp3` |
| fél kiló | 1 | -21.8 / -5 | 0.836 | `audio/elevenlabs/e2270b6e5928c8fd79bdde91da216515.mp3` |
| kabát | 2 | -21.8 / -5.2 | 0.731 | `audio/elevenlabs/27ad80de0c5ba17645d4713bfcf884a2.mp3` |
| földszint | 2 | -21.9 / -4.2 | 0.914 | `audio/elevenlabs/ae14dcd37820c620d74ab940ea364519.mp3` |
| úszik | 2 | -21.9 / -6.1 | 0.679 | `audio/elevenlabs/696ed5a3a3af9e948db25b9eb3a29fd3.mp3` |
| esernyő | 2 | -21.8 / -8.3 | 0.862 | `audio/elevenlabs/6bdd2fc2016d9424674a94a1ca3a3f9e.mp3` |
| felpróbál | 1 | -21.8 / -3.2 | 0.967 | `audio/elevenlabs/b9bd830004df0a59dafbe5317fd14a3b.mp3` |
| megvesz | 2 | -21.8 / -5.6 | 0.784 | `audio/elevenlabs/a2912e63b2592f6ad52dd88724eec639.mp3` |
| méret | 1 | -21.9 / -6.4 | 0.784 | `audio/elevenlabs/902418be5a58cd545185c5e10d14434b.mp3` |
| próbafülke | 2 | -21.8 / -5.6 | 1.071 | `audio/elevenlabs/c3562486d24ac4c080fab8856669022e.mp3` |
| szűk | 2 | -21.9 / -6.4 | 0.653 | `audio/elevenlabs/e4e13bf2fed6c7ff2b22321cc73058ba.mp3` |
| befejez | 2 | -22.4 / -3.1 | 0.862 | `audio/elevenlabs/32a7105bdca9d22ab46bf279fa5fb1ed.mp3` |
| elmagyaráz | 1 | -21.9 / -7.7 | 0.862 | `audio/elevenlabs/7b675bbfef333cb55490413db8c777bb.mp3` |
| feladat | 2 | -21.8 / -4.9 | 0.862 | `audio/elevenlabs/4184e1fe1aac5d3ff7d6351366efff63.mp3` |
| kolléga | 1 | -21.8 / -6.8 | 0.914 | `audio/elevenlabs/84e38f58e05882f6a57eb6f871a9bbd4.mp3` |
| megmutat | 1 | -21.8 / -4.8 | 0.862 | `audio/elevenlabs/59f312a0f43f630c2d305dd43d2f7a72.mp3` |
| ebédidő | 2 | -21.9 / -7.1 | 0.914 | `audio/elevenlabs/fec6cb99d6ce14d39a4bc0acda683b49.mp3` |
| öltöző | 2 | -21.9 / -8 | 0.836 | `audio/elevenlabs/1dfb09de76283e897641d73a6889bcb0.mp3` |
| általában | 2 | -21.8 / -3.7 | 0.914 | `audio/elevenlabs/4895cd4effb33562bf9df0c36b8209b6.mp3` |
| munkahely | 1 | -21.9 / -8.5 | 0.862 | `audio/elevenlabs/dc9b43d980fb9a3f5eaebaf9a63d3d93.mp3` |
| műhely | 1 | -21.8 / -9.9 | 0.784 | `audio/elevenlabs/1df09342a0aa30070c9013b2861ee555.mp3` |
| forgalmas | 1 | -21.8 / -5.5 | 0.914 | `audio/elevenlabs/0aec8b60549ca0e859f033d6dbac38d4.mp3` |
| környék | 2 | -21.8 / -6.8 | 0.836 | `audio/elevenlabs/d31c4dafa0d322dc286fb1dd493dfccf.mp3` |
| lakóhely | 2 | -21.8 / -5.4 | 0.967 | `audio/elevenlabs/6aadf4047aa10c7af5981421b3359e2a.mp3` |

Manifest-only teszt: A1 kötelező szavak **334/334**, A2 kötelező szavak **143/274**, A2 önálló hallásértés **46/46**, A1 bevezető **5/5**, A1 hallásértési jelzések **57/57**, A1 ábécé **5/44**. A1 teljes 804/1955; A2 teljes 420/1276; szintközi deduplikált lefedettség 1127/3120. 1993 egyedi hangkulcs hiányzik; nincs párbeszéd–fordítás hosszeltérés. Node szintaxis és leltár sikerült. További prioritás: 39 ábécéhang fonetikai QA, 131 A2 kötelező szó, 209 A2 párbeszéd; éles kiadás és teljes CI nem igazolt.

## 2026-12-29 – esti második adag: teljes A2 kötelező szókincs 274/274

Alap: `1a864d051c7619cec495b96c77e4ddd5004fcf05` (#58 → #56). A friss leltár 131 hiányzó A2 kötelező szót adott. 17 rövid, ponttal határolt csomag, Noémi / eleven_flash_v2_5, hu; szöveghű szóidőzítések és a megfelelő hangazonosító mind a 34 csomagváltozatban. 34 forrás letöltve és MP3 dekódolva; 130 kártyahang megbízható csendes szóhatárral leválasztható és ellenőrzött. Az egyetlen `egyszínű` szó két csomagváltozatából nem volt biztonságos határ, így dokumentált minőségi hiba miatt külön, két változatban készült; a választott MP3 dekódolható. A 131 végső MP3 új pontos női kulcsot kapott, meglévő kulcsok, trackek és a leckeszövegek változatlanok. Git SHA ellenőrzés 131/131, hangerő és csúcs mérve. A fonetikai lektorálás, valós Android lejátszás, teljes CI továbbra is szükséges; a 39 betű fonetikai sajátosságai miatt külön QA-t igényel, nem generáltuk újra a meglévőket.

| Adag | Élő előtte | Élő utána | Szolgáltatói költség |
|---|---:|---:|---:|
| 131 A2 szó, 17 csomag | 11533 | 10307 | 1231.8768 |
| egyszínű külön felvétel | 10307 | 10299 | 7.9992 |
| E rész összesen | 11533 | 10299 | 1239.8760 |

A teljes esti munkamenet szolgáltatói költsége 1475.8524 kredit; az élő egyenleg 11747 → 10299, kijelzett fogyasztás 1448. A mai kumulatív, konzervatív szolgáltatói költség 6133.3868 kredit, az eredeti 16343 engedélyezett plafonból legfeljebb 10209.6132 maradt (vagy kisebb aktuális egyenleg esetén az a mérvadó). Nem vásároltunk kreditet, új havi keretet nem használunk automatikusan.

| Szó | Csomag / változat | Átlag / csúcs dBFS | Idő (s) | MP3 |
|---|---|---:|---:|---|
| bejárat | 1/2 | -21.8 / -6 | 1.071 | `audio/elevenlabs/52c9da9c2d1f26e815fe404bc4404736.mp3` |
| koncert | 1/2 | -23.9 / -3.3 | 0.705 | `audio/elevenlabs/a278036e6b3e4555d510fcf9ddcccb68.mp3` |
| szabadtéri | 1/2 | -23 / -3.1 | 1.202 | `audio/elevenlabs/8a513e52a4d3682545a4b48c5b9c9527.mp3` |
| zenei est | 1/2 | -21.9 / -4.3 | 1.045 | `audio/elevenlabs/e8d1dca30c45bd07d3c3764b65f5a451.mp3` |
| köhög | 1/1 | -21.8 / -6.1 | 0.705 | `audio/elevenlabs/f38a162e6b3d5d48c6fd7bd4f7c0bf22.mp3` |
| lázas | 1/1 | -21.8 / -3.2 | 0.758 | `audio/elevenlabs/5be66ce98ece83ec75cd56006660eed7.mp3` |
| tünet | 1/1 | -21.8 / -6.8 | 0.705 | `audio/elevenlabs/4fa799c719ce5e093bdc0b240dc4f664.mp3` |
| érzelem | 1/2 | -21.8 / -5.7 | 1.019 | `audio/elevenlabs/11eed883d4dc64a102ca46c11f137b74.mp3` |
| ideges | 2/1 | -21.8 / -7.4 | 0.940 | `audio/elevenlabs/6b5c7897b50afe4c70294ede06db7eb7.mp3` |
| izgatott | 2/1 | -24 / -3.4 | 0.967 | `audio/elevenlabs/b072b7941244849b439402daa349f33f.mp3` |
| akkumulátor | 2/2 | -23.3 / -3.4 | 1.123 | `audio/elevenlabs/22478226762ef95b063ad9939f2520e0.mp3` |
| alkalmazás | 2/1 | -21.8 / -5.6 | 1.019 | `audio/elevenlabs/405e2b2c253ae129241ea9f2dc787a4d.mp3` |
| feltölt | 2/2 | -21.8 / -8 | 0.653 | `audio/elevenlabs/13dd9910c4c74f4daf5a3a79b5fc8909.mp3` |
| készülék | 2/1 | -22.7 / -4.2 | 0.888 | `audio/elevenlabs/121d671b90cbada4070a932c78ba3bdf.mp3` |
| lemerül | 2/1 | -21.8 / -7 | 0.940 | `audio/elevenlabs/931a58c6fa60b3495d6098bd78f0ce5d.mp3` |
| tárhely | 2/1 | -21.8 / -3.4 | 0.967 | `audio/elevenlabs/5274e19587c5f44568b7f75694a06fb3.mp3` |
| álom | 3/1 | -21.9 / -6.3 | 0.653 | `audio/elevenlabs/0d170f890c69bc7d8abb1ab88af04cd8.mp3` |
| kívánság | 3/1 | -21.8 / -4.3 | 1.019 | `audio/elevenlabs/3146fdffb9c19f8c721c4d9903b443b7.mp3` |
| ültet | 3/2 | -21.8 / -6.5 | 0.862 | `audio/elevenlabs/58c99a308e558de6d749a20e36035f3b.mp3` |
| vágyik valamire | 3/1 | -21.8 / -4.6 | 1.202 | `audio/elevenlabs/1f9640d98b7d00440d28ff732638c8b4.mp3` |
| észrevesz | 3/1 | -23.1 / -3.3 | 0.967 | `audio/elevenlabs/dab5c3f7649ee0ca58980c3e02fe3820.mp3` |
| otthagy | 3/1 | -21.8 / -4.7 | 0.836 | `audio/elevenlabs/20951399968b206135f4bc15707c652d.mp3` |
| pénztárca | 3/1 | -25.3 / -2.4 | 0.888 | `audio/elevenlabs/3eb6712b580ac733a323da97a38bbe04.mp3` |
| visszamegy | 3/1 | -22.3 / -3 | 1.019 | `audio/elevenlabs/53ae08dd36d115d03e3c7f5efb46e690.mp3` |
| darab | 4/1 | -21.9 / -9.9 | 0.679 | `audio/elevenlabs/5d942dde80cd36d642ce36d34d2df9e4.mp3` |
| egy fej hagyma | 4/1 | -21.8 / -4.7 | 1.541 | `audio/elevenlabs/8b967e2fe6bb4b6f15213dc315654f4a.mp3` |
| kifli | 4/2 | -21.9 / -4.8 | 0.940 | `audio/elevenlabs/d842c75967d1eca0a3829f85684e9a27.mp3` |
| megkóstol | 4/1 | -22.9 / -3.2 | 2.064 | `audio/elevenlabs/620f82d40abdfcebb75252f3dbd25e79.mp3` |
| vendéget vár | 4/1 | -21.9 / -7.5 | 1.123 | `audio/elevenlabs/f71b5d2958c889dc20a223fa823d6a21.mp3` |
| biciklizik | 4/1 | -21.8 / -4.1 | 1.071 | `audio/elevenlabs/a4c7898129ef9a5685deaa6595fc1b7d.mp3` |
| helyett | 4/1 | -21.9 / -7.2 | 0.758 | `audio/elevenlabs/d519f0f932ee877656b46124733be859.mp3` |
| kiállítás | 4/2 | -21.8 / -4.6 | 1.306 | `audio/elevenlabs/704052e5ed7d5818eeadb5db2456e8ea.mp3` |
| terv | 5/2 | -21.9 / -7 | 0.705 | `audio/elevenlabs/abe4f30da57d26b750cdb21aac00e0b2.mp3` |
| tervez | 5/2 | -21.9 / -7.2 | 0.575 | `audio/elevenlabs/810b55a495a90bf380b2d658b92afc4d.mp3` |
| járat | 5/1 | -21.8 / -4.8 | 0.758 | `audio/elevenlabs/482b93a95bf2771df77311b2bced5451.mp3` |
| oda-vissza jegy | 5/2 | -21.8 / -6 | 1.149 | `audio/elevenlabs/8c058e40167d31ef5baba73daf150f2c.mp3` |
| vonatjegy | 5/2 | -21.8 / -6.6 | 1.045 | `audio/elevenlabs/bfca91f28a818845385ea7c276e2b776.mp3` |
| alkatrész | 5/1 | -21.9 / -6.3 | 0.967 | `audio/elevenlabs/f48934f63eade105e3864e63b2274d9a.mp3` |
| autószerelő | 5/1 | -21.8 / -5.1 | 1.097 | `audio/elevenlabs/c000411c0540f16c55b8a879a518cd65.mp3` |
| foglalkozás | 5/1 | -22.5 / -3.2 | 1.384 | `audio/elevenlabs/5e6b2e78379ee34b90fb529e17d54b5b.mp3` |
| műszak | 6/2 | -21.8 / -5.5 | 0.914 | `audio/elevenlabs/d5c0761b3cec3010c52188da85556c61.mp3` |
| önéletrajz | 6/1 | -21.8 / -6.9 | 1.176 | `audio/elevenlabs/1398d2088b75f571df624171304f68a7.mp3` |
| üzem | 6/1 | -21.8 / -4.3 | 0.731 | `audio/elevenlabs/2ce879a077365bd3697df34061511ff4.mp3` |
| báty | 6/1 | -21.8 / -7.1 | 0.627 | `audio/elevenlabs/f540e554a68893abae0d8a6d8e591bed.mp3` |
| házastárs | 6/1 | -25.2 / -3 | 0.993 | `audio/elevenlabs/b34c22492236575c34b38d908e5a889d.mp3` |
| rokon | 6/1 | -21.8 / -5.5 | 0.836 | `audio/elevenlabs/cfb361059250d827641b56e462faa169.mp3` |
| Először | 6/1 | -21.9 / -6.2 | 0.836 | `audio/elevenlabs/9edee3f687381d79d196ff82d1466427.mp3` |
| hátizsák | 6/2 | -21.9 / -6.6 | 1.071 | `audio/elevenlabs/a1f9a4c4dcb46725e884489a0368b5d9.mp3` |
| később | 7/1 | -21.8 / -8.1 | 0.940 | `audio/elevenlabs/1d922cea6c26f6b8453126df24959b19.mp3` |
| kilátó | 7/1 | -21.8 / -6.7 | 0.862 | `audio/elevenlabs/4b8e0dfa4043ce7ce103bf7ce2b19545.mp3` |
| végül | 7/2 | -21.8 / -9.4 | 0.758 | `audio/elevenlabs/23a6649cb530ab5ddda4cb5096ed20e0.mp3` |
| előétel | 7/1 | -24.3 / -3.2 | 0.914 | `audio/elevenlabs/01fc7cdbdb0ff28e50bea6e40d4ff302.mp3` |
| ízlik | 7/2 | -23.1 / -2.8 | 0.914 | `audio/elevenlabs/087b697198711a435efc8b5b7b03349c.mp3` |
| köret | 7/1 | -21.8 / -7.8 | 0.627 | `audio/elevenlabs/12ba725823479f511d94e6fa76de19e1.mp3` |
| számla | 7/1 | -21.8 / -4.1 | 0.705 | `audio/elevenlabs/3cbe4fdd5ca976ee523e2ea088a3f4b7.mp3` |
| forgalom | 7/2 | -21.8 / -5.2 | 1.019 | `audio/elevenlabs/a34524a7e7b2c1e790a272f7f30ff3ca.mp3` |
| megoldás | 8/1 | -21.8 / -4.2 | 1.228 | `audio/elevenlabs/108732b670dc61a1e21e3cc4ebdcbecd.mp3` |
| munkalehetőség | 8/2 | -21.8 / -4.9 | 1.280 | `audio/elevenlabs/02cf1bb1ba1c1c8c7742013d96761b3e.mp3` |
| település | 8/2 | -21.8 / -6.2 | 1.071 | `audio/elevenlabs/7a6dbd7ce0b7e01242e449e1228488f4.mp3` |
| árcédula | 8/1 | -23.1 / -3.2 | 1.019 | `audio/elevenlabs/f6b9e339873635e173377e01d065f458.mp3` |
| bő | 8/2 | -21.8 / -10.9 | 0.444 | `audio/elevenlabs/eae1801e32d4c739e433958e87519d90.mp3` |
| csíkos | 8/2 | -21.8 / -5.3 | 0.810 | `audio/elevenlabs/a15dfe902a55f15c125dda30d4f95e96.mp3` |
| csizma | 8/2 | -21.8 / -7.7 | 0.601 | `audio/elevenlabs/7aeaf9008146634b784b680dfdbba5a2.mp3` |
| foglalás | 9/1 | -21.8 / -6.4 | 1.149 | `audio/elevenlabs/18d71d5c8cea812aca59b02ed096be73.mp3` |
| kétágyas szoba | 9/2 | -21.8 / -4.4 | 1.646 | `audio/elevenlabs/508154d4b9aec3b69c460f1943a102a2.mp3` |
| szállás | 9/2 | -22.7 / -3.2 | 1.045 | `audio/elevenlabs/f66c846d8c3b580ede79918c418ff389.mp3` |
| tartalmaz | 9/2 | -21.8 / -7 | 0.705 | `audio/elevenlabs/62bcea13b4488b82dffa89dc3a29f5ea.mp3` |
| visszaigazolás | 9/2 | -21.8 / -3.7 | 1.411 | `audio/elevenlabs/f0d279a04fcdef6809937bd9dbbfe440.mp3` |
| azóta | 9/1 | -24 / -3.3 | 0.862 | `audio/elevenlabs/fa2d7de6923df78402db5a6b421c07f4.mp3` |
| egymásnak | 9/2 | -21.8 / -5.4 | 0.679 | `audio/elevenlabs/570e2996efc20575e119e58214eee68a.mp3` |
| ezelőtt | 9/2 | -25.8 / -3.2 | 0.914 | `audio/elevenlabs/358479d104facbd8617f64dfbe0cbdff.mp3` |
| váratlan | 10/2 | -21.8 / -6.5 | 0.993 | `audio/elevenlabs/1d7aa55bfc8675568ee7662ed8e7065f.mp3` |
| véletlenül | 10/1 | -21.8 / -7.1 | 0.993 | `audio/elevenlabs/ad7b765cbc8261434a45cb47a25cf282.mp3` |
| eddig | 10/2 | -25 / -3.4 | 0.784 | `audio/elevenlabs/0f01a4a32f280b96a445fa5351081f8d.mp3` |
| eleinte | 10/1 | -24.3 / -3.3 | 0.914 | `audio/elevenlabs/88b402daff5672dea6e79b7aab0fb92a.mp3` |
| élettapasztalat | 10/2 | -22.7 / -3.2 | 0.940 | `audio/elevenlabs/937cae3043563f4a21f34b813bfef3d8.mp3` |
| magabiztos | 10/1 | -21.9 / -4.6 | 1.202 | `audio/elevenlabs/0ee636ee36ea7df83abaebdd82cf1969.mp3` |
| önállóan | 10/1 | -21.9 / -8.5 | 0.914 | `audio/elevenlabs/073eeb3babc72d106051a581f20175d8.mp3` |
| siker | 10/1 | -21.8 / -3.9 | 0.967 | `audio/elevenlabs/239f7da08e639a255675a51d119dff3e.mp3` |
| határidő | 11/2 | -21.9 / -6.9 | 1.097 | `audio/elevenlabs/22783602c27e2c2e153a358ce1f1a351.mp3` |
| hosszabbít | 11/1 | -21.9 / -4.8 | 1.149 | `audio/elevenlabs/0c50ea4bff78e0701f33ad965020fd5f.mp3` |
| kölcsönöz | 11/2 | -21.8 / -5.6 | 1.097 | `audio/elevenlabs/b197376948532eb261042f1ab17420f0.mp3` |
| olvasójegy | 11/2 | -21.8 / -6.3 | 1.097 | `audio/elevenlabs/ae4806717c2f8e05f1f8c423ed8cc244.mp3` |
| visszahoz | 11/1 | -21.9 / -3.2 | 1.045 | `audio/elevenlabs/c46b0740a5f17065d6514fabbf6d9370.mp3` |
| elmarad | 11/1 | -22 / -3.2 | 0.862 | `audio/elevenlabs/1a6201b9f319ef0b2823d786f3d7d7e6.mp3` |
| előrejelzés | 11/1 | -21.9 / -7.5 | 1.176 | `audio/elevenlabs/e8a442097ca4bba9eb74ccd02d1b6feb.mp3` |
| helyette | 11/2 | -21.8 / -5.6 | 0.993 | `audio/elevenlabs/a6b04b4cc4defd78e9e68ba7b0456959.mp3` |
| zápor | 12/2 | -21.8 / -4 | 0.705 | `audio/elevenlabs/56f9f8ebe104cdf4959f3bf20a79b800.mp3` |
| bútor | 12/1 | -21.9 / -7.8 | 0.914 | `audio/elevenlabs/daaa2eb5d497b7ca4cd8f2add3a74372.mp3` |
| pakol | 12/2 | -21.8 / -6.6 | 0.679 | `audio/elevenlabs/270676c7f807297adbc53fb5e4a2956a.mp3` |
| szállít | 12/2 | -21.8 / -3.9 | 0.784 | `audio/elevenlabs/df0b90485cfcba0fb6cc749f0a833a1f.mp3` |
| csoport | 12/1 | -21.8 / -6.3 | 0.653 | `audio/elevenlabs/c0e3ef085de4314dac4085953a866f06.mp3` |
| jelentkezik | 12/2 | -21.8 / -5.6 | 0.810 | `audio/elevenlabs/81155d2592f65ccdc09a0fd7a15a887c.mp3` |
| kezdő | 12/2 | -21.9 / -6 | 0.784 | `audio/elevenlabs/5915c169601679fbea3179a89b6628d2.mp3` |
| órarend | 12/2 | -21.8 / -7.5 | 0.914 | `audio/elevenlabs/62f5c28581e4062b28c97944e4f2a5d2.mp3` |
| részvétel | 13/2 | -21.9 / -3.8 | 0.993 | `audio/elevenlabs/5c2b01be27544fdf3262b7a099a9e3a7.mp3` |
| tanfolyam | 13/1 | -21.8 / -6.3 | 0.940 | `audio/elevenlabs/db153e48337ba00697b27aacaa9684ec.mp3` |
| átad | 13/1 | -25.1 / -3.3 | 0.601 | `audio/elevenlabs/37cfa3e686c38276feaba6641cb25682.mp3` |
| csomagol | 13/2 | -21.9 / -5.9 | 0.758 | `audio/elevenlabs/1f05a6669e801a248bc9067fd0536eec.mp3` |
| meglepetés | 13/1 | -21.8 / -5.9 | 0.967 | `audio/elevenlabs/88157fd0cf74bcc6df3309bbcb0a032e.mp3` |
| választ | 13/2 | -21.9 / -7.2 | 0.967 | `audio/elevenlabs/61bbb498bf983042b6b855b4512319ed.mp3` |
| edzés | 13/2 | -25.1 / -3.3 | 0.784 | `audio/elevenlabs/d3b5b5aeb85b95e289d3d1a5344b9678.mp3` |
| fut | 13/1 | -21.8 / -4.4 | 0.784 | `audio/elevenlabs/fb2a7c4c86bc9f79b03c88521e462238.mp3` |
| kezd | 14/2 | -21.8 / -5.7 | 0.522 | `audio/elevenlabs/eabe93044234dbbad6004778261c7fc7.mp3` |
| tagság | 14/1 | -25.2 / -3.5 | 1.045 | `audio/elevenlabs/0d4960afe160b5963c2d786e45ee6d80.mp3` |
| átmegy | 14/1 | -21.8 / -3.5 | 0.705 | `audio/elevenlabs/1aca37ad750f4a70d1994e5b7f2f5cfc.mp3` |
| szemben | 14/1 | -21.8 / -4.4 | 0.758 | `audio/elevenlabs/401ade638458c462f3728c20cbd6e4e2.mp3` |
| foglalt | 14/2 | -21.8 / -8.3 | 0.862 | `audio/elevenlabs/085b6f48dd095d4e0188de3898069c71.mp3` |
| kér | 14/2 | -21.8 / -8.1 | 0.549 | `audio/elevenlabs/23d81cd5aa6326441fc603c0ed3ff235.mp3` |
| visszahív | 14/1 | -21.8 / -3.2 | 0.914 | `audio/elevenlabs/9379de781eaab6d89efa314d13356c26.mp3` |
| belépés | 14/2 | -21.8 / -5.6 | 1.123 | `audio/elevenlabs/3080da7516db544eaab28a6775a1a24f.mp3` |
| csend | 15/1 | -22 / -2.3 | 0.679 | `audio/elevenlabs/2acde576fe5da1b84943a06e51b94489.mp3` |
| megenged | 15/1 | -21.9 / -6.8 | 0.940 | `audio/elevenlabs/09171fcc49e72687081ee6f0fa3c8136.mp3` |
| szabad | 15/1 | -21.8 / -4.2 | 1.071 | `audio/elevenlabs/a129934af12fb72479fcf9ab10a50708.mp3` |
| szabály | 15/2 | -21.8 / -5.8 | 0.993 | `audio/elevenlabs/4cfadc42799df2c538f9fb0f890e2ba4.mp3` |
| tilos | 15/2 | -21.8 / -7.7 | 0.810 | `audio/elevenlabs/71926df9f55e58038b9d602133088ba0.mp3` |
| átvétel | 15/1 | -22 / -3.1 | 0.862 | `audio/elevenlabs/df9bf299c817079ba4a5ba92c1936e11.mp3` |
| csomagszám | 15/2 | -21.8 / -3.4 | 1.097 | `audio/elevenlabs/93eaa8596d67db403a77c2f3c92211ac.mp3` |
| értesítés | 15/1 | -21.8 / -5.8 | 1.202 | `audio/elevenlabs/f170a88a60603355a8a6d8c0253a4246.mp3` |
| rendelés | 16/2 | -21.8 / -6.4 | 1.149 | `audio/elevenlabs/e93aaaa3ee199566ddfdcc46b969d93e.mp3` |
| szállítás | 16/2 | -21.9 / -3.2 | 1.332 | `audio/elevenlabs/e0a49142e40b55d6f7cd4bf72e225ec6.mp3` |
| egymás | 16/1 | -23.7 / -3.3 | 0.810 | `audio/elevenlabs/18bf108e65954f0697bbcd7b4c9e50f2.mp3` |
| létra | 16/2 | -21.9 / -5.1 | 0.888 | `audio/elevenlabs/c5ca3e07d248acda5e5f3a474b7f8af6.mp3` |
| visszaad | 16/2 | -21.9 / -4.5 | 0.993 | `audio/elevenlabs/7468f0a2622d0d1219ef2875a56aa4d9.mp3` |
| cél | 16/2 | -23.6 / -3.1 | 0.731 | `audio/elevenlabs/986f1d80a5cda2d71f1785d4b5264a2a.mp3` |
| élmény | 16/2 | -21.8 / -5.5 | 0.731 | `audio/elevenlabs/8242fd47fa38e1c890d003380dfffaf3.mp3` |
| gyakorol | 16/2 | -21.9 / -3.2 | 1.045 | `audio/elevenlabs/096ffa1c63b8cd9598d7f9ed10122164.mp3` |
| megold | 17/1 | -21.8 / -7.8 | 0.888 | `audio/elevenlabs/1fd28ad5c7c990971b6c810a441e129e.mp3` |
| önálló | 17/2 | -21.8 / -5.1 | 0.940 | `audio/elevenlabs/9dbe9e59605996871417c8d92decf1a6.mp3` |
| szervez | 17/2 | -24.8 / -3.3 | 0.967 | `audio/elevenlabs/6b73e87c596613015dc5b87b660f5882.mp3` |
| egyszínű | standalone/2 | -21.9 / -6.7 | 0.914 | `audio/elevenlabs/eba490e08f0afe45bfd00df50c652d00.mp3` |

Manifest-only leltár: **A1 core-word 334/334, A2 core-word 274/274, A2 independent-listening 46/46**. A1 bevezető 5/5, A1 hallás-cue 57/57, A1 ábécé 5/44, A2 párbeszéd 60/269. A1 összes 804/1955, A2 551/1276, összes deduplikált 1258/3120 (1862 hiány). Nem volt párbeszéd-fordítás hosszeltérés. Node JS szintaxis és leltári assert-ek sikeresek. Következő: a 39 ábécéhang fonetikai QA, 209 A2 párbeszédhang (5441 karakter), majd A1/A2 kötelező példák és előkészítés. Nem élesítés.
