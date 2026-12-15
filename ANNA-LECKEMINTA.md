# Anna leckemintája · A1–B2

A főleckék közös, oroszul megjelenő váza:
1. **Познакомьтесь с материалом** — Ismerd meg a tananyagot.
2. **Потренируйтесь** — Gyakorolj.
3. **Проверьте себя** — Ellenőrizd magad.

Az „Анна, что дальше?” lenyitható útmutató **választható**. Megmutatja, hol jár a tanuló, és egy, az aktuális tevékenységhez illő következő lépést javasol. A magyar változat külön nyitható. Anna megnyitása nem módosíthat haladást, eredményt vagy bármely feladat elérhetőségét. Nem szükséges követni a javasolt sorrendet. A lecke meglévő feltételei ettől függetlenek: például egy mért hallásértési kérdés továbbra is csak a hang végighallgatása után nyílik meg, az olvasó mód külön marad.

- **A1/A2 (46/13 főlecke):** a mentett lecke és a valódi aktuális munkaszakasz adja a javaslatot; ha a lecke engedi a továbblépést, a tényleges gomb nevét mondja.
- **A1 (46 rövid gyakorló):** külön tanulási javaslat az előnézetben, a gyakorlókérdésben és a visszajelzésnél.
- **B1/B2 (10–10 párbeszéd):** a választott olvasó/hallgató mód, az aktuális válaszok és a meglévő ellenőrzés állapota alapján ad javaslatot.
- **B2 (9 tematikus lecke):** az utoljára megnyitott részhez vagy az éppen adott válaszhoz ad tanácsot. A beszéd és az írás továbbra is önellenőrzés, nem automatikus értékelés.

Új leckefelületnél a közös `AnnaLessonGuide.mount(heading, readState)` mintát használd. A `readState` csak olvasson, és valódi képernyőállapotból képezzen `phase` (0–2), `where` (orosz helyzet), `ru` és `hu` mezőt. Az útmutató nem navigál és nem ír a tanulási állapotba. Ne tegyél bele ellenőrzött feladatmegoldást. A felületnek akkor is teljesen használhatónak kell maradnia, ha Anna végig zárva van.

Böngészős próba: `verify-anna-course.mjs`, 390 és 820 képponton, külön olvasási/hallgatási út és független, változatlan pontozás.
