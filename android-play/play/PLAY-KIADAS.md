# Magyarul tanulok – Play Console átadás
Csomagazonosító: `hu.lajkogabor.tanmuhely` · **Ne változtasd meg** meglévő Play-adatlaphoz. Android 16 célplatform (API 36), Android 6 minimum.
 
## 1. Két külön csomag
- **`tanmuhely-debug-apk`**: telefonon telepíthető próba, nem a Play Console-ba való.
- **`tanmuhely-unsigned-release-aab`**: fordítási kimenet. **Aláíratlanul nem tölthető fel.** Aláíráskor a meglévő Play feltöltési kulcsot használd, ha már van. Ha ez az első feltöltés, az Android Studio **Build → Generate Signed Bundle / APK → Android App Bundle → Create new** lehetőségével hozz létre saját feltöltési kulcsot, amit te őrzöl. Ne küldd el e-mailben/chatben és ne tedd GitHubra. A feltöltési kulcs nem ugyanaz a Google által kezelt alkalmazás-aláíró kulcs.
- Az azonos verziószámú csomag ismételt feltöltése nem frissítés: a következő natív kiadás `versionCode` értéke legyen nagyobb a Play Console-ban már szereplő legnagyobbnál. GitHub Actions alapértéke a futás sorszáma; az `APP_VERSION_CODE` ezt felülírhatja. Az alkalmazásazonosító és a feltöltési kulcs nem változik. Egy meglévő, aláíratlan csomag helyileg: `jarsigner -keystore <sajat-kulcs.jks> -signedjar tanmuhely-release.aab app-release.aab <kulcsnev>`; a jelszót a kéréskor írd be. Ellenőrzés: `jarsigner -verify tanmuhely-release.aab`. Aláírás előtt ellenőrizd az AAB eredetét és verzióját.
- A webes leckék a két saját, HTTPS-es tananyag webes frissítéseit használják. Natív változás új AAB-t igényel. Első kiadásként javasolt: fizetés nélkül zárt teszt. Az előfizetés még nem aktív és nem része ennek a csomagnak.

## 2. Play Console sorrend
1. Várd meg a fiók ellenőrzését. A fejlesztői név, a fiók és a Play App Signing jogosultsága a fióktulajdonos kezében marad.
2. Válaszd ki a megfelelő alkalmazásadatlapot, és töltsd fel a **saját feltöltési kulccsal aláírt AAB-t** először a belső tesztcsatornára.
3. Másold be a magyar és orosz leírást a két jegyzetből. Add meg a jóváhagyott kapcsolati címet és a nyilvános, végleges adatvédelmi oldal URL-jét. Adj meg az alkalmazás tényleges működését leíró App content / Data safety válaszokat; ne pipálj be automatikusan „nincs adatgyűjtés” állítást. Ellenőrizd a tényleges WebView-forgalmat, a hangszolgáltatást, az esetleges nyilvános vásárlási linkeket és a célközönséget. Ezek az űrlapok fiókspecifikusak.
4. Töltsd fel a valódi Android-képernyőképeket (kezdőlap, mondatonkénti fordítás, kultúra, szótár). A képeken ne legyen tesztelői név vagy jegyzet. A grafika nem helyettesíti a valódi képernyőképeket.
5. Új, 2023. november 13. után létrehozott személyes fejlesztői fióknál a nyilvános kiadás igényléséhez legalább 12 tesztelő 14 nap folyamatos részvételével végzett zárt teszt szükséges. A fiókban látható követelmény az irányadó.

## 3. Telefonos kiadási kapu (telepítés után)
- Kezdőlap, natív visszalépés és nagyméretű betűk; A1 és B2 leckék; kulturális olvasás és próbavizsga.
- Magyar mondat elsőként, orosz fordítás külön; ElevenLabs-minta lejátszás, lassítás, megállítás; pontozott hallásértés fordítás nélkül.
- Repülőmódban: natív „Offline leckék” (Bemutatkozás, Pékség, Útbaigazítás; mondatfordítás és 2 kérdés témánként), saját szótár, jegyzet, mentés. A teljes online kurzus nem offline; hiba esetén működjön az újrapróbálkozás ugyanarra a leckére, valamint az offline átjáró. Az A1–B2 gombok nyissák a teljes tanfolyam adott szintjét. Az offline hanghoz telepített magyar készülékhang szükséges.
- Jegyzet + ékezetes kártya mentése, export, hibás és érvényes fájl importja. Az import csak jóváhagyás után cserélje le a helyi adatokat; a beszéd és a bezárás ne rontsa el a számlálót. Az online leckék válaszai nem kerülnek a natív mentésbe.
- Újraindítás, mentés megőrzése és visszaállítása, adatok törlése. A debug és Play-aláírás különbözhet: ha az egyik nem telepíthető a másikra, előtte mentsd ki az adatokat.
- Megjelenés előtt töltsd ki a fenti tesztjegyzőkönyvet. Sikeres fordítás és lint nem jelent telefonos vagy Play-felülvizsgálati jóváhagyást.

Elsődleges útmutatók: [Play App Signing](https://support.google.com/googleplay/android-developer/answer/9842756), [Play célplatform](https://support.google.com/googleplay/android-developer/answer/11926878), [tesztelési követelmény](https://support.google.com/googleplay/android-developer/answer/14151465), [adatkezelés](https://support.google.com/googleplay/android-developer/answer/10144311), [Play Billing](https://support.google.com/googleplay/android-developer/answer/9858738), [áruházi képek](https://support.google.com/googleplay/android-developer/answer/9866151).
