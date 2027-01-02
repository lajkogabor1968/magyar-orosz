# A2 önálló hallásértés — valódi MP3 és megszakítási QA

2026. december 30., 20:20-as kör. Forrás: #56 `49513e9be2317cde55e56be59c376cbe87a83a96`, #57 kiindulás `9fe032c5ebb2e6a4ec3e31a6d1d7f4d33ca56389`, #60 `c802f3ac2803cdf18a0c61e7a465a686961f338c`. #58/#59 változatlan. Nem élesítés.

## Fájlok és normál lejátszás

- Az aktuális #56 manifest blob `f075da1ade5cf84cf889bd724d8dd02870076f0a`, a 46 új hallásértési szöveg `a2-independent-listening.js` blob `31c7c8c62e9ee5b87b3ed7932731314f21e5eee4`, `speech.js` blob `6274ed2587c8843763673d9d43c0005aed626e64`. A 46 pontos női key 46 külön fájlra mutat, **46/46 #56 Git blob SHA egyezik**, teljes FFmpeg dekódolás hibamentes. 3,42–6,77 mp fájlidő, összesen 223,22 mp. Nem a régi main 7/46 leltára. Nem független akusztikai/anyanyelvi lektorálás.
- A #56 index/manifest, #57 adatok, #60 data/HTML másolat, két korábbi A2 könyvrecept közös jelöltje (`93b9aa530b3c3c40ceed3be8aba0289874cadfb4`) és kontextusforma adaptere (`38892b1d59f427cc1f83eaad8ca5350554d2723a`) lokális pinned assetként.
- **92/92 valódi Chromium MP3-lejátszás** 320/820 px méreten a 46×2 feladatban, valódi Playing/Ended esemény, normál 1× sebesség (nem mesterséges onend). Egér és billentyű, helyes exact MP3 forrás, gombok csak teljes lejátszás után oldódnak fel, átirat addig nem látszik, vegyes helyes/hibás válasz, visszajelzés, átirat önkéntes megnyitása, retry visszazárja, mentett útvonal/pont/íráspiszkozat/quiz változatlan. A megállítás és az izolált 404-gyel kiváltott audiohiba nem nyitotta meg a válaszokat, magyar szöveg csak olvasási lehetőségként nyitható, újrapróba működik. Nem fizikai Android vagy teljes audio-unió.
- A 46 magyar szöveget, orosz kérdést és válaszokat áttekintve a jelölt helyes válasz mindegyikben levezethető a szövegből; a runtime az opciók sorrendjét keveri. A #2 „harmadik emelet” kérdés kifejezetten a magyar számozás szerint kérdez. A szövegek és kulcsok változatlanok, nem új lektori igazolás.

## Három igazolt navigációs hiba és A2-only integrátori jelölt

A normál 92 playback sikerétől külön:

1. #2, #12, #46 mindkét méret: lejátszás közben becsukva az önálló panelt a hang megáll, de újranyitás után a visszajelzés tévesen „Воспроизведение…” marad (6/6 reprodukció).
2. #2 mindkét méret: valódi „előző lépés” gombbal a nyelvtanhoz visszalépve az önálló hallás hangja tovább szól (2/2 reprodukció).
3. #2 mindkét méret: az önálló klip közben a meglévő „Hová költözöl?” párbeszédhang elindítása az önálló lejátszás gombját letiltva hagyja; a panel bezárása már az új párbeszédhangot is leállítja (2/2 reprodukció, két korábbi navigációs javítás jelöltje mellett is).

`a2-listening-navigation-januari-review.mjs`: kizárólag új, SHA-őrzött másolaton alkalmazható hat egyértelmű helyi csere a közös könyvben. A saját A2 hallás-panel aktív lejátszása esetén használja a meglévő stop kezelőt, feliratot/gombot helyreállítja panelzáráskor, lépésváltáskor/eltávolításkor és egy másik A2 könyv-`say()` beszéd indításakor (az önálló lejátszást külön jelzővel nem szakítja meg önmaga). A1-hez nem hívja a stopot; az éppen nem aktív panel bezárása nem oltja ki a másik beszédet. A közös hangmotor, pontozás, mentési kulcs, magyar hangkulcs, A1 és meglévő A2 tartalom közvetlenül változatlan. Nem általános vizsgálat az összes külső hangplugin együttjátszására.

```sh
# A korábbi írás/olvasás receptek után:
node a2-listening-navigation-januari-review.mjs /tmp/a2-book.js /tmp/a2-book-listening.js 93b9aa530b3c3c40ceed3be8aba0289874cadfb4
# c307fa251e527dbbbb842a0b555c1a75692c5201
# Önálló #56 könyvre is külön ellenőrzött:
node a2-listening-navigation-januari-review.mjs lesson-book.js /tmp/a2-listening-alone.js 086676a370ebf19d8f33ca80678e007c5d078848
# 423d79e1f78211a3427361395932892cfbbace92
```

A végső kombinált jelölt **6/6** célzott (#2,12,46 ×2) normál/stop/404/retry/bezárás/lépésváltás, #2-ben **2/2** másik valódi párbeszéd lejátszása után az önálló gomb felszabadul, a panel becsukása nem szakítja meg az új hangot, annak valódi Ended eseménye megérkezik. **2/2 A1 kontroll**: önálló A2 panel nincs, valódi visszalépés és nyelvtan működik, 0 JS hiba. Nem A1 teljes böngészős regresszió.

Reprodukció pinned snapshot + Playwright/Chromium, 46 exact MP3 a #56-ból és a versengő hang `audio/elevenlabs/147dddf522c5ad40737c6f57440a3f20.mp3` ugyanonnan:

```sh
A2_REVIEW_DIR=/tmp/a2-snapshot A2_LISTEN_SHARDS=4 node a2-listening-playback-browser-review.mjs
A2_REVIEW_DIR=/tmp/a2-snapshot A2_LISTEN_ONLY=2,12,46 A2_LISTEN_SHARDS=2 A2_LISTEN_CONTROLS=1 A2_LISTEN_STAGE_TEST=1 A2_LISTEN_EXPECT_COLLAPSE_FIX=1 A2_LISTEN_COMPETE_TEST=1 A2_LISTEN_EXPECT_COMPETE_FIX=1 A2_LISTEN_A1_CONTROL=1 node a2-listening-playback-browser-review.mjs
```

A teszt nem szolgáltatóhívás és nem szintetikus auditált hang. A 404 teszt csak izolált böngészőben történik. 0 új hang/kredit. `verify-a2-independent-listening.mjs` strukturális teszt és mindkét új script/új candidate Node szintaxis PASS.

**Végső regresszió:** a végső `c307fa251e527dbbbb842a0b555c1a75692c5201` jelölten az összes 46×2 normál lejátszás ismét sikeres, **92/92**, 0 JS hiba, valódi playback és teljes végigjátszás. Nem a korábbi 92 első leckeút ismétlése; hangértés opcionális panel. A #56 legfrissebb ismert CI 52573877855 továbbra failure. Következő: a friss integrátor állapot, önálló írás/beszéd pedagógiai minták tényleges felülvizsgálata, csak igazolt nyelvi vagy tanulói akadály javítása; ne ismételjük az audio-leltárt, 46×2 playbacket, a három reprodukált és javított navigációs hibát. Teljes kombinált CI, lektor/pilot és fizikai eszközpróba nyitva.
