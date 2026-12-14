# Napi magyar: közvetlen ismétlési út
- A főoldali esedékes helyzetek linkje most az adott szint esedékes kártyáit nyitja. A gyakorló a legrégebb óta váró feladatokat hozza előre, legfeljebb ötöt egy körben.
- A helyes válasz a következő ismétlési időpontra ütemezi át a kártyát. A hibás válasz a sorban marad. Az ismétlés nem ad XP-t, nem indít új napi kört, és nem írja felül a félbehagyott kör pozícióját. Az esedékes feladatok elfogyásakor egyértelmű üres állapot jelenik meg.
- Chromium 131, 390 és 820 px: A2 főoldali számláló 2 → közvetlen ismétlés → 0; a két naplóbejegyzés ütemezése, egy elrontott feladat visszahozása, változatlan XP és az eredeti kör folytatása ellenőrizve. A1, B1 és B2 külön régebbi WebView-szimulációban is átment. Fizikai készüléket és fiókszinkront nem vizsgáltunk.
