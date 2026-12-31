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

## Kontrolovaný import nálezů

Životní údaje mají přednost: narození/křest, úmrtí/pohřeb, partneři, sňatky. Generovaný [přehled životních údajů](../research/life-priority.md) rozlišuje přesný den, rok, odhad, hranici, pravděpodobný a nejistý nález. Obsahuje i partnery bez data sňatku. Neznámé manželství neznamená automaticky, že existovalo. Použij jej spolu s `coverage.md` a výzkumnými poznámkami.

### Jedna dávka = jedna zrevidovaná skupina nových faktů

1. Nejdříve ověř originál, soukromě archivuj výřez, zapiš přesnou citaci a přepis. Identitu porovnej se stávajícím ID v osobách, nikoli pouze podle jména. Uveď nejméně dva konkrétní rozlišovací znaky (např. dům a partner, rodiče a věk) a ID dosavadního pramene dané osoby.
2. Pokud je partner nebo předek nová osoba, nejprve založ doloženou identitu a vazbu ve stávajícím základním registru; nejistého jmenovce eviduj odděleně. Z více manželství nikdy nedělej jedno jen proto, že má ženich stejné jméno.
3. Připrav JSON v `private/findings/` (mimo Git). Níže je pouze syntetický vzor, **nikoli skutečný nález**. V dávce musí být všech pět seznamů; prázdné jsou povolené. Nový pramen má ID začínající `F-`, stabilní ID existujícího pramene se nesmí znovu používat. Vyplň `publicSafe: true` jen po kontrole, že vše v dávce je bezpečné k veřejnému zveřejnění.

```json
{
  "id": "priklad-testovaci-davka",
  "reviewedAt": "2026-12-31",
  "publicSafe": true,
  "identities": [
    {
      "personId": "existujici-stabilni-id",
      "anchorSource": "EXISTUJICI-ID-PRAMENE",
      "match": ["konkrétní shoda domu", "konkrétní shoda partnera"]
    }
  ],
  "sources": [
    {
      "id": "F-priklad",
      "title": "Název zápisu",
      "archive": "Archiv a fond",
      "reference": "Farnost, signatura, strana, snímek, poloha, datum nahlédnutí",
      "description": "Vlastní přepis a interpretace; důvody nejistoty",
      "type": "register",
      "url": "https://www.familysearch.org/ark:/61903/3:1:PRIKLAD",
      "linkKind": "record",
      "privateEvidence": {"archive": "soukromy-archiv.zip", "files": ["priklad.jpg"]}
    }
  ],
  "events": [{
    "personId": "existujici-stabilni-id",
    "event": {"kind": "death", "label": "Úmrtí", "date": "1. 2. 1800", "place": "Obec a dům", "status": "probable", "sources": ["F-priklad"], "note": "Popis identifikace"}
  }],
  "unions": [],
  "relationships": []
}
```

Dávka sňatku obsahuje oba stabilní identifikátory a jejich identifikace v `identities`, relaci `{"a":"id-prvniho","b":"id-druheho","date":"1. 2. 1800","place":"Obec","status":"documented","sources":["F-priklad"]}`. Sňatek se ukládá jednou k dvojici, bez duplikace na osobách; objeví se u obou. Rodičovská vazba vyžaduje obdobně `parent` a `child`.

4. Spusť `npm run intake -- private/findings/davka.json --check`. Kontrola nic nemění. Zastaví neznámé ID, chybějící pramen, chybějící identifikační znaky, neplatná data, konflikty, cyklus rodičů a druhou dávku se stejným ID a jiným obsahem. Neověřuje paleografii ani skutečnou existenci soukromého výřezu; to je povinnost badatele.
5. Po revizi spusť `npm run intake -- private/findings/davka.json --apply`. Přidá záznam do `src/archive/findings.ts`, sloučí shodné události a prameny podle ID (nikdy podle jména), doplní sňatek oběma osobám a regeneruje SQLite, CSV, GEDCOM a přehledy. Opakování identické dávky nic neduplikuje.
6. Rozporná data, nekompatibilní odhady či různé sňatky stejné dvojice automaticky nepřepisuj. Přidej samostatnou kandidátní událost jako `uncertain`, případně ručně zreviduj základní záznam a zachovej původní variantu. U nových nejistých vazeb doplň konkrétní otevřenou otázku v `src/researchNotes.ts`. Jméno, povolání a konfese vyžadují zdroj; konfesi lze evidovat jako samostatnou událost `other` v určitém čase. Překlady nových textů jsou samostatná redakční práce; bez nich se zobrazí český originál.
7. Doplň deník projektu, zkontroluj diff, `npm test && npm run build` a publikuj. Při automatické rešerši používej stejný postup. **Samotný import nijak neprokazuje, že byl člověk správně rozpoznán v matrice.**
