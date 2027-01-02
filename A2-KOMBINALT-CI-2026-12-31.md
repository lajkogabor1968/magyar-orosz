# Januári kombinált A1/A2 kiadás – elkülönített CI-jelölt, 2026. december 31.

Nem élesítés, nem közös ág összefésülése és nem GitHub Actions zöld státusz. A #56 eredeti 52573877855 futása piros; ez a külön helyi, teljes workflow-tesztlista ellenőrzése.

## Reprodukálható, pontosan rögzített jelölt

A #56 49513e9, #57 bcc19e1 (A2 tesztutókövetés 9f18491), #58 1af77420, #59 75685e1, #60 c802f3ac, main 789e570 és #61 f8272dc. A #57 két jobb, célzott linkláthatóságot ellenőrző tesztje megmarad, #61-ből csak B1/B2 five-minute és mission-spacing. A két új A1 tesztjavítás **nem** került az A1 vagy a közös forrásba: az integrátor elkülönített jelöltjéhez pontos input/output SHA-val alkalmazható. Az A1 címszó-hash külön csak azért változott, mert Gábor a 36. indexen a bátya címszót báty-ra javíttatta; a többi 599 címszó és a sorrend ellenőrzötten azonos.

A Git objektumok letöltése után, a repo helyi checkoutjában:

```sh
bash a2-january-combined-candidate-20261231.sh /tmp/januari-uj-jelolt
```

A script **új, repón kívüli** könyvtárba dolgozik; nem ír ágakat, nem telepít. A hat A2 recept és pontos, korábban ellenőrzött main hotfix, #60 mind a 32 A2 adatsora, új cache-hivatkozások, teljes 8786 kulcs/9195 tényleges MP3 fájl (0 hiány), 19 megőrzött track és az egyetlen contextual anya eltérés. A korábbi cache-fixeken túl további **48 közvetlen script-hivatkozás** kapta a közös új címkét; script-útvonal és tartalom változatlan. Két külön építés minden fájlja byte-azonos volt (node_modules kivételével).

| Fájl | Pontos blob |
|---|---|
| lesson-book.js | 41cf57b94e1d2de8a9ecafc31e8dced82491e397 |
| course-review.js | 38892b1d59f427cc1f83eaad8ca5350554d2723a |
| data.js | 517bda2e0fb775f45e29c54c9170c76adcfda6ff |
| audio/elevenlabs-pilot.js | e55c74ac61f2c4f829995ae59c30c59ef9d66a51 |
| index.html | 64d7e20a9ee61b6163065c26d6053a36a02e80d6 |

## Feltárt és javított tesztregressziók

- A1 conversations: a katalógus bezárása után valódi Home navigáció és látható CTA, B1/B2 napi linken pedig a valódi Practice menü. Az eredeti 28 párbeszéd, 56 feladat, önálló eredmény, régi mentés és A1–B2 belépések próbája sikeres.
- A1 listening/recall: külön blokk- és kártyafelirat ellenőrzése; az adaptív szókártya-kaputeszt tényleges orosz kérdéséhez az öt felmutatott HU/RU párból kell a megjelenített, egyértelmű helyes gombot kiválasztani. A régi fix 2./4. szavas választási feltevés valós timeoutot eredményezett. A szünet, reload, azonos hatodik szó és korábbi független hallás/recall ellenőrzései megmaradtak.
- Az eredeti A1 600 címszavas hash csak a tulajdonosi jóváhagyott egyetlen címszót követi; külön báty-regresszió és régi mentés/MP3 ellenőrzés sikeres.
- Három A2 recept-egységteszt az integrált könyv/runtime esetén korábban hibásan újra alkalmazta a már beépített receptet. A2-only tesztek a #57-en javítva. Pontos végső SHA után a helper egyedi inverz horgonyokkal és pontos köztes SHA-kkal állítja vissza a korábbi reviewed forrást; az eredeti szigorú tesztfeltételek és az új, telepített form-adapter eredeti tartalma megmaradt. **3/3 mind a #57 baseline-on, mind a kombinált jelöltben.** Ismeretlen runtime-t nem enged át.

## Lokális release workflow eredmény

