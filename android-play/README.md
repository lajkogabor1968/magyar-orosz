# Magyarul tanulok – Android
A Digitális Tanulóműhely és a natív Android-app ugyanarra az [online tananyagkatalógusra](https://lajkogabor1968.github.io/magyar-orosz/tananyag-utvonalak.html) mutat. A nyelvi és a kulturális natív menüben az **Онлайн-каталог · Közös tananyagútvonalak** gomb nyitja meg a böngészős tananyagjegyzéket, a meglévő két GitHub Pages-tananyag közvetlen belépői mellett. A katalógus csak útválasztó, nem írja felül az utolsó leckét és nem számít tanulási időnek.

A [magyar nyelvtanfolyam](https://github.com/lajkogabor1968/magyar-orosz/tree/main) és a [kulturális ismeretek](https://github.com/lajkogabor1968/magyar-kulturalis-ismeretek/tree/main) saját `main` ága marad az online leckék forrása. Új vagy módosított online linket a `magyar-orosz/main/tananyag-utvonalak.html` fájlban kell karbantartani, nem az Android-menüben is. Közzététel után az online változás új AAB nélkül elérhető a weben és az alkalmazásban (szükség szerint az app ↻ gombjával). Natív változáshoz új AAB és növekvő verziókód szükséges.

Az Androidon nyolc külön beépített offline A1–A2 témakör is van. Ezek nem az online leckék teljes másolatai; az offline változtatásokhoz appfrissítés kell. Az offline felolvasás és hallásgyakorlás telepített magyar készülékhangot igényel. A pontozott hallásértési válaszok csak akkor nyílnak meg, amikor az Android a mondat lejátszásának végét jelzi. Hanghiba vagy hiányzó készülékhang esetén ugyanaz a téma pontozás nélkül olvasható, mondatonként lenyitható orosz fordítással. A natív jegyzetek, szótár, könyvjelzők és statisztika helyiek; a natív mentésbe az online leckék előrehaladása nem kerül bele.

## Build
Java 17, Android SDK 36, Gradle 8.13, AGP 8.13.2.
```sh
cd android-play
gradle :app:assembleDebug :app:bundleRelease :app:lintRelease
```
APK: app/build/outputs/apk/debug/app-debug.apk
AAB: app/build/outputs/bundle/release/app-release.aab (aláíratlan; nem feltölthető még).
A kiadási AAB-t saját, biztonságosan tárolt feltöltési kulccsal kell aláírni. Android Studio: Build > Generate Signed App Bundle.
## Kiadás előtti kötelező ellenőrzés
- Fizikai telefonon: mindkét modul, szintfelmérés, A1–B2, orosz fordítás, ElevenLabs hang, visszalépés, haladás megőrzése és törlése.
- Webes függőségek, jogosultságok, adatkezelési tájékoztató és Play Data safety. Az alkalmazás nem hivatalos vizsgaszolgáltatás.
- Fizetős digitális tananyag esetén Google Play Billing / alkalmazható kivétel ellenőrzése; jelenleg nincs vásárlási integráció.
- Tartalmi frissítések a két webes main ágon, natív fejlesztés az android-play mappában. Ne tárolj API-kulcsot vagy aláírókulcsot a repóban.

## Folyamatos karbantartás
- A két éles tananyag URL-je a MainActivity LANG és CULT állandója. A tartalmi frissítések a GitHub Pages telepítése és a gyorsítótár újraérvényesítése után érhetők el. A ↻ gomb újratölti az oldalt.
- Az A1–B2 szintek külön natív menüből elérhetők; a nyelvi és kulturális utolsó oldal külön tárolódik. Az oldalon belüli előrehaladás mentése a webes tananyag meglévő logikájától függ.
- A jegyzetek automatikusan mentődnek, a könyvjelzők eltávolíthatók. Hálózati hiba esetén újrapróbálkozó képernyő jelenik meg.
- A main ág tananyagfejlesztése és az android-play natív fejlesztése egymástól független; csak a natív alkalmazás változása igényel új Play kiadást. Minden kiadás előtt ellenőrizd az éles webes tartalom és a Play szabályainak összhangját.
- A felhasználói tesztelés előtt a GitHub Actions build legyen sikeres. A debug APK kizárólag próbatelepítésre való; a release AAB külön aláírandó.
