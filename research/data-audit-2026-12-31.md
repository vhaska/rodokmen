# Revize podkladů, životních událostí a GEDCOM – 31. 12. 2026

## Rozdělení archivu

| Vrstva | Umístění | Co obsahuje |
|---|---|---|
| Soukromé originály | `private/originals/` (lokální, mimo Git) a soukromý archiv uživatele | Rodné/oddací/úmrtní listy, soukromé fotografie, původní PDF a Draw.io, stažené matriky; nepublikovat |
| Veřejné originální výřezy | `public/evidence/` | 35 dosud uložených WebP výřezů; příslušnost k prameni v `src/evidence.ts` |
| Katalog a extrakce | `src/archive/sources.ts`, `research/*.md` | Každý pramen má stabilní ID, titul, archiv, signaturu/snímek/řádek, popis/přepis a odkaz, je-li znám |
| Osoby | `src/archive/people.ts` | Jediný registr osob, jednotlivé události, datum, místo, zdroje, jistota, varianty jmen |
| Rodiny | `src/archive/relationships.ts` | Rodiče, děti, partneři, sňatky; každý vztah má pramen a vlastní stav |
| Otevřené otázky | `src/researchNotes.ts`, `src/archive/research.ts`, `research/` | Kandidáti, rozpory, úkoly, výzkumné protokoly |
| Odvozené výstupy | `exports/`, `public/rodokmen.ged`, [coverage.md](coverage.md) | Generované CSV, GEDCOM a kontrola pokrytí; nikdy ručně nepřepisovat |

## Co bylo porovnáno

- Veřejný repozitář vhaska/rodokmen, stávající zdroje H/D/W/S/G/K/ST/M/R, výzkumné protokoly a 35 existujících obrazových výřezů. K některým oddavkám zkontrolovány označené stránky D1, D3, D5, D6 a výřez K3.
- Rodokmen_Duchackovi_a_Haskovi.pdf (revize 2, 27. 12. 2026, 26 stran), Rodokmen_Salajovi_Huty.pdf (revize 8, 26. 12. 2026, 10 stran), Cely_rodokmen_Vojtecha_Hasky.pdf (revize 2, 26. 12. 2026, souhrn).
- Textová data Rodokmen_Duchackovi_a_Haskovi.drawio (revize 2) a dostupné textové části Rodokmen_po_mamince.drawio (revize 23; poslední část velkého obrazového souboru se nepodařilo načíst). Původní soubory zůstávají v soukromém archivu.
- Excelové přepisy Skleného M23_2321_N, M23_2327_O, M23_2330_Z z 30. 12. 2026: využit stávající doložený výpis konkrétních řádků W4–W10 v [protokolu](walsch-fuchs-schlogel.md); Excel nebyl celý znovu ručně procházen.

## Opravené nebo doplněné skutečnosti

| Oblast | Doplnění | Pramen |
|---|---|---|
| Haškovi | Narození Adolfa 1934 ve Vítějevsi č. 2, změna příjmení 1974; 1905 preferovaný rodinný doklad a 1909 alternativa z náhrobku. | H1/H2 |
| Haškovi | Pohřeb obou prarodičů ve Vítějevsi dle rodinné vzpomínky, možné úmrtí v nemocnici Svitavy a kandidátní rejstříkové údaje; nezaměněno za potvrzené místo úmrtí. | R2–R4, starší diagram |
| Ducháčkovi | Narození Josefa 1847 č. 86, Josefa 1876 č. 82, Leopoldiny 1887 č. 14, Marie 1910 č. 2; křest Daniela č. 86 a smrt před 4. 2. 1840. | D1/D2/D4/D5/D7/H1 |
| Szalayovi | Dříve pouze slovní odhady narození převedeny na jednotlivé zdrojované události; možné křty Matyáše a Jána jsou kandidátní události, ne potvrzené skutečnosti. | S1/S5–S8 |
| Gazda/Vahan | Starší stejnojmenná Anna 1868 přidána odděleně; úmrtí a pohřeb 1869 pravděpodobné. | G4–G6 |
| Kučerovi a Salajovi | Doplněna čp.: Sulkovec 64, Huty 59, Letovice 55, Boskovice 179, Rozhraní 51; bydliště při sňatku a známá místa svateb. | K1–K3/S3/S4 |
| Walschovi | Šest přímým výzkumem už známých křtů vedlejších dětí (1721, 1722, 1750, 1752, 1754) vloženo jako samostatné osoby, s přesnými řádky přepisu v poznámkách událostí. Úmrtí jmenovců z W8 nepřevedena na jistá data. | W8/W10 |
| Peterkovi | Vráceno starší indexové vodítko k Václavovi Peterkovi a Marii Němcové (1905); v rozporu s doloženým rodným příjmením z K1, bez automatického spojení. | K1/K4 |
| Salajovi | Vrácen přesný odkaz na kandidátní křest Agnes podle staršího diagramu; vazba na Tomáše zatím není ověřena. | S9/S10 |

## Co zůstává otevřené

- Přesný obsah všech dosud nestažených či lokálně uložených matrik, všech soukromých dokumentů, poslední části velkého Draw.io a případných samostatných pracovních soupisů nelze považovat za úplně znovu ověřený. Revize je inventura dostupných extrakcí, nikoli nové genealogické pátrání v každém originále.
- Chybí přesné zdrojové snímky u některých větví a především řada úmrtních dat/míst. Viz [živý přehled po osobách](coverage.md). Křest bez uvedeného narození není důkazem přesného data narození. Bydliště není místo narození ani smrti.
- Vzpomínky, konfliktní data, sporné příbuzenské vazby, jmenovci a WikiTree kandidáti jsou uchovány s nejistotou. Korespondence a případná další neveřejná vodítka se nepublikují bez ověření a souhlasu.
- Jména a data žijících příbuzných z privátních dokumentů nejsou veřejně přidána. GEDCOM je veřejný, anonymní uzly zachovávají spojení obou stran.
- Připravit kontrolní import do cílového programu (WikiTree nebo jiný) a ověřit, že přebírá poznámky, citace, přibližná data a výslovné nejistoty. Importní program může některé detaily ignorovat.

## Pravidlo pro nové nálezy

Každý nový nález má mít zdroj, přesné místo v prameni, přepis, samostatné fakty k osobám nebo rodinám a stav jistoty. Po změně dat spusťte `npm run archive`, `npm test` a `npm run build`. CI odmítne zastaralé odvozené výstupy.

## Navazující konsolidace

[Audit nálezů 29.–31. 12.](audit-2026-12-29-31.md) doplňuje úmrtí a pohřeb učitele, kandidátní křest Johanny, Barbaru, rozpor u Christiny a nespojenou rodinu č. 31; zároveň zachovává všechny zde dříve doplněné údaje.
