# WebKit / Firefox PWA médiajavítás

**Review-only, #90 exact parent.** A #89 teljes standard CI és 3/3 cross Chromium zöld. A #90 actual WebKit/Firefox kapu viszont nem zöld, és a következő két hibát dokumentálta:

- Firefox 10 account + 5 persistent A1/A2 card + 5 shell browser probe PASS. Native offline clip során tényleges playing és ended után a tesztben error event is jelentkezett. A #90 natív audio lépés red, a pontos hiba forrását nem állítjuk igazoltnak.
- WebKit 10 account + 5 persistent A1/A2 card PASS. A Playwright context.setOffline(true) **és** a fixture szerverkapcsolat bontása mellett a page.goto mindkét offline vizsgálatnál "WebKit encountered an internal error"; a navigáció nem ért el az app ellenőrzéséig. Fizikai Safari/airplane mód továbbra nincs igazolva.

## Biztonságos műszaki javítás
A már kiválasztott, opt-in és git hash ellenőrzött csomag pontos, nyilvános MP3 URL-je cache-first. Nem választott felvétel, nem engedélyezett URL, query, account/Premium nem kerül cache-fallbackbe. Cache-hozzáférési hiba esetén online lejátszás továbbra is mehet. A valódi teljes media response 200 explicit audio/mpeg, Content-Length és Accept-Ranges, a byte-range/206 és 416 exact. Ez csökkenti a spekulatív hálózati media próbákat és deterministábbá teszi a böngésző decode/range kezelését; a #90 Firefox error konkrét megoldását a következő tényleges CI igazolja vagy cáfolja. Noémi fájlok, szövegkulcsok, manifest és általános speech engine változatlan. 87 shell asset hash változatlan, SW forrásfrissül.

A tesztfixture rendes MIME/Content-Length/Range választ ad. Offline native error továbbra fail; event order, code/message és currentTime/duration diagnosztika esetleges hiba esetére. Online kiválasztott exact pack byte-ellenőrzés: hibás online fixture nem kap kérést, cache-ben ellenőrzött bytes érkeznek. Cache-first és network-only is unit testelve.

WebKit headless esetén külön *szerverkapcsolat bontása* szimuláció: a fixture valóban nem ad hálózati választ, a Service Workernek kell cache-ből kiszolgálnia. Nem használjuk együtt a WebKit Playwright offline override-ot, mert a #90-ben az a page.goto internal errorig jutott, nem appassertionig. Az előző piros futás megmarad, és a fizikai eszköz repülő mód továbbra nyitott. Chromium és Firefox továbbra szervermegszakítás + context offline emuláció. A native playback és az összes shell/privát route ellenőrzés marad.

Helyben 9/9 worker Node, 87 SHA; a Chromium actual shell+native audio regresszió külön fut, és a GitHub két eredeti engine tényleges új PWA gate-je. Az eredményig nem állítjuk WebKit/Firefox offline zöldnek. Nincs új hang, élesítés, fizetés, tananyagszerkesztés.
