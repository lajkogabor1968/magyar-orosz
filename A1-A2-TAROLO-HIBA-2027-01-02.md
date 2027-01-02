# A1/A2 helyi mentési hiba – egy közös biztonságos újrapróbálkozás
2027-01-02 • #71 pontos review alap. Szabad A1/A2 útvonal, nem az automatikus fiókszinkron vagy teljes böngésző-offline támogatás.

## Igazolt probléma
A #70 kvízválasz már mentette a pontos kérdést, de helyi tárolási quota-hibánál a mentés csendben sikertelen lett, a következő kérdés mégis elérhető maradt. Valódi Chromium A1 és A2, 390 px: 2/2 reprodukció. A route mentése szintén elnyelte a hibát. A lezárt eredmény írása és az aktív kvíz törlése két külön böngészőírás; az eredmény után megszakadt törlés esetén az újranyitás ugyanazt a próbát ismét lezárhatta.

## Javítás
- A #69 meglévő checkpoint pending/retry/figyelmeztetés immár az A1/A2 checkpoint, kvíz és route számára **egyetlen** mechanizmus. Sikertelen íráskor a függő változás memóriában marad, közös orosz figyelmeztetés, újrapróbálkozás és bezárási figyelmeztetés. Nincs csendes sikerjelzés. Külön lap módosítása esetén nem írjuk felül az eltérő mentést; a változatlan baseline-ra explicit újrapróbálkozás engedélyezett. Más leckéhez tartozó kvíz/checkpoint változások megmaradnak.
- A következő kvízkérdés csak a helyi válasz tartós mentése után elérhető; a lezárási eredményképernyő csak a kvíz és route mentése után. Stabil helyi próbazonosító és lezárási marker biztosítja, hogy a route mentése után, de kvíztörlés előtt megszakadó böngésző ugyanazt a próbát ne számolja kétszer. Korábbi best és próbák megőrzése.
- A meglévő backup formátumban **helyi vészmentés** tölthető le a függő route/checkpoint/kvíz rekordokból, ha a böngésző nem engedi a tárolást. Nem felhőfeltöltés, nem küld token/egész fiók adatot. A letöltés nyíltan jelzi: ez fájl, a helyi böngésző még nem mentette az adatot. A meglévő importálás képes tiszta profilba visszaállítani.
- Nem ígérjük a memóriában lévő adat böngészőbezárás utáni túlélését, ha a tanuló sem a tárolást, sem a fájlmentést nem tudja végrehajtani. Nem módosítjuk a nyelvi tartalmat, pontozási szabályt, leckeazonosítót, Premium logikát és hangokat.

## Ellenőrzés
- A1/A2 360/390/412/768/820 px valódi Chromium, quota-szimuláció, letiltott Next, másik tényleges lap konfliktus, vészmentési JSON, retry, completion quota és bezárás/újranyitás idempotencia, korábbi 10/10 best.
- Külön 390 px route pozíció quota + retry + reload A1/A2, külön vészmentés import tiszta böngészőprofilba. Korábbi #69 helyesírás és #70 kvíz folytatás regresszió; teljes smoke külön CI ellenőrzés.
- Review-only, nincs élő adatbázis-módosítás, új audio kredit, fizetés, merge vagy élesítés.

## Hátra
Az egyéb tanulási lokális rekordok (pl. külön írásgyakorlatok és helyi ismétlések) hibajelzésének auditja; #71 opcionális lezárt eredmények szinkronja nem teljes automatikus profil-szinkron. Teljes fiókhoz kötött aktív lecke és félbehagyott válaszok, valós sandbox és fizikai eszköz nyitott.
