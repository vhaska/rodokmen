# Pravidla práce na rodokmenu

- Zachovávej přednost přímých biologických předků; vedlejší linie jsou oddělené a ve výchozím stavu skryté.
- U každého použitého matričního nálezu **vždy ihned ulož skutečný snímek originálu nebo čitelný obrazový výřez konkrétního zápisu**. Samotné URL a přepis nestačí. Eviduj název obrazového souboru, přímý odkaz, signaturu, číslo snímku, umístění zápisu, přepis a stupeň jistoty; archivuj i rozporné doklady. Pokud snímek nejde uložit, výslovně uveď chybějící důkaz. Obrazové doklady ukládej průběžně do soukromého archivu mimo Git, pokud jejich veřejné šíření není povolené; na web publikuj jen oprávněně zveřejnitelné historické výřezy. U neověřených návazností neprezentuj hypotézu jako doloženou skutečnost.
- Při práci v prohlížeči používej připojený lokální Google Chrome Vojtěcha, nikoli cloudový prohlížeč.
- Používej FamilySearch, MyHeritage a již stažené podklady. Nepoužívej ARON a nekupuj nové předplatné bez souhlasu. Soukromé skeny a údaje žijících osob nepublikuj.
- Při každé významné úpravě projektu nebo genealogickém nálezu doplň **research/project-history.md**: datum práce, stručný popis společného postupu, co se změnilo či bylo doloženo, nejasnosti a existující odkazy/commity, pokud jsou známé. Zachovej starší záznamy a rozlišuj datum práce od data historického zápisu. Týž deník se zobrazuje na webu v sekci Historie.
- Svislá časová osa je volitelná a zachovává klasické karty a větvení; úplné životní intervaly mají jednotné měřítko, neúplné nelze vydávat za délku života.
- Nové podklady eviduj v src/archive/sources.ts, životní fakta v src/archive/people.ts, sňatky a rodinné vazby v src/archive/relationships.ts. Zachovej datum, místo, zdroj a jistotu každého údaje. Soukromé originály patří mimo Git do private/originals/.
- Po změně genealogických dat spusť npm run archive a prohlédni research/coverage.md. Před publikací spusť npm test a npm run build; nikdy neupravuj generované GEDCOM/CSV ručně.
- Při změně způsobu ovládání, datového modelu, exportu nebo nasazení aktualizuj odpovídající kapitolu v **docs/**; vstupní rozcestník je docs/README.md. Dokumentace musí popisovat skutečný stav kódu, včetně omezení.
