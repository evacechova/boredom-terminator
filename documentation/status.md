# Stav a handoff

> Aktualizováno 22. 12. 2026. Aktuální větev `feat/event-form` vychází z `main` po PR #8 (`15d7226`).

## Rozpracováno

- Na `/events/new` je formulář s klientskou validací přes React Hook Form a Zod. Formulář zatím nevolá API. V kódu jsou stále ruční pole pro souřadnice a pevné pásmo `Europe/Prague`.
- `POST /api/events` vrací `400` pro nečitelný JSON, `422` s první chybou každého neplatného pole a dočasně `200` s ověřenými daty včetně UTC časů a `location` s výchozím městem Praha. Zápis do databáze ještě není zapojený.
- Nasazená aplikace na vývojovém endpointu Neonu skryje formulář a POST vrátí `503`. Stejné chování platí při chybějící konfiguraci guardu. Lokální vývoj je dál povolený.
- `MapEvent` má povinné časové pásmo. Datová vrstva ho načítá i ukládá. Funkce `createEvent` vrací vložený záznam včetně ID a času vytvoření.
- [MVP](mvp.md) počítá se sdílenou mapou a převodem místního času události na UTC podle jejího pásma. Výběr polohy na mapě je v [backlogu](10-bonus.md).

## Ověření a známá omezení

- Na `feat/event-form` prošlo 44 testů, lint a typecheck. V prohlížeči prošlo otevření formuláře přes plusko i napřímo, fokus na první chybu a kontrola rozložení hlášek při šířce 320 px. Celorepozitářový Prettier hlásí dvě beze změny ponechané položky v `.agents/skills`. Produkční build pro tuto část neproběhl.
- Lokální HTTP kontrola ověřila odpovědi `400`, `422` s chybami pro `title` i `latitude` a `200` s názvem oříznutým Zodem.
- Kontrola schématu ověřila UTC začátek, zadaný i výchozí konec a chyby u neexistujícího i dvojznačného času.
- Kontrola schématu ověřila sestavení `location` i chybu u neplatné zeměpisné šířky.
- Serverová kontrola ověřila stránku formuláře i POST v sedmi konfiguracích včetně lokálního vývoje, vývojového endpointu v nasazení a chybějící proměnné prostředí.
- [Migrace časového pásma](../migrations/1797852000000_add-event-time-zone.sql) prošla na vývojové databázi Neon. Ověřený je záznam v `pgmigrations` a sloupec `events.time_zone` typu `text NOT NULL` s výchozí hodnotou `Europe/Prague`.
- `createEvent` a `listEvents` prošly společnou kontrolou nad dočasnou tabulkou na vývojovém Neonu. Transakce byla vrácena zpět. Prošlo 44 testů, typecheck a lint změněné datové vrstvy.
- V první části Fáze 4 prošlo 44 testů, lint, typecheck a build. Migrace a `listEvents()` prošly na oddělené testovací větvi. GET na Preview vrátil tři ukázky při prázdném seznamu uložených událostí. Celý průchod s uloženými událostmi zbývá ověřit.
- Neon má větve `development`, `preview` a `production`. Při poslední kontrole měl Vercel `DATABASE_URL_POOLED` pouze pro Preview. Pro Production ověřit připojení a schéma podle [README](../README.md#database).
- Dlaždice CARTO při poslední kontrole vracely 403. Předání navigace do mobilní aplikace Google Maps zůstává neověřené.

## Otevřené a další krok

- Před zapojením `createEvent` ověřit cílovou databázi. Po zapojení ověřit testovací zápis podle [Fáze 6](06-event-form.md#kroky).
- PR #8 pokryl jen [první část Fáze 4](04-database-api.md#rozdělení-dodání). Před Fází 5 zbývá dokončit druhou část.
