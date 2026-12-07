# Stav a handoff

> Aktualizováno 7. 12. 2026. Aktuální větev: `main`; základ `26ab572`.

## Co je hotové

- Fáze 1–3 jsou sloučené, včetně PR #6 (2B) a #5 (3). Mapa má detail, navigaci a relativní seedy; časová doména je hotová, filtry nejsou napojené do UI.
- Úklid dokumentace, testů a UI je sloučený přes PR #7 (`26ab572`). Dokumentace, PR šablona a mentoringová pravidla jsou sjednocené. UI je anglicky; formát data `en-GB` zachovává `Europe/Prague`.
- REST API, databázové připojení a formulář zatím nejsou implementované. Nový rozsah určuje [MVP](mvp.md), pořadí [roadmapa](roadmap.md).

## Mentoringový kontext

- ORM, REST a rozdíl oproti Server Actions byly vysvětlené v chatu; v projektu je zatím prakticky nepoužíváme. U prvního GET začít konkrétním tokem požadavek → serverová obsluha → databáze → odpověď, bez předpokladu samostatného zvládnutí po jednom vysvětlení.

## Ověření a známá omezení

- Dne 7. 12. ověřena větev `main` na commitu PR #7; pracovní strom byl před aktualizací statusu čistý. Fáze 4 zatím není zahájená.
- Poslední zaznamenané kontroly z 26. 11.: prošlo 43 testů v 8 sadách při `TZ=America/Los_Angeles`, lint, typecheck, formátování a produkční Turbopack build mimo sandbox. Nezávislé review bez nálezů. `npm audit --omit=dev` měl 0 nálezů; celkový audit měl 24 středně závažných nálezů ve vývojových závislostech. Tyto kontroly se 7. 12. neopakovaly.
- Při posledním ručním ověření fungoval lokální produkční build v desktopovém i mobilním prohlížeči: anglický detail, navigační odkaz, Enter, Escape, zavření tlačítkem a návrat fokusu. Dlaždice CARTO vracely 403; studentka potvrdila, že podklad nyní očekávaně nefunguje, proto se neřeší. Aktuální stav nasazení na Vercelu nebyl 7. 12. ověřován.

## Otevřené a další krok

1. Před Fází 4 prověřit zbývající nálezy vývojových závislostí a zvolit cílené opravy.
2. Zahájit [Fázi 4](04-database-api.md) na `04-database-api`: nejprve vysvětlit PostgreSQL a vybrat databázový klient/ORM. Neon účet, region a přiřazení databází k Vercel prostředím ještě nebyly kontrolované ani nastavované. Fáze zavede čtení přes GET; zápis přijde ve Fázi 7.

Pro čistý worktree platí [generování Next.js typů](../README.md#checks); mapový podklad má vlastní [provozní poznámku](../README.md#map-configuration). Předání navigace do mobilní Google Maps aplikace zůstává ručně neověřené.
