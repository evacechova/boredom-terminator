# Stav a handoff

> Aktualizováno 24. 12. 2026. Aktuální větev `feat/event-form` vychází z `main` po PR #8 (`15d7226`).

## Rozpracováno

- Formulář na `/events/new` po úspěšné validaci přes React Hook Form a Zod odešle JSON na POST. Během zápisu blokuje další odeslání, po `201` zobrazí potvrzení a při chybě zachová údaje. Adresa je volitelné pole `address`, souřadnice se zadávají ručně a pásmo je `Europe/Prague`.
- `/` a `/events/new` sdílejí layout s jednou instancí Leafletu. Načítání událostí, detail a plusko jsou aktivní na homepage. Po otevření formuláře zůstávají načtené markery na mapě. Formulář překryje mapu na mobilu a na desktopu je plovoucí nad mapou.
- `POST /api/events` ukládá ověřenou událost s UTC časy, pásmem a polohou. Vrací `201` s `{ event }`, `400` pro nečitelný JSON, `422` s první chybou každého neplatného pole a `500` při selhání zápisu.
- Nasazená aplikace na vývojovém endpointu Neonu skryje formulář a POST vrátí `503`. Stejné chování platí při chybějící konfiguraci guardu. Lokální vývoj je dál povolený.
- `MapEvent` má povinné časové pásmo. Datová vrstva ho načítá i ukládá. Funkce `createEvent` vrací vložený záznam včetně ID a času vytvoření.
- [MVP](mvp.md) počítá se sdílenou mapou a převodem místního času události na UTC podle jejího pásma. Výběr polohy na mapě je v [backlogu](10-bonus.md).

## Ověření a známá omezení

- Na `feat/event-form` prošlo 48 testů, lint a typecheck. V prohlížeči prošlo otevření formuláře přes plusko i napřímo, fokus na první chybu a kontrola rozložení hlášek při šířce 320 px. Celorepozitářový Prettier hlásí dvě beze změny ponechané položky v `.agents/skills`. Lokální produkční build přes Webpack prošel. Turbopacku systém odmítl otevřít pomocný port.
- Lokální HTTP kontrola na dočasné větvi Neon ověřila tři odpovědi `201` s různými body i následný GET, který každý záznam vrátil právě jednou a zachoval ukázky. Požadavky s nečitelným JSONem, neplatnou šířkou a neexistujícím či dvojznačným časem nic neuložily. Simulované selhání zápisu vrátilo `500` s veřejnou zprávou.
- Testy formuláře chrání chybu konce po opuštění začátku, zobrazení a fokus chyb `422` se zachováním polí, blokování souběžného odeslání a potvrzení po `201`. Při výpadku sítě ověřují zachování hodnot a žádný automatický retry. Samostatná kontrola komponenty ověřila i obecnou hlášku a zpřístupnění tlačítka při `500`.
- Chromium při šířce 320 px ověřilo chybu konce po opuštění upraveného začátku. Na dočasné větvi Neon skutečný POST vrátil `422`, zachoval hodnoty a přesunul fokus na zeměpisnou šířku. Platný POST vrátil `201` a následný GET našel právě jeden uložený záznam. Přímé otevření formuláře nespustilo GET událostí.
- Chromium s testovacími odpověďmi ověřilo stejnou instanci Leafletu, posun i zoom při otevření a zavření formuláře a při Zpět a Vpřed. Na šířce 320 px formulář překryl mapu a fokus na mapu nepřešel. Na desktopu zůstaly po otevření formuláře viditelné markery uložených i demo událostí. Otevření formuláře přes plusko ani přímý odkaz nespustilo GET událostí.
- Kontrola schématu ověřila UTC začátek, zadaný i výchozí konec a chyby u neexistujícího i dvojznačného času.
- Kontrola schématu ověřila sestavení `location` i chybu u neplatné zeměpisné šířky.
- Serverová kontrola ověřila stránku formuláře i POST v sedmi konfiguracích včetně lokálního vývoje, vývojového endpointu v nasazení a chybějící proměnné prostředí.
- [Migrace časového pásma](../migrations/1797852000000_add-event-time-zone.sql) prošla na vývojové databázi Neon. Ověřený je záznam v `pgmigrations` a sloupec `events.time_zone` typu `text NOT NULL` s výchozí hodnotou `Europe/Prague`.
- [Migrace adresy](../migrations/1798070400000_add-event-address.sql) prošla na Neon Development. Na dočasné větvi se ověřilo zachování původního záznamu, souběh se starými zápisy a POST/GET s adresou i bez ní. Na Preview a Production migraci aplikovat před nasazením příslušného kódu podle [README](../README.md#database).
- `createEvent` a `listEvents` prošly společnou kontrolou nad dočasnou tabulkou na vývojovém Neonu. Transakce byla vrácena zpět. Prošlo 44 testů, typecheck a lint změněné datové vrstvy.
- V první části Fáze 4 prošlo 44 testů, lint, typecheck a build. Migrace a `listEvents()` prošly na oddělené testovací větvi. GET na Preview vrátil tři ukázky při prázdném seznamu uložených událostí. Průchod s uloženými událostmi přímo na Preview zbývá ověřit.
- Na Neonu má `production` základní migraci z `main` a `preview` také migraci `time_zone`. Čtení přes pooled připojení prošlo na obou větvích. Vercel má pro Preview i Production nastavené `DATABASE_URL_POOLED` a `NEON_DEVELOPMENT_ENDPOINT_ID`. Poslední Production build z `main` selhal kvůli tehdy chybějícímu `DATABASE_URL_POOLED`. Nový Production build ještě neproběhl.
- Dlaždice CARTO při poslední kontrole vracely 403. Předání navigace do mobilní aplikace Google Maps zůstává neověřené.

## Otevřené a další krok

- Zkontrolovat zbývající podmínky dokončení [Fáze 6](06-event-form.md#ověření-a-konec). Návrat na mapu po uložení patří do [Fáze 7](07-location-persistence.md).
- PR #8 pokryl jen [první část Fáze 4](04-database-api.md#rozdělení-dodání). Před Fází 5 zbývá dokončit druhou část.
