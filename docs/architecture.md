# Technická architektura a datový model

[Zpět na dokumentaci](README.md) · [Provoz a údržba](operations.md)

## 1. Přehled systému

Aplikace je statický frontend v TypeScriptu a Reactu, využívá React Flow pro graf, Vite pro vývoj a sestavení a GitHub Pages pro publikování. Genealogická data nejsou v externí databázi, ale ve zdrojovém kódu. Neexistuje serverové API, uživatelský editor, přihlašování ani automatický zápis do FamilySearch. Při aktualizaci je nutné upravit zdrojová data, spustit testy a nasadit nový build.

```mermaid
flowchart TD
  A["Matriky a rodinné podklady"] --> B["Ověření identity a přepis"]
  B --> C["data.ts · evidence.ts · researchNotes.ts"]
  C --> D["graph.ts · treeView.ts · lifeTimeline.ts"]
  D --> E["TreeView.tsx · App.tsx"]
  C --> F["export.ts"]
  G["project-history.md"] --> E
  C --> H["scripts/validate.mts"]
  D --> H
  E --> I["Vite build → dist"]
  H --> I
  I --> J["GitHub Pages"]
```

## 2. Struktura repozitáře

| Cesta | Úloha |
|---|---|
| `src/data.ts` | Zdroje, osoby, události, rodičovské a partnerské vazby, oddělené vedlejší údaje |
| `src/model.ts` | Datové typy, význam jistoty, barvy větví, kompaktní zobrazení životních dat |
| `src/evidence.ts` | Doplnění přesného typu odkazu a veřejných archivních výřezů |
| `src/researchNotes.ts` | Strukturované výzkumné otázky s osobami, vazbami a zdroji |
| `src/graph.ts` | Indexy osob, hledání, rodinné vztahy, skupiny a klasické rozložení |
| `src/treeView.ts` | Čisté funkce stavu pohledu, kořeny, výpočet viditelné větve, URL |
| `src/useTreeView.ts` | React řízení pohledu, navigační historie, přepínač vedlejších osob |
| `src/lifeTimeline.ts` | Čtení formátu životních let, vertikální časové rozložení a prevence kolizí |
| `src/TreeView.tsx` | Graf, klasické i časové karty, osy, ovladače, spojnice |
| `src/App.tsx` | Hlavní navigace, detail osoby, ostatní sekce a historie |
| `src/export.ts` | Textový GEDCOM, klasický SVG a stahování souborů |
| `src/style.css` | Vzhled, světlý/tmavý režim a responzivní pravidla |
| `public/evidence/` | Pouze schválené historické výřezy, pojmenované podle ID zdroje |
| `research/project-history.md` | Jediný zdroj projektového deníku vykreslovaného na webu |
| `research/` | Podrobné výzkumné protokoly a zdrojová vodítka |
| `docs/` | Tato dokumentace |
| `scripts/validate.mts` | Automatické kontroly dat, grafu, pramenů, časového měřítka, deníku |
| `.github/workflows/pages.yml` | CI a nasazení GitHub Pages |
| `AGENTS.md` | Pravidla pro budoucí spolupracovníky |

## 3. Entity a jejich vazby

```mermaid
erDiagram
  PERSON ||--o{ RELATIONSHIP : "rodič"
  PERSON ||--o{ RELATIONSHIP : "dítě"
  PERSON ||--o{ UNION : "partner A"
  PERSON ||--o{ UNION : "partner B"
  PERSON ||--o{ EVENT : obsahuje
  PERSON }o--o{ SOURCE : dokládá
  RELATIONSHIP }o--o{ SOURCE : dokládá
  UNION }o--o{ SOURCE : dokládá
  EVENT }o--o{ SOURCE : dokládá
  SOURCE ||--o{ EXCERPT : obsahuje
  RESEARCH_NOTE }o--o{ PERSON : "týká se"
  RESEARCH_NOTE }o--o{ SOURCE : odkazuje
```

Diagram popisuje logické vztahy v TypeScriptu, nikoli skutečné SQL tabulky.

### Osoba – Person

