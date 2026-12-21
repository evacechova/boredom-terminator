# Fáze 6 – Formulář a validace

První průchod na větvi `feat/event-form` využije databázi z Fáze 4 a časové funkce z Fáze 2B. Na filtry a GPS z Fáze 5 nemusí čekat.

**Výsledek:** `/events/new` má formulář se všemi poli a klientskou validací. První zápis ověříme před doplněním volitelných polí a mapy.

**Specifikace:** [MVP](mvp.md), části Přidání události a REST a databáze.

## Soubory a odpovědnosti

- `src/app/(map)/events/new/page.tsx` a `src/components/event-form/`: route, formulář a chyby polí.
- `src/core/events/event-input-schema.ts`: společná pravidla Zodu pro formulář a POST.
- `EventFormValues` zachycuje i nevyplněná pole. `CreateEventInput` v testovací verzi obsahuje místní datum a čas. Server doplní `Europe/Prague` a vrátí `MapEvent` s UTC časy, pásmem, `id` a `createdAt`. Při zapojení ukládání dořešit migraci a doplnění pásma pro existující záznamy.

## Kroky

1. Založit stránku formuláře `EventForm` rovnou ve skupině `(map)`. Ověřit otevření `/events/new` z pluska i přímým odkazem.
2. Začít názvem v React Hook Form. Přes `zodResolver` propojit Zod s validací při opuštění pole a odeslání.
3. Přidat kategorii, datum a čas. Klient i server v testovací verzi použijí pevné pásmo `Europe/Prague`, formulář ho zobrazí bez možnosti výběru. Testovací události dostanou náhodné body v okolí Prahy. Pevné pásmo nahradit odvozením z polohy při realizaci [našeptávače adres](10-bonus.md#kandidáti-k-pozdějšímu-výběru).
4. Přidat parametrizovaný `createEvent` podle [migrace](../migrations/1797004800000_create-events.sql). V POST znovu ověřit vstup a převést zadané časy přes `localDateTimeToUtc`. Chybějící konec dopočítat přes `getDefaultEventEnd`. Konec ověřit vůči začátku a serverovému času. Vrátit `201` až po zápisu.
5. Odeslat přes `fetch`, blokovat dvojí submit a potvrdit úspěch z odpovědi POST.
6. Doplnit volitelný konec, adresu (`Address`), popis a zdroj včetně validace na obou stranách.
7. Zachovat hodnoty, propojit chyby s poli a přesunout fokus na první chybu. Pod poli rezervovat místo na hlášky, aby se další pole při validaci neposouvala. Chyby z `localDateTimeToUtc` přiřadit k příslušným polím.
8. Přesunout homepage do `src/app/(map)/` a přidat společný `layout.tsx`, který zachová jednu instanci Leafletu a dlaždice. URL obou stránek zůstanou stejné.
9. Oddělit načítání událostí, markery, detail a plusko od společné mapy.
10. Dokončit mobilní rozložení a nemodální plovoucí panel na desktopu podle MVP.

Před zapojením zápisu zkontrolovat konfiguraci databáze na serveru. Pokud nasazená aplikace míří na větev Neon Development, stránka formulář nevykreslí (`return null`) a POST odmítne požadavek před zápisem, i při přímém volání API. Při implementaci určit, jak server ověří cílovou větev. Lokální vývoj s Neon Development zůstává povolený podle [README](../README.md#database).

## Ověření a konec

- V oddělené testovací databázi ověřit první zápis a u několika událostí ověřit různé body. POST vrátí událost se souřadnicemi, ID, časem vytvoření a pásmem události. GET ji vrátí právě jednou a zachová historii i ukázky. Náhodné body patří pouze do testovacího prostředí.
- Neplatný POST ani selhání INSERTu nesmí potvrdit úspěch nebo změnit data. Při síťové chybě zachovat hodnoty a POST automaticky neopakovat.
- Při přímém POST ověřit převod z `Europe/Prague` do UTC. Neexistující a dvojznačný čas musí mít rozlišitelnou chybu pole a stav `422`.
- Posunout a přiblížit mapu. Otevřít plusko, projít Zpět a Vpřed. Ověřit stejný výřez a žádnou novou inicializaci Leafletu při těchto přechodech.
- Otevřít přímo `/events/new`. V síťovém panelu ověřit, že formulář nespouští GET událostí. Na mobilu nesmí fokus přejít na překrytou mapu.
- Automaticky chránit hranice textů, URL, souřadnic a časových vztahů ve sdílené validaci. Historická uložená událost se neposuzuje jako nový formulář.
- Component testy chrání načasování chyb, fokus a zachování hodnot. U DST stačí propojení chyby do formuláře; výpočty už pokrývá 2B.
- Na úzkém mobilním displeji vyvolat a opravit chybu pole. Sousední pole mají zůstat na místě i při zalomené hlášce.
- HTML-like popis zůstává textem. Bez polohy nelze vytvořit platný vstup API. Chybějící nebo prázdná souřadnice se nesmí převést na nulu.
- Existující testy, lint, typecheck, build a responzivní kontrola projdou.
