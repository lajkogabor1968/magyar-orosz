# A1–A2 fiókban mentett aktív lecke, külön opt-in – 2027-01-02

Review-only, #82 pontos alapjáról. Az eredmény-összevonás #71 korábban csak lezárt kvízpontokra vonatkozott. Ez a kör **egy kiválasztott félbehagyott lecke tényleges, kézi fiókos átvitelét** teszi lehetővé. Nem teljes automatikus, folyamatos háttérszinkron; nincs még igazolt élő Supabase sandbox.

## Tanulói út (oroszul, opcionális)

1. Bejelentkezés után a fiókoldalon: «Перенести незавершённый урок A1–A2 (по желанию)».
2. Külön hozzájárulás az adott böngésző saját aktív leckéjéhez, külön beleegyezés a tanulói szöveg és válaszok fiókban tárolásához. Szint kiválasztása, előnézet: eszköz/fiók lecke és etap. Nem történik hálózati upload puszta bejelentkezés vagy checkbox bejelölése miatt.
3. Egyértelmű, külön megerősítés: fiókba mentés (ha van másik mentés, a gomb explicit cserét jelez), visszaállítás másik eszközön, vagy csak a fiókbeli aktív másolat törlése. A sikeres visszaállításból közvetlen «Продолжить восстановленный урок» link. A másik szint, korábbi eredmények és meglévő helyi munkák változatlanok. Ha az eszközön azonos szintű másik aktív munka van, nem írjuk felül; másik eszköz vagy manuális mentés javasolt.

## Technikai és adatvédelmi szerkezet

- Meglévő #71 `tm_free_progress_snapshot` **azonos fióksora és revision CAS**, új opcionális `active_lesson` oszlop. Nem párhuzamos account/szinkron infrastruktúra. Külön active-read/write akció csak hitelesített fióknak; a normál score-read kizárja a privát aktív szöveget. A score write nem érinti az active oszlopot; az active write nem változtat pontszámon. CAS/idempotens azonos művelet, 409 újraellenőrzéssel.
- RLS/anon/authenticated tiltás változatlan. Az új SQL függvény security invoker, explicit service_role EXECUTE; fióktörléskor ugyanazon FK cascade. Élő adatbázisba nem alkalmazva. `free-active-lesson.sql` a review-only `free-progress-snapshot.sql` **után**, kizárólag izolált sandboxban, párosított Edge/UI teszttel.
- Egyetlen, korlátozott version 1 payload: szint, index, állapot, frontier, az adott leckéhez tartozó checkpoint/kvíz/mini-szöveg/hibás és javított szavak/önellenőrző jelölések. Az új #81 pontos kártya és mini-check is. 32 KB korlát, szerveroldali és kliensoldali strikt mezőlista. Más lecke, B1/B2, Premium, hitelesítési adat, hangfelvétel, fiókprofil vagy tetszőleges localStorage-kulcs nem kerül elküldésre. A tanulói szabad szöveg szándékos, külön hozzájárulású mező; nem ajánlott személyes adatot beírni.
- Visszaállítás a meglévő `lessonImportPlan`-nal, üres aktív cél-szintbe. Tételenként több guard, a bookmark utoljára írva; quota hiba esetén saját írások visszagörgetése, részleges hiba esetén őszinte jelzés, a felhőben a másolat megmarad. Párhuzamos lap új írását nem állítja vissza. Korábbi best/attempt megmarad. Már lezárt kvíz nem tölthető fel aktívként, nehogy új eszközön újra lezártnak számoljuk; a lezárt pontokat a meglévő #71 kezeli. Legacy A1 számozás átvitelnél fail closed, helyi backup elérhető.
- Cache-verzió és 86 pontos PWA shell hash friss, account/API továbbra hálózat-only, nincs új hangkredit vagy MP3 változás.

## Igazolás

Helyi PGlite (valódi helyi Postgres motor), actual Edge source és szintetikus fiókok: meglévő #71 score / új active CAS, stale write, lost response, idempotency, másik fiók, törlés, tiltott role, szűk séma, rollback. Actual Chromium helyi A2 390, A1 360, A1 390 (utóbbi mini-check második kérdés és hibás opció pontos állapota), actual #71 score regression 390. Új profilból tényleges tanulói leckére navigálás; A2 begépelt szó és kérdés, A1 kártya/fordítás/mini-check; más fiók és meglévő lokális draft nem írható felül. Öt viewport × A1/A2, régi backup, Premium és PWA CI folyamatban. Nem valódi felhasználói vagy fizetési tranzakció. A **folyamatos automatikus** profil- és többeszközös szinkron, elkülönített tényleges sandbox és fizikai eszköz tesztje továbbra nyitott.
