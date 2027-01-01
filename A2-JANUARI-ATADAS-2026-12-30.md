# A2 januári átadás – 2026. december 30.

**Integrációs jelölt, nem élesítés és nem hivatalos KER-minősítés.** A célzott A2 pedagógiai munkakör lezárt részeit ne végezzük újra; az integráció és a valós lektor/tanulói próba a következő kapu.

## Pontosan rögzített kiindulás

| PR | Ellenőrzött head | Szerep |
|---|---|---|
| #56 | `49513e9be2317cde55e56be59c376cbe87a83a96` | közös integrációs alap |
| #57 | `f957c44a3b89f5ede85d591d3f0c8d0c7de158fc` | A2 tartalom és regresszió, az átadás előtti kódállapot |
| #58 | `1af77420cfc5047d7a1ac75329af9f18034a127a` | másik asszisztens 164 hangja |
| #59 | `75685e1f931810b4cd5aeaa805df41834ccbd915` | 900 további pontos hang + anya javítása |
| #60 | `c802f3ac2803cdf18a0c61e7a465a686961f338c` | másik asszisztens nyelvi QA |

Az öt headet a munkamenet elején ellenőriztem. A helyi Git szimuláció (`git merge-tree --write-tree <#56> <#57>`) **ütközés nélkül** adta a `bd548d7fa29320c76883f1a27a754b81b4f0b745` tree-t; ez nem GitHub merge, és nem tartalmazza a #60 külön HTML/szótár javításait, az audio-uniót és a három A2-only receptet. A #57 három módosult termelési A2 fájlja a szimulált tree-ben:

- `a2-guided-lessons.js` – `d1e0abeb46d549ccb3f624ded2b60fc52d8ffb38`
- `a2-grammar-drills.js` – `03afc31df286dfad3b07acd6209f1c4b27304bda`
- `a2-clothing-roleplay.js` – `26a7c1fe460f19408eba739d6068e0dd1eac40fa`

A szimuláció megőrizte #56 `index.html` 64c59339053f9f3a912b65d0c98477a83cd6ea83 és manifest f075da1ade5cf84cf889bd724d8dd02870076f0a blobokat, nem hozta vissza a #57 régi alapjának hangállapotát.

## Sorrend az integrátor elkülönített próbaágán

1. Friss #56 állapotból, aktuális PR headek ismételt összevetése után próbamerge #57-et. Ha időközben változott bármelyik közös blob, állj meg **az érintett receptnél**, hasonlítsd össze a friss javításokat; ne kényszeríts régi teljes fájlt. Az előző szimuláció nem helyettesíti a friss próbát.
2. #60 három megmaradt teljes javított fájlja ebben a rögzített állapotban: `data.js` 6238f49399dd0babc6c644e19432b30f8a0a900e, `a2.html` 4fdd777a9384f580bb00605490a9bb37bc196f61, `a1plus.html` e5cd949db3fe004d722178f98e660f75b100fef6; továbbá `verify-a2-unambiguous-gaps.mjs` 1b881775f6dd326fc054c39a21254f526ec635a4. #60 G1–G11 és a guided lábam visszajelzés már a #57-ben egyesítve további A2 QA-val. E három A2 fájlt és a #57 184/368-tétel kompatibilis `verify-a2-claude-grammar.mjs` (8a166a2ac11ad6b74cb5c9c925b259f8b81fb35d) **ne írd felül** a régebbi #60 teljes fájljaival. `emelet` két pontos régi/új RU párja miatt a #57 késleltetett felidézési kompatibilitás is szükséges.
3. Három elkülönített, SHA-őrzött recept, kizárólag fájlmásolaton futtatva. Az integrátor felülvizsgálat után cserélje a közös runtime-ot a próbaágon. Az eredeti közös fájlok a #57-ben érintetlenek.

