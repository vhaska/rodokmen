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
| `src/data.ts` | Fasáda, reexport čtyř datových registrů |
| `src/archive/people.ts` | Osoby a přesně typované události, jména a zdrojové odkazy |
| `src/archive/relationships.ts` | Rodiče, děti, sňatky a partnerství |
| `src/archive/sources.ts` | Katalog podkladů; evidenční ID, odkazy, signatury, přepisy |
| `src/archive/research.ts` | Tematický přehled otevřeného výzkumu |
| `src/facts.ts` | Společný pohled na životní fakta a pokrytí pro web a audit |
| `src/gedcom.ts` | Formátování dat, strukturovaný GEDCOM a stabilní křížové odkazy |
| `scripts/archive.mts` | Generuje GEDCOM, CSV a přehled pokrytí z jednoho zdroje |
| `exports/` | Generované tabulky osob, událostí, vazeb a zdrojů |
| `src/model.ts` | Datové typy, význam jistoty, barvy větví, kompaktní zobrazení životních dat |
| `src/evidence.ts` | Doplnění přesného typu odkazu a veřejných archivních výřezů |
| `src/researchNotes.ts` | Strukturované výzkumné otázky s osobami, vazbami a zdroji |
| `src/graph.ts` | Indexy osob, hledání, rodinné vztahy, skupiny a klasické rozložení |
| `src/treeView.ts` | Čisté funkce stavu pohledu, kořeny, výpočet viditelné větve, URL |
| `src/useTreeView.ts` | React řízení pohledu, navigační historie, přepínač vedlejších osob |
| `src/lifeTimeline.ts` | Čtení formátu životních let, vertikální časové rozložení a prevence kolizí |
| `src/TreeView.tsx` | Graf, klasické i časové karty, osy, ovladače, spojnice |
| `src/App.tsx` | Hlavní navigace, detail osoby, ostatní sekce a historie |
| `src/export.ts` | Reexport GEDCOM, klasický SVG a stahování souborů |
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
| aliases, birthName | Varianty jména a známé rodné jméno pro hledání i GEDCOM |
| placeholder | Anonymní spojovací uzel, nepublikovat identifikační údaje |

Přímé osoby jsou v `directPeople`, evidované vedlejší osoby v `collateralPeople`. Pole `people` je jejich spojením. `collateralIds` slouží jako rychlý filtr.

### Rodičovská vazba – Relationship

`parent` a `child` jsou ID existujících osob; směr je vždy rodič → dítě. Každá vazba má vlastní `status`, `sources` a volitelnou `note`.

- Přímé a vedlejší vazby jsou ve `directRelationships` a `collateralRelationships`.
- Čtyřstupňová jistota platí pro tuto konkrétní vazbu; nesmí být odvozena jen z barvy osoby.
- Graf vylučuje cykly a duplicitní vazby. Manželství samo rodičovství nepotvrzuje.

### Partnerství – Union

`a` a `b` jsou ID partnerů, `status` a `sources` uvádějí důkaz vztahu, `date`, `place` (místo sňatku ze zdroje) a `note` jsou volitelné. Nezakládej nového předka jen pro doplnění všech manželství.

### Událost – Event

`kind` (birth, baptism, birth-baptism, death, burial, marriage, residence, other), `label`, `date` (původní přesnost zachována), `status` platný pro konkrétní údaj, `sources`, volitelně `place` a `note`. Místo je místo konkrétní události; obecnou lokalitu osoby nikdy nedoplňujeme jako místo narození nebo úmrtí. Události jsou v osobě; neduplikuj totožné sňatky bez důvodu, přímé partnerské vazby už vlastní datum podporují.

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
| zemřel 1819 | Známý pouze rok úmrtí, narození není doloženo |
| křest 1792? | Kandidátní křest, totožnost osoby ještě vyžaduje ověření |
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

Historie čte `research/project-history.md` při sestavení. Formát je popsán v [metodice](research-workflow.md). Výstup GEDCOM je 5.5.1 s UTF-8, BIRT/CHR/DEAT/BURI/MARR, DATE/PLAC a citacemi SOUR/PAGE; obecné události EVEN uchovávají nejisté kandidáty a samostatné poznámky. Datum se převádí na anglické zkratky měsíců, ABT, BET/AND nebo BEF/AFT. U Adolfa H1/H2 je preferováno 1905 s upozorněním a alternativní 1909 jako EVEN; nedoplňují se data ze zmínek ani fiktivní místa. Neznámé místo se neexportuje. Nejisté rodičovské vazby jsou označené FAMC/STAT challenged, alternativně lze stáhnout výstup bez těchto vazeb. Tři anonymní uzly propojují větve bez osobních údajů. Kód automaticky testuje reciproční ukazatele všech osob a rodin, strukturu a citace; import do všech externích programů tím není zaručen. SVG exportuje klasické rozložení, i když je aktivní chronologický režim.

