# Mobilos magyar hang: lejátszás, navigáció, vezérlők, technikai leltár
2027-01-02. #73 pontos review alap. Nincs új hanggenerálás, kredit vagy hangfájl-módosítás.

## Azonosított és javított UX-hiba
Valódi Chromium 360 px, A1 és A2, a tényleges meglévő magyar MP3 lejátszása alatt:
- a „Следующее слово”/következő szókártya gomb után az előző szó hangja tovább szólt, miközben az új szó jelent meg (2/2);
- az engedélyezett, ragadós „Следующий шаг” gombot a fix Stop vezérlő 158,3×39 px-es tényleges átfedéssel takarta (2/2).

A szabad A1/A2 leckében szókártya/írási szó váltásakor, előző/következő tényleges stage, másik lecke vagy visszalépés esetén a meglévő audio engine cancel() hívása állítja meg a már nem aktuális hangot. Nem módosítjuk a közös hangmotort vagy hangválasztást. A Stop gomb a szabad lecke aktív továbbgombja fölött kap helyet; annak nem takarja el az érintési felületét.

## Tényleges natív audio-ellenőrzés
30/30 helyi Chromium PASS A1/A2 × 360/390/412/768/820 px (3 eset/méret): az adott női Noémi MP3 manifest szerinti útvonaláról valódi HTMLAudioElement playing→ended, kártyaváltás leállítja a korábbi hangot; szimulált MP3-hálózati hiba után érthető visszajelzés és újrapróbálkozáskor valódi MP3 lejátszás, hanghelyettesítés nélkül; engedélyezett következő stage gomb elérhető lejátszás közben és leállítja a hangot. Négy meglévő MP3 Git SHA egyezés, ffprobe duration 0,731–1,019 mp. A műszer natív eseményeket mér, nem hamis Audio stubot. Playwright mobil/touch emuláció; fizikai Android/iOS hangszóró és platform autoplay még nyitott.

## Pontos technikai leltár (tényleges Git tree)
A manifest SHA `e55c74ac61f2c4f829995ae59c30c59ef9d66a51` a #65 óta változatlan. #73 tree-n 8786 kulcs (8602 női, 184 örökölt férfi), female-only működés; 8747 egyedi hivatkozott fájl és 9195 ténylegesen követett MP3. Hiányzó/malformed hivatkozás 0/0. A 39 azonos útvonalra mutató csoportból 27 ugyanazon szöveg legacy férfi/női aliasa, 12 ugyanazon női szó/írásjel-kisbetűs aliasa. Nem töröljük őket; nem hibás különböző szöveg hivatkozások. A Git blob SHA szerint 0 azonos binárisú külön MP3 (a hivatkozott fájloknál is 0). 448 fájl nincs ebben a manifestben hivatkozva: nem állítjuk, hogy fölöslegesek (régi vagy másik manifest), megőrizzük. A leltár az exact commit és hivatkozás technikai ellenőrzése, nem mind a 9195 hang újabb fonetikai lektorálása.

## GitHub
Új célzott workflow valós ellenőrzés: leltár + 30 natív Chromium teszt. Külön smoke. A #73 10/10 layout CI (2760 stage, 920 szimulált billentyűzet), 96/96 smoke változatlan előzmény, nem fizikai eszköz. Nincs élesítés, merge, új hang vagy fizetés.
