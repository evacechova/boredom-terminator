# Stav a handoff

> Aktualizováno 11. 12. 2026. Aktuální větev: `feat/database-api`.

## Co je hotové

- Dokončené fáze shrnuje [roadmapa](roadmap.md). Fáze 4 má připojení v `src/data/db.ts` a první [migraci](../migrations/1797004800000_create-events.sql). Čtení událostí a REST API zatím chybí.
- Studentka spustila migraci na `development`. Čtecí kontrola potvrdila tabulky `events`, `pgmigrations`, zaznamenanou migraci a prázdný seznam událostí.

## Mentoringový kontext

- U nové látky nejdřív ukázat malý úplný příklad s rozborem, potom zadat podobný úkol. U SQL vysvětlit syntaxi i místo spuštění dotazu. Studentka po příkladu sestavila v chatu `CREATE TABLE` pro `id` a `title`; úplnou migraci doplnil na její žádost asistent.
- `createdAt`, `double precision` a evidence migrací byly nové. Při dalším použití navázat konkrétním příkladem v [migraci](../migrations/1797004800000_create-events.sql), u časů připomenout rozdíl mezi vytvořením záznamu a začátkem akce.
- REST byl zatím vysvětlený v chatu. U prvního GET projít tok požadavku přes serverovou obsluhu a databázi k odpovědi.
- Instalace nástrojů a závislostí provádí asistent.

## Ověření a známá omezení

- Neon projekt `shy-mountain-58215782` v organizaci `evacechova`, region `aws-eu-central-1`, má větve `production` a `development`. Vývojová větev nemá expiraci. Lokální spojení je ověřené; přiřazení databází k prostředím Vercelu zatím ne.
- Na oddělené větvi `migration-check-20261211` prošlo opakované spuštění migrace a dočasné SQL kontroly výchozích metadat, UTC převodu, historie a datových omezení. Testovací zápisy byly vrácené transakcí. Větev expiruje 12. 12. ve 23:59 UTC.
- Dne 11. 12. prošlo 43 testů v 8 sadách, typecheck, lint, formátování změněných souborů a `git diff --check`. Produkční build a testy při `TZ=America/Los_Angeles` naposledy prošly 26. 11.; build se pro migraci neopakoval.
- `npm audit` ze 7. 12. hlásí 24 středně závažných nálezů ve vývojových závislostech; `npm audit --omit=dev` je čistý.
- Při poslední ruční kontrole prošel detail a ovládání fokusu. Dlaždice CARTO vracely 403; studentka výpadek potvrdila a zatím se neřeší. Předání navigace do mobilní Google Maps aplikace zůstává neověřené.

## Otevřené a další krok

Studentka vytvoří `src/data/events.ts` a importuje `sql` ze sousedního `db.ts`. Potom po příkladu použití `await sql` připraví `listEvents()` podle [plánu Fáze 4](04-database-api.md).
