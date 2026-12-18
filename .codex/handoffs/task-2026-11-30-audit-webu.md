# Druhý audit firemního webu

**Stav k 30. 11. 2026, 20.54 SEČ.** Audit dokončen. Předchozí CLI relace `01a22d88-d8d4-7280-a820-047992419eda` skončila po zadání další kontroly všech stránek. Audit dokončilo vlákno `01a22dfc-23fa-7393-88df-997321ff21a9`. Projekt je v `E:\repos\OtelApps-Company-Web\company-website`, větev `Test`, HEAD `4c8210a`. Při převzetí mělo 25 sledovaných souborů místní změny.

## Zadání a ověření

Vyhledat další nekonzistence, chyby a možnosti optimalizace po předchozích sedmi opravách rozložení. Audit vycházel z pracovního stromu. Produkční sestavení pomocí Vite prošlo do dočasného adresáře. V izolovaném Chromu nad lokálním serverem se otevřelo všech 23 registrovaných stránek v češtině při šířkách 390 a 1440 px. Všech 46 zobrazení mělo jeden viditelný hlavní nadpis a žádné vodorovné přetékání celého dokumentu. Chrome neohlásil neošetřenou výjimku JavaScriptu. Audit zahrnul srovnání pěti překladových katalogů, cílené ověření čtyř vadných jazykových variant a kontrolu klávesnicí. Prázdné formuláře zůstaly při validaci v prohlížeči. V měření formulářů vzniklo nula pokusů o síťové odeslání.

## Nálezy podle dopadu

1. **Hlavní výzvy k akci.** Na 16 stránkách se po kliknutí nezměnila adresa ani viditelný text. Tlačítkům chybí obsluha a odkaz. Jde o „Vyzkoušet demo-verzi“ na 14 stránkách, „Chci nezávaznou ukázku“ na Check-in/Check-out a „Zjistit více o integracích“ na Virtuálním klíči. Příklady jsou v `src/views/HomePage.vue:31` a `src/views/Product/VirtualKey.vue:14`. WebAdmin již vede na `/BookDemo`. Cíl nabídky k vyzkoušení dema a cíl informací o integracích musí odpovídat skutečné nabídce.
2. **Formuláře.** Na Kontaktu, Ceníku a Rezervaci dema vyžaduje souhlas s obchodními podmínkami odkazujícími na `#`. Vedlejší odkaz GDPR otevírá dokument ve stejném panelu. Na Kontaktu se po návratu tlačítkem Zpět ztratilo zadané jméno. Cesty jsou v `src/views/Contact.vue:212`, `src/views/Pricing.vue:224` a `src/views/BookDemo.vue:216`. Prázdné odeslání na každé stránce naopak správně označilo osm polí a umístilo fokus na první chybné pole.
3. **Překlady.** Ve čtyřech kombinacích stránky a jazyka chybí celkem 52 používaných překladů pod očekávaným klíčem. Anglické Butikové hotely zobrazují 13 interních klíčů v závěrečných dvou sekcích, například `boutiques.howItWorks.title`. Ve slovenské Analytice přechází 23 textů do angličtiny, v německé stránce pro městské hotely 10 a v polské rezervaci dema 6, včetně tlačítka „Request a demo“. Místa použití jsou v `src/views/Solutions/Boutiques.vue:113`, `src/views/Product/AnalyticsInsights.vue:49`, `src/views/Solutions/CityCenter.vue:106` a `src/views/BookDemo.vue:198`.
4. **Mobilní klávesnice.** Ve vysunutém menu přeskočí Tab po zavíracím tlačítku rovnou na Ceník. Produkty a Řešení jsou klikatelné prvky `div` mimo pořadí klávesy Tab. Escape ponechá menu otevřené. V patičce naopak tabulátor vstoupil na neviditelný odkaz Ceník ve sbalené skupině vysoké 0 px. Pět takových skupin obsahuje celkem 19 odkazů. Viz `src/components/Header.vue:293`, `src/components/Header.vue:420` a `src/components/Footer.vue:86`.
5. **Cíle navigace.** V patičce odkazy Integrace a Aktualizace systému oba otevírají úvodní stránku. Právní upozornění na Kontaktu odkazuje zpět na Kontakt. V menu vede položka „Rezorty (již brzy)“ na Butikové hotely. Viz `src/components/Footer.vue:91`, `src/components/Footer.vue:210` a `src/components/Header.vue:460`.
6. **Úvodní stránka a přenos dat.** Při mobilní šířce 390 px a výšce 844 px Chrome bez posunutí stránky vyžádal i pět PNG začínajících 1 474 až 5 012 px odshora. Soubory mají dohromady 2 418 214 B. Nastavit odložené načítání obrázků v dolních sekcích a porovnat počáteční přenos po změně. Místa jsou v `src/views/HomePage.vue:55` a níže. Samostatnou možností je načítat produktové stránky podle potřeby. `router.js` importuje všechny trasy předem a jeden vstupní soubor JavaScriptu má 854 736 B, při místním výpočtu gzip 246 983 B. Rychlost návštěvníka na produkci audit neměřil.
7. **Titulky a nenalezené stránky.** Všech 23 stránek má titulek záložky „Otelapps“. Sdílecí metadata v `index.html` obsahují jeden český popis pro všechny jazykové varianty. Místní náhled na neznámé adrese zobrazil hlavičku a patičku s prázdným prostředkem. V `router.js` chybí záchytná trasa.
8. **Text zásad cookies.** Česká tabulka uvádí 12 měsíců uchování pro jazyk a vzhled. Kód obě hodnoty zapisuje do localStorage bez expirace a při startu nastaví vzhled na světlý. Samotná cookie se souhlasem má nastaveno 365 dnů. Viz `src/i18n/locales/cs.json:1636`, `src/i18n/index.js:45`, `src/main.js:5` a `src/useCookieConsent.js:6`.

