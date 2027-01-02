# PWA offline kapu – 2027. január 2.

A #62 zöld, pontos kiadási jelöltjének (`480a77a038c86b0d9a6fa5e74135df3ec68a04d8`) eredeti `pwa-sw.js` blobja `a9d7dc2669d0de42d24778a8d7acce07ebb2b8de`. A korábbi `premium-pwa-sandbox` ág (`53d13b9ae65dca02d29cf0107f7ddcb74e1878b2`, service worker blob `2dc8ccedde6b84c4963c2ebd95366a1d4219090a`) már biztonságosabb publikus útvonal-listát, anonim offline dokumentumot, no-store kérést és saját cache-keresést tartalmaz. Ezeket a meglévő javításokat átvesszük, nem dolgozzuk ki újra; a #62 újabb pwa-install.js fióklinkjéhez nem nyúlunk.

A CacheStorage origin-szintű, ezért másik alkalmazás vagy ugyanazon originen élő másik preview gyorsítótára is szerepelhet benne. A sandbox eredeti megoldásában az aktiválás még törölhetett más scope cache-ét. Saját scope-ra névterezett v3 cache-t használunk, amely csak az azonos scope régi cache-ét törli. A régi megosztott cache-t szándékosan nem töröljük: másik telepítés még használhatja.

A 8 új célzott teszt a #62 változatlan kódján **2/8**, a meglévő sandbox kódján **7/8**, az integrált, scope-izolált kódon **8/8** (helyi Node 24.24.0). Fizetési és auth callback útvonalak, tetszőleges query és ismeretlen vagy potenciálisan prémium útvonalak megkerülik a service workert. A sandbox eredeti publikus engedélylistája marad: főoldal, szintfelmérő, napi magyar (érvényes level query). A tananyag teljes offline tárolása nem része a kiadásnak; offline a felsorolt publikus útvonalon csak a kétnyelvű, hálózatot kérő oldal jelenik meg.

```sh
node --test tests/pwa-offline-gate.test.cjs
node tests/pwa-browser-offline.cjs
```

A második ellenőrzéshez Playwright + Chromium szükséges. A helyi környezetben a böngésző futtatható binárisa nem elérhető, ezért a Chromium teszt GitHub Actions-on indul; annak eredményét csak a befejezés után tekintjük igazoltnak. A próba tényleges repository-szolgáltatásmunkást és offline HTML-t használ, 390 px-es emulált mobil viewportban, csak lokális HTTP-fixture-rel: idegen cache, régi scope, offline kétnyelvű lap, fizetési/auth/ismeretlen útvonalak kivétele és újrakapcsolódás. Ez nem fizikailag telepített Android/iOS PWA teszt. Nem módosít tananyagot, hangot, fizetési árakat vagy főoldalt; nincs élesítés, fizetés vagy kreditfogyasztás.
