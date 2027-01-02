# A1–A2 pontos szókártya és A1 ötös mini-ellenőrzés folytatása

Alap: a teljes #80 review-only jelölt, `124013ffaa22b0c3fd97cd5ccb4cd43f52b0575a`. Nincs merge, élesítés, hangkredit, nyelvi tartalmi módosítás.

Valódi Chromium #79/#80 baseline 390 px: A1.1 első kártyáról metróra léptünk, megnyitottuk a fordítást, böngészőfolyamat bezárás/újranyitás után telefon, zárt fordítás. A2.1 válaszol → beszélget, zárt fordítás. A kódvizsgálat szerint az A1 ötös kártyablokk két rövid kérdésének állapota (kérdés, sorrend, hibás és helyes választás) is kizárólag memóriában volt. Az első kérdés közepéről visszatéréskor a tanulónak újra kellett kezdenie.

Javítás:
- A meglévő checkpointba az aktuális kártya HU–RU azonosítója és a fordítás nyitott/zárt állapota kerül. Kártyaváltás, fordítás becsukása és nyitása is ment.
- Az A1 ötös ellenőrzés két konkrét célja, az aktuális kérdés, sorrend, kizárt hibás opciók és helyes megoldás utáni állapot mentése. Bezárás után nem kell ugyanazt a helyes választ ismét megadni. Új pontot/gyakorlási bejegyzést csak tényleges választás hoz létre.
- Az eltérő tananyaghoz vagy hibás rekordhoz tartozó kártya/check-azonosítókat nem használja fel, visszatér a meglévő első nem tanult kártya logikához. Korábbi `flipped`, `written`, `a1CheckedBatches`, pontszámok, tananyag és hangkulcsok változatlanul kezelendők.
- A meglévő #79 CAS, quota-figyelmeztetés, Retry és vészmentési rendszer működik a kártya mentésére is. Nem új tárolási rendszer. A függő mini-ellenőrzésnél továbblépés csak sikeres mentés után. A PWA nyilvános shell pontos hash-e frissült; a 92 kártyahangcsomag tartalma nincs módosítva.

Teszt: helyi valós böngésző A1 390, A2 820: konkrét kártya és fordítás, A1 rossz/jó válasz, második kérdés pontos opciói, blokk egyszeri lezárása, szándékos quota-hiba és újrapróba, régi best/attempt megmarad. A GitHub öt viewport × két szint valódi folyamatbezárás tesztje és korábbi storage/quiz/spelling/86 SHA/92 pack/PWA kontroll fut. A teljes aktív fiókszinkron nincs még befejezve; ez a helyi pontos folytatás újabb hiányát zárja le, az aktív transfer későbbi biztonságos alapja.