| Pole | Typ a význam |
|---|---|
| id | Stabilní unikátní řetězec, používaný i v URL; neměnit při opravě jména |
| name | Aktuálně zobrazené jméno |
| branch | Jeden z klíčů haska, duchacek, salaj, kucera, gazda, sterba, root |
| sex | M / F / U (neurčeno) |
| years | Textový přehled životních dat, odhad nebo archivní zmínka |
| place, occupation | Volitelná místa a povolání |
| status | documented / family / probable / uncertain |
| summary | Kontext, důkazy, nejistoty |
| sources | ID zdrojů (neprázdné pole) |
| events | Volitelný seznam datovaných událostí |
| aliases | Volitelné varianty jména pro hledání |
| placeholder | Anonymní spojovací uzel, nepublikovat identifikační údaje |

Přímé osoby jsou v `directPeople`, evidované vedlejší osoby v `collateralPeople`. Pole `people` je jejich spojením. `collateralIds` slouží jako rychlý filtr.

### Rodičovská vazba – Relationship

`parent` a `child` jsou ID existujících osob; směr je vždy rodič → dítě. Každá vazba má vlastní `status`, `sources` a volitelnou `note`.

- Přímé a vedlejší vazby jsou ve `directRelationships` a `collateralRelationships`.
- Čtyřstupňová jistota platí pro tuto konkrétní vazbu; nesmí být odvozena jen z barvy osoby.
- Graf vylučuje cykly a duplicitní vazby. Manželství samo rodičovství nepotvrzuje.

### Partnerství – Union

`a` a `b` jsou ID partnerů, `status` a `sources` uvádějí důkaz vztahu, `date` a `note` jsou volitelné. Nezakládej nového předka jen pro doplnění všech manželství.

### Událost – Event

`label` (např. Narození, Křest, Úmrtí, Sňatek), `date` (text, přesnost a nejistota zachovány), `sources`, volitelně `place` a `note`. Události jsou v osobě; neduplikuj totožné sňatky bez důvodu, přímé partnerské vazby už vlastní datum podporují.

### Pramen – Source

| Pole | Význam |
|---|---|
| id | Stabilní unikátní ID |
| title, archive | Název dokumentu a archiv nebo katalog |
| reference | Signatura, film, snímek, stránka, číslo zápisu |
| description | Přepis a interpretační poznámka |
| type | register / family / map / index |
| url | Volitelný skutečný odkaz |
| linkKind | record / film / inventory / map / profile; odpovídá úrovni odkazu |
| excerpts | Seznam veřejných výřezů s názvem souboru a popisem |

`sourceBase` v data.ts je doplněn mapou `evidence` z evidence.ts podle ID pramene. Veřejný historický výřez připoj k příslušnému zdroji a soubor ulož do `public/evidence/`. Validátor požaduje existující soubor ve formátu `ID-popis.webp`, kde popis obsahuje malá písmena. Skeny soukromých dokumentů se nezveřejňují.

### Výzkumná poznámka – ResearchNote

`id`, `branch`, `kind` (verify nebo extend), `title`, `reason`, `next`, `people`, `sources`, volitelné `links`, `parentLinks`, `partnerLinks`. Pole people obsahuje **přímé subjekty otázky**, nikoliv automaticky všechny osoby zmíněné v textu či koncové osoby vazby. Každý nejistý či pravděpodobný záznam má mít příslušnou ověřovací otázku.

### Ukázka skutečného historického pramene

Zdroj G1 doložil narození Anny Gazdové 6. 2. 1894 a křest 7. 2. 1894 v Hutech. Rodiče jsou zapsáni jako Michael Gazda a Anna Vahan.

