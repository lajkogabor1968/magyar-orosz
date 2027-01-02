# A1–A2 helyesírás – pontos folytatás és érthető mentési hiba

2027-01-02. #68 (`31a7635a5134ff4fb89d1a148bf357c983bb25c9`) pontos review alap. A feladat a szabad A1/A2 útvonalban talált tényleges haladásmentési hiány, nem teljes fiókszinkron.

**Reprodukció:** ha a tanuló a 4/6. helyesírási lépésen belül a harmadik szóhoz lépett és részben beírta azt, a böngésző bezárása/újranyitása után az első szót kapta és a részben megírt szó eltűnt. Valódi Chromium, A1 és A2, 390 px: 2/2 reprodukció. A korábban ellenőrzött szavak és hosszabb íráspiszkozat ettől függetlenül megmaradtak.

**Javítás:** a meglévő checkpoint rekordot bővítjük (nincs új párhuzamos haladásrendszer). A pontos HU/RU szópár, a félbehagyott beírt szöveg és az aktuális hiba-próbálkozás is mentődik. A magyar ékezetgombok ugyanezt kezdeményezik; új szó választása törli csak a korábbi szó piszkozatát. Az eltérő szópárra nem kerül át a régi válasz. A korábbi rekordszerkezet, leckeazonosítók, pontok és meglévő checkpoint adatok megmaradnak. A #67 kézi importja az új checkpointot a szokásos szabály szerint kezeli.

**Tárolási hiba:** a sikertelen checkpoint-írás nem marad többé rejtve. A függő adatok az aktív lapon maradnak; jól látható, orosz, akadálymentes figyelmeztetés, újrapróbálkozás, bezárási figyelmeztetés. Az újrapróbálkozás nem írja felül az időközben másik lapon megváltozott rekordot. Ha a böngésző nem engedi a mentést, **nem ígérjük a bezárás utáni túlélést**; szükség esetén a tanuló kimásolhatja a szöveget.

**Teszt:** 10 tényleges Chromium-profilteszt (A1 és A2 × 360/390/412/768/820 px): eredeti szó és félbehagyott szó ékezettel, browser processz bezárása/újranyitása, korábbi eredmény és mondat, mesterséges quota hiba, retry, következő szó üres mezője és újbóli visszatérés. Külön 390 px konfliktusteszt: másik valódi lap módosítása alatt nem írjuk felül az új checkpointot. GitHub CI ellenőrzendő. Nincs nyelvtani/fordítási/pontozási változás, #68, hangok és fizetés érintetlenek.

**Hátra:** ingyenes teljes A1/A2 fiókhoz kötött szinkron, az egyéb tárolási hibák (quiz/route), valódi eszköz és sandbox. Elkülönített review ág, no merge/élesítés/kredit.
