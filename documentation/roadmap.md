# Roadmapa Boredom Terminator

Produkt určuje [MVP](mvp.md), spolupráci [AGENTS.md](../AGENTS.md) a aktuální práci [status](status.md). Rozpracovaná fáze má vlastní plán, větev, ověření, commit a schválený PR. Dokončené fáze shrnuje tento soubor.

## Dokončené fáze

| Fáze | Větev                  | Výsledek                                          | PR / commit    |
| ---- | ---------------------- | ------------------------------------------------- | -------------- |
| 1A   | `01-nextjs-foundation` | Next.js, TypeScript, Jest a nástroje              | #1 / `0d42cfb` |
| 1B   | `01-foundation-ui`     | Světlé téma, logo a první nasazení                | #2 / `f560b61` |
| 2A   | `02-event-map`         | Mapa, výběr, zavírání a fokus                     | #3 / `e812cea` |
| 2A.2 | `02a2-event-map-ui`    | Detail, model, mapová konfigurace a výchozí konec | #4 / `274a38e` |
| 2B   | `02b-event-domain`     | Pražský čas, filtry, řazení a navigace            | #6 / `2bf918b` |
| 3    | `03-local-repository`  | Relativní seedy; název větve je historický        | #5 / `a54c795` |

2B i 3 jsou sloučené do `main`; jejich souběh je uzavřený. Filtry ještě nejsou napojené do UI a Fáze 3 neobsahuje repository ani schema úložiště.

## Rozhodnutí důležitá pro další práci

- Dynamický import Leafletu bez SSR zajišťuje přímo `EventMapContainer`; další předávací obal neměl přínos. Výběr má jediný zdroj `selectedEventId`, objekt události se odvozuje.
- Vzhled markeru je v `src/styles`, Leaflet adaptér u mapy a sdílené React prvky v `src/components/ui`, aby vzhled nezávisel na mapové knihovně.
- `localDateTimeToUtc` používá `@js-temporal/polyfill` a porovnává obě interpretace času kvůli DST. Rozlišuje chybu vstupu, pásma, neexistující a dvojznačný čas.
- `filterEventsByDate` vrací `undefined` pro neplatné datum a `[]` pro platný den bez výsledků. Výchozí délku rolling okna určuje `src/config/app-config.ts`; přesná časová pravidla jsou v MVP.
- Doménové testy chrání DST, časové hranice a chybové vstupy. Řazení včetně neměnnosti vstupu bylo ověřeno krátkým spustitelným příkladem; stejné výpočty se netestují znovu na UI vrstvě. Statické testy hlavičky nejsou povinným trvalým pokrytím.
- GET volá `createSeedEvents(now)` při každém požadavku. Ukázky se neukládají do databáze a homepage už nepotřebuje `force-dynamic`.
- Repository a schema úložiště ve Fázi 3 neměly skutečného volajícího, proto nevznikly.

Aktuální výsledky kontrol a neověřené body patří do statusu. Spuštění, generované typy Next.js a podmínky CARTO jsou v [README](../README.md).

## Nové MVP: REST a PostgreSQL

| Fáze     | Výsledek                                                        | Plán                                |
| -------- | --------------------------------------------------------------- | ----------------------------------- |
| 4        | Neon, migrace, GET s uloženými událostmi a dynamickými ukázkami | [4](04-database-api.md)             |
| 5        | Filtry, URL, úplný detail, GPS a textový seznam                 | [5](05-map-panel-gps.md)            |
| 6        | Formulář, validace, POST a sdílená mapa                         | [6](06-event-form.md)               |
| 7        | Výběr polohy a návrat na mapu po uložení                        | [7](07-location-persistence.md)     |
| 8        | API/mapové chyby a přístupnost                                  | [8](08-resilience-accessibility.md) |
| 9        | E2E a veřejné ověření MVP                                       | [9](09-e2e-deployment.md)           |
| Bonus 10 | Review a výběr dalšího vývoje                                   | [10](10-bonus.md)                   |

První část Fáze 4 je v `main` (PR #8, `15d7226`). [Druhá část](04-database-api.md#rozdělení-dodání) předchází Fázi 5. První zápis ve Fázi 6 využívá hotové databázové připojení a GET. Výběr polohy ve Fázi 7 naváže na GPS z Fáze 5. Fáze 9 uzavírá MVP. Bonus je volitelný.
