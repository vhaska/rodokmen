# Metodika genealogického výzkumu

[Zpět na dokumentaci](README.md) · [Datový model](architecture.md)

## 1. Cíl a priority

Budovat doložený vývod přímých biologických předků. Aktuální výzkumné pořadí:

1. Gazdovi/Vahanovi (Huty).
2. Haške/Haschke (Vítějeves, Sklené a okolí).
3. Štěrbovi.

Vedlejší osoby se zaznamenávají pouze odděleně, pokud na ně při výzkumu narazíme; samostatný výzkum vedlejších linií není prioritou. Pokud dostupné zdroje vedou do slepé uličky, zaznamenej překážku a přejdi k dalšímu předkovi.

Povolené zdroje: FamilySearch, MyHeritage a již stažené původní dokumenty. Nepoužívej ARON. Bez souhlasu neobjednávej nové předplatné ani placený přístup.

## 2. Postup od otázky k doloženému nálezu

| Krok | Co udělat | Co uložit |
|---|---|---|
| 1. Vymezit osobu | Jméno a varianty, místo, předpokládaná doba, rodiče, partner, povolání | Stávající ID, prameny a výzkumná otázka |
| 2. Hledat nejbližší originál | Nejprve křest/narození, sňatek či úmrtí již známé osoby; podle nálezu pokračuj k rodičům | Použitá oblast, období, typ knihy |
| 3. Ověřit snímek | Otevři originál, nikoli jen index nebo cizí rodokmen; přečti rubriky a přípisy | Odkaz, kniha, film, snímek, strana a číslo zápisu |
| 4. Přepsat | Odděl doslovnou transkripci od modernizovaného jména, překladu a interpretace | Znění, přesné datum, nejistá písmena, lokalita |
| 5. Ověřit identitu | Srovnej datum, místo, dům, věk, povolání a rodiče napříč dokumenty | V čem zdroje souhlasí/nesouhlasí, alternativní kandidáti |
| 6. Vložit údaje | Přidej nebo uprav zdroj, osobu a právě doloženou vazbu; doplň životní data | ID zdroje u každého údaje |
| 7. Vyřešit otázku | Aktualizuj výzkumnou poznámku; pokud důkaz nestačí, ponech nejistotu | Důvod, další konkrétní krok, negativní výsledky |
| 8. Uchovat a publikovat | Ulož oprávněné výřezy, protokol, historii a aktualizuj GitHub | Záznam změny a testy; neveřejné skeny zvlášť |

## 3. Co považovat za důkaz

Originál matriky má zpravidla vyšší váhu než pozdější přepis, index, odhad či uživatelský strom. Ani originál s podobným jménem nestačí bez ověření totožnosti. Při rozporech eviduj obě varianty s jejich zdroji a označ, která je přesvědčivější a proč. Nepřepisuj historické znění listiny tak, aby rozpor zmizel.

U sňatku lze z věku odvodit přibližný rok narození (a při známém dni sňatku interval). Výsledek označ jako odhad. Rok poslední doložené zmínky není rok úmrtí. U data `před 1840` není 1840 skutečné datum úmrtí. Pokud není znám křest, nemá se narození jednoznačně vydávat za zjištěný křest.

Cizí rodokmen, rejstřík nebo automatický index mohou být vodítky; k potvrzení osoby používej původní dokument. Údaj o rodičích v křtu konkrétního dítěte dokládá právě uvedenou vazbu, nikoliv automaticky původ rodičů.

## 4. Životní data, partneři a vedlejší linie

- Doplň narození a úmrtí, pokud jsou doložené.
- Zaznamenej rodiče a partnera/partnerku, pokud je tato osoba součástí vývodu nebo pokud jde o doloženou související skutečnost důležitou pro identifikaci.
- Ponech rodnou formu příjmení a varianty jmen; neopravuj stabilní ID jen kvůli pravopisu.
- Nevyplňuj fiktivní datum ani automatický věk.
- Vedlejší příbuzné zapisuj odděleně pouze tehdy, když jsou skutečně identifikováni. Není-li vazba doložená, patří kandidát do výzkumných poznámek.
- Soukromé skeny a identifikační údaje žijících lidí neveřejně archivuj, nikoliv do veřejných dat ani Git historie.

## 5. Záznam výsledku a pramene

Doporučený vzor interního výzkumného protokolu (pro nový nález, nikoliv fiktivní záznam):

```text
Datum výzkumu:
Osoba / stabilní ID:
Výzkumná otázka:
Archiv / sbírka:
Signatura / DGS / kniha:
Snímek / strana / číslo zápisu:
Odkaz na originál:
Odkaz na index (pokud pomáhá):
Doslovný přepis:
Interpretace a normalizovaná jména:
Narození / křest / úmrtí / sňatek:
Rodiče a vztahy:
Důvod identifikace / rozpory:
Stav jistoty:
Další krok / neúspěšně kontrolované období:
Použitelný výřez / omezení zveřejnění:
Změněná data a ID pramene:
```