## 7. Známá technická omezení

- Bez databáze a editoru; změny vyžadují Git commit a nasazení.
- Velký strom může vyžadovat přiblížení a posun. Překryvy karet jsou testované, nikoli čitelnost všech spojnic ve všech velikostech obrazovky.
- Úplná životní délka se vizualizuje v roce, ne v přesném věku na dny.
- Některá data jsou textová, obsluha nového tvaru years může vyžadovat rozšíření parseru a test.
- Citace a archivní výřezy mají různou dostupnost a nejistotu; externí odkazy se nekontrolují živě při každém buildu.
- CI kontroluje integritu, typy a sestavení, nenahrazuje nezávislé genealogické ověření ani vizuální test v prohlížeči.


## Lokalizace

`src/i18n.ts` obsahuje slovník českých výrazů a jejich německých a anglických ekvivalentů; `src/personTranslations.ts` překlady životopisných souhrnů klíčované přesným českým textem. `src/LanguageContext.tsx` poskytuje jazykový kontext pro React i uzly grafu, výchozí češtinu a volbu uloženou pod `rodokmen-language` v localStorage. Překlad je view-only: genealogické ID, prameny, výpočty a exportované datové hodnoty se nemění. Neznámé nebo změněné české texty bez překladu bezpečně zachovají původní znění. Přepisy pramenů a výzkumný deník se nepřekládají automaticky.

## Generování a konzistence

Po každé změně dat spusťte `npm run archive`: vytvoří `public/rodokmen.ged`, čtyři CSV v `exports/` a `research/coverage.md`. `npm test` ověřuje shodu těchto souborů s kanonickými daty a samostatně parsuje GEDCOM. Výstupy ručně neupravujte.

## Normalizovaná databáze a dávky nálezů

Kanonický registr zůstává jediným zdrojem pravdy: historické osoby, prameny a vazby z `src/archive/` doplňují revidované dávky `src/archive/findings.ts`. `src/data.ts` aplikuje dávky společně na všechny konzumenty (web, GEDCOM, CSV, SQLite). Dávka má vlastní ID, datum revize, ID osob a doložené identifikační znaky; její opakované použití nevytváří druhé záznamy. Nové identity se stále zakládají v hlavním registru po ověření návaznosti. Jedna partnerská relace je jedna dvojice; vícenásobný sňatek stejných dvou lidí vyžaduje přesnější model a ruční revizi.

`npm run db` vytváří čtecí databázi `exports/rodokmen.sqlite3` (SQLite, vestavěný modul Node 24, bez samostatného databázového serveru). `npm run archive` aktualizuje také tutéž databázi, `exports/life-coverage.csv` a `research/life-priority.md`. Během buildu se současný veřejný historický vývod uloží také do `dist/rodokmen.sqlite3`; soukromé originály, anonymní současné uzly a osobní data žijících zůstávají mimo tento soubor.

| Tabulka | Účel |
|---|---|
| person, alias | Stabilní ID osoby, rodné jméno a varianty, větev, životní popisek |
| event, event_source | Jednotlivé narození, křest, úmrtí, pohřeb a další události; původní datum, přesnost, místo, jistota a citace |
| partnership, partnership_source | Jediná relace mezi dvěma ID; datum, místo, jistota, prameny |
| parent_child, parent_child_source | Vztah rodič–dítě a jeho samostatné prameny |
| source, person_source | Katalog pramenů a vazby na osoby |
| life_coverage | Pokrytí dat po osobách, odlišení odhadu, hranice, kandidáta a přesného dne |
| finding_batch, finding_identity | Audit identifikace a data revize |
| vital_events, partners | SQL pohledy na životní údaje a partnery (z pohledu obou osob) |

Cizí klíče, unikátní dvojice a kontrola integrity chrání relace. SQLite je odvozený výstup, ne další ručně editovaná databáze. Nejisté fakty zůstávají s označenou jistotou, výzkumné prameny Meisel bez ověřené návaznosti zůstávají ve výzkumném katalogu. Přesná data se neodvozují z názvu osoby, z obecné lokality ani z data křtu. Oprava skutečného rozporu vyžaduje lidskou genealogickou revizi a zachování pramene.
