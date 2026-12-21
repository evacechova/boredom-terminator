# Stav a handoff

> Aktualizováno 21. 12. 2026. Aktuální větev `feat/event-form` vychází z `main` po PR #8 (`15d7226`).

## Rozpracováno

- Na `/events/new` je formulář s klientskou validací přes React Hook Form a Zod. Formulář zatím nevolá API. V kódu jsou stále ruční pole pro souřadnice a pevné pásmo `Europe/Prague`.
- `POST /api/events` vrací `400` pro nečitelný JSON, `422` s první chybou každého neplatného pole a dočasně `200` s daty ověřenými Zodem. Zápis do databáze ještě není zapojený.
- `MapEvent` má povinné časové pásmo. Datová vrstva ho načítá i ukládá. Funkce `createEvent` vrací vložený záznam včetně ID a času vytvoření.
- [MVP](mvp.md) počítá se sdílenou mapou a převodem místního času události na UTC podle jejího pásma. Výběr polohy na mapě je v [backlogu](10-bonus.md).

## Mentoringový kontext

- U nové látky nejdřív ukázat malý úplný příklad s rozborem, potom zadat podobný úkol. U SQL vysvětlit syntaxi i místo spuštění dotazu. Studentka po příkladu sestavila v chatu `CREATE TABLE` pro `id` a `title`; úplnou migraci doplnil na její žádost asistent.
- `createdAt`, `double precision` a evidence migrací byly nové. Při dalším použití navázat konkrétním příkladem v [migraci](../migrations/1797004800000_create-events.sql), u časů připomenout rozdíl mezi vytvořením záznamu a začátkem akce.
- U `.map()` potřebovala příklad návratu objektu přes `({ ... })` a čtení jeho vlastností. V [listEvents](../src/data/events.ts) nejdřív sama sestavila `id` a `title`; úplný převod na její žádost doplnil asistent. Při dalším mapování navázat tímto příkladem.
- Route Handler, konvence názvu `GET` a rozdíl mezi daty a HTTP odpovědí byly nové. Navazovat konkrétním tokem požadavku přes [GET](../src/app/api/events/route.ts) a `listEvents()` k odpovědi. U objektů potřebuje vysvětlit název vlastnosti, hodnotu z proměnné a zkrácený zápis `{ events }`.
- U klientského načítání potřebovala rozlišit serverový GET, klientský `fetch` a uložení do React stavu i vysvětlit vnitřní async funkci a úklid pomocí `ignore`. Navázat na [EventMapContainer](../src/components/event-map-container/EventMapContainer.tsx), kde efekt na její žádost doplnil asistent. Preferuje práci přímo v kódu před cvičením v konzoli.
- U formuláře navázat na [EventForm](../src/components/event-form/EventForm.tsx) a jeho schéma. Připomenout, že React Hook Form řeší okamžik spuštění validace a Zod ověřuje pravidla. U konce události ukázat rozdíl mezi volitelnou dvojicí polí a neúplným zadáním.
- U [POST](../src/app/api/events/route.ts) připomenout, že `request` předá Next.js, `request.json()` přečte odeslané údaje a `safeParse` ověří jejich tvar. U `getFieldErrors` navázat příkladem dvou průchodů smyčkou pro `title` a `latitude` a vysvětlit, že `??=` zachová první zprávu pro dané pole.
- U [createEvent](../src/data/events.ts) rozlišit názvy sloupců v `INSERT` a hodnoty předané přes parametry v `VALUES`. Navázat na příklad s `title` a ukázat cestu z ověřeného vstupu do databáze a zpět přes `RETURNING`.
- Instalace nástrojů a závislostí provádí asistent.

## Ověření a známá omezení

- Na `feat/event-form` prošlo 44 testů, lint a typecheck. V prohlížeči prošlo otevření formuláře přes plusko i napřímo, fokus na první chybu a kontrola rozložení hlášek při šířce 320 px. Celorepozitářový Prettier hlásí dvě beze změny ponechané položky v `.agents/skills`. Produkční build pro tuto část neproběhl.
- Lokální HTTP kontrola ověřila odpovědi `400`, `422` s chybami pro `title` i `latitude` a `200` s názvem oříznutým Zodem.
- [Migrace časového pásma](../migrations/1797852000000_add-event-time-zone.sql) prošla na vývojové databázi Neon. Ověřený je záznam v `pgmigrations` a sloupec `events.time_zone` typu `text NOT NULL` s výchozí hodnotou `Europe/Prague`.
- `createEvent` a `listEvents` prošly společnou kontrolou nad dočasnou tabulkou na vývojovém Neonu. Transakce byla vrácena zpět. Prošlo 44 testů, typecheck a lint změněné datové vrstvy.
- V první části Fáze 4 prošlo 44 testů, lint, typecheck a build. Migrace a `listEvents()` prošly na oddělené testovací větvi. GET na Preview vrátil tři ukázky při prázdném seznamu uložených událostí. Celý průchod s uloženými událostmi zbývá ověřit.
- Neon má větve `development`, `preview` a `production`. Při poslední kontrole měl Vercel `DATABASE_URL_POOLED` pouze pro Preview. Pro Production ověřit připojení a schéma podle [README](../README.md#database).
- Dlaždice CARTO při poslední kontrole vracely 403. Předání navigace do mobilní aplikace Google Maps zůstává neověřené.

## Otevřené a další krok

- Napojit `POST` na `createEvent` s převodem z pražského pásma na UTC a ověřit testovací zápis podle [Fáze 6](06-event-form.md#kroky).
- PR #8 pokryl jen [první část Fáze 4](04-database-api.md#rozdělení-dodání). Před Fází 5 zbývá dokončit druhou část.