```sh
node a2-writing-models-januari-review.mjs lesson-book.js /tmp/a2-writing.js 086676a370ebf19d8f33ca80678e007c5d078848
# -> 13c0cc1bea019457af6b000d41350b35aff0d1ed
node a2-core-reading-januari-review.mjs /tmp/a2-writing.js /tmp/a2-book.js 13c0cc1bea019457af6b000d41350b35aff0d1ed
# -> 93b9aa530b3c3c40ceed3be8aba0289874cadfb4
node a2-spaced-context-januari-review.mjs course-review.js /tmp/a2-review.js ff9839d6725a4c4b3d29123a7634ebeb9cbfdc38
# -> 38892b1d59f427cc1f83eaad8ca5350554d2723a
```

4. **Hang:** #56 aktuális 46/46 A2 önálló halláskulcsa már kész (régi 7/46 leltár elavult); #58 és #59 manifestjét kulcsonként egyesítsd, a main célzott `anya` javításával együtt. A 8786 globális egyedi kulcs korábbi ellenőrzött uniójában egyetlen eltérő női `anya` mapping volt: a végső `audio/elevenlabs/1772fcccb9a4498646f255626c08b30f.mp3` (blob c913b837f04af8586264112673a3789fc824dcfc), mai main c1abd47bfc87c66b45cf7ccbba3213c818cae36f; az összes többi régi key/track és fájl megőrzendő. Nincs új hanggenerálás/költség. 2158/3120 A1/A2 auditált egyedi szöveg pontos női kulcsa kész az unióban, 962 további hiány, 190 A2 olvasósor és 39 A1 ábécé külön QA. Az összes A1/A2 kötelező szó/példa/előtanítás és A2 párbeszéd/önálló hallás pontos női kulcsa kész; nem fonetikai lektorálás. Gábor további jóváhagyása és igazolt új kerete nélkül a 10 298,97 elköltött kredit után **0 új költség**.
5. A próbaágban egy friss release cache verzió az indexben a módosult `a2-guided-lessons.js`, `a2-grammar-drills.js`, `a2-clothing-roleplay.js`, `lesson-book.js`, `course-review.js`, `data.js`, `audio/elevenlabs-pilot.js` hivatkozásokra. Ellenőrizd a közvetlen A2/legacy oldalak és régi linkek működését, frissítést/reloadot. A PWA jelenlegi service worker hálózati navigáció és offline tájékoztató fallback; **nem teljes offline tananyag**. Mainbe nem kerül januári merge, éles fizetés vagy Play publikálás tulajdonosi jóváhagyás nélkül.
6. Teljes kombinált CI, nem csak A2 céltesztek. #56 latest ismert run 52573877855, job 162672780114: 7 bukás. Öt review-panel teszt (A2/B1/B2 five-minute, mission-spacing, trainer-review-links): a review menü megnyitja, a teszt felesleges summary kattintása bezárja. Ellenőrzött UI viselkedés; az öt teszt javítását és teljes újrafuttatását az integrátor végezze, ne rejtsünk el tényleges regressziót. Két további A1 teszt (conversations #101 rejtett landingStart és listening-recall #168 eltérő blokk szöveg) továbbra vizsgálandó. A két A2-only közös runtime jelölt, form adapter és #60 adatmásolat együtt tesztelve; a teljes audio-unió és frissített cache **nem futott együtt a teljes CI-vel**.

## A2 pedagógiai átadási állapot

