# Uživatelský návod

[Zpět na obsah dokumentace](README.md) · [Otevřít rodokmen](https://rodokmen.vojtahaska.cz)

## 1. Rodokmen

Po otevření webu vyber **Rodokmen**. Standardní pohled zobrazuje předky nahoře a potomky níže. Karty obsahují jméno, známé životní roky, lokalitu a značení důkazů.

### Ovládání grafu

| Ovladač | Výsledek |
|---|---|
| Rodová větev | Celý rodokmen, po matce, po otci, po čtyřech prarodičích či jednotlivém rodu |
| Počet generací | Omezí množství zobrazených předků; Všechny gen. zobrazí celou dostupnou větev |
| Kliknutí na osobu | Zaměří graf na její přímé předky a otevře detail |
| Zpět | Vrátí předchozí rodovou větev nebo osobní pohled |
| Posun plátna / kolečko / ovladače + a − | Posune nebo přiblíží graf |
| Zobrazit detail | Otevře postranní detail vybrané osoby |
| Vedlejší | Volitelně zobrazí evidované vedlejší osoby; standardně vypnuté |
| Ikona info | Legenda stupňů jistoty |
| Slunce / měsíc | Přepnutí světlého a tmavého vzhledu (volba se pamatuje) |

Přímý odkaz na osobu má tvar `https://rodokmen.vojtahaska.cz/#osoba/anna-gazdova`. Odkaz na větev používá `#vetev/gazda`. Odkaz na vedlejší osobu může přepínač Vedlejší automaticky zapnout.

## 2. Dvě různá časová zobrazení

### Časová osa přímo v grafu

Tlačítko **Časová osa** v ovládací liště rodokmenu přepíná klasické rozložení na svislé chronologické rozložení.

- Čas plyne od nejstarších známých let nahoře směrem dolů, století jsou vyznačena vlevo.
- Horní okraj úplné životní karty odpovídá roku narození, její spodní okraj roku úmrtí.
- Výška obdélníku je proporcionální rozdílu letopočtů, nikoliv zaokrouhlenému věku z matriky.
- Vodorovná poloha nadále seskupuje rodinné větve; při kolizi se karta může posunout vodorovně, nikoli v čase.
- Dva zobrazení rodiče mají jednu společnou odbočku k dítěti, i když jejich karty začínají či končí v jiných letech. Bod není datum sňatku ani narození.
- Přepínač **Vazby** umožňuje skrýt spojnice. Karty zůstávají klikatelné.
- Zobrazení se pamatuje v prohlížeči.

Příklad: interval 1934–1988 má 54 let, interval 1930–2012 má 82 let. První karta je přibližně 66 % výšky druhé. Výpočet používá roky, ne přesná data narozenin.

| Co víme | Jak se zobrazí |
|---|---|
| Narození i úmrtí | Proporcionální karta (výška podle rozdílu let) |
| Dva rozporné roky narození a známé úmrtí | Šrafovaná nejistá počáteční část a rozsah délky života |
| Pouze narození, odhad nebo křest | Přerušovaný okraj, označené neúplné údaje; výška není délka života |
| Jen archivní zmínka | Karta umístěná na rok zmínky, výslovně nejde o narození |
| Jen století | Orientační poloha ve století, nikoliv přesný rok |
| Bez dat / soukromá osoba | Oddělená oblast bez data, bez domýšleného životního intervalu |

Při zobrazení všech generací může být graf rozměrný; přibliž si zvolenou větev pro čtení jmen. Neúplná data se neodstraňují jen proto, že na časové ose nemají známou délku.

### Časová osa životních událostí

V hlavní horní navigaci je samostatná sekce **Časová osa**, která seznamuje s datovanými událostmi z údajů jednotlivých osob. Uživatel kliknutím přejde na osobu. Nejde o historii vývoje projektu.

## 3. Detail osoby, prameny a jistota

Detail obsahuje:

- životní údaje, místa, povolání a poznámky;
- datované události a evidované sňatky;
- rodiče, potomky, partnery a známé sourozence podle nastaveného filtru;
- otevřené otázky skutečně týkající se dané osoby;
- zdrojové odkazy, archivní reference a dostupné výřezy.

| Značka | Jistota | Význam |
|---|---|---|
| ✓ | Doloženo v prameni | Údaj nebo konkrétní vazba má oporu v prameni |
| R | Rodinný doklad / údaj | Rodinné podklady, nikoli nutně nezávisle ověřená matrika |
| ≈ | Pravděpodobné | Silné vodítko, chybí dostatečné doložení |
| ? | K ověření | Nejistá identita, čtení nebo návaznost |

Značka osoby neposuzuje všechny její vlastnosti najednou. Doložená osoba může mít nejistou rodičovskou vazbu. Barva levého proužku zobrazuje rodovou větev; barva a typ spojnice jistotu konkrétní vazby. Doplňkový otazník u jinak doložené osoby signalizuje otevřenou otázku.

Kliknutí na ID zdroje v detailu přesune pozornost k příslušné zdrojové kartě. Pokud je k dispozici přesný originál, otevři ho samostatným odkazem; filmový nebo katalogový odkaz není totéž co konkrétní snímek.

## 4. Další sekce

- **Osoby:** seznam historických osob s filtrem rodu.
- **Prameny:** přehled zdrojů, filtrování archivních záznamů a zdrojů s výřezy.
- **Místa:** seznam obcí a přístup k mapám.
- **Výzkum:** konkrétní důvody nejistot, navržené další kroky a příslušné zdroje.
- **Historie:** kdy jsme pracovali na jednotlivých větvích a kdy jsme měnili web. Tento deník je uložen v GitHubu, nezaměňuj datum práce s historickým datem.

## 5. Export a ochrana soukromí

V ovládací liště grafu otevři **Export**:

- Celý rodokmen · GEDCOM: všechny veřejné osoby včetně doložených vedlejších větví.
- Přímí předci · GEDCOM: bez vedlejších osob.
- Bez nejistých vazeb · GEDCOM: zachová osoby, ale neexportuje nejisté a pravděpodobné rodičovské či partnerské vazby; některé osoby mohou zůstat oddělené.
- Všechny varianty zachovávají anonymní spojovací uzly bez reálných jmen a životních dat, aby bylo možné spojit obě strany.
- SVG: obraz viditelné klasické větve; při časovém zobrazení tlačítko výslovně exportuje klasický strom. Svislá časová osa vlastní SVG export zatím nemá.

GEDCOM 5.5.1 obsahuje standardní strukturované datum a místo narození, křtu, úmrtí a sňatku, pokud jsou známé. Všechny události mají odkazy na prameny. Sporné alternativy a nejistá totožnost zůstávají označené; například 1905 je preferované datum Adolfa a 1909 samostatný alternativní údaj. Při importu do jiného programu zkontroluj poznámky, nejistoty a případné sloučení osob.

V sekci **Osoby** je přehled životních údajů s prameny a filtrem neúplných záznamů. Přepínač **Vedlejší** zpřístupňuje i vedlejší osoby. Kliknutí otevře detail se všemi událostmi, variantami jmen, rodinnými vazbami a zdroji.

Web je veřejný, není soukromým editorem ani místem pro vkládání neveřejných listin. Vedlejší přepínač je pouze filtr pohledu, nikoli přístupová ochrana. Změny dat se provádějí v repozitáři podle [metodiky](research-workflow.md).


## Jazyk zobrazení

V horní liště jsou tři vlajky: Česko (čeština), Německo (němčina) a Spojené království (angličtina). Kliknutí přepne jazyk okamžitě, bez nového načtení stránky. Aktuální větev, detail, filtry a zvolený režim zůstanou zachovány. Výběr se pamatuje v prohlížeči.

Přeložené jsou navigace, ovládání grafu, životní údaje osob, životopisné souhrny, rodinné vztahy, stupně jistoty, povolání, názvy životních událostí, pramenů a výzkumných úkolů. Historická jména a místní názvy, data, odkazy, archivní přepisy, signatury, delší výzkumné poznámky a projektový deník zůstávají v originálním znění. Překlady jsou pouze prezentační, nemění zdrojová data ani obsah exportů GEDCOM/SVG.