## Další krok

Nejprve určit správné cíle hlavních tlačítek a odkaz na schválené obchodní podmínky. Při opravách zachovat předchozí místní změny a u formulářů ověřit návrat k rozepsaným údajům. Předchozí CLI relace už zaznamenala ověření sedmi oprav rozložení na 23 stránkách v sedmi šířkách. Tento audit neměnil zdrojové soubory webu. Produkční doména ani doručení poptávky do schránky nebyly součástí ověření.

## První oprava po auditu

Uživatel určil kontaktní formulář jako cíl všech odkazů „Book a demo“. Přihlášení do demo systému přijde na řadu, až bude demo připravené. Na lokální větvi `Test` nyní 15 původně nefunkčních tlačítek, oba odkazy WebAdminu a obě varianty hlavní navigace vedou na `/Contact#contact-form`. Dříve sdílená adresa `/BookDemo` také přesměruje k formuláři a zachová parametry adresy. České znění „Domluvit ukázku“ a anglické „Book a demo“ mají odpovídající verze v dalších třech jazycích.

Produkční sestavení prošlo. Chrome ověřil všech 17 odkazů v obsahu při šířkách 390 a 1440 px, obě navigace, zacílení formuláře klávesnicí, přímou a původní adresu, návrat Zpět a zachování rozepsaného jména při opětovném kliknutí na téže stránce. Při šířce 768 px ověření prošlo ve všech pěti jazycích. Formulář se neodesílal. Otevřený zůstává samostatný cíl tlačítka pro informace o integracích na Virtuálním klíči a další nálezy auditu.


## Formuláře a podmínka pro publikaci

Uživatel potvrdil, že obchodní podmínky zatím nejsou připravené. Požádal o dočasné skrytí políčka a o commit, push a PR do hlavní větve jen v případě, že v projektu nezůstávají větší chyby. Lokální úprava na větvi `Test` vyřadila políčko z vykreslování, validace i odesílaných údajů na Kontaktu a Ceníku. Dobrovolný marketingový souhlas zůstává samostatný. Odkaz na zásady se otevírá v nové kartě.

Produkční sestavení prošlo. Nad tímto sestavením Chrome ověřil Kontakt při šířce 390 px a Ceník při 1440 px. Na obou zůstalo rozepsané jméno při otevření zásad, prázdný formulář zastavila validace a platný formulář zobrazil úspěch po místní simulaci odpovědi Web3Forms. Požadavek vynechal údaj `Podminky`. Starší adresa `/BookDemo` vede na stejný formulář. Externí odeslání ani doručení do schránky se netestovalo.

Commit, push a PR se neprovedly. V Chromu na anglické `/Solution/Boutiques` stále viditelně vystupuje 13 interních překladových klíčů místo textu ve dvou sekcích. Zdrojová kontrola také potvrdila nefunkční hlavní tlačítko na `/Product/VirtualKey`, 23 textů přecházejících do angličtiny na slovenské Analytice a 10 na německé stránce městských hotelů. Další krok je opravit živé překlady a určit skutečný cíl tlačítka pro integrace, poté znovu posoudit publikaci. Při případném commitu oddělit nesouvisející místní změny včetně změny zámku závislostí.


## Překlady a otevření PR

Uživatel výslovně odložil cíl tlačítka o integracích. Na větvi `Test` byly doplněny anglické texty pro Butikové hotely a opraveny klíče pro slovenskou Analytiku a německé Městské hotely. Chrome ověřil všech 46 textů při šířkách 390 a 1440 px, Vite dokončil produkční sestavení a ve všech pěti katalozích bylo na těchto třech stránkách ověřeno 127 překladových položek podle české předlohy.

Commit `65411cdfd2986f1abe74740998fc23e76bac5ce7` je na `origin/Test`. [PR #17](https://github.com/OtelApps/company-website/pull/17) je otevřený do výchozí větve `Production`. Netlify připravilo oba náhledy a obě kontroly přesměrování prošly. Místní pracovní změna v `package-lock.json` a adresář `.codex/` zůstaly mimo commit. Další krok je běžná kontrola PR před případným sloučením. Samotné sloučení nebylo požadováno.


## Ověření cookies na produkci

PR #17 byl sloučen do Production (ea788ab). Na https://otelapps.com bylo ověřeno stejné sestavení index-Vge6htdh.js. Ve dvou čistých kontextech Chromu se před volbou ukázala lišta a nebyly uloženy žádné cookies. Obě volby uložily pouze cookie_consent s expirací 365 dní, Secure a SameSite=Lax. Lišta se po obnovení nezobrazila. Změna v obou směrech na /Legal/Cookies přetrvala i po dalším obnovení.

Na úvodu a v nastavení nebyla při testu v prohlížeči zjištěna analytická cookie ani požadavek na měření. Před volbou i po ní se načítala externí písma Google a obrázky vlajek z flagcdn.com. Jazyk a vzhled se ukládají do localStorage bez nastavené expirace, zatímco tabulka na stránce zásad uvádí 12 měsíců. Při této kontrole nebyl změněn kód webu.
