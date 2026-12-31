# Rodokmen Haškových a spřízněných rodů

Interaktivní, česky vedený genealogický archiv. TypeScript, React, React Flow a Vite. Bez serveru a databáze; graf je odvozen ze strukturovaných genealogických dat.

## Vývoj
Node.js 24+.
```sh
npm ci
npm run archive
npm test
npm run dev
npm run build
```

## Data a metodika

- `src/data.ts` – společné rozhraní dat, nikoli místo ručních oprav.
- `src/archive/people.ts` – osoby, jednotlivé životní události, varianty jména.
- `src/archive/relationships.ts` – rodičovské vazby a sňatky (datum, místo, pramen, jistota).
- `src/archive/sources.ts` – katalog pramenů s odkazy, signaturami a extrahovaným obsahem.
- `public/evidence/` – veřejně publikovatelné archivní výřezy.
- `research/` – výzkumné protokoly, hypotézy, [audit podkladů](research/data-audit-2026-12-31.md) a [automatický přehled pokrytí](research/coverage.md).
- `exports/` – generované CSV pro osoby, události, vazby a prameny; `public/rodokmen.ged` je generovaný GEDCOM.
- `private/` – lokální ignorovaný adresář pro soukromé originály, nikoli veřejný GitHub.
- `src/model.ts` – typy a čtyři stupně kvality důkazu.
- `src/treeView.ts` – stav zobrazení a výpočet viditelné větve, nezávislé na rozhraní.
- `src/useTreeView.ts` – řízení navigace, historie a generací.
- `src/TreeView.tsx` – samostatný prohlížeč grafu (React Flow), ovladače a export viditelné větve.
- `scripts/validate.mts` – unikátní ID, úplnost odkazů, cykly a základní kontrola veřejných pramenů.

Výchozí veřejná data byla přepsána z rodinných soupisů z 26.–28. 12. 2026: Rodokmen Ducháčkových a Haškových, Rodokmen Salajových z Hut a souhrnný rodokmen. Přepis nenahrazuje nezávislé nové ověření matriky. Nejisté identifikace zůstávají hypotézami. U některých slovenských záznamů máme film a signaturu, ne přesný odkaz; odkazy nevymýšlíme. Rodinné dokumenty zůstávají v soukromém archivu. Nepřidávejte do veřejného GitHubu údaje žijících osob ani soukromé skeny; veřejný repozitář a jeho historie nejsou bezpečné úložiště.

GEDCOM 5.5.1 exportuje strukturované narození BIRT, křty CHR, úmrtí DEAT, pohřby BURI, sňatky MARR, datum DATE, místo PLAC, prameny SOUR a oboustranné odkazy FAM/FAMC/FAMS. Odhady a kandidáti zůstávají odlišeni. Před publikací po úpravě dat spusťte `npm run archive` pro regeneraci souborů a poté `npm test && npm run build`. Jiné genealogické programy nemusí zachovat všechny poznámky nebo úroveň jistoty; před importem do jiného rodokmenu data zkontrolujte.

## Procházení rodokmenu

Kliknutí na libovolné jméno v grafu, ve vyhledávání nebo v detailu jiné osoby přepne kořen na vybranou osobu a ve výchozím stavu zobrazí pouze její přímé předky. Přepínač Vedlejší v horní liště (výchozí stav vypnuto) zobrazí evidované vedlejší osoby. Je společný pro graf, výběr větví, hledání, seznam osob, časovou osu, místa a rodinné vazby v detailu; explicitní odkaz na vedlejší osobu přepínač zapne. Data přímých osob a jejich vazeb jsou v `directPeople` a `directRelationships`, vedlejší jsou v `collateralPeople` a `collateralRelationships`. Úplný GEDCOM s vedlejšími osobami lze exportovat nezávisle na přepínači; existuje také export přímých předků a export bez hypotetických rodičovských a partnerských vazeb. V sekci Osoby je tabulka dat, míst, sňatků a ID důkazů s filtrem neúplných záznamů. Samotné prameny a jejich texty zůstávají beze změny přístupné. Detail s prameny zůstává dostupný a lze jej skrýt. Kompaktní nabídka rodové větve zahrnuje volby Po matce, Po otci, čtyři samostatné prarodiče i další rodové linie. Dvě úzké lišty ponechávají prostor grafu; legenda je dostupná pod ikonou i, nikoli trvale přes plátno. Detail osoby lze skrýt a znovu otevřít. Zpět vrací předchozí zobrazení včetně nastavení počtu generací; přepínání rodových větví a Celý rodokmen vrátí širší pohled. Odkaz `#osoba/frantisek-1932` otevře konkrétní osobní větev i po obnovení stránky. Neexistující ID bezpečně zobrazí výchozí rodokmen. Filtr generací mění pouze pohled, nikoliv zdrojová data. Nejisté a pravděpodobné vazby k přímým předkům zůstávají označené v grafu a detailu. Jsou to pracovní kandidáti, nikoli potvrzení biologického původu. Známý rok narození bez doloženého úmrtí se zobrazuje jako např. 1894–?.

