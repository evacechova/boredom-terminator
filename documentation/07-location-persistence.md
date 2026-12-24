# Fáze 7 – Návrat na mapu po uložení

Navázat na společnou mapu a první zápis z [Fáze 6](06-event-form.md#kroky).

**Výsledek:** Po potvrzeném zápisu se událost zobrazí na mapě a lze ji načíst i v jiném prohlížeči.

**Specifikace:** [MVP](mvp.md), části REST a databáze, Přidání události.

## Kroky

1. Z vráceného `MapEvent` vycentrovat mapu, otevřít detail a zobrazit `Event added` bez čekání na GET. Pokud datum událost skrývá, přepnout na den jejího začátku v časovém pásmu filtru.
2. Vyčistit jednorázový stav návratu, aby reload neotevřel detail znovu.

## Ověření a konec

- Po zavření formuláře a novém otevření přes plusko ověřit, že nezůstaly rozepsané hodnoty.
- V testu komponenty ověřit odeslané souřadnice, blokování dvojího odeslání a návrat až po potvrzeném zápisu.
- Ověřit zvlášť úspěšný POST následovaný chybou obnovení seznamu: vytvořená událost zůstane dostupná z odpovědi, potvrzení uložení platí a další POST se neodešle.
- Nová událost je viditelná i při původně neslučitelném filtru; reload a jiný prohlížeč ji načtou bez automatického otevření detailu.
- Existující testy, lint, typecheck, build a mobilní i desktopový průchod projdou.
