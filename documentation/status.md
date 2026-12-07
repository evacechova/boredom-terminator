# Stav a handoff

> Aktualizováno 7. 12. 2026. Aktuální větev: `main`; základ `a9b3f62`.

## Co je hotové

- Fáze 1–3 jsou sloučené, včetně PR #6 (2B) a #5 (3). Mapa má detail, navigaci a relativní seedy; časová doména je hotová, filtry nejsou napojené do UI.
- Úklid dokumentace, testů a UI je sloučený přes PR #7 (`26ab572`). Dokumentace, PR šablona a mentoringová pravidla jsou sjednocené. UI je anglicky; formát data `en-GB` zachovává `Europe/Prague`.
- REST API, databázové připojení a formulář zatím nejsou implementované. Nový rozsah určuje [MVP](mvp.md), pořadí [roadmapa](roadmap.md).

## Mentoringový kontext

- ORM, REST a rozdíl oproti Server Actions byly vysvětlené v chatu; v projektu je zatím prakticky nepoužíváme. U prvního GET začít konkrétním tokem požadavek → serverová obsluha → databáze → odpověď, bez předpokladu samostatného zvládnutí po jednom vysvětlení.

## Ověření a známá omezení

- Společný úklid dokumentace je dokončený na `main`. Implementace Fáze 4 zatím nezačala.
- Aktuální `npm audit` ze 7. 12. hlásí 24 středně závažných, 1 závažný (`ws`) a 1 kritický (`cross-spawn`) nález. Dopad na aplikaci a navržené opravy ještě nejsou prověřené; závislosti se neměnily.
- Poslední zaznamenané kontroly z 26. 11.: prošlo 43 testů v 8 sadách při `TZ=America/Los_Angeles`, lint, typecheck, formátování a produkční Turbopack build mimo sandbox. Nezávislé review bez nálezů. Tehdejší `npm audit --omit=dev` měl 0 nálezů. Testy, lint, typecheck, build ani samostatný produkční audit se 7. 12. neopakovaly. Změněná dokumentace prošla Prettierem a `git diff --check`.
- Při posledním ručním ověření fungoval lokální produkční build v desktopovém i mobilním prohlížeči: anglický detail, navigační odkaz, Enter, Escape, zavření tlačítkem a návrat fokusu. Dlaždice CARTO vracely 403; studentka potvrdila, že podklad nyní očekávaně nefunguje, proto se neřeší. Aktuální stav nasazení na Vercelu nebyl 7. 12. ověřován.

## Otevřené a další krok

1. Prověřit aktuální nálezy auditu, zejména `cross-spawn` a `ws`, a zvolit cílené opravy před implementací databáze.
2. Po vyřešení nálezů auditu přepnout do větve [Fáze 4](04-database-api.md): nejprve vysvětlit PostgreSQL a vybrat databázový klient/ORM. Neon účet, region a přiřazení databází k Vercel prostředím ještě nebyly kontrolované ani nastavované. Fáze zavede čtení přes GET; zápis přijde ve Fázi 7.

Pro čistý worktree platí [generování Next.js typů](../README.md#checks); mapový podklad má vlastní [provozní poznámku](../README.md#map-configuration). Předání navigace do mobilní Google Maps aplikace zůstává ručně neověřené.
