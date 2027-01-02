# A1/A2 intelligens ismétlés – első önálló felidézés és hibaprioritás

2027-01-02. #74 pontos review alap, a meglévő StudyHabit rendszer és a tanári kontextusformák megőrzése. Nem párhuzamos új SRS, nem pedagógiai tananyagmódosítás.

## Reprodukált hiba
Valódi Chromium A1/A2 390 px: a book review-ban két azonos esedékességű itemnél a többször hibázott item nem kapott előnyt; hibás első választ követő, azonnali javítás stage1-re ugrott (holnapra halasztotta), és XP-t adott. A már meglévő advanced szókincs guard ezt megfelelően kezelte, a book/grammar A1/A2 nem. Baseline 2/2.

## Javítás
- A meglévő `StudyHabit.practice` rekordban, **csak free book/grammar A1/A2** id-knél: valós hibázási számláló (bounded lapse count). Hiba esetén stage 0, ma esedékes; régi adatok és tanult feladat továbbra is használható. Az esedékes listában a régebbi due első, azonos due esetén a többször hibázott előbb. Kevesebb ismétlés a biztos tételeknél a változatlan 1/3/7/21 napos ütemezéssel, korai helyes válasz nem halasztja a beütemezettet.
- Az azonnali hibás→helyes korrekció pozitív visszajelzést kap, de **nem** lépteti későbbre a kártyát és nem ad új XP-t. Egy review encounter több hibás próbája csak egyszer növeli a hibaszámot; tanult minta megjelenítése sem duplázza. A következő önállóan elindított, elsőre helyes ismétlés léphet előre; ugyanazon napi javítás a review listán marad. A1/A2 korábbi eredmény és lecke pontszám nem változik. B1/B2, advanced, Anna/dedikált rendszerek meglévő viselkedése és A2 tipizált formaadaptáció változatlan.
- A 289 A2 kontextust ellenőrző teszt továbbra is azonos, pinelt `variant()` SHA-t ellenőrzi (a külön technikai answer handler módosult, a korábbi teljes-file SHA már nem azonos). A tananyag vagy meglévő 172 inflektált forma nem módosult.

## Ellenőrzés
- Lokális 20/20 valódi Chromium A1/A2 × 360/390/412/768/820 px (2 eset/méret): azonos nap hibaprioritás, többszöri rossz válasz csak egy hiba, azonnali korrekció XP nélkül és ma esedékes, önálló újrapróba előrelép, grammar guard; B1/advanced kontroll változatlan. Külön 390 px megismételt A1/A2 kontroll, eredeti lezárt pont változatlan, két A2 typed context útvonal (hibás→helyes és minta-felfedés) nem jutalmaz/dupláz.
- 3 determinisztikus Node teszt tényleges StudyHabit forrással: 1/3/7/21 nap, reset, túl korai siker, hibaszámláló, prioritás, régi adat, B1/B2 és advanced kontroll. Két meglévő Node regresszió: A2 ütemezés és 289/289 kontextus (117 meglévő exact +172 teacher-reviewed inflektált).
- Új read-only CI és külön smoke ellenőrzendő. Fiók-szinkron, fizikai eszköz és egyéb dedikált rendszerek nem változtak, nincs új hang/kredit vagy élesítés.

## Hátra
A tanulói ismétlési rutin további jelöltje: a meglévő guest review ütemezés adatvesztésmentes kézi átvitele két nem üres profil között (új párhuzamos rendszer nélkül); automatikus aktív-fiók progress még nyitott. Következő user prioritás a kezdő navigáció, konkrét ajánlott lecke és A1→A2.
