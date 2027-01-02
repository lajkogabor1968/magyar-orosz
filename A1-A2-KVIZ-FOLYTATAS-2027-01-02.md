# A1/A2 ingyenes kvíz – pontos kérdés és válaszlehetőségek folytatása
2027-01-02. Elkülönített review ág, a #69 utolsó fejére épül. A tananyag, hang, leckeazonosítók, pontok és Premium logika változatlan.

## Igazolt probléma
A lezáratlan első kvízkérdés sorrendje a böngésző bezárásakor nem volt még mentve. A már megválaszolt kérdés HU szava ugyan megmaradt, de az opciók újrarandomizálódtak, így a tanuló választott hibás opciója akár a képernyőről is eltűnhetett. Valódi Chromium, A1 és A2, 390 px, eltérő determinisztikus RNG a bezárás előtt és után: mindkét hiba 2/2 reprodukció.

## Javítás
- A meglévő kvízrecordban a tanult HU/RU szópárokból választott lehetőségek sorrendje is mentődik; a tényleges kvízszakasz megnyitásakor az első, még meg nem válaszolt kérdés és az opciók is. A következő kérdés generálása után ugyanígy. Nem indítunk háttérben kvízt a puszta anyagelőnézethez.
- Az aktuális szókészletre ellenőrizzük a régi lehetőségeket. Érvényes régi kvíz az eredeti választott opciót is megjeleníti, ha az még a tanult készletben van. Régebbi, opciómeta nélküli rekordból az eredeti sorrendet nem lehet rekonstruálni, de az elmentett választ és az igazolt pontot nem módosítjuk. A #67 meglévő leckeazonosítós import nem változik.
- Előző eredmény, kvíz scoring, ismétlések és tananyag érintetlen. Nem állítjuk, hogy a böngésző által megtagadott tárolás esetén vagy fiókhoz kötött többeszközös szinkronban ez már mindent megold.

## Teszt és további feladat
- Valódi Chromium A1/A2 × 360, 390, 412, 768, 820 px: meg nem válaszolt, már kiválasztott és következő kérdés szó/opciósorrend, valódi processzbezárás és újranyitás, előző lecke pontjának védelme.
- Külön régi opciómeta nélküli kontroll és kódszintaxis; GitHub célzott CI és smoke külön ellenőrzendő.
- Hátra: helyi kvíz/route sikertelen írásának közös, ütközésvédett jelzése, teljes szabad fiókszinkron, fizikai mobil. Nincs merge, élesítés, fizetés vagy új hangkredit.
