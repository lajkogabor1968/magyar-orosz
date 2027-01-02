# Januári fizetési jogosultsági kapu – elkülönített, hálózat nélküli ellenőrzés

**Nem telepítés, nem élesítés, nem valódi fizetési próba.** Kiindulás: #62 pontos, már zöld jelöltje (`480a77a038c86b0d9a6fa5e74135df3ec68a04d8`), amelynek őse az aktuálisan ellenőrzött main (`789e5702134b204c412c5a2773ff0fb3e0a77762`). A régi #56 52573877855 piros ellenőrzése nem a #62 eredménye. A #62 konkrét checkoutja 113/113, külön smoke 96/96: 53158596815 és 53158596722. Nem futtatjuk újra ugyanazt a mátrixot pusztán darabszámért.

Az Edge Function valódi forrásszövegét futtatjuk Node 24-ben, típusjelölések eltávolítása után, mockolt Deno és szigorúan lokális fetch segítségével. A kiinduló blob `e831803b0078092f9580a710c69f4b728826dda0` esetén **18/23** teszt sikerült (5 reprodukált regresszió); a javított kódon **23/23**. Esetek: idegen origin, hiányzó/bizalmatlan email, idegen fiók, lejárt/szünetelő/lemondott/lejárt díjú/holdos előfizetés, konfiguráción kívüli ár, hiányos hold metadata, jogszerű havi/éves jogosultság; hamis/lejárt aláírás, szerveroldali kapcsolat nélküli esemény, helyes egyezés, azonosítóeltérés, ár-változás és jóváhagyott adjustment.

A javítás: prémium csak ismert konfigurált ár, aktív állapot, jövőbeli fizetett időszak és explicit false review_hold esetén. Nem megszűnt ismeretlen csomag review állapotban marad, dupla checkout tiltva. A Paddle lekérésekor az előfizetés azonosítóját a webhook azonosítójához kötelező egyeztetni a DB-művelet előtt.

Futtatás a checkout gyökeréből:

```sh
node --test tests/billing-sandbox-gate.test.cjs
```

Helyi Node v24.24.0, 23 sikeres, 0 hiba. A branch-specifikus CI ugyanezt futtatja, titkok, npm-függőség és valódi hálózati kérés nélkül. A mock nem ellenőrzi a tényleges Supabase RLS/RPC-t, az Edge Function Deno telepítését vagy a Paddle szolgáltatói események valós sorrendjét. Továbbra is nyitott a két valós sandbox fiók elkülönítésének, RLS, checkout, lemondás, megújulás/idempotencia és visszatérítés élő sandbox próbája, független lektor, tanulói pilot és valódi mobilpróba. A main, #56, #62, hanganyagok, árak és tananyagok nem módosulnak; nulla tranzakció, nulla kredit. 
