# A2 nyelvtani példák – az elsődleges tanítás és a bővített modellek

2026-12-31 08:36, #56 49513e9be2317cde55e56be59c376cbe87a83a96, #57 398e8df73812e692b1d37e26a8583bae879dcf29, #58/#59/#60 változatlan. Az előző 46 instrukciós tagolást nem ismételtük.

- A 43 kiterjesztett leckében 516 HU/RU/indoklás grammatika-sor állt láthatóan egymás alatt. A #56 pontos, SHA-őrzött `a2-guided-lessons.js` (04a2e3065ee3739cf3b360713b0d7a6f659b2861) 141 eredeti sora minden leckében a #57 pontos prefixje, 43/43 teljes JSON-egyezés, azonos ID. A 375 hozzáadott transzfermodell ugyanabban a sorrendben és minden fordítással/indoklással megmarad, de egyetlen alapból zárt „Дополнительные примеры (по желанию) · N” natív panelben. Elsődleges példák rögtön látszanak, a fő kontrasztív szabály és értékelt nyelvtani kérdés érintetlen. **72,7%-kal kevesebb kezdeti példa** a 43 kiterjesztett leckében (516 →141); #1–3 core eredeti runtime példaszámai 8/5/6 (a 6/3/3 nyers könyvsort a már meglévő közös enrichment bővíti). Azok mind változatlanul láthatók.
- `a2-grammar-primary-prefixes.json` blob a81b31c5aaaed31ea4819dd66be6f653ac47bff8 a pontos 43 eredeti prefix-sorbank a rögzített #56 forrásból. A recept nem puszta darabszám alapján rejt: a teljes aktuális prefix JSON egyezést futáskor ellenőrzi. Eltérő vagy ismeretlen prefix esetén **minden sor látható**, nem tűnik el új tanítás. A1 és #1–3 nem bontódik. Az opcionális fordítás külön natív details mögött, a meglévő önálló felidézés, táblázat, produktív gyakorlás és mondatépítő helye változatlan.
- Hatodik pontos SHA-őrzött, A2-only integrátori recept, az előző négy könyvrecept után:

```sh
node a2-grammar-examples-januari-review.mjs /tmp/a2-book-instructions.js /tmp/a2-book-grammar.js 5fa442250ab64218e10c497102b2d9c82b609469
# -> 41cf57b94e1d2de8a9ecafc31e8dced82491e397
```

A #57 közös termelési `lesson-book.js` 086676a370ebf19d8f33ca80678e007c5d078848, A2 data b5dd83d87a7003a2ea93abb9beae85f810e6eca4, form adapter 38892b1d59f427cc1f83eaad8ca5350554d2723a változatlan. A pontos egyetlen rendercsere visszaállítható. Nincs új kötelező feladat, checkpoint, szöveg vagy hang.

## Tesztek

- `verify-a2-grammar-primary-examples.mjs`: 43/43 prefix, minden HU/RU/indoklás pontos sor, 141+375, core nyers forrás változatlan, eredeti #56 forrás SHA, közös input SHA és fail-open guard. 6 további célzott Node + teljes jelentésaudit 1200/1055/113/39,111 változatlan. 12 régebbi browser script közös kompatibilitási segédje a panelt ténylegesen nyitja, mielőtt a régi opcionális mintát ellenőrzi; valamennyi szintaxis-ellenőrzött, nem teljes régi matrix.
- **92/92 végső valódi Chromium 320/820** 46×2, pontos #56 index/manifest, #60 data másolata, végső könyvjelölt 41cf57b94e1d2de8a9ecafc31e8dced82491e397. 43×2 elsődleges + kezdetben rejtett opcionális példák, core 3×2 mind látható; összes HU/RU/indoklás pontos, az első/utolsó opcionális fordítást natív billentyűs/egeres nyitással ellenőrizve. Felfedés/bezárás nem ír tárolást, nincs vízszintes túlcsordulás, a meglévő 46×2 értékelt nyelvtani kérdés hibás→helyes válasszal a továbblépést ugyanúgy engedi, az opcionális panel nem követelmény. Más lecke eredménye és íráspiszkozata változatlan. **2/2** valódi böngészős eltérő prefix fail-open, **2/2** azonos dokumentum leckeváltás és alapból zárt új panel, **2/2** A1 kontroll. A kezdeti 86/92 próba a három core nyers táblaszámot használó tesztfixture miatt bukott, nem termelési regresszió; a közös, már létező enrichment futtatása után teljes 92/92.
- Reprodukció pinned lokális snapshot + Playwright/Chromium: `A2_REVIEW_DIR=/tmp/a2-snapshot A2_GRAMMAR_PRIMARY_SHARDS=4 node a2-grammar-primary-examples-browser-review.mjs`. Ez nem fizikai Android vagy teljes kombinált CI.

**Párhuzamos tulajdonosi célzott hotfix**: main 57857ad9f05cb63ab9efbf17d6c43e8a916beae0 (báty, pontos #58 már meglévő női felvétel, és pontos főoldali Lajkó Gábor Mesterpedagógus felirat). Nem januári merge, nincs új hang/kredit. Integrációkor a #60 további 32 RU javítását megőrizni: data.js-en csak a célzott egy A1 címszó-csere alkalmazható; main teljes fájl nem írhatja felül #60-at. #58/#59 manifest-unióban a báty és a végső anya egyaránt megmarad.

**Következő:** friss integráció, a közös main hotfix célzott egyeztetése az új #56/#60 munkával és a 6 A2-only recepttel. Ha nem érkezik integrátori változás, ellenőrizd a gyakorlási terhelésben a fő tényleges akadályt (pl. a szókártyák választható kiegészítőinek helye), csak bizonyított problémát javíts; ne ismételd a lezárt 46/46 matrixokat vagy mechanikusan bővítsd a tananyagot. Nincs új hang/kredit, éles fizetés vagy januári merge. Teljes CI, lektor/pilot és fizikai eszközpróba nyitott.
