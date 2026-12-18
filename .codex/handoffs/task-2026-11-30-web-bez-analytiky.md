# Web bez analytiky

## Zadání a stav

Uživatel 30. 11. 2026 schválil provoz bez analytiky, zapamatování pouze ručně zvoleného jazyka na nejdéle 12 měsíců, lokální písmo a vlajky, úpravu zásad a odstranění souhlasové lišty. Úprava je v pracovním stromu větve `Test` nad `65411cd` v projektu OtelApps/company-website. Dřívější PR #17 je samostatný a sloučený. Tento nový rozsah nebyl publikován. Předchozí místní změna v package-lock.json je oddělená.

## Změny a ověření

- Na první návštěvě rozhoduje seznam jazyků prohlížeče, výchozí jazyk je angličtina. Ruční výběr zapíše pouze vlastní cookie locale s Max-Age 31536000 a SameSite=Lax, na HTTPS také Secure. Návštěvy její expiraci neposunou.
- Stará verze ukládala do localStorage.locale automatickou i ruční volbu bez rozlišení. Po změně web odstraní právě staré klíče locale a theme z localStorage a starou cookie_consent. Dřívější ruční volbu může návštěvník jednou zopakovat. Světlý vzhled nic neukládá.
- Pět PNG vlajek a Material Symbols Outlined (143 používaných ikon, 16 800 B) se načítají ze stejné domény. Všech pět jazyků zásad cookies a dotčených pasáží GDPR odpovídá této implementaci. Odkaz na zásady v patičce zůstává.
- Produkční sestavení prošlo. Nad jeho skutečnými soubory v izolovaném Chromu na simulovaném HTTPS originu prošlo všech 23 tras bez cookies při první návštěvě, bez zápisu do localStorage a bez požadavků na cizí doménu. Ověřeno pět ručních voleb, nezměněná expirace při návratu, obě stránky zásad v pěti jazycích, smazání starších hodnot, zachování cizího testovacího klíče a funkčnost při blokovaných cookies či localStorage. Žádné neošetřené chyby ani chybějící soubory. Test neposílal formuláře.

## Hosting a následující krok

Veřejné API Netlify potvrdilo projekt otelapps pro otelapps.com. Veřejná metadata neobsahují stav analytiky a seznam doplňků odpovídá 401. Místní Netlify CLI ani přihlášení nebyly k dispozici. Serverová služba Web Analytics podle dokumentace používá CDN logy bez kódu v prohlížeči. Pro stav projektu je rozhodující přihlášená stránka Analytics & metrics → Analytics. Vlastník následně v administraci projektu potvrdil, že vidí tlačítko „Enable Analytics“. Netlify Web Analytics je tedy podle jeho kontroly vypnutá. Žádné změny na hostingu ani nový push, PR nebo nasazení nebyly provedeny.

## Ověření a push na Test dne 17. 12. 2026

- Vlákno `01a284bf-a88c-7501-b4bc-838587dbd6bc`. Vlastník požádal o druhou kontrolu a po jejím úspěchu commit a push na `Test`. Předchozí stav „nepublikováno“ se vztahuje k 30. 11.
- V `OtelApps/company-website` je na vzdálené větvi `Test` ověřen [commit 1eb95c5](https://github.com/OtelApps/company-website/commit/1eb95c50a5a2bc9f251902c2aa6a58a030962718) nad `65411cd`. Celkem 22 souborů. Předchozí lokální úprava metadat libc v package-lock.json a .codex/ zůstaly mimo commit. Bez nového PR a bez změny větve `Production` (`ea788ab`).
- Prošel build na Node 22.23.5, kontrola diffu a nezávislé revize JS, zbytku webu a obsahu commitu. Vite upozornil na hlavní soubor JS 813,19 kB před gzip. Všech osm souborů v public/flags a public/fonts odpovídalo sestavení.
- Chrome 159 přes Playwright nad sestavením na lokálně simulovaném HTTPS prošel všech 23 tras při šířkách 390 a 1440 px. Bez požadavků na cizí domény, chyb v konzoli, lišty, vodorovného přetečení, cookies a záznamů v localStorage při prvním načtení. Na obou šířkách ověřeno pět ručních voleb, atributy cookie a stejná expirace po návratu, obě stránky zásad v pěti jazycích a návrat k výchozímu jazyku. Ověřen úklid starých hodnot, zachování cizích dat, neplatná cookie a blokované úložiště. Formuláře nebyly odeslány.
- GitHub při pushi hlásil na výchozí větvi 32 nálezů Dependabotu (1 kritický, 27 vysokých, 4 střední). Závislosti commit nemění. Před případným vydáním posoudit [upozornění Dependabotu](https://github.com/OtelApps/company-website/security/dependabot) samostatně. Produkční web ani aktuální konfigurace analytiky se v tomto kroku nekontrolovaly.
