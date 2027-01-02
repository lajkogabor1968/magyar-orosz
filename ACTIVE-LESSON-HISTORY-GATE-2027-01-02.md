# A1–A2 helyreállítás korábban használt készüléken

## Reprodukált hiba
A #83 kizárólag tiszta szintű célprofilt enged. A korábban rendben befejezett, kizárólag lezárt leckét tartalmazó böngésző ugyanúgy ütközésnek minősült, mint a ténylegesen félbehagyott munka. Ez valós telefon–tablet használatnál akadályozza a folytatást.

## Javítás
A #84 pontos review-only alapjáról, a meglévő egyszeri explicit fiókátvitelen belül. A közös merger marad; a céllecke semmilyen korábbi helyi leckeadatot vagy pontot nem tartalmazhat. Minden korábban elmentett, e szinthez tartozó helyi pozíció/leckeadat csak hiteles pontpár **és** lezárt kvízrekord mellett elfogadható. A retake, hiányos/hibás régi állapot, azonos céllecke korábbi adata és régi inkompatibilis A1 számozás blokkol. Kizárólag a könyvjelző és az új lecke állapota kerül át, a régi leckék eredménye, draftja, kvíze, checkpointja és a korábbi magasabb guided frontier változatlan. Az eredeti többkulcsos restore guard/rollback és szerver CAS változatlan. Nem automatikus szinkron, nem éles adatbázis-módosítás.

A2 account URL a szintet előválasztja; orosz leírásban a lezárt pont/aktív lecke külön mentése és a használt készülék feltétele egyértelmű. Fiók/API továbbra network-only, 86 pontos PWA hash frissítve.

## Teszt
Helyben 32/32 Node/PGlite + Edge mock, a korábbi 31-et is beleértve. Actual Chromium A1 360 és A2 820: 8/8 composite; a tényleges helyreállítás a másik már használt azonos szintű profilban, régi 6/6 best, kvíz és írás megmarad, exact card/spelling. A Node kontroll A1/A2 lezárt történet, retake, azonos cél és hiányzó lezárás, A1 legacy migration; nincs módosítás tiltott esetben. A teljes viewport, valamint a backup/Premium/PWA regresszió külön GitHub Actions futásban. További fizetős kredit, élesítés, pénzügyi tranzakció és pedagógiai szerkesztés nincs.
