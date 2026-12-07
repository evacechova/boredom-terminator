# Stav a handoff

> Aktualizováno 7. 12. 2026. Aktuální větev: `feat/database-api`; základ `c34e006`.

## Co je hotové

- Fáze 1–3 jsou sloučené, včetně PR #6 (2B) a #5 (3). Mapa má detail, navigaci a relativní seedy; časová doména je hotová, filtry nejsou napojené do UI.
- Úklid dokumentace, testů a UI je sloučený přes PR #7 (`26ab572`). Dokumentace, PR šablona a mentoringová pravidla jsou sjednocené. UI je anglicky; formát data `en-GB` zachovává `Europe/Prague`.
- REST API, databázové připojení a formulář zatím nejsou implementované. Nový rozsah určuje [MVP](mvp.md), pořadí [roadmapa](roadmap.md).
- Neon CLI je nainstalované a přihlášené. Projektové skills `neon` a `neon-postgres` jsou aktuální; Codex rozpoznává Neon MCP s OAuth. Přihlášení MCP se dokončí při prvním použití.
- Databázový klient je nainstalovaný a jeho import byl ověřený. Skutečné spojení s databází zatím ověřené není.

## Mentoringový kontext

- ORM, REST a rozdíl oproti Server Actions byly vysvětlené v chatu; v projektu je zatím prakticky nepoužíváme. U prvního GET začít konkrétním tokem požadavek → serverová obsluha → databáze → odpověď, bez předpokladu samostatného zvládnutí po jednom vysvětlení.
- Instalace nástrojů a závislostí provádí asistent.

## Ověření a známá omezení

- Společný úklid dokumentace je dokončený na `main`. Implementace Fáze 4 zatím nezačala.
- V organizaci `evacechova` byl ověřen projekt `shy-mountain-58215782` v regionu `aws-eu-central-1` s větvemi `production` a `development`; vývojová větev nemá expiraci. Studentka potvrdila nastavení obou lokálních URL pro `development`. SQL spojení aplikace a přiřazení k Vercel prostředím zatím nejsou ověřené. Volba klienta a migrací je v plánu Fáze 4.
- Cílená aktualizace `cross-spawn` na `7.1.2` a `ws` na `8.23.1` odstranila závažný a kritický nález. `npm audit` ze 7. 12. hlásí 24 středně závažných nálezů ve vývojových závislostech; `npm audit --omit=dev` je čistý.
- Po aktualizaci 7. 12. prošlo 43 testů v 8 sadách, lint, formátování změněných souborů a `git diff --check`. Poslední typecheck a produkční Turbopack build mimo sandbox prošly 26. 11.; tehdy prošly i testy při `TZ=America/Los_Angeles` a nezávislé review bez nálezů. Typecheck a build se 7. 12. neopakovaly.
- Při posledním ručním ověření fungoval lokální produkční build v desktopovém i mobilním prohlížeči: anglický detail, navigační odkaz, Enter, Escape, zavření tlačítkem a návrat fokusu. Dlaždice CARTO vracely 403; studentka potvrdila, že podklad nyní očekávaně nefunguje, proto se neřeší. Aktuální stav nasazení na Vercelu nebyl 7. 12. ověřován.

## Otevřené a další krok

1. Připravit serverové připojení a ověřit první SQL dotaz proti `development` podle [plánu Fáze 4](04-database-api.md). Lokální aplikace bude používat `DATABASE_URL_POOLED`, migrace přímé `DATABASE_URL`; hodnoty zůstávají v ignorovaném `.env.local`.

Pro čistý worktree platí [generování Next.js typů](../README.md#checks); mapový podklad má vlastní [provozní poznámku](../README.md#map-configuration). Předání navigace do mobilní Google Maps aplikace zůstává ručně neověřené.