Az `.github/workflows/a1-release-review.yml` teljes 113 elemes globlistája (audit-*.mjs, verify-*.mjs, a1-quality-audit.cjs, tools/a1-browser-smoke.mjs), Node 24.24 / Playwright 1.57 / Chromium 158, HTTP 8765, actual browser + helyi hangfájlok. A GitHub workflow Node 22/Playwright 1.55, ezért ezt **nem** nevezzük a GitHub Actions futásának. Első passzban 4 új regresszió (az A1 címszó hash és három A2 teszt) a 111 párhuzamos tesztben, majd mindegyik javított ténylegesen újrafuttatva exit 0. Az A1 conversations külön exit 0. A teljes smoke 96 sikeres forgatókönyv 390/1024 px. A végleges listening/recall ellenőrzés eredményét az alábbi záró megjegyzés adja.

**Záró eredmény (16:38 Budapest): mind a 113/113 külön workflow-teszt exit 0** a javított, azonos termelési jelöltön (a négy tesztjavítás célzott újrafuttatással). A listening/recall teljes újrafuttatása: 28 dekódolt hang, 56 értékelt hallásértési kérdés, audio-only pontozás, 28 önálló mondat, 1/3/7 napos ismétlés és 28 mentett ötszavas szünet. A külön megismételt célzott adaptív kapu/szünet útvonal 28/28. A #56 eredeti öt review-tesztje és két A1 bukása így mind megoldott a kombinált helyi jelöltben. A tesztjavítások nem módosítanak tananyagot, pontokat, mentett azonosítókat vagy hangfelvételeket; nincs új kredit. A GitHub Actions az integrátor pontos jelölt-ágán még futtatandó. Független magyar/orosz lektor, tanulói pilot, valódi fizikai Android/tablet, fizetési jogosultsági teszt továbbra nyitott. Ne ismételd meg a lezárt A2 mátrixokat pusztán darabszámért.


## 17:20 – tényleges GitHub Actions indítása

A #56–61 ellenőrzött fejei és a main érintett kódja változatlan. Az izolált #57 ágon új, kizárólag erre az ágra és saját workflow-fájl változására szűrt, `contents: read` CI-workflow: `.github/workflows/a2-january-pinned-candidate.yml`, commit `330bd38f92078ec31d449e8aebaa5ab0c924a246`. A közös release workflow-t nem módosítja, a runneren építi a pontos scratch jelöltet, az eredeti Node22/Playwright1.55.0, Chromium és 113 elemes tesztlista alapján. [GitHub Actions futás 52998965743](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/52998965743), job 164100065522: a checkout, Node setup és a pontos jelölt összeállítása már success; a tesztfutás még folyamatban. Nem állítunk zöld státuszt a befejezésig. Nincs A1/A2 termelési fájl-, közös ág-, main- vagy fizetésmódosítás, új audio/kredit, merge vagy élesítés.


## 18:06 – a GitHub Actions teljes kombinált ellenőrzése lezárva

**SUCCESS, 113/113 ellenőrzés** az eredeti kiadási környezettel (Ubuntu 24.04, Node 22, Playwright 1.55.0, Chromium). [52998965743-as futás](https://github.com/lajkogabor1968/magyar-orosz/actions/runs/52998965743/job/164100065522), pontos futtatott head `330bd38f92078ec31d449e8aebaa5ab0c924a246`. Minden joblépés success; a tényleges log zárósora **`Pinned January candidate: 113/113 checks passed`** (17:37:35 Budapest), 96 smoke forgatókönyv szintén PASS, 28 A1 párbeszéd/56 feladat, 28 dekódolt A1 felvétel/56 halláskérdés/28 mentett szünet, 289/289 A2 késleltetett kontextuskártya, a 8786 kulcs/9195 MP3 és #60 mind a 32 A2 adatsora megőrzött. A korábbi lokális 113/113 és a GitHub ellenőrzés ugyanarra a reprodukálható pinned scratch jelöltre vonatkozik. A korábbi #56 52573877855 piros futását ez nem írja felül: #57 külön workflow-ja zöld, az integrátor pontos jelöltje átvehető az egyeztetett integrációs folyamatban. Nem történt merge, élesítés, közös vagy A1 termelési módosítás, új audio/kredit. További kapuk: független magyar/orosz lektor, valódi tanulói pilot, fizikai mobil/tablet, fizetési jogosultsági próba. **A lezárt 113-as mátrixot ne futtasd újra változatlan kódra.**
