# A1/A2 integrációs jelölt – 2026-12-27

- Main bázis: 43db9d4686081915e0d7ac20ed01d24e082a10e4. Doti-doki #8 PR ellenőrzött head: 9974461dcd9f03cc8d447cd082ee11da2936cf2e. Más fejlesztési ágak módosításai nem kerültek felülírásra.
- Doti 46 A2 leckéjének adatforrása, az elkülönített receptjei és auditja együtt kerültek át. A hat receptet a friss main lesson-book.js `7f3212b92d9c63c35e77d8de9f08e5952970fd0e` blobjára futtattuk: eredmény `0eae3fb92b092ade45a9e5e183cd844bf253370e` (Doti végső jelöltjével azonos).
- A verziózott A2 adat- és könyvbetöltést a főoldalon és a térképen frissítettük; a statikus teszt a tényleges új verziót ellenőrzi.
- Sikeres helyi Node szintaxis, verify-a2-january-content.mjs (baseline összehasonlítással is), verify-a2-complete-path.mjs: 46 A2 lecke, 45 A2 és 45 A1 híd, 36 opcionális javítás és hangszöveg/azonosító-védelem.
- Nem élesítés: a teljes CI, böngészős integrált 46+46 regresszió, A2 #49/#51 párhuzamos QA tartalom összevetése és konfliktusmentes beemelése, 39 hiányzó önálló hallásfelvétel, független lektor és valós tanulói/eszközpróba továbbra kiadási kapu. A #8 ág önálló tesztelői eredménye nem azonos a végleges integráció tesztjével. A1 leckeforrás, hangmanifest és fizetés érintetlen; 0 kredit.