Ke každému použitému originálnímu matričnímu dokladu ulož skutečný snímek nebo čitelný výřez do soukromého badatelského archivu; v katalogu uveď soubory, signaturu, přímý odkaz, přepis a jistotu. Do veřejného webu přidej výřez pouze po ověření oprávnění k užití. Bez něj se v katalogu ukazuje přímý odkaz na originál a stav soukromé evidence (`privateEvidence` v `src/evidence.ts`), s filtrem »Se soukromým výřezem«. Prozatímní doklady Meisel–Weiß jsou v `src/webEvidence.ts`, aby byly k dispozici obratem v katalogu i detailu osoby, ale nezasahovaly do přímého vývodu a generovaných exportů před ověřením návaznosti. FamilySearch a Acta Publica vyžadují souhlas vlastníka k veřejné reprodukci; soukromé podklady a odkazy na soukromé úložiště nepatří do veřejného repozitáře.

## 6. Technická úprava nálezu

1. Přidat nebo aktualizovat zdroj v `src/archive/sources.ts`; případný typ odkazu/výřez v `src/evidence.ts`. Osoby a události v `src/archive/people.ts`, sňatky a rodinné vazby v `src/archive/relationships.ts`. Každé tvrzení má ID zdroje a stav jistoty.
2. Upravit osobu podle jejího stabilního ID, včetně pole years, events, summary a sources.
3. Přidat právě doloženou rodičovskou nebo partnerskou vazbu s nezávislou jistotou.
4. Je-li nový nález pouze vodítkem, přidat či upravit `src/researchNotes.ts`, nikoliv vydávat ho za potvrzenou osobu.
5. Ověřit, že starší nejistoty a rozpory zůstaly dohledatelné.
6. Zapsat do výzkumného protokolu a do projektového deníku.
7. Spustit `npm test` a `npm run build`; poté publikovat a ověřit nasazení.

## 7. Projektový deník

Jediným průběžným deníkem je [research/project-history.md](../research/project-history.md). Webová sekce Historie načítá tento soubor při buildu.

Formát:

```markdown
## DD. MM. RRRR | Název milníku
- Co jsme společně udělali.
- Co je doložené, co zůstává nejisté a co se změnilo na webu.
Commit: <existující krátké nebo plné SHA>
```

Položky Commit jsou volitelné a musejí odkazovat na skutečnou dřívější změnu. Vlastní hash nového commitu neznáme před vytvořením, proto ho nevymýšlíme; lze ho doplnit při příští úpravě. Záznamy připojuj chronologicky a neodstraňuj historii. Datum práce odděluj od historického data života.

## Kontrola úplnosti po výzkumu

1. Vstupní podklady ukládej lokálně do `private/originals/` (ignorováno Gitem), veřejné historické výřezy pouze do `public/evidence/`. Seznam a provenience musí být v katalogu pramenů.
2. Přepisy a přesné citace jsou v `src/archive/sources.ts` a protokolech `research/`. Výzkumné hypotézy nesmějí být automaticky sloučeny s osobou.
3. Narození, křty, úmrtí, pohřby, bydliště a další události zapiš samostatně, s vlastním datem, místem, stavem a zdrojem. Přibližné datum nikdy nezaměňuj za přesné. Sňatek zapiš jednou na dvojici v registru vazeb.
4. Spusť `npm run archive`, ověř `research/coverage.md` a CSV, pak `npm test && npm run build`. V přehledu odhal chybějící údaje a do výzkumných úkolů zaznamenej, proč chybí nebo co ověřit.

## Standard citací a oprávnění k webové reprodukci

