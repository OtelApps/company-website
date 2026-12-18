# OtelApps – nové obrázky a interaktivní návrh

- Úkol a cíl — nahradit staré snímky mobilní aplikace vzhledem z OpenDesignu ve stávajících animacích a v náhledu homepage B3.
- Relace — 01a2894d-3bfe-7523-b5ac-d06eb0f2f2e9, pokračování po [motion designu](task-2026-12-18-motion-site.md).
- Projekt — OtelApps Company Web, výchozí Redesign fea3b01. Větev codex/guest-app-screens odeslána na origin, commit d488cd68c2962d3c7c3d8c3608ed0554d9ed5c0f. [Návrh PR #19](https://github.com/OtelApps/company-website/pull/19) do Redesign je otevřený. GitHub potvrdil 1 commit a přesně 12 souborů.
- Stav v repozitáři — 7 PNG v src/assets/mockups/guest, zachované rozměry a průhledné mezery. Doma, Služby a Okolí v úvodu. Popisek třetího obrázku webApp.preview.screens v cs/de/en/pl/sk odpovídá objednání jídla na pokoj. Obsah snímků je český pro všech pět jazyků.
- Stav návrhu — uživatel vybral B3, pět scénářů i volné ovládání přímo na homepage pod grafem tržeb. Zvětšení také uvnitř sekce. Náhled je zvláštní lokální sestavení s HotelGuestDemo.vue a guest-screen.html. Projektový Vite na 5186 obsahuje samotné nové fotky, návrh s B3 používá Superpowers na 51915. Uživatel chce další úpravy webu nejdřív konzultovat.
- Podklady — OpenDesign 7d78de42-0884-44bc-afb5-56f25aed6f52, vizualizace relace v C:/Users/mkratky/.codex/visualizations/2026/12/18/01a2894d-3bfe-7523-b5ac-d06eb0f2f2e9/OtelApps-B3/. V homepage/ jsou komponenta a soubory náhledu. V phone-art/ jsou artboard.png a OtelApps-obrazovky.png. Přístupový odkaz náhledu patří jen do místní relace.
- Ověření — běžný produkční build i build s B3 prošly. V obou odpovídají bajty všech 7 zdrojových PNG. Ověřeno 11 řezů, 4 výřezy galerie a git diff --check. V prohlížeči na 1366 × 840 ověřen úvod a přesun do grafu, na 390 × 844 rozevření telefonů v průvodci hotelem.
- Další krok — uživatel odložil pokračování na příště. Převzetí interaktivní sekce B3 z návrhu do projektu je samostatný krok.
- Aktualizace — 18. 12. 2026, 17:10 SEČ.
