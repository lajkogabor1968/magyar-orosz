# Tanműhely fizetési backend – SANDBOX, élesítés TILOS
Az iskolai Supabase-projekttől elkülönített projekthez. A meglévő nyilvános tananyagok nem kerültek védelem alá.
## Telepítés
1. Dedikált Supabase projekt, email-megerősítés bekapcsolva, megfelelő SMTP és redirect allowlist. Új projektet csak költségellenőrzés után.
2. Futtasd a schema.sql fájlt a dedikált projekt SQL editorában, ellenőrizd a jogosultságokat.
3. Deploy tanmuhely-billing Edge Function (index.ts), verify_jwt=false, mert a webhook HMAC-ot ellenőriz, a böngészős végpont pedig Supabase Auth user lekéréssel hitelesít. 
4. Edge Function Secrets: PADDLE_SANDBOX_API_KEY (transactions read/write és subscriptions read), PADDLE_SANDBOX_WEBHOOK_SECRET, PADDLE_SANDBOX_MONTHLY_PRICE, PADDLE_SANDBOX_YEARLY_PRICE, TANMUHELY_ORIGIN. A sandbox API host kódba rögzített. A kulcsokat soha ne tedd a repositoryba. SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY a szerveroldali környezetből.
5. Paddle Sandbox Notifications: transaction.completed, subscription.created/updated/activated/canceled/paused/resumed/past_due, adjustment.created/updated. A URL a function URL-je. A webhook aláírását ellenőrzi, és 5 perces időablakot használ. Csak szerver által létrehozott tranzakcióhoz vagy már összekapcsolt előfizetéshez ad hozzáférést.
6. billing-config.js: kizárólag publikus Supabase URL, publishable/anon key, Paddle test_ client-side token. A fiókoldal addig le van tiltva.
## Kötelező integrációs ellenőrzések (még nem futottak)
- Email-megerősítés, két elkülönült felhasználó, nem hitelesített hozzáférés 401, ingyenes felhasználó 403, közvetlen adatbázis-módosítás tiltva.
- Havi/éves próbavásárlás a fiókoldalról; meglévő önálló tesztoldal vásárlása nem ad fiókhoz jogot.
- Hamis és ismételt webhook, későn érkező esemény, fizetési hiba, lejárat, lemondás, pause/resume, refund/chargeback és megújulás. Jóváhagyott adjustment esetén konzervatív felülvizsgálati zárolás; manuális feloldás csak ellenőrzés után.
- Párhuzamos vásárlások, rate limit, ismételt előfizetés és árváltás kezelése még felülvizsgálandó; éles használatra nem kész.
- Tesztadatok törlése, GDPR, jelszó-visszaállítás, ügyfélportál, tartalmi védelem: prémium tartalmak tényleges átköltöztetése privát tárolóba, a nyilvános forrásból való eltávolítása, cache/backup következményeinek felmérése; a korábbi nyilvános példányok nem vonhatók automatikusan vissza.
- PWA / fizetési oldal nem hitelesít jogosultságot a böngészőből; csak a szerver állapota dönt. Jelenleg kizárólag egy szerveroldali mintaválasz védett, a teljes kurzus nyitott.
## Éles árterv (nem aktivált)
Havi 3390 HUF áfa nélkül; éves 24990 HUF áfa nélkül. Ország szerinti bruttó ár megjelenítése és tényleges Paddle fee ellenőrzése; saját magyar adózás külön. Éles módra külön, átvizsgált konfiguráció és tárhely szükséges.
