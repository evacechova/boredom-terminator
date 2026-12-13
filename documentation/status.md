# Stav a handoff

> Aktualizováno 13. 12. 2026. Aktuální větev: `feat/database-api`.

## Co je hotové

- Fáze 4 má připojení Neonu, [migraci](../migrations/1797004800000_create-events.sql), [listEvents](../src/data/events.ts) a [GET](../src/app/api/events/route.ts) s uloženými událostmi, dynamickými ukázkami a řízenou chybou `500`.
- [EventMapContainer](../src/components/event-map-container/EventMapContainer.tsx) načítá API, spojuje oba seznamy a zobrazuje loading, chybu a ruční retry. Zachovává detail a ovládání fokusu. Ukázky vznikají při GET, stránka už nepotřebuje `force-dynamic`.
- Upravená první migrace byla po dohodě 12. 12. znovu aplikovaná na prázdném `development`. Druhá migrace nevznikla.

## Mentoringový kontext

- U nové látky nejdřív ukázat malý úplný příklad s rozborem, potom zadat podobný úkol. U SQL vysvětlit syntaxi i místo spuštění dotazu. Studentka po příkladu sestavila v chatu `CREATE TABLE` pro `id` a `title`; úplnou migraci doplnil na její žádost asistent.
- `createdAt`, `double precision` a evidence migrací byly nové. Při dalším použití navázat konkrétním příkladem v [migraci](../migrations/1797004800000_create-events.sql), u časů připomenout rozdíl mezi vytvořením záznamu a začátkem akce.
- U `.map()` potřebovala příklad návratu objektu přes `({ ... })` a čtení jeho vlastností. V [listEvents](../src/data/events.ts) nejdřív sama sestavila `id` a `title`; úplný převod na její žádost doplnil asistent. Při dalším mapování navázat tímto příkladem.
- Route Handler, konvence názvu `GET` a rozdíl mezi daty a HTTP odpovědí byly nové. Navazovat konkrétním tokem požadavku přes [GET](../src/app/api/events/route.ts) a `listEvents()` k odpovědi. U objektů potřebuje vysvětlit název vlastnosti, hodnotu z proměnné a zkrácený zápis `{ events }`.
- U klientského načítání potřebovala rozlišit serverový GET, klientský `fetch` a uložení do React stavu i vysvětlit vnitřní async funkci a úklid pomocí `ignore`. Navázat na [EventMapContainer](../src/components/event-map-container/EventMapContainer.tsx), kde efekt na její žádost doplnil asistent. Preferuje práci přímo v kódu před cvičením v konzoli.
- Instalace nástrojů a závislostí provádí asistent.

## Ověření a známá omezení

- Neon projekt `shy-mountain-58215782`, organizace `evacechova`, region `aws-eu-central-1`, má větve `production`, `development` a `preview`. Vývojová ani preview větev nemá expiraci. Preview vzniklo z `development` a má aplikovanou první migraci.
- Vercel má citlivou proměnnou `DATABASE_URL_POOLED` pouze pro Preview, s pooled připojením Neon větve `preview` a `sslmode=verify-full`. [Deployment commitu `838f926`](https://boredom-terminator-pnukpxq2h-evacechova.vercel.app) je READY; skutečný GET vrátil `200`, prázdné `events` a tři `demoEvents`. Před sloučením doplnit připojení a ověřit schéma pro Production podle [README](../README.md#database).
- Migrace a skutečné `listEvents()` byly ověřené na oddělené testovací větvi včetně historie, UTC časů, souřadnic a volitelných hodnot. Lokální prohlížeč přes skutečný GET zobrazil tři ukázky a detail. Celý tok s neprázdnou databází zatím ověřený není.
- Prošlo 44 testů v 8 sadách, lint, typecheck a formátování změněných souborů. Build prošel i ve Vercelu. Izolované kontroly potvrdily řízenou chybu GET bez interních detailů a ignorování odpovědi i chyby po úklidu efektu.
- Playwright při šířce 390 a 1280 px se simulovaným API ověřil loading, chybu a ruční retry až po otevření detailu. Hlášky zůstávají uvnitř mapy a mimo zoom, přidání události je dostupné. Kontrola komentářů a potlačení kontrol nemá nálezy.
- Dlaždice CARTO při poslední kontrole vracely 403; studentka výpadek potvrdila a zatím se neřeší. Předání navigace do mobilní Google Maps aplikace zůstává neověřené.

## Otevřené a další krok

`feat/database-api` je připravená na samostatný draft PR do `main`; návrh čeká na schválení studentkou. Před sloučením zbývá produkční konfigurace a kontrola mapy a detailu na Preview. Další implementace pokračuje až po sloučení podle [rozdělení Fáze 4](04-database-api.md#rozdělení-dodání). Fáze 4 není uzavřená.
