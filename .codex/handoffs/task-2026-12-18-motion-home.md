# Motion design homepage OtelApps

- Task / Objective — první místní verze pohybu při scrollování, zachovat rozvržení a používat současné obrázky. Méně animací než na referencích Pedagogia Parma, Fusio, Wings Privus a 99grit.
- Session — 01a288ba-93db-7a81-bb92-318c00172dd8, MotionDesign 2.0.0.
- Project — E:\repos\OtelApps-Company-Web\company-website, Redesign, výchozí HEAD 1eb95c5.
- Current State — necommitnuto, bez push a nasazení. Místní Vite na http://127.0.0.1:5186/ během předání. Zachován původní rozdíl v package-lock.json (39 odstraněných řádků libc). Nově má lockfile jen 7 dalších řádků pro GSAP. Nesledované .codex/ necommitovat.
- Změny — src/views/HomePage.vue, nový src/views/homeMotion.js, package.json a package-lock.json. Lazy import GSAP 3.15.1 a ScrollTrigger pouze na hlavní stránce. Rozložení tří telefonů a přesun k přehledu tržeb, druhá animace v sekci 6 rozevírá šest obrazovek. Statické rozložení při omezení pohybu. Bez změn sdílených obrázků, překladu, navigace a podstránek.
- Evidence — Node 22.23.5, Vite 7.3.7, build do oddělené složky verified v adresáři vizualizací relace prošel. Samostatný balíček pohybu 45,88 kB gzip. Vite upozorňuje na hlavní balíček 815,42 kB před gzip. git diff --check, node --check a Prettier pro nový JS prošly.
- Prohlížeč — šířky 320, 390, 768, 1024, 1280 a 1440 px, pohyb oběma směry, rozložení galerie, po změně jazyka, včetně vysoké varianty 1440 × 2560. Odchylka cílového telefonu do 1 CSS px na měřených šířkách 390 až 1440. Kontakt a návrat bez odeslání, ověřeny 3 volby služeb. Po poslední změně typografie 3 řádky v 5 jazycích při 1440 px. Test omezení pohybu v Node s náhradou matchMedia ověřil přeskočení animace a úklid. Fyzický telefon a přepnutí systémového nastavení nebyly ověřeny.
- Revize — opraveno pořadí pozadí u grafu, zásah dekorace do odkazu a rozsah na vysokých monitorech. Přepočet při změně jazyka i návrat na stránku prošly.
- Next Step — posoudit tempo a intenzitu ukázky s uživatelem. Bez dalšího zadání nerozšiřovat na další stránky ani nenasazovat.
- Updated At — 2026-12-18T13:06:18.0438348+01:00
