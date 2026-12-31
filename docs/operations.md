# Provoz, nasazení a údržba

[Zpět na dokumentaci](README.md) · [Architektura](architecture.md)

## 1. Lokální vývoj

Požadavky: Git, Node.js 24+ a npm. Projekt používá uzamčené závislosti v package-lock.json. Běžně není potřeba vlastní databáze, server ani přístupové klíče pro chod aplikace.

```bash
git clone https://github.com/vhaska/rodokmen.git
cd rodokmen
npm ci
npm test
npm run dev
```

Otevři adresu vypsanou nástrojem Vite; standardně lokalitu localhost. Pro produkční sestavení:

```bash
npm run build
npm run preview
```

Výsledné statické soubory vzniknou v dist/. Prohlížení lokálního buildu ověř přes HTTP server, ne pouze otevřením index.html ze souborového systému.

## 2. Kontroly před zveřejněním

```bash
npm test
npm run build
git status
git diff
```

Testovací skript `scripts/validate.mts` ověřuje zejména:

- jedinečná ID, povinná metadata, existenci odkazovaných zdrojů a osob;
- nepřítomnost cyklů a duplicitních rodičovských vazeb;
- propojení obou stran přes anonymní kořen;
- grafové rozložení, výběr osobních větví a všechny čtyři prarodičovské zkratky;
- filtry generací, vedlejších osob, obnovení pohledu z URL a navigační historie;
- soubory veřejných výřezů, zákazy soukromých skenů v evidenci a úroveň archivního odkazu;
- otevřené otázky k nejasným osobám nebo vazbám a jejich skutečné subjekty;
- interpretaci životních let a proporční výšku karet bez kolizí;
- strukturu projektového deníku.

Build provede TypeScript kontrolu a Vite produkční kompilaci. Varování o velikosti JS balíčku nebo některých module-level direktivách při dosavadním buildu nebylo chybou nasazení; při zásadním růstu balíčku zvaž rozdělení modulů a otestování výsledku.

### Ruční regresní seznam

Po změně grafu nebo vzhledu ověř na počítači i mobilu:

- [ ] Web se načte bez chyb v konzoli.
- [ ] Výběr každého prarodiče, jména, návrat, počet generací.
- [ ] Vedlejší jsou po běžném otevření vypnuté; po zapnutí se objeví pouze evidované vedlejší osoby.
- [ ] Klasický strom, svislá časová osa, přiblížení, posun a čitelnost století.
- [ ] Karta s úplným intervalem má správný poměr, neúplná karta je viditelně odlišena.
- [ ] Detail osoby, zdroje, výřezy, ovládání světlého/tmavého režimu.
- [ ] Historie zobrazuje poslední záznam a odkazy na existující commity.
- [ ] GEDCOM a klasický SVG se stáhnou a lze otevřít; `npm run archive` před testy aktualizuje CSV i veřejný GEDCOM.
- [ ] Sekce Osoby zobrazuje životní údaje, zdrojová ID a filtr mezer. Zkontroluj, že stažený GEDCOM obsahuje očekávané BIRT, DEAT, MARR, DATE, PLAC, SOUR.
- [ ] Žádné žijící osoby nejsou identifikovány a žádné soukromé skeny nejsou veřejně vystaveny.

Automatické testy nenahrazují kontrolu vzhledu v prohlížeči; při nedostupném prohlížeči zaznamenej omezení.

## 3. Nasazení

Existující repozitář: [vhaska/rodokmen](https://github.com/vhaska/rodokmen). Produkční větev: main. Workflow: [Deploy genealogy to GitHub Pages](https://github.com/vhaska/rodokmen/actions/workflows/pages.yml).

Workflow `.github/workflows/pages.yml` je spuštěn při push do hlavní větve nebo ručním spuštění:

1. Checkout a Node.js 24 s npm cache.
2. npm ci.
3. npm test.
4. npm run build.
5. Nastavení Pages a nahrání artefaktu dist/.
6. Samostatný deploy job do prostředí github-pages.

Při úspěšném běhu je artefakt zveřejněn na [rodokmen.vojtahaska.cz](https://rodokmen.vojtahaska.cz). Stav zkontroluj v Actions v souvislosti s konkrétním commitem, ne pouze u staršího úspěšného běhu. Nasazení může být zpožděné; po dokončení obnov stránku.

Pro změny používej malé, popisné commity. Před publikací zkontroluj aktuální hlavní větev, nevynucuj její přepsání, nemaž Git historii.

## 4. Doména a HTTPS

V současném projektu je nakonfigurovaná vlastní doména rodokmen.vojtahaska.cz. Následující body jsou kontrolní postup projektu; jejich aktuální stav ověř v nastavení GitHubu a DNS před jakoukoliv změnou.

- GitHub Pages zdroj nasazení: GitHub Actions.
- Vlastní doména: rodokmen.vojtahaska.cz. Ověřit DNS CNAME rodokmen → vhaska.github.io.
- HTTPS: počkat na vystavení certifikátu a ověřit Enforce HTTPS. Nepřepisovat jiné záznamy domény.
- Vite používá base './', takže statické assety jsou relativní.
- Přímé odkazy používají hash fragment, nejsou potřeba serverové přesměrovací routy.

## 5. Diagnostika problémů

| Příznak | Kontrola |
|---|---|
| Změna není na webu | Poslední commit main, Actions stav, správná doména, cache prohlížeče |
| Build selže | Výpis npm test nebo npm run build; opravit příčinu, ne vypínat validaci |
| Prázdná stránka | Konzole, načtení JS/CSS, relativní cesty, správný dist artefakt |
| Chybí osoba | Skupina, hloubka, přepínač vedlejších; existující ID a rodičovská vazba |
| Osoba je na chybném roce | Pole years, příslušné události, rozpoznaný formát v lifeTimeline.ts |
| Nezobrazuje se výřez | Přesný název souboru, veřejná složka, evidence.ts, zdrojové ID |
| V detailu se objevila cizí otázka | Pole people výzkumné poznámky, parentLinks a partnerLinks |
| Neplatný historický odkaz | Odkaz a typ source.linkKind; přístup k FamilySearch, případně omezení archivu |
| HTTPS varování | Stav DNS a certifikátu Pages; nepřeskakovat bezpečnostní varování |

## 6. Obnova a zálohování

GitHub uchovává historii veřejného kódu a dat; není bezpečným úložištěm pro soukromé podklady. Zálohuj soukromé skeny, originály a poznámky v odděleném zabezpečeném archivu. Kontroluj, zda je záloha obnovitelná. Export GEDCOM doplňuje zálohu, ale není plnou náhradou zdrojové historie, pramenů, vizualizace a všech poznámek.

Při chybné veřejné změně nejprve ověř, který commit ji zavedl, a vytvoř nový revert commit, například:

```bash
git revert <sha-chybného-commitu>
npm test
npm run build
git push origin main
```

Před revertováním zkontroluj, zda pozdější změny na chybném commitu nezávisí. Revert není bezpečné odstranění citlivé informace z Git historie. Pokud omylem unikl neveřejný dokument, ihned zastav další publikování, informuj vlastníka a řeš konkrétní odstranění s ním; nepředpokládej, že odstranění v aktuálním stromu souborů problém vyřešilo.

## 7. Další údržba

Při každé významné úpravě přidej záznam do projektového deníku, aktualizuj odpovídající dokumentaci a zachovej původní prameny. Nové ověřené údaje zaznamenávej podle genealogické metodiky, nikoli formou přímé ruční úpravy produkčního HTML.
