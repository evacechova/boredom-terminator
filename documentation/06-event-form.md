# Fáze 6 – Formulář a validace

První průchod na větvi `feat/event-form` využije databázi z Fáze 4 a časové funkce z Fáze 2B. Na filtry a GPS z Fáze 5 nemusí čekat.

**Výsledek:** `/events/new` má formulář se všemi poli a klientskou validací. První zápis ověříme před doplněním volitelných polí a mapy.

**Specifikace:** [MVP](mvp.md), části Přidání události a REST a databáze.

## Soubory a odpovědnosti

- `src/app/(map)/events/new/page.tsx` a `src/components/event-form/`: route, formulář a chyby polí.
- `src/core/events/event-input-schema.ts`: společná pravidla Zodu pro formulář a POST.
- `EventFormValues` zachycuje i nevyplněná pole. `CreateEventInput` obsahuje data pro POST s místním datem a časem bez serverových metadat. Server vrátí `MapEvent` s UTC časy, `id` a `createdAt`.

## Kroky

1. Založit stránku formuláře `EventForm` rovnou ve skupině `(map)`. Ověřit otevření `/events/new` z pluska i přímým odkazem.
2. Začít názvem v React Hook Form. Přes `zodResolver` propojit Zod s validací při opuštění pole a odeslání.
3. Přidat kategorii, datum, čas a dočasně dva číselné vstupy pro polohu. Prázdná souřadnice se nesmí změnit na nulu. Chyby z `localDateTimeToUtc` propojit s poli.
4. Přidat parametrizovaný `createEvent` podle [migrace](../migrations/1797004800000_create-events.sql). V POST znovu ověřit vstup a převést zadané časy přes `localDateTimeToUtc`. Chybějící konec dopočítat přes `getDefaultEventEnd`. Konec ověřit vůči začátku a serverovému času. Vrátit `201` až po zápisu.
5. Odeslat přes `fetch`, blokovat dvojí submit a potvrdit úspěch z odpovědi POST.
6. Doplnit volitelný konec, místo, popis a zdroj včetně validace na obou stranách.
7. Zajistit zachování hodnot, inline chyby, propojené popisky a přesun fokusu na první chybu.
8. Přesunout homepage do `src/app/(map)/` a přidat společný `layout.tsx`, který zachová jednu instanci Leafletu a dlaždice. URL obou stránek zůstanou stejné.
9. Oddělit načítání událostí, markery, detail a plusko od společné mapy.
10. Dokončit mobilní rozložení a nemodální plovoucí panel na desktopu podle MVP.

## Ověření a konec

- V oddělené testovací databázi ověřit první zápis. POST vrátí událost s Prahou, ID a časem vytvoření. GET ji vrátí právě jednou a zachová historii i ukázky.
- Neplatný POST ani selhání INSERTu nesmí potvrdit úspěch nebo změnit data. Při síťové chybě zachovat hodnoty a POST automaticky neopakovat.
- Při přímém POST ověřit, že neexistující a dvojznačný pražský čas vrátí každý svou chybu pole a stav `422`.
- Posunout a přiblížit mapu. Otevřít plusko, projít Zpět a Vpřed. Ověřit stejný výřez a žádnou novou inicializaci Leafletu při těchto přechodech.
- Otevřít přímo `/events/new`. V síťovém panelu ověřit, že formulář nespouští GET událostí. Na mobilu nesmí fokus přejít na překrytou mapu.
- Automaticky chránit hranice textů, URL, souřadnic a časových vztahů ve sdílené validaci. Historická uložená událost se neposuzuje jako nový formulář.
- Component testy chrání načasování chyb, fokus a zachování hodnot. U DST stačí propojení chyby do formuláře; výpočty už pokrývá 2B.
- HTML-like popis zůstává textem. Bez polohy nelze vytvořit platný vstup API.
- Existující testy, lint, typecheck, build a responzivní kontrola projdou.
