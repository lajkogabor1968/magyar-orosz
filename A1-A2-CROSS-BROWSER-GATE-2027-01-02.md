# A1–A2 keresztböngészős kiadási kapu

A 360/390/412/768/820 px Chromium eredmények valódi browser-emulációk, de nem Safari/iOS, nem fizikai telefon. A #89 review-only aktuális teljes jelöltből a meglévő bevált core account, active draft, card restart és PWA tesztet több motorra futtatjuk (Playwright 1.57.0, WebKit + Firefox actual motor). A helper default Chromium, a korábbi standard kapuk változatlanul azt választják. WebKitnél mobile viewport/touch, Firefox esetén 390 px headless desktop layout; egyik sem eredeti fizikai iOS/Android. 

A local cloud image-ben a WebKit letöltve, de libgtk-4, libgraphene, libwoff2dec hiányzott (native launch nem történt); Firefox letöltve, helyben headless startup/font/render környezet timeout. Ezek nem igazolt apphibák. A GitHub valódi Linux CI külön install --with-deps és független motoronkénti tesztlépések. Az eredményre még várunk, nem tekintjük zöldnek. Az eredeti Chromium default működést helyben is ellenőrizzük. 

Hozzáadott kapuk: tényleges A1 quiz és A2 account spelling auto save/restore, konfliktus, consent, quota, account switch; persistent browser restart A1/A2; service worker cold/offline/hashed assets/private-route fail-closed és helyi állapot; valódi existing Noémi MP3 playing / ended offline, range, replacement, independent A2 listening answer gate. Nincs új hang, élesítés, SQL vagy tananyagmódosítás.
