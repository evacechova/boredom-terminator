# Stav a handoff

> Aktualizováno 13. 12. 2026. Aktuální větev: `feat/database-api`.

## Co je hotové

- Dokončené fáze shrnuje [roadmapa](roadmap.md). Fáze 4 má připojení, první [migraci](../migrations/1797004800000_create-events.sql) a [listEvents](../src/data/events.ts). [GET](../src/app/api/events/route.ts) vrací `{ events, demoEvents }`; studentka doplnila ukázky z `createSeedEvents(new Date())` a `try/catch` s řízenou odpovědí `500`. [EventMapContainer](../src/components/event-map-container/EventMapContainer.tsx) načítá API v efektu, spojuje oba seznamy pro mapu a zobrazuje loading i chybu nad mapou. `Try again` vymaže chybu a změnou `retryCount` znovu spustí efekt bez smazání získaných dat. Opakování je ruční a bez limitu; během čekání tlačítko není dostupné.
- Stránka už nevytváří ukázky ani nepředává prop `events`; nepotřebuje `force-dynamic`, protože ukázky vznikají při každém GET. `agentRules: false` v konfiguraci vypíná automatické dopisování pravidel Next.js do `AGENTS.md`.
- Původní migrace byla po dohodě upravena a 12. 12. znovu spuštěna po resetu prázdných `events` a `pgmigrations` na `development`. Druhá migrace nevznikla. `events` zůstává prázdná, tabulka `playing_with_neon` nebyla měněná.

## Mentoringový kontext

- U nové látky nejdřív ukázat malý úplný příklad s rozborem, potom zadat podobný úkol. U SQL vysvětlit syntaxi i místo spuštění dotazu. Studentka po příkladu sestavila v chatu `CREATE TABLE` pro `id` a `title`; úplnou migraci doplnil na její žádost asistent.
- `createdAt`, `double precision` a evidence migrací byly nové. Při dalším použití navázat konkrétním příkladem v [migraci](../migrations/1797004800000_create-events.sql), u časů připomenout rozdíl mezi vytvořením záznamu a začátkem akce.
- U `.map()` potřebovala příklad návratu objektu přes `({ ... })` a čtení jeho vlastností. V [listEvents](../src/data/events.ts) nejdřív sama sestavila `id` a `title`; úplný převod na její žádost doplnil asistent. Při dalším mapování navázat tímto příkladem.
- Route Handler, konvence názvu `GET` a rozdíl mezi daty a HTTP odpovědí byly nové. Navazovat konkrétním tokem požadavku přes [GET](../src/app/api/events/route.ts) a `listEvents()` k odpovědi. U objektů potřebuje vysvětlit název vlastnosti, hodnotu z proměnné a zkrácený zápis `{ events }`.
- U klientského načítání potřebovala rozlišit serverový GET, klientský `fetch` a uložení do React stavu i vysvětlit vnitřní async funkci a úklid pomocí `ignore`. Navázat na [EventMapContainer](../src/components/event-map-container/EventMapContainer.tsx), kde efekt na její žádost doplnil asistent. Preferuje práci přímo v kódu před cvičením v konzoli.
- Instalace nástrojů a závislostí provádí asistent.

## Ověření a známá omezení

- Neon projekt `shy-mountain-58215782` v organizaci `evacechova`, region `aws-eu-central-1`, má větve `production` a `development`. Vývojová větev nemá expiraci. Lokální spojení je ověřené; přiřazení databází k prostředím Vercelu zatím ne.
- Na oddělené větvi `migration-check-20261211` prošel reset a opakované spuštění upravené migrace. Skutečné `listEvents()` přes Neon klienta načetlo Prahu i Brno, souřadnice, historické časy v UTC ISO a volitelné hodnoty. Testovací záznamy byly odstraněné. Expirace větve byla nastavená na 12. 12. ve 23:59 UTC.
- Dne 12. 12. prošlo 43 testů v 8 sadách, typecheck, cílený lint, formátování změněných souborů a `git diff --check`. Produkční build a testy při `TZ=America/Los_Angeles` naposledy prošly 26. 11.; build se v tomto kroku neopakoval.
- Dne 13. 12. skutečný lokální GET vrátil `200`, `application/json`, prázdné `events` a tři `demoEvents` s časy začátku v UTC ISO. Prošel typecheck, cílený lint, formátování handleru a `git diff --check`. Dočasný vývojový server byl po kontrole zastavený.
- Izolované ověření handleru se simulovaným čtením potvrdilo úspěch `200`, chybu `500` a vynechání interní zprávy chyby. Po doplnění `catch` prošel cílený lint; skutečný výpadek databáze se nevyvolával.
- Po doplnění retry a úklidu prošlo všech 44 testů v 8 sadách, typecheck, celkový lint, formátování změněných souborů a produkční build. Stránka se generuje staticky, GET zůstává dynamický. Kontejner má čtyři testy ovládání detailu a fokusu s daty z obou seznamů API a jeden test toku loading → HTTP chyba → ruční retry → úspěšně otevřený detail. Samostatné kontroly loading a chyby byly sloučené do tohoto toku. Izolované ověření efektu potvrdilo ignorování odpovědi i chyby po úklidu.
- Playwright při šířce 390 a 1280 px se simulovanou čekající odpovědí a HTTP chybou potvrdil, že obě hlášky jsou nad mapou, uvnitř její plochy a mimo zoom. Přidání události zůstalo dostupné. Dočasný server byl zastavený; toto ověření nepřistupovalo k databázi.
- Při stejných šířkách prošel také tok HTTP chyba → kliknutí na `Try again` → loading → úspěšná odpověď → marker a detail vrácené události. Kliknutí vyvolalo jeden nový požadavek. API bylo simulované a dočasný server je zastavený. Při spuštění s `agentRules: false` se `AGENTS.md` nezměnil.
- `npm audit` ze 7. 12. hlásí 24 středně závažných nálezů ve vývojových závislostech; `npm audit --omit=dev` je čistý.
- Při poslední ruční kontrole prošel detail a ovládání fokusu. Dlaždice CARTO vracely 403; studentka výpadek potvrdila a zatím se neřeší. Předání navigace do mobilní Google Maps aplikace zůstává neověřené.

## Otevřené a další krok

Načítání mapy přes API včetně retry je dokončené a ověřené. Nejbližší krok je filtrování existujícími helpery, prázdný stav a označení ukázek. Do konce [Fáze 4](04-database-api.md) dále zbývají integrační ověření GET s uloženou historií, přiřazení databází k prostředím Vercelu, kontrola ve dvou prohlížečích a doplnění README. Potom závěrečné kontroly, uzavírací commit a schválený draft PR.