## Vzhled

Tmavý režim je výchozí. Ikona slunce/měsíce v horní liště přepíná světlý a tmavý vzhled včetně grafu, mapky, detailů a ostatních sekcí; volba se uloží v prohlížeči. Barvy důkazů a rodových větví zůstávají odlišitelné v obou režimech. SVG export zůstává světlý pro snadný tisk.

## GitHub Pages

1. V repozitáři otevřete Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. V Actions spusťte workflow **Deploy genealogy to GitHub Pages** (nebo proveďte push do main).
3. Na webu `https://vhaska.github.io/rodokmen/` ověřte fungování.
4. V DNS správě `vojtahaska.cz` přidejte CNAME: `rodokmen` → `vhaska.github.io`. Existující záznam nejdříve zkontrolujte; nemažte ani nepřepisujte jiné subdomény.
5. Na Settings → Pages nastavte custom domain `rodokmen.vojtahaska.cz`. Po DNS kontrole a vystavení certifikátu zapněte Enforce HTTPS. Pro ochranu proti převzetí subdomény doporučujeme ověření domény v nastavení GitHub účtu.

Workflow je v `.github/workflows/pages.yml`; automaticky sestaví a nasadí po push do `main`.

## Omezení

Veřejný graf spojuje obě strany přes anonymní uzly výchozí osoby, matky a otce. Jména a data žijících příbuzných nejsou veřejná. Export GEDCOM zachovává tři anonymní spojovací uzly výhradně bez identifikačních údajů, aby obě rodové větve zůstaly propojené. Samostatný filtr umožňuje prozkoumat každou větev. Archivní odkazy mohou vyžadovat přihlášení či návštěvu archivu. Graf má stromové rozložení zachovávající rodinné skupiny, není přímým editorem Draw.io. Data se mění v registrech v `src/archive/`, například přidáním nového pramene a nové rodičovské vazby.

## Pravidelná aktualizace
Nové genealogické nálezy přidávat do dat se zdrojem, přesným datem či viditelným odhadem, druhem důkazu a nejistotami. Návaznost obou stran a integritu pramenů kontroluje test.

### Evidence and archival excerpts

Every source keeps its archive, reference, research notes and (where known) a direct, accurately labelled record, film, inventory, map or secondary-profile link. In person details, source references on events and relationships scroll to the associated evidence. Public historical scans are cropped from the existing research archive and stored in `public/evidence/`; click a thumbnail to open the full-size excerpt. Add new image metadata in `src/evidence.ts`. Preserve uncertainty, source IDs and exact archive references; distinguish film links from exact image permalinks. Private family documents and living persons' identifying details are not published. Run `npm test` before updating the repository.


## Jistota důkazů a další výzkum

Vizualizace rozlišuje čtyři stupně evidence: zelená (✓ doloženo), modrá (R rodinný doklad/údaj), jantarová (≈ pravděpodobné) a červená (? nejisté). Barva levého proužku zůstává barvou rodové větve. Barva osoby se týká její evidence; barva a typ čáry se týká konkrétní vazby. Osoba může být v matrice doložena, i když její návaznost na přímou větev jistá není. Všechny vazby zůstávají zobrazené. Doplňkový kroužek s otazníkem u doložené nebo rodinné osoby znamená otevřenou otázku k některému údaji či vazbě, nikoli změnu jistoty celé osoby.

`src/researchNotes.ts` uchovává strukturované otevřené otázky: co je nejisté nebo chybí, proč, jaký je další konkrétní krok, osoby, přesné vazby a ID dosavadních pramenů. Pole `people` uvádí pouze přímé subjekty otázky (osoby, jimž se má úkol zobrazit v detailu), nikoli všechny zmíněné příbuzné nebo koncové osoby vazeb. `parentLinks` a `partnerLinks` samostatně evidují nejisté vazby; samy o sobě nezpůsobí zobrazení úkolu v detailu. Společný sňatek může být úkolem obou partnerů, otázka původu jednoho ale patří jen jemu. V sekci Výzkum zůstávají všechny úkoly. Úkoly jsou pracovní návrhy, nikoli nově dohledané genealogické důkazy. Při změně stupně jistoty aktualizujte také poznámku, prameny a případně vazbu; neslučujte čtení jména s potvrzením rodičovství.


## Historie projektu

[Průběžný deník společného výzkumu a vývoje](research/project-history.md) je zároveň zdrojem sekce Historie na webu. [Konsolidace genealogických nálezů 29.–31. 12. 2026](research/audit-2026-12-29-31.md) propojuje již uložené prameny, nové záznamy a neověřené stopy. Aktualizuje se při každém významném nálezu nebo změně projektu (viz [AGENTS.md](AGENTS.md)).

## Dokumentace

[Kompletní dokumentace v češtině](docs/README.md): uživatelský návod, architektura a datový model, genealogická metodika a provoz.
