# Fáze 7 – Výběr polohy a návrat na mapu

Navázat na společnou mapu a první zápis z [Fáze 6](06-event-form.md#kroky). Pro GPS využít práci z Fáze 5.

**Výsledek:** Návštěvník vybere polohu, odešle POST a uvidí uloženou událost na mapě i v jiném prohlížeči.

**Specifikace:** [MVP](mvp.md), části REST a databáze, Přidání události.

## Soubory a odpovědnosti

- Při vytváření události na společné mapě nahradit markery a zavírání detailu výběrem polohy.
- `LocationPicker` nahradí ruční vstupy. Pin vychází z polohy v React Hook Form. Na desktopu ji mapa mění přímo. Na mobilu drží výběr dočasnou polohu a předá ji formuláři až po potvrzení. GPS ve formuláři nastaví polohu přímo. O případném React Contextu rozhodnout při propojení mapy s formulářem.

## Kroky

1. Na mobilu přepínat mezi formulářem a mapou v rámci `/events/new`. Zachovat hodnoty polí a zpřístupnit klávesnicí jen viditelnou část.
2. Připojit kliknutí, přesun a přetažení jediného pinu. GPS nastaví stejnou hodnotu. Ukládá se pouze poloha události.
3. Odeslat poslední potvrzenou polohu přes POST z Fáze 6.
4. Z vráceného `MapEvent` vycentrovat mapu, otevřít detail a zobrazit `Event added` bez čekání na GET. Pokud filtr událost skrývá, přepnout na její pražský den.
5. Vyčistit jednorázový stav návratu, aby reload neotevřel detail znovu.
6. Při výpadku dlaždic zachovat hodnoty; GPS může dodat polohu. Bez mapy i GPS vysvětlit, proč nelze pokračovat.

## Ověření a konec

- Na mobilu rozepsat formulář, otevřít mapu, vybrat a přetáhnout pin. Po potvrzení ověřit zachovaná pole a poslední polohu. Na desktopu ověřit stejnou změnu bez potvrzování.
- Na mobilu zrušit první výběr i změnu potvrzené polohy. Ověřit zachování polí a původní polohy v obou případech. Tabulátorem zkontrolovat, že fokus nepřejde na skrytou část.
- Po zavření formuláře a novém otevření přes plusko ověřit, že nezůstaly rozepsané hodnoty ani poloha.
- V testu komponenty ověřit odeslané souřadnice, blokování dvojího odeslání a návrat až po potvrzeném zápisu.
- Ověřit zvlášť úspěšný POST následovaný chybou obnovení seznamu: vytvořená událost zůstane dostupná z odpovědi, potvrzení uložení platí a další POST se neodešle.
- Nová událost je viditelná i při původně neslučitelném filtru; reload a jiný prohlížeč ji načtou bez automatického otevření detailu.
- Existující testy, lint, typecheck, build a mobilní i desktopový průchod projdou.
