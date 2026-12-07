# Prémium tartalmak biztonságos kiszolgálása — terv és tesztelhető döntési szabály
A content_access.py a jogosultsági réteg tiszta, egységtesztelhető része. Nem végpont, nem bejelentkezés és nem aktív fizetőfal. A katalógus nyolc mintakódja javaslat, nem a teljes meglévő tananyag.
A backend csak hitelesített saját felhasználóhoz kötött, a Google-tól ellenőrzött lejárati idő alapján szolgálhat ki prémium anyagot. Az ismeretlen tartalomkódot elutasítjuk. A szerveroldali katalógus jelöli az ingyenes mintákat; a kliens nem dönthet a hozzáférésről. A saját jegyzetek és szótár maradnak helyi funkciók.
Élesítés előtt:
- Válasszunk tárhelyet és hitelesítést; a privát tananyag és hangfájl ne legyen nyilvános objektum vagy GitHub Pages URL.
- A meglévő nyilvános tanfolyamot hagyjuk működni, a prémium kínálat legyen külön, jóváhagyott új tartalom vagy jogosan áttelepített anyag.
- Az azonosítóhoz kötött rövid élettartamú kiszolgálás, jogosultság-ellenőrzés minden kéréssel, naplózási és adatvédelmi ellenőrzés.
- A fizető tanulók offline letöltéseihez külön tartalomlicenc, lejárat és helyi hozzáférési szabály szükséges. A meglévő ingyenes natív offline leckék ettől függetlenek.
- Integrációs tesztek két külön fiókkal, lejárt hozzáféréssel, helytelen tartalomkóddal, közvetlen fájlhivatkozással és hálózatkimaradással.
Fizetést még nem indítunk. Az éles tartalomvédelemhez nincs jelenleg beállított szerver.
