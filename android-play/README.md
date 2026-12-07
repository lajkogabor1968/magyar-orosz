# Magyarul tanulok – Android
A natív Android-kezdőlap a két meglévő, közösen karbantartott GitHub Pages-tananyagot tölti be HTTPS-en. A webes tananyag közzétett frissítéseit az alkalmazás újratöltéskor eléri; nincs második leckeadatbázis. A natív kód frissítéséhez új AAB és növekvő versionCode szükséges. A könyvjelzők és jegyzetek helyiek. Az első változat online tanulást igényel; a teljes offline tananyag és beszédfelismerés még nincs implementálva.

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
