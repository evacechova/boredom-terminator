# Stav a handoff

> Aktualizováno 12. 12. 2026. Aktuální větev: `feat/database-api`.

## Co je hotové

- Dokončené fáze shrnuje [roadmapa](roadmap.md). Fáze 4 má připojení, první [migraci](../migrations/1797004800000_create-events.sql) a [listEvents](../src/data/events.ts), které převádí databázové řádky na `MapEvent[]`. Čtecí funkce zatím není napojená na REST API.
- Původní migrace byla po dohodě upravena a 12. 12. znovu spuštěna po resetu prázdných `events` a `pgmigrations` na `development`. Druhá migrace nevznikla. `events` zůstává prázdná, tabulka `playing_with_neon` nebyla měněná.

## Mentoringový kontext

- U nové látky nejdřív ukázat malý úplný příklad s rozborem, potom zadat podobný úkol. U SQL vysvětlit syntaxi i místo spuštění dotazu. Studentka po příkladu sestavila v chatu `CREATE TABLE` pro `id` a `title`; úplnou migraci doplnil na její žádost asistent.
- `createdAt`, `double precision` a evidence migrací byly nové. Při dalším použití navázat konkrétním příkladem v [migraci](../migrations/1797004800000_create-events.sql), u časů připomenout rozdíl mezi vytvořením záznamu a začátkem akce.
- U `.map()` potřebovala příklad návratu objektu přes `({ ... })` a čtení jeho vlastností. V [listEvents](../src/data/events.ts) nejdřív sama sestavila `id` a `title`; úplný převod na její žádost doplnil asistent. Při dalším mapování navázat tímto příkladem.
- REST byl zatím vysvětlený v chatu. U prvního GET projít tok požadavku přes serverovou obsluhu a databázi k odpovědi.
- Instalace nástrojů a závislostí provádí asistent.

## Ověření a známá omezení

- Neon projekt `shy-mountain-58215782` v organizaci `evacechova`, region `aws-eu-central-1`, má větve `production` a `development`. Vývojová větev nemá expiraci. Lokální spojení je ověřené; přiřazení databází k prostředím Vercelu zatím ne.
- Na oddělené větvi `migration-check-20261211` prošel reset a opakované spuštění upravené migrace. Skutečné `listEvents()` přes Neon klienta načetlo Prahu i Brno, souřadnice, historické časy v UTC ISO a volitelné hodnoty. Testovací záznamy byly odstraněné. Větev expiruje 12. 12. ve 23:59 UTC; GET zatím ověřený není.
- Dne 12. 12. prošlo 43 testů v 8 sadách, typecheck, cílený lint, formátování změněných souborů a `git diff --check`. Produkční build a testy při `TZ=America/Los_Angeles` naposledy prošly 26. 11.; build se v tomto kroku neopakoval.
- `npm audit` ze 7. 12. hlásí 24 středně závažných nálezů ve vývojových závislostech; `npm audit --omit=dev` je čistý.
- Při poslední ruční kontrole prošel detail a ovládání fokusu. Dlaždice CARTO vracely 403; studentka výpadek potvrdila a zatím se neřeší. Předání navigace do mobilní Google Maps aplikace zůstává neověřené.

## Otevřené a další krok

Na konkrétním příkladu vysvětlit Route Handler a začít GET v `src/app/api/events/route.ts` podle [plánu Fáze 4](04-database-api.md). Endpoint zavolá `listEvents()`, přidá dynamické ukázky a následně se ověří celá HTTP odpověď.
