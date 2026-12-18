# Interaktivní ukázka B3 na homepage OtelApps

- Úkol a cíl — po merge Redesign do Production nahradit statickou sekci pod grafem tržeb schválenou ukázkou „Hotelové služby očima hosta“.
- Session — 01a28a73-dfce-7ae3-8bd7-6daccb7bf46b. Navazuje na „Ověřit přístup k redesignu“ (01a2894d-3bfe-7523-b5ac-d06eb0f2f2e9).
- Projekt — E:/repos/OtelApps-Company-Web/company-website. GitHub Production na 9f079ad4ec56baf049a8bc926e7b50d10cdd75aa, merge [PR #21](https://github.com/OtelApps/company-website/pull/21). B3 v PR chyběla. Na veřejném otelapps.com bylo v Chrome potvrzeno staré znění.
- Stav — změna je místní a bez commitu v hlavní pracovní kopii na codex/guest-app-screens. Patří sem src/views/HomePage.vue, src/views/homeMotion.js, pět locale JSON, src/components/guest-demo/ a public/guest-demo/. Zdrojová základna těchto souborů byla shodná s Production. Závislosti v pracovním checkoutu jsou starší a před publikací založ další větev z aktuální Production.
- Rozsah — převzatý vzhled B3, všech pět scénářů, volná navigace, zvětšení a reset přímo v sekci. Vnější ovládání je v pěti jazycích. Telefon je v češtině. Simulace používá místní, krátkodobý stav a žádný skutečný hotelový backend.
- Ověření — Node 22.23.5, čistá instalace dle Production lockfile a hotový Vite 7.3.8 build. Chromium prošel všech pět scénářů až k výsledku, změnu množství objednávky, návrat do historie, volnou navigaci, reset, zvětšení, dotykovou šířku 390 px s omezeným pohybem a překlady na 320 px. Bez neočekávaných síťových požadavků nebo chyb v konzoli. Statická revize závěrem APPROVE, poslední drobná připomínka k tlačítku zvětšení byla zapracována.
- Podklady — C:/Users/mkratky/.codex/visualizations/2026/12/18/01a28a73-dfce-7ae3-8bd7-6daccb7bf46b/ obsahuje check-b3.mjs, production-b3/ se sestavením a snímky.
- Další krok — po výslovném souhlasu připravit návrh PR z nové větve založené na aktuální Production. Po sloučení ověřit hostovanou homepage a běh scénáře. Veřejný web a GitHub zatím beze změny.
- Aktualizováno 2026-12-18T19:48:55.7866758+01:00
