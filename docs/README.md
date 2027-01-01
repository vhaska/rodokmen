# Dokumentace projektu Rodokmen

**Web:** [rodokmen.vojtahaska.cz](https://rodokmen.vojtahaska.cz)  
**Zdrojový kód:** [vhaska/rodokmen](https://github.com/vhaska/rodokmen)  
**Jazyk:** čeština  
**Stav dokumentace:** 30. 12. 2026

Rodokmen je dlouhodobý genealogický archiv přímých biologických předků Vojtěcha Hašky, který zobrazuje rodinné vztahy, životní data, archivní důkazy a otevřené výzkumné otázky. Veřejná část anonymizuje žijící příbuzné. Historie společné práce se vede odděleně od historických událostí.

## Obsah

| Kapitola | Pro koho | Obsah |
|---|---|---|
| [Uživatelský návod](user-guide.md) | Rodina a návštěvníci | Procházení rodokmenu, časová osa, prameny, výzkum, historie, export |
| [Technická architektura a datový model](architecture.md) | Vývojář a správce dat | Soubory, výpočet grafu, datové typy, příklady záznamů, rozhraní |
| [Genealogická metodika](research-workflow.md) | Badatel | Získávání, ověřování, evidence pramenů, rozhodnutí a aktualizace |
| [Provoz a údržba](operations.md) | Správce webu | Lokální vývoj, testy, GitHub Pages, zálohy, řešení závad |
| [Projektový deník](../research/project-history.md) | Všichni | Chronologický přehled našeho výzkumu a vývoje |
| [Pravidla práce](../AGENTS.md) | Všichni spolupracovníci | Trvalé instrukce |

## Základní principy

- Přímí biologičtí předci jsou hlavním předmětem výzkumu. Vedlejší osoby jsou oddělené a ve výchozím stavu skryté.
- Zdrojová data jsou v repozitáři; web je jejich zobrazením, nikoli samostatnou databází.
- Nález jmenovce není potvrzení totožnosti. Jistota osoby, jednotlivého údaje a rodičovské vazby se posuzuje odděleně.
- Neznámé datum zůstává neznámé. Odhady a konfliktní přepisy jsou výslovně označené.
- Každá podstatná změna musí být doložena pramenem nebo technickým testem a zaznamenána v projektovém deníku.

## Rozsah a aktuální výchozí stav

Při sestavení dokumentace automatická validace nad aktuálním repozitářem uvádí 59 evidovaných osob/uzlů včetně anonymních a vedlejších, 59 rodičovských vazeb, 25 partnerských vazeb, 36 pramenů, 35 veřejných historických výřezů a 33 strukturovaných otevřených výzkumných úkolů. Jde o výchozí stav k datu dokumentace, nikoliv počet potvrzených přímých předků.

Prioritní výzkum: Gazdovi/Vahanovi, Haške/Haschke, Štěrbovi. Vedlejší výzkum, nejisté návrhy a otevřené otázky nesmějí být automaticky považovány za potvrzené předky.

## Aktualizace dokumentace

Dokumentace se udržuje spolu s kódem a daty. Pokud se změní způsob zobrazení, datové schéma, export či nasazení, aktualizuj příslušnou kapitolu. Nezaměňuj stav projektu za neměnnou historii: významné milníky připojuj chronologicky do projektového deníku.

## Genealogický audit

- [Přehled životních údajů a mezer](../research/coverage.md) – generovaný ze zdrojových dat.
- [Revize podkladů z 31. 12. 2026](../research/data-audit-2026-12-31.md) – přehled doplnění a zbývajících nejistot.
- [Strojově čitelné CSV](../exports/) a [GEDCOM](../public/rodokmen.ged).

- [Automatizace výzkumu](research-automation.md): plánování, evidence snímků, indexace, audit, statistiky a ochrana souběžných změn.

- [Ověřování historických údajů](reviews.md) – pracovní fronta kandidátních dat, lidská kontrola, záznam rozhodnutí a nasazení.
