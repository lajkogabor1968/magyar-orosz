# Prémium előfizetés – technikai előkészítés (nem éles)
A termékkódok javaslatok; a Play Console-ban még nem létrehozott termékek.
- Termék: tanmuhely_premium
- Havi automatikusan megújuló alapcsomag: monthly, tervezett magyar ár 2 900 Ft
- Éves automatikusan megújuló alapcsomag: yearly, tervezett magyar ár 29 000 Ft
- A tényleges lokalizált árat és számlázási időszakot mindig a Play termékadatából kell megjeleníteni. Nincs kitalált akció vagy visszaszámlálás.
- A meglévő tananyaghoz és a tesztelőkhöz nem nyúlunk; nincs éles fizetés, zárolás vagy külső fizetési link.

## Kötelező architektúra
1. Hitelesített felhasználó (később fiók-helyreállítással és törléssel), Play Billing kliens, termékadatok és vásárlás.
2. Szerver a saját hitelesítő adatával lekéri a purchases.subscriptionsv2.get választ, ellenőrzi a csomagazonosítót és a megfelelő terméket. A kliens JSON-ja sosem hiteles forrás. Tokenhez egyetlen hitelesített felhasználó rendelhető, egyedi adatbázis-korláttal; kezelni kell a linkedPurchaseToken láncot, a visszaállítást és a visszajátszást.
3. A függőben lévő fizetés nem ad hozzáférést. Az igazolt új vásárlás jogosultságát tartósan rögzíteni, majd nyugtázni kell a Google ajánlott szerveroldali API-jával; idempotens újrapróbálkozás kell. Az entitlement.py kizárólag a már nyugtázott, kiszolgálásra alkalmas állapotokhoz ad döntést; nem helyettesíti a kezdeti teljesítést és nyugtázást.
4. RTDN + időszakos újraellenőrzés; lemondás esetén lejáratig hozzáférés, felfüggesztés vagy lejárat esetén nem. A Google API hiba nem írhat felül vakon érvényes, igazolt állapotot; rövid, dokumentált újraellenőrzési idővel kezelendő.
5. A fizetős tartalom jelenleg nyilvános GitHub Pages-en található: csak valódi szerveroldali hozzáférés-szabályozással válik prémium tartalommá. A nyilvános URL-ek egyszerű elrejtése nem védelem. A meglévő webes tanulók hozzáférését meg kell őrizni; a prémium katalógus és az ingyenes minták külön döntést igényelnek.
6. Vásárlás visszaállítása, Play előfizetés-kezelés, átlátható megújulás és ügyfélszolgálat. A natív személyes szótár és a felhasználó saját mentései ne vesszenek el lejáratkor.
7. Belső Play teszt: valódi licence tesztfiókok, vásárlás, függő fizetés, lemondás, megújulás, lejárat, visszatérítés, készülékcsere, hálózati hiba, fiókváltás. Éles fizetést csak ezután engedélyezni.

A mellékelt Python-modul egy szűk, tiszta jogosultsági szabály és egységteszt, NEM működő fizetési szolgáltatás. Sem kulcs, sem token nem kerülhet a repóba.

Források: https://developer.android.com/google/play/billing/integrate és https://developer.android.com/google/play/billing/security