- Pramen: [FamilySearch, originál](https://www.familysearch.org/ark:/61903/3:1:33S7-9RQW-BXH), DGS 004945131, item 2, snímek 44/58, zápis 4.
- ID osoby `anna-gazdova`, rodiče mají stabilní existující ID, i když původní přepis jména byl opraven.
- Životní pole `nar. 1894` (úmrtí neznámé), samostatné události Narození a Křest.
- Rodičovské vazby G1; sňatek rodičů G2 je samostatný důkaz.

Tato ukázka vysvětluje aktuální model; záznamy již existují, nevytvářej jejich duplikáty.

## 4. Životní data a časové rozložení

Pole years z důvodu historie projektu uchovává i slovní neúplná data. Kompaktní karty používají `lifeDates()`; chronologický režim používá `parseLifeSpan()`. Rozpoznané příklady:

| Text | Výklad |
|---|---|
| 1872–1941 | Úplný interval |
| nar. 1894 | Jen narození |
| křest 1818 | Křest, ne automaticky narození |
| doložen 1818 | Archivní zmínka, ne narození |
| asi 1804–1805 | Odhad rozsahu narození, nikoli dvouletý život |
| 1905 / 1909–1937 | Sporné narození, známé úmrtí |
| 1776–před 1840 | Horní hranice roku úmrtí |
| 19. století | Orientační poloha, přesný rok neznámý |

Časová osa: `YEAR_HEIGHT = 5` jednotek grafu na rok, `y = (rok - počáteční rok osy) × YEAR_HEIGHT`, úplná výška = `(úmrtí - narození) × YEAR_HEIGHT`. Přiblížení mění jednotné měřítko. Karty s neúplnými údaji mají odlišenou pevnou výšku, která se nesmí interpretovat jako délka života. Sporný rok je vyznačen šrafováním. U známého století je karta umístěna orientačně uprostřed století, bez tvrzení konkrétního roku. Zcela nedatované uzly jsou v oddělené oblasti.

Klasické rozložení odvozuje generaci traversalem rodičovských vazeb a udržuje skupiny pohromadě. Chronologické rozložení používá jeho vodorovné souřadnice, ale případné kolize řeší vodorovným posunem; časové souřadnice se neposouvají kvůli kolizím. Spojnice v časovém režimu vyjadřují příbuznost, nikoliv čas konkrétní události. Funkce `timelineFamilyJunctions` seskupuje viditelné dvojice rodičů podle dítěte, umístí společný bod mimo karty a vykreslí jednu odbočku k dítěti. Dvojice se stejnými rodiči sdílí bod i pro více dětí. Pokud je viditelný jen jeden rodič, zachová se přímá spojnice. Bod nemění polohu ani výšku osob; styl čar zachovává nejnižší doloženou jistotu příslušných vazeb.

## 5. Stav a navigace

`TreeViewState = { group, focusId, depth }`. Výchozí celý strom je omezen na čtyři generace včetně kořene; osobní a vybrané rodové větve mají výchozí neomezenou hloubku. `-1` značí všechny generace.

URL fragmenty `#osoba/<id>`, `#vetev/<id>` nesou pohled, browser history udržuje stav včetně hloubky. Preference tmavého režimu a grafického režimu jsou ukládány do localStorage. Vedlejší filtr je standardně vypnutý a zapne se při přímém otevření vedlejšího odkazu. Změna původních zdrojových dat se nikdy neděje přes kli­knutí na kartu.

## 6. Historie a export

Historie čte `research/project-history.md` při sestavení. Formát je popsán v [metodice](research-workflow.md). Výstup GEDCOM je aktuálně 5.5.1 textový export s poznámkami a obecnými událostmi; neposuzuje se zde formální interoperabilita všech externích programů. SVG exportuje klasické rozložení, i když je aktivní chronologický režim.

## 7. Známá technická omezení

- Bez databáze a editoru; změny vyžadují Git commit a nasazení.
- Velký strom může vyžadovat přiblížení a posun. Překryvy karet jsou testované, nikoli čitelnost všech spojnic ve všech velikostech obrazovky.
- Úplná životní délka se vizualizuje v roce, ne v přesném věku na dny.
- Některá data jsou textová, obsluha nového tvaru years může vyžadovat rozšíření parseru a test.
- Citace a archivní výřezy mají různou dostupnost a nejistotu; externí odkazy se nekontrolují živě při každém buildu.
- CI kontroluje integritu, typy a sestavení, nenahrazuje nezávislé genealogické ověření ani vizuální test v prohlížeči.


## Lokalizace

`src/i18n.ts` obsahuje slovník českých výrazů a jejich německých a anglických ekvivalentů; `src/personTranslations.ts` překlady životopisných souhrnů klíčované přesným českým textem. `src/LanguageContext.tsx` poskytuje jazykový kontext pro React i uzly grafu, výchozí češtinu a volbu uloženou pod `rodokmen-language` v localStorage. Překlad je view-only: genealogické ID, prameny, výpočty a exportované datové hodnoty se nemění. Neznámé nebo změněné české texty bez překladu bezpečně zachovají původní znění. Přepisy pramenů a výzkumný deník se nepřekládají automaticky.