- 1200/1200 forrássor feloldva: 1199 igazolt HU/RU jelentés +1 pontos alias (#524 → #523), 942 aktív modell és 113 eltérő kezdetben rejtett felidézési jelentés (1055 külön); 111 későbbi promptkapcsolat. Nem azonos az elsajátítással. Nem szükséges további mechanikus panelek vagy szókincsduzzasztás.
- 46 normál hatlépéses lecke 92/92 teljes első útvonal 320/820 méreten, 578/578 szintetikus helyes szóválasz, visszatérés és eredmény. 46 külön olvasás és 46 rejtett írásminta mindkettő 96/96 jelöltpróba; 230 olvasási sor, 233 írásmodell-pár. 46×8 opcionális nyelvtani sprint, 39 önálló rövid válaszhelyzet (86/86), 289/289 késleltetett kontextusformás kártyapozíció jelöltben, régi mentés megőrizve. A produkciós minták önellenőrzés, nem automatikus nyelvtani/akcentus pontozás.
- Leckeazonosító, magyar audio szövegkulcs, kötelező válaszok/pontozás, A1 és meglévő mentés változatlan. Az aktuális A2 9,5/10 minőség csak független magyar/orosz lektor, 6–10 valós próbatanuló, fizikai Android/tablet/asztali, teljes kombinált CI és a külön fizetési/jogosultsági kapu után állítható. Céldátum: január vége, nem garancia.

## Mai célzott ismételt teljesítés

A pontos fenti jelöltben a normal learner belépő (`?level=A2&lesson=N`), valódi billentyűs UI, szintetikus izolált profilok. #56 index/manifest, #57 A2 adatok, #60 data/HTML másolatok, a két közös A2-only könyvjelölt és a course-review adapter; a fenti blobellenőrzések sikeresek. E vizsgálat nem a már végigjárt 46 első út puszta ismétlése.

- **6/6 normál, 4/4 legacy-format retake**: #2 lakás 10/10 → 9/10, #12 ruházat 6/6 → 5/6, #46 zárólecke 6/6 → 5/6, mindkét méreten. Legacy #2 és #46: a régi formátumot szintetikusan a bestScore/bestMax/attempts mezők eltávolításával állítottuk elő. A korábbi legjobb 100% és a legutóbbi alacsonyabb eredmény, az egyetlen tényleges hiba és attempts=2 együtt megmaradtak. Javító mini-feladat nem írta felül a pontot.
- A tartós teszthám további ellenőrzéssel bővült: valós újbóli betöltés a második eredmény után, a teljes mentett rekord, 100%-os választójel, íráspiszkozat, más leckék rekordjai egyeznek. **4/4 célzott utópróba** (#12 normál, #46 legacy ×2 méret) sikeres. A #46 ismételt szintzárás meglevő szándékos kezdőlépés-resetje nem adatvesztés. Összesen 14/14 célzott retake-futás, a négy utópróba átfed, nem új lecke.
- Reprodukció (pinned, helyi asset útvonal, browser bináris és Playwright telepítve): `A2_FULL_BOOK=lesson-book.js A2_FULL_ENTRY=learner A2_FULL_NUMBERS=2,12,46 A2_FULL_PINNED_ASSETS=1 A2_FULL_KEYBOARD=1 A2_FULL_SHARDS=2 A2_FULL_OPTIONAL_MODELS=1 node a2-full-lesson-browser-review.mjs`; legacy: `A2_FULL_LEGACY=1 A2_FULL_NUMBERS=2,46`. Az új reload ellenőrzést #12 és #46 célzottan igazoltuk.
- 26 célzott Node tartalmi/szerkezeti teszt + a #60 külön gap teszt, teljes 1200-soros audit sikeres; egy további guided-map browser script közvetlen checkoutos futtatása Playwright importhiány miatt el sem indult, a célzott browser tesztek a rendelkezésre álló Playwright-környezettel sikeresek. Nem teljes CI. Friss GitHub #56 workflow 52573877855 továbbra failure. A jelen körben **nem kellett termelési kódot módosítani**, a felismert korábbi hibák már javítva voltak; új teszthám és integrátori részletes átadás került a #57-re, nem a közös runtime-ra.

Következő: a friss integrátor állapot ellenőrzése, célzott A2 önálló hallás technikai lejátszás és megállítás/hibás audio viselkedés az exact 46 meglévő #56 fájllal, **új gyártás nélkül**, ha az integrátor még nem igazolta. Utána független HU/RU lektor és valódi próbatanuló visszajelzése alapján a tényleges hibák javítása; ne ismételjük az első normál, retake vagy leltár lezárt körét.

## 20:20 – negyedik A2-only integrátori recept, hallásértési navigáció

A 46/46 #56 önálló hallás MP3 mind dekódolható; 92/92 tényleges 320/820 böngészőlejátszás. Három valós hiba: panelzárás után beragadt felirat, lépésváltáskor tovább szól, másik A2 könyv-`say()` beszédnél beragad a gomb és panelzárás leállítja a másik beszédet. A külön `a2-listening-navigation-januari-review.mjs` receptet **a fent rögzített két könyvrecept után** alkalmazd:

```sh
node a2-listening-navigation-januari-review.mjs /tmp/a2-book.js /tmp/a2-book-listening.js 93b9aa530b3c3c40ceed3be8aba0289874cadfb4
# -> c307fa251e527dbbbb842a0b555c1a75692c5201
```

6/6 végső célzott stop/404/retry/panel/lépés, 2/2 konkurens hang helyesen folytatódik, 2/2 A1 kontroll, végső teljes playback 92/92. Közös hangmotor, A1, kötelező pontok, text keys és mentések változatlanok. Nem merge, nem élesítés, 0 új hang/kredit. [Részletes hang QA](A2-HALLAS-LEJATSZAS-2026-12-30.md). A course-review adapter 38892b1d59f427cc1f83eaad8ca5350554d2723a változatlan, teljes integrációs CI továbbra szükséges.

## 2026-12-31 08:20 – ötödik A2-only integrátori recept: fő instrukció és opcionális ismétlés

A 46 eredeti instrukció szövege veszteség nélkül tagolva (28 998 → 11 870 azonnal látható karakter, nem számítva a panelcímeket); önkéntes beszéd/recall alapból zárt „Дополнительно: устная практика и повторение (по желанию)” panelben, magyar minta külön zárt. Az előző három könyvrecept után:

```sh
node a2-writing-instructions-januari-review.mjs /tmp/a2-book-listening.js /tmp/a2-book-instructions.js c307fa251e527dbbbb842a0b555c1a75692c5201
# -> 5fa442250ab64218e10c497102b2d9c82b609469
```

92/92 teljes új panelpróba, 4/4 válaszadás panel nélkül, 2/2 azonos dokumentumon leckeváltás, 2/2 A1 kontroll, 10/10 adaptált minta-retake; 46/46 pontos szöveg visszaállítás. [Részletes QA](A2-INSTRUKCIO-TERHELES-2026-12-31.md). A course-review adapter, A1, pont/ID/mentés, min=5/8, HU audio és minden új/korábbi A2 adat megmaradt. Nem merge, 0 új hang/kredit.

## 2026-12-31 08:36 – hatodik A2-only recept, opcionális nyelvtani példák

A #56 43 bővített leckéjének eredeti 141 sora pontos prefix, #57 516 sor; a plusz375 modell a meglévő tartalom változtatása nélkül zárt „Дополнительные примеры” panelben. 46/46×2 végső playback nélküli UI/nyelvtani gate próba, 2/2 fail-open, 2/2 leckeváltás, 2/2 A1. Az előző négy könyvrecept után:

```sh
node a2-grammar-examples-januari-review.mjs /tmp/a2-book-instructions.js /tmp/a2-book-grammar.js 5fa442250ab64218e10c497102b2d9c82b609469
# -> 41cf57b94e1d2de8a9ecafc31e8dced82491e397
```

A pontos `a2-grammar-primary-prefixes.json` a #56 forrásból, eltérésnél fail-open (minden példa látható). Form adapter 38892b1d59f427cc1f83eaad8ca5350554d2723a változatlan. [Részletes QA](A2-NYELVTANI-PELDA-TERHELES-2026-12-31.md).

**Main 57857ad9f05cb63ab9efbf17d6c43e8a916beae0**: Gábor külön kérte a „bátya”→„báty” címszót és a főoldali orosz Lajkó Gábor Mesterpedagógus feliratot. Pontos #58 női báty MP3 f540e554a68893abae0d8a6d8e591bed (blob 419a7b03e742bfa6dbc97a9d839cf6d03016b90b), a végső anya megőrizve. A main konkrét egy A1 data.js címszó-cserét és history/adaptive kompatibilis aliasokat, A1 forrásokat és teacher-creditet megőrizni a scratch integrációban; a #60 teljes data.js A2 fordításjavításait nem írjuk felül. 0 új hang/kredit, nem januári merge.


## 2026-12-31 11:20 – pontos konfliktusfeloldási recept és kombinált utópróba

A #56/57/58/59/60 és main fejeket ellenőriztem, a #56 CI 52573877855 még failure. Szimulált Git: #56 + #57 (369564f3) ütközésmentes tree `4fe8b9728c3608782378462f0606d1b172d46be6`; #57 + #60 egy add/add konfliktus `verify-a2-claude-grammar.mjs`, ahol a #57 184/368 kompatibilis változata (8a166a2...) a megőrzendő. #58+#59 konfliktus: manifest és index; #56+main konfliktus: manifest, data.js, index. A standard merge **nem** elég.

Az új [a2-integration-conflict-review.mjs](a2-integration-conflict-review.mjs) (`6db54122acfbbd3e222990dd3c98cb209e305e67`) a hat pontos commitból, új üres könyvtárba elkészíti a nyolc SHA-ellenőrzött jelöltet; az ágakon **nem** módosítja a közös forrásokat. Futtatás a repo helyi másolatában, az ott rögzített hat ref letöltése után:

```sh
node a2-integration-conflict-review.mjs /tmp/januari-konfliktus-jelolt
```

- `data.js` 517bda2e0fb775f45e29c54c9170c76adcfda6ff: #60 **mind a 32 A2 sora** és összes többi adata érintetlen; egyetlen A1 címszó a main pontos báty javítása. A main teljes A2 adata nem kerül vissza.
- `audio/elevenlabs-pilot.js` e55c74ac61f2c4f829995ae59c30c59ef9d66a51: 8786 kulcs, a négy Git fa 9195 egyedi MP3 útvonala (útvonal-azonosság esetén blob is egyezik), minden hivatkozott fájl megvan a forrásfák uniójában, 19 track byte-tartalom szerint azonos, egyetlen engedett eltérés a végső contextual anya. Régi bátya és pontos báty is megvan. Nem hanggenerálás és nem független fonetikai lektor.
- `index.html` 64d7e20a9ee61b6163065c26d6053a36a02e80d6: #56 eredeti script-sorrend, vesszős main teacher credit, 11 friss cache-hivatkozás. `tanulasi-terkep.html` 7ea4c845a8bcb156a788da3c7da5fdedfdc5cd42 ugyanazon új A2 guided cache; `a2.html` 181b0e693343284b86465c4a660dd99fe00a5759 és `a1plus.html` a57978a7ad5e1f6d761c4613e33e253f8324938c a #60 javított tartalmával és friss manifest hivatkozással.
- Valós új integrációs regresszió: `verify-a2-complete-path.mjs` régi cache stringhez kötött, a friss jelölttel bukott; az elkülönített tesztjelölt (6a092301b64bcc3df1861687717fea1dbd5afc27) mindkét oldalon pontosan az új közös címkét követeli. A javítás után 45 A2 és 45 A1 transfer kapcsolat és mind a 46 lecke szerkezete sikeres. A #60 hiányos mondatok, #57 368 grammar sprint és main báty/legacy mentés Node teszt sikeres.
- Elkülönített **kombinált** 6/6 Chromium: A1 főoldal és báty exact native playback 390/820 (2/2); A2 #2 és #46 320/820 normál hatlépéses út (4/4, 32/32 helyes szóválasz, visszatérés és best=100%). Valós böngésző, szintetikus profil; a hat A2-only recept 41cf57b94e1d2de8a9ecafc31e8dced82491e397, course-review 38892b1d59f427cc1f83eaad8ca5350554d2723a; a négy manifest teljes uniója és #60/main targeted javítások ugyanabban a scratch jelöltben. A két A1 audio-clipet pontos helyi Git fájlokból szolgáltuk ki, nem a teljes 9195 fájlt. A teljes kombinált CI, minden közvetlen régi HTML cache-felülvizsgálata, fizikai mobil és független magyar/orosz lektor/pilot továbbra nyitott.

Következő: a friss integrációs visszajelzések alapján a #56 CI ténylegesen fennmaradt A2 review-panel regressziójának elkülönített, érdemi javítása; ne ismételd a már lezárt teljes A2 lecke/hallás/grammatika auditokat. A teljes integrátori egyesítést külön kell végrehajtani, új kreditet, élesítést, közös runtime-írást nem indítottam.

## 2026-12-31 14:20 – két A2 review-panel CI-hiba lezárva

A régi két teszt 30 mp-es timeoutja elkülönített #57 checkouton ténylegesen újra előállt: a `workshopPanel('review')` megnyitja a panelt, a második summary kattintás bezárja. A két A2 tesztben nyitott panel és látható célzott link ellenőrzése kerül a felesleges kattintás helyére. A teljes korábbi próbák változatlanul futnak, 2/2 A2 napi rutin + 2/2 négytrainer teszt (8/8 trainer út), 390/820 px, exit 0; három pontos helyi Git MP3, valódi playback. [Részletes QA](A2-REVIEW-CI-2026-12-31.md). A1/B1/B2, közös navigáció/runtime/hang/pont/mentés változatlan. A #56 régi CI továbbra piros; a három más szintű review-panel teszt és két eltérő A1 bukás integrátori feladat, utána teljes kombinált CI, fizikai mobil és lektor/pilot. Nem merge, nem élesítés, 0 kredit.


## 2026-12-31 16:38 – teljes helyi kombinált kiadási tesztlista lezárva

A #56 + #57 + #58 + #59 + #60 + main + #61 elkülönített, pontosan rögzített jelöltje **113/113 helyi workflow-teszt exit 0** (négy új test-regresszió javítása és célzott újrafuttatása után); 96 smoke forgatókönyv 390/1024, 28/28 teljes hallás/recall hang és szünet, 28/28 külön adaptív blokkút. A1 conversations Home/Practice navigáció, listening/recall külön blokk- és kártyafelirat + ténylegesen tanult adaptív jelentés, pontos végső báty hash; mindhárom A1 tesztjavítás csak integrátori scratch recept. Három A2 recept-teszt #57-en már a friss és alap runtime esetén egyaránt 3/3. A #57 két jobb review tesztje megmaradt, #61 csak három nem átfedő. Fizikai 9195 MP3, 8786 kulcs, 0 hiány, #60 mind a 32 A2 adatsora, main pontos credit, 48 közvetlen cache-hivatkozás frissült. Két külön scratch build byte-azonos. [Teljes reprodukció és eredmények](A2-KOMBINALT-CI-2026-12-31.md): `bash a2-january-combined-candidate-20261231.sh /tmp/januari-uj-jelolt`. Ez **nem** GitHub Actions zöld státusza (helyi Node24/Playwright1.57/Chromium158), a #56 régi futás piros, az integrátor pontos jelölt-ágán rerun szükséges. Nincs merge/élesítés/kredit; fizikai mobil, független HU/RU lektor és valódi pilot/fizetési kapu nyitott. Ne ismételd a lezárt A2 ellenőrzéseket.


## 2026-12-31 18:06 – tényleges GitHub Actions kiadási jelölt: 113/113 PASS

A #57 izolált, read-only workflow-ja a korábban elkülönített, SHA-rögzített jelöltet az eredeti kiadási környezettel (Ubuntu 24.04, Node22, Playwright1.55, Chromium) sikeresen összeállította és lefuttatta: [run 52998965743, job 164100065522](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/52998965743/job/164100065522), `Pinned January candidate: 113/113 checks passed`, 96 smoke; minden joblépés success. A #56 régi piros ellenőrzését nem módosítja, a #57 pontos pinned jelöltje **tesztelt, reprodukálható integrátori átadás**, nem éles kiadás. [Részletes QA](A2-KOMBINALT-CI-2026-12-31.md). Változatlan kódra ne ismételd; a következő kapu az integrátor egyeztetett integrációja, független magyar/orosz lektor, valódi próbatanulók, fizikai mobil és fizetési jogosultsági próba. Nincs közös/termelési módosítás, új audio/kredit vagy merge/élesítés.
