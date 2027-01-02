# A1/A2 mobilos és tabletes teljes lecke-layout audit
2027-01-02. #72 pontos review alap. Nem új pedagógiai tartalom, nem fizikai eszközteszt.

## Ténylegesen azonosított hiba és javítás
360 px-en a helyesírási magyar ékezetbillentyűk közül hat 38,9–43,9 px széles volt (a magasság 47,6 px). A1 és A2 első három-három lecke: 6/6 érintett helyesírási szakasz, 36 ténylegesen bejárt stage. Mivel ezek rövid címkéjű, de gyakran használt érintőgombok, az A1/A2 lecke `#integratedAccentKeys > button` célzott minimuma 44×44 CSS pixel. A flex wrap megmarad, így az ékezetek nem okoznak túlcsordulást. A CSS cache URL frissítve; B1/B2, tananyag, hang, leckeazonosító és pontozás változatlan.

## Ellenőrizhető teljes mátrix
`tests/a1-a2-mobile-layout.mjs`: valódi Chromium, touch/mobile emuláció, 46 A1 és 46 A2 lecke × 360, 390, 412, 768, 820 px. Egy kontextusban valós lecke-select és előző lépés gombok segítségével mind a hat tényleges stage bejárása, szintetikus mentett checkpointtal. **Layout/használhatósági audit, nem a tananyag teljes újramegoldása.** A korábban ellenőrzött A2 teljes útvonal és a smoke külön bizonyíték.

Vizsgálat: dokumentum és látható elemek vízszintes túlfutása, levágott elemek, nested vízszintes görgetés, lényegi aktív gombok 44×44 CSS px (függetlenül a felirat hosszától), nem szándékos kontroll-átfedés, navigációs menü, programozott fókusz és 420 px magasra szűkített viewport mindkét írási stage-en (szimulált billentyűzet), tényleges Playwright trial click az ékezetgombra. A csukott details/hidden elemek és szándékos sticky sáv nem tévesztendők össze valóban egymásra csúszó gombokkal. JS-hibamentesség, pontos lecke- és stage-szám ellenőrzése.

Lokális:
- Reprodukció: 6 lecke, 36 stage, 12 szimulált billentyűzet, 360 px; kizárólag ékezet célméret.
- Javítva: 360 px-en mindkét szint **46/46 lecke**, együtt **552/552 stage**, 184 szimulált billentyűzet-fókusz; 0 észlelt alap-layout/célméret/átfedés, 0 JS-hiba. A kibővített nested-scroll/menü ellenőrzés erre a futásra még nem vonatkozott, külön végső mintákon és a CI-ben ellenőrizendő.
- A kibővített gate próbája 360 és 820 px (A1 és A2 kontrollok). A pontos 10-job CI-mátrix `.github/workflows/january-a1a2-mobile-layout.yml` 460 lecke-megjelenítés, 2760 stage, 920 billentyűzet-szimuláció és 10 navigációs kontroll célja; csak a tényleges sikeres jobokat tekintjük lezártnak. Célszerű az artifact JSON eredményeiből összesíteni.

## Nyitott
Fizikai Android/iOS/tablet, valódi virtuális billentyűzet és hangszóró/MP3-lejátszás, teljes fiók-identitáshoz kötött automatikus aktív progress. Nem történt ElevenLabs-kredit, fizetési tranzakció, élő adatbázis-változás, merge vagy élesítés.
