# Stav a handoff

> Aktualizováno 21. 12. 2026. Aktuální větev `feat/event-form` vychází z `main` po PR #8 (`15d7226`).

## Rozpracováno

- Pro [Fázi 6](06-event-form.md) jsou nainstalované React Hook Form, Zod a `@hookform/resolvers`. Implementace formuláře ani POST nezačala.
- [MVP](mvp.md) a plány fází [6](06-event-form.md) a [7](07-location-persistence.md) počítají se sdílenou mapou a převodem pražského času na UTC na serveru.

## Mentoringový kontext

- U nové látky nejdřív ukázat malý úplný příklad s rozborem, potom zadat podobný úkol. U SQL vysvětlit syntaxi i místo spuštění dotazu. Studentka po příkladu sestavila v chatu `CREATE TABLE` pro `id` a `title`; úplnou migraci doplnil na její žádost asistent.
- `createdAt`, `double precision` a evidence migrací byly nové. Při dalším použití navázat konkrétním příkladem v [migraci](../migrations/1797004800000_create-events.sql), u časů připomenout rozdíl mezi vytvořením záznamu a začátkem akce.
- U `.map()` potřebovala příklad návratu objektu přes `({ ... })` a čtení jeho vlastností. V [listEvents](../src/data/events.ts) nejdřív sama sestavila `id` a `title`; úplný převod na její žádost doplnil asistent. Při dalším mapování navázat tímto příkladem.
- Route Handler, konvence názvu `GET` a rozdíl mezi daty a HTTP odpovědí byly nové. Navazovat konkrétním tokem požadavku přes [GET](../src/app/api/events/route.ts) a `listEvents()` k odpovědi. U objektů potřebuje vysvětlit název vlastnosti, hodnotu z proměnné a zkrácený zápis `{ events }`.
- U klientského načítání potřebovala rozlišit serverový GET, klientský `fetch` a uložení do React stavu i vysvětlit vnitřní async funkci a úklid pomocí `ignore`. Navázat na [EventMapContainer](../src/components/event-map-container/EventMapContainer.tsx), kde efekt na její žádost doplnil asistent. Preferuje práci přímo v kódu před cvičením v konzoli.
- Instalace nástrojů a závislostí provádí asistent.

## Ověření a známá omezení

- Na `feat/event-form` prošly `npm ls --all`, kontrola verzí proti lockfilu, příklad validace přes `zodResolver`, Prettier změněné dokumentace a `git diff --check`. Při commitu běží `npm test`. Build se po instalaci nespouštěl.
- V první části Fáze 4 prošlo 44 testů, lint, typecheck a build. Migrace a `listEvents()` prošly na oddělené testovací větvi. GET na Preview vrátil tři ukázky při prázdném seznamu uložených událostí. Celý průchod s uloženými událostmi zbývá ověřit.
- Neon má větve `development`, `preview` a `production`. Při poslední kontrole měl Vercel `DATABASE_URL_POOLED` pouze pro Preview. Pro Production ověřit připojení a schéma podle [README](../README.md#database).
- Dlaždice CARTO při poslední kontrole vracely 403. Předání navigace do mobilní aplikace Google Maps zůstává neověřené.

## Otevřené a další krok

- Na této větvi začít [krokem 1](06-event-form.md#kroky). Nechat studentku rozhodnout o serverové či klientské roli stránky a formuláře. Ověřit otevření `/events/new` přes plusko i přímo.
- PR #8 pokryl jen [první část Fáze 4](04-database-api.md#rozdělení-dodání). Před Fází 5 zbývá dokončit druhou část.
