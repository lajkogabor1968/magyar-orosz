# A1→A2 világos, önkéntes következő lépés – januári jelölt

2027-01-02. #75 pontos review alap. Orosz felület, meglévő tananyag, hang, leckeazonosítók, pontozási szabályok és mentések érintetlenek.

## Reprodukált navigációs hiány
A végigjárható A1 guided route 46. leckéje után, valódi Chromium 390 px, a kezdőlap egyetlen elsődleges gombja csak „Повторить” feliratot mutatott és A1-re vitt. Nem mutatott konkrét A2 lépést, a tanulónak magának kellett kitalálnia a szintválasztást. A2 közvetlen leckelinkről a kezdőlapra visszatérve a URL-ben megmaradt a lesson paraméter, ezért újratöltéskor ismét a leckébe juthatott.

## Javítás
- A végigjárt A1 útvonal után a meglévő elsődleges gomb konkrét következő A2 leckét mutat. Ha már van A2 haladás, a mentett leckéhez és szakaszhoz vezet; ha nincs, A2 #1 első lépés. Ha A2 már teljes, ismétlést ajánl. Orosz, rövid háromlépéses Anna-ajánlás. Minden esetben jól látható, önkéntes „Повторить A1” lehetőség.
- A tényleges utolsó A1 lecke lezárásakor, ha a guided route teljes vagy minden A1 lecke lezárt, a completion panel konkrét következő A2 leckét ajánl és az eredeti home gomb megmarad. Ez nem CEFR-vizsga vagy automatikus szintváltás; a felhasználó szabadon dönt. A mentett A2 íráspiszkozat, pontszám és pozíció érintetlen.
- A2 kezdőlapra visszatéréskor a közvetlen lesson/guided paraméter törlődik ugyanúgy, mint A1-nél, így a reload nem nyitja újra önkényesen a leckét.

## Ellenőrzés
- A1 befejezett route baseline 390 px: 1/1 valódi Chromium.
- Javított A1→A2 két eset/méret (360/390/412/768/820 px): meglévő A2 #9, pontos 5/6. lépés, előző score/best és íráspiszkozat megmarad; A1 ismétlés önkéntes; új tanuló A2 #1, első lépés, nem kell vizsga/regisztráció; home reload. Továbbá tényleges végső A1 #46 guided 10/10 kvízmegoldás, completion panel A2 #9 célja és mentett piszkozat.
- A korábbi quick-placement valódi browser teszt paraméterezve a kért öt nézetre (nulla magyar, „nem tudom” korai lezárás, három választható Anna-lépés, 0 tesztírás a haladáshoz, pontos A1/A2 ajánlott első lecke; B1/B2 változatlan kontroll). Helyi két méret és CI öt méret; egyértelműen nem hivatalos CEFR-vizsga.
- Külön read-only CI és új smoke. B1/B2 tananyag, fizetési rendszer, Noémi hang, #75 review tartalmilag nem változott.

Nincs merge/élesítés/kredit/fizetés. Teljes automatikus profil/aktív fiókszinkron, elkülönített valódi sandbox, fizikai mobil és lektor/pilot továbbra nyitottak.