Jednotná archivní citace vychází z doporučení [SOA Hradec Králové, Reprodukce archiválií](https://soahradec.gov.cz/zivotni-situace/dalsi-sluzby/reprodukce-archivalii/) a [MZA, nápověda Acta Publica](https://www.mza.cz/actapublica/page/view/napoveda):

> Archiv, fond/sbírka, farnost a obec, druh matriky, sign. / kniha č., datum a jméno zápisu, strana/folio, snímek a poloha zápisu. Digitalizát: poskytovatel [cit. RRRR-MM-DD]. Přímý odkaz na snímek: URL.

V katalogu `Prameny` i v detailu osoby je standardizovaná citace, tlačítko *Kopírovat citaci* včetně URL a označení, zda odkaz vede přímo na konkrétní snímek. Filtry *S přesným odkazem na snímek* a *Chybí přesný odkaz na snímek* oddělují dohledatelné snímky od starších neúplných záznamů, rejstříků a sekundárních vodítek. Chybějící datum nahlédnutí, signaturu ani archiv nesmíme domýšlet. Rozšířené archivní údaje pro ověřené prameny jsou uloženy v `src/citations.ts`; jde o citace ve webu, nikoli nově potvrzené genealogické vazby. Soukromé obrázky zůstávají mimo veřejný Git; žádosti a souhlasy eviduje [protokol oprávnění](../research/publication-permissions.md).

## Osobní poznámky a životní kontext

Při každém čtení dokladu se zaznamenávají i podrobnosti, které nejsou další životní událostí. Strukturované poznámky jsou v `src/archive/personNotes.ts`. Každá položka má vlastní stabilní ID, právě jedno ID osoby, kategorii, text, volitelné datum/období doložení a místo, stav jistoty a jedno nebo více ID pramenů. Datum značí **doložení údaje**, nikoliv automaticky den změny vyznání, získání usedlosti či nástupu do zaměstnání. Pramen musí být výslovně přiřazený téže osobě. Vzájemně rozporné údaje se zachovávají zvlášť. Vyznání, národnost a jazyk nelze automaticky přenášet mezi členy rodiny ani je odvodit z příjmení.

- Zaznamenávej vyznání, povolání a sociální postavení, dům a majetek, vzdělání, gramotnost, vojenskou službu, zdravotní souvislosti a dobovou příčinu úmrtí, rodinný stav, kmotry a svědky, jazyk a varianty jména, stěhování, rodinné vzpomínky, fotografie a dopisy. Eviduj jen to, co zdroj skutečně vypovídá; moderní interpretaci označ odděleně a přiměřeně nejistě.
- Životní data a vlastní poznámky jednotlivých událostí zůstávají v `people.ts`, svatby a společné údaje ve `relationships.ts`, konkrétní neuzavřené otázky v `researchNotes.ts`. Novou samostatnou poznámku přidej, pokud přináší věcný osobní kontext nebo usnadňuje vyhledání podrobnosti ze staršího souhrnu. Totožné strukturované poznámky neopakuj.
- V detailu se zobrazují pouze poznámky daného ID s kategorií, datem doložení, místem, jistotou a klikacími citacemi. Český text zůstává původním zněním i při přepnutí jazyka; nadpisy a kategorie jsou lokalizované. Karty stromu zůstávají beze změny. `exports/person-notes.csv` má samostatný řádek na poznámku, veřejný GEDCOM obsahuje poznámky ve správném záznamu osoby (`INDI/NOTE`) včetně kategorie, jistoty a odkazů na ID pramenů. Export bez hypotéz vynechá pravděpodobné a nejisté osobní poznámky. Veřejný export a web nevkládají poznámky k anonymním spojovacím uzlům.
- U každého dokladu procházej hlavní rubriky i přípisy, popisuj úlohu jmenovaných osob (kmotr, svědek, rodič atd.) a nezakládej nové vedlejší osoby jen proto, že jsou zmíněné. Výřezy a citlivý rodinný materiál ukládej soukromě podle pravidel výše.

## Sčítací archy a pamětníci

Sčítací arch je doklad stavu domácnosti k rozhodnému dni, ne matrika narození či úmrtí. U každého člena přepisujeme jméno, vztah k hlavě domácnosti, datum a místo narození, rodinný stav, bydliště, domovské právo, jazyk, vyznání, gramotnost, povolání a další čitelné rubriky. Zachováme celý arch i související přehled domu v soukromém archivu; neznámí členové zůstávají vodítky, nikoli automaticky biologickými příbuznými. Zjištění u doložených přímých předků patří do Ostatních poznámek a událostí; rozpory se samostatně evidují. U neověřených členů necháváme úplný přepis soukromě.

Úkoly k pamětníkům mají příznak `assignee:'owner'` v `src/researchNotes.ts`. V sekci Výzkum lze zvolit filtr Moje úkoly / pamětníci; v detailu se zobrazí jen úkol k dané osobě. Vzpomínky dokumentujeme se souhlasem pamětníka: datum rozhovoru, vztah k předkovi, vlastní vzpomínka vs. doslech, fotky a zdroj. Kontaktní údaje a soukromé nahrávky nevkládáme do veřejného webu ani exportu.

## Soukromý archiv a rychlá znalostní databáze

Po potvrzení soukromé viditelnosti repozitáře lze ukládat originály a výřezy v `private/originals/`. Nejsou importovány frontendem a Pages publikuje pouze `dist/`. Pokud bude repozitář veřejný, soukromé originály do něj nevkládáme. Nové snímky nejsou veřejnými obrázky, ponechávají se pouze přesné citace a přepisy.

`npm run archive` generuje také `exports/rodokmen-pro-chat.md`: souhrnný rejstřík, detail každé osoby a jejích pramenů, vazby, úkoly a protokoly, včetně soukromých textových přepisů. Soubor není ve veřejném buildu ani ve veřejném Git repozitáři; je v .gitignore stejně jako private/originals/. Veřejná CI kontroluje veřejné exporty, nikoli soukromý chatový soubor. Při vytváření úplné lokální verze obnovit soukromé originály z Library, pokud chybí. Při každém významném nálezu obnovit i stejnojmenný soubor v soukromé Library; běžné otázky čerpat nejprve z něj. Není to náhrada originálů a automaticky neřeší identitu sporných osob.

## Zobrazení oddavek v grafu
Známé datum sňatku se zobrazuje nad středem přímé spojnice partnerů, rovnoběžně s čarou. Pokud datum neznáme nebo není zobrazena samotná spojnice (například z důvodu filtru či neadjacentních karet), graf datum nezobrazuje; zdrojový údaj zůstává v detailu osob. Barva zachovává míru jistoty vazby. Platí také pro SVG export klasického grafu. V časovém zobrazení je popisek orientován podle spojnice, nikoli podle příslušného roku na svislé ose.
